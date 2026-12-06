"""Zero-dependency repository validator & sandbox integration tester for Hakimify."""
from __future__ import annotations

import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent

REQUIRED_FILES = [
    "README.md",
    "README.zh-TW.md",
    "README.en.md",
    "LICENSE",
    "CHANGELOG.md",
    "CONTRIBUTING.md",
    "SECURITY.md",
    ".gitignore",
    "rules/hakimi-persona.md",
    "skills/hakimi-persona/SKILL.md",
    "presets/minimal.md",
    "presets/balanced.md",
    "presets/sweet.md",
    "presets/tsundere.md",
    "scripts/hakimi-ctl.mjs",
    "scripts/install.ps1",
    "scripts/install.sh",
    "scripts/validate.py",
    "plugin/plugin.json",
    "plugin/assets/logo.svg",
    "plugin/sidecars/panel/sidecar.json",
    "plugin/sidecars/panel/hakimi-ctl.mjs",
    "plugin/sidecars/panel/cdp-pill.mjs",
    "plugin/sidecars/panel/main.mjs",
    "plugin/sidecars/panel/ui.html",
    ".github/workflows/ci.yml",
    ".github/ISSUE_TEMPLATE/bug_report.yml",
    ".github/ISSUE_TEMPLATE/feature_request.yml",
    ".github/PULL_REQUEST_TEMPLATE.md",
]

MAX_RULE_BYTES = 1100

FORBIDDEN_EXTENSIONS = {
    ".png", ".jpg", ".jpeg", ".webp", ".gif",
    ".mp4", ".mp3", ".exe", ".dll", ".zip", ".asar",
}

FORBIDDEN_PATTERNS = [
    re.compile(r"[A-Za-z]:\\" + r"(?:Users\\" + r"Administrator|node\\|antigravity\\)", re.IGNORECASE),
    re.compile(r"/Users/" + r"[A-Za-z0-9._-]+"),
    re.compile(r"\b" + r"ghp_" + r"[A-Za-z0-9]{20,}"),
    re.compile(r"\b" + r"github_pat_" + r"[A-Za-z0-9_]{20,}"),
    re.compile(r"\b" + r"AIza" + r"[0-9A-Za-z\-_]{20,}"),
    re.compile(r"\b" + r"sk-" + r"[A-Za-z0-9]{20,}"),
]


def find_node() -> str | None:
    env_bin = os.environ.get("NODE_BIN", "").strip()
    if env_bin and pathlib.Path(env_bin).is_file():
        return env_bin
    return shutil.which("node")


def check_required_files(errors: list[str]) -> None:
    for rel in REQUIRED_FILES:
        if not (REPO_ROOT / rel).is_file():
            errors.append(f"Missing required file: {rel}")

    p1 = REPO_ROOT / "scripts" / "hakimi-ctl.mjs"
    p2 = REPO_ROOT / "plugin" / "sidecars" / "panel" / "hakimi-ctl.mjs"
    if p1.is_file() and p2.is_file() and p1.read_bytes() != p2.read_bytes():
        errors.append("scripts/hakimi-ctl.mjs and plugin/sidecars/panel/hakimi-ctl.mjs must stay byte-identical")


def check_json_manifests(errors: list[str]) -> None:
    for rel in ["plugin/plugin.json", "plugin/sidecars/panel/sidecar.json"]:
        p = REPO_ROOT / rel
        if not p.is_file():
            continue
        try:
            data = json.loads(p.read_text(encoding="utf-8"))
            if rel == "plugin/plugin.json" and data.get("name") != "hakimify":
                errors.append(f"plugin/plugin.json must have name == 'hakimify' (got {data.get('name')!r})")
        except Exception as exc:
            errors.append(f"Invalid JSON in {rel}: {exc}")

    if (REPO_ROOT / "plugin" / "mcp_config.json").exists():
        errors.append("plugin/mcp_config.json must NOT exist (UI plugin must stay 0 MCP tools / 0 token cost)")


def check_rule_budgets(errors: list[str]) -> None:
    rule_paths = [REPO_ROOT / "rules" / "hakimi-persona.md"]
    rule_paths.extend(sorted((REPO_ROOT / "presets").glob("*.md")))

    for path in rule_paths:
        if not path.is_file():
            continue
        raw = path.read_bytes()
        rel = path.relative_to(REPO_ROOT)
        if len(raw) > MAX_RULE_BYTES:
            errors.append(f"{rel} exceeds low-token limit: {len(raw)} > {MAX_RULE_BYTES} bytes")
        text = raw.decode("utf-8")
        if "English" not in text:
            errors.append(f"{rel} must enforce English internal thinking")
        if "Zero cringe RP" not in text and "喵~" not in text:
            errors.append(f"{rel} must include zero-cringe-RP guard")


def check_skill_frontmatter(errors: list[str]) -> None:
    skill_path = REPO_ROOT / "skills" / "hakimi-persona" / "SKILL.md"
    if not skill_path.is_file():
        return
    lines = skill_path.read_text(encoding="utf-8").splitlines()
    if len(lines) < 4 or lines[0].strip() != "---":
        errors.append("skills/hakimi-persona/SKILL.md must start with YAML frontmatter '---'")
        return
    closing = next((i for i in range(1, len(lines)) if lines[i].strip() == "---"), None)
    if closing is None:
        errors.append("skills/hakimi-persona/SKILL.md missing closing frontmatter '---'")
        return
    fm = "\n".join(lines[1:closing])
    if "name: hakimi-persona" not in fm:
        errors.append("skills/hakimi-persona/SKILL.md frontmatter missing 'name: hakimi-persona'")
    if "description:" not in fm:
        errors.append("skills/hakimi-persona/SKILL.md frontmatter missing 'description:'")


def scan_forbidden_content(errors: list[str]) -> None:
    for path in REPO_ROOT.rglob("*"):
        if not path.is_file():
            continue
        if ".git" in path.parts or "__pycache__" in path.parts:
            continue
        rel = path.relative_to(REPO_ROOT)
        if path.suffix.lower() in FORBIDDEN_EXTENSIONS:
            errors.append(f"Forbidden binary/media asset in repo (must not bundle third-party assets): {rel}")
            continue
        try:
            text = path.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            errors.append(f"Unexpected non-UTF8 binary file in repo: {rel}")
            continue
        for idx, line in enumerate(text.splitlines(), 1):
            for pattern in FORBIDDEN_PATTERNS:
                if pattern.search(line):
                    errors.append(f"Forbidden pattern ({pattern.pattern}) matched in {rel}:{idx}")


def check_english_readme_purity(errors: list[str]) -> None:
    en_path = REPO_ROOT / "README.en.md"
    if not en_path.is_file():
        return
    text = en_path.read_text(encoding="utf-8")
    stripped = text.replace("[简体中文](README.md)", "").replace("[繁體中文](README.zh-TW.md)", "")
    cjk_re = re.compile(r"[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef\u300a\u300b]")
    for idx, line in enumerate(stripped.splitlines(), 1):
        if cjk_re.search(line):
            errors.append(f"README.en.md contains unexpected CJK text on line {idx}: {line[:80]}")


def run_node_checks(errors: list[str]) -> None:
    node = find_node()
    if not node:
        errors.append("Node.js not found for .mjs validation")
        return

    for rel in [
        "scripts/hakimi-ctl.mjs",
        "plugin/sidecars/panel/hakimi-ctl.mjs",
        "plugin/sidecars/panel/cdp-pill.mjs",
        "plugin/sidecars/panel/main.mjs",
    ]:
        p = REPO_ROOT / rel
        if not p.is_file():
            continue
        res = subprocess.run([node, "--check", str(p)], capture_output=True, text=True, encoding="utf-8")
        if res.returncode != 0:
            errors.append(f"node --check failed for {rel}: {res.stderr.strip()}")

    with tempfile.TemporaryDirectory() as tmp:
        home = pathlib.Path(tmp)
        env = os.environ.copy()
        env["HAKIMI_HOME_OVERRIDE"] = str(home)

        # Pre-seed Antigravity, Gemini CLI, OpenCode, Codex, and Hermes
        (home / ".gemini" / "config").mkdir(parents=True)
        (home / ".gemini" / "settings.json").write_text("{}", encoding="utf-8")
        (home / ".config" / "opencode").mkdir(parents=True)
        (home / ".codex").mkdir(parents=True)
        (home / ".hermes").mkdir(parents=True)

        shared_files = [
            home / ".gemini" / "GEMINI.md",
            home / ".config" / "opencode" / "AGENTS.md",
            home / ".codex" / "AGENTS.md",
            home / ".hermes" / "SOUL.md",
        ]
        user_header = "# Existing User Rules\nKeep me intact.\n"
        for sf in shared_files:
            sf.write_text(user_header, encoding="utf-8")

        ctl = str(REPO_ROOT / "scripts" / "hakimi-ctl.mjs")

        # 1. Verify default state JSON shape (contextual default, decoupled from meme plugin)
        r_def = subprocess.run(
            [node, ctl, "status", "--json"],
            env=env,
            capture_output=True,
            text=True,
            encoding="utf-8",
        )
        if r_def.returncode != 0:
            errors.append(f"hakimi-ctl status --json failed: {r_def.stderr}")
        else:
            def_snap = json.loads(r_def.stdout)
            if def_snap.get("state", {}).get("catFlavor") != "contextual":
                errors.append(f"Expected default catFlavor='contextual', got {def_snap.get('state')}")
            if "enableMeme" in def_snap.get("state", {}) or "memeInstalled" in def_snap:
                errors.append("Legacy meme plugin coupling keys still present in hakimi-ctl snapshot")
            if len(def_snap.get("roster", [])) != 36:
                errors.append(f"Expected 36 roster entries, got {len(def_snap.get('roster', []))}")

        # Verify SKILL.md documents Douyin 36-model catalog + Hunyuan & ERNIE consensus corrections
        skill_txt = (REPO_ROOT / "skills" / "hakimi-persona" / "SKILL.md").read_text(encoding="utf-8")
        for kw in ["腾讯混元", "红围巾", "企鹅", "百度文心", "轮椅", "呼吸面罩", "ComfyUI", "OpenCode", "Kiro", "Cursor", "Hugging Face", "昇腾", "Suno", "MiMo", "LongCat", "阶跃星辰"]:
            if kw not in skill_txt:
                errors.append(f"SKILL.md missing expected 36-model keyword: {kw}")

        # 2. Test all 4 active intensities x 3 cat flavors + token budget + marker preservation
        for mode in ["minimal", "balanced", "sweet", "tsundere"]:
            for cat in ["none", "contextual", "high"]:
                r = subprocess.run(
                    [node, ctl, "set", "--intensity", mode, "--cat", cat],
                    env=env,
                    capture_output=True,
                    text=True,
                    encoding="utf-8",
                )
                if r.returncode != 0:
                    errors.append(f"hakimi-ctl set --intensity {mode} --cat {cat} failed: {r.stderr}")
                    continue
                agy_rule = home / ".gemini" / "config" / "rules" / "hakimi-persona.md"
                if not agy_rule.is_file() or agy_rule.stat().st_size > MAX_RULE_BYTES:
                    errors.append(f"Antigravity rule missing or oversized in mode={mode}, cat={cat}")
                rule_txt = agy_rule.read_text(encoding="utf-8")
                expected_snippet = {
                    "none": 'Never output "喵~"',
                    "contextual": "when mood fits",
                    "high": "Express lively catgirl quirks",
                }[cat]
                if expected_snippet not in rule_txt:
                    errors.append(f"Missing cat flavor line for cat={cat}")
                if "never rigid" not in rule_txt or "hakimi-persona on demand" not in rule_txt:
                    errors.append("Expected flexible CN AI-girl slang line and 36-model on-demand skill pointer in rule")
                for sf in shared_files:
                    content = sf.read_text(encoding="utf-8")
                    if "Keep me intact." not in content or "<!-- HAKIMI_PERSONA_START -->" not in content:
                        errors.append(f"Marker sync failed on {sf.name} in mode={mode}, cat={cat}")

        # 3. Verify vanilla UI & decoupled core contain zero meme plugin or Star-Orbit purple/pink coupling
        meme_ref = "hakimi" + "-meme"
        for folder in ["plugin", "rules", "presets"]:
            for fp in (REPO_ROOT / folder).rglob("*"):
                if fp.is_file() and fp.suffix in {".mjs", ".html", ".json", ".svg", ".md"}:
                    txt = fp.read_text(encoding="utf-8", errors="ignore")
                    if meme_ref in txt:
                        errors.append(f"Unexpected {meme_ref} reference in {fp.relative_to(REPO_ROOT)}")
                    if folder == "plugin":
                        for bad_hex in ["#7c3aed", "#8b5cf6", "#ec4899", "#db2777", "#141224"]:
                            if bad_hex in txt.lower():
                                errors.append(f"Hardcoded Star-Orbit color {bad_hex} found in {fp.relative_to(REPO_ROOT)}")

        ui_txt = (REPO_ROOT / "plugin" / "sidecars" / "panel" / "ui.html").read_text(encoding="utf-8")
        if "app-shell" not in ui_txt or "cdpStatusHint" not in ui_txt or "livePreview" not in ui_txt:
            errors.append("ui.html missing Antigravity 2.37.0 app-shell wrapper, cdpStatusHint, or livePreview stage")
        main_txt = (REPO_ROOT / "plugin" / "sidecars" / "panel" / "main.mjs").read_text(encoding="utf-8")
        if "Cache-Control" not in main_txt or "/api/cdp/recheck" not in main_txt:
            errors.append("main.mjs missing Cache-Control no-store header or /api/cdp/recheck route")

        # 4. Test export-gemini-app (web prompt stays compact without Agent-only skill instructions)
        r_gem = subprocess.run([node, ctl, "export-gemini-app"], env=env, capture_output=True, text=True, encoding="utf-8")
        if r_gem.returncode != 0 or "哈基米" not in r_gem.stdout or "hakimi-persona" in r_gem.stdout:
            errors.append("export-gemini-app output invalid")

        # 5. Test off mode & uninstall preserve user content cleanly
        r_un = subprocess.run([node, ctl, "uninstall"], env=env, capture_output=True, text=True, encoding="utf-8")
        if r_un.returncode != 0:
            errors.append(f"hakimi-ctl uninstall failed: {r_un.stderr}")
        if (home / ".gemini" / "config" / "rules" / "hakimi-persona.md").exists():
            errors.append("Antigravity rule remained after uninstall")
        for sf in shared_files:
            content = sf.read_text(encoding="utf-8")
            if "Keep me intact." not in content or "HAKIMI_PERSONA_START" in content:
                errors.append(f"Uninstall failed to cleanly strip markers from {sf.name}")

        # 6. Test sidecar main.mjs --self-test & cdp-pill injected script VM syntax
        r_self = subprocess.run(
            [node, str(REPO_ROOT / "plugin" / "sidecars" / "panel" / "main.mjs"), "--self-test"],
            env=env,
            capture_output=True,
            text=True,
            encoding="utf-8",
        )
        if r_self.returncode != 0 or "SELF_TEST_OK" not in r_self.stdout:
            errors.append(f"main.mjs --self-test failed: {r_self.stdout} {r_self.stderr}")

        vm_script = (
            "import { readFileSync } from 'node:fs'; import vm from 'node:vm'; "
            "const code = readFileSync(process.argv[1], 'utf8'); "
            "const idx = code.indexOf('function buildInjectedScript'); "
            "const end = code.indexOf('\\nclass CdpSession'); "
            "const fnSrc = code.slice(idx, end).replace(/function buildInjectedScript/, 'const buildInjectedScript = function') + '\\nreturn buildInjectedScript;'; "
            "const buildFn = new Function('BINDING_NAME', fnSrc)('__hakimiPillRpc'); "
            "new vm.Script(buildFn({ state: { intensity: 'balanced', catFlavor: 'contextual', enableLore: true, modelGuard: true, showTitlebarPill: true, pillPosition: 'titlebar' }, metrics: { approxTokens: 211 } }));"
        )
        r_vm = subprocess.run(
            [node, "--input-type=module", "-e", vm_script, str(REPO_ROOT / "plugin" / "sidecars" / "panel" / "cdp-pill.mjs")],
            env=env,
            capture_output=True,
            text=True,
            encoding="utf-8",
        )
        if r_vm.returncode != 0:
            errors.append(f"cdp-pill injected script syntax error: {r_vm.stderr.strip()}")


def main() -> int:
    errors: list[str] = []
    check_required_files(errors)
    check_json_manifests(errors)
    check_rule_budgets(errors)
    check_skill_frontmatter(errors)
    scan_forbidden_content(errors)
    check_english_readme_purity(errors)
    run_node_checks(errors)

    if errors:
        print("VALIDATION FAILED:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    rule_bytes = (REPO_ROOT / "rules" / "hakimi-persona.md").stat().st_size
    print(f"VALIDATION PASSED ({len(REQUIRED_FILES)} files checked, core rule = {rule_bytes} bytes, sandbox multi-harness tests OK)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
