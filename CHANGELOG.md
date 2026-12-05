# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-05

### Added
- **Multi-harness sync engine & CLI (`scripts/hakimi-ctl.mjs`)**: Zero-dependency Node.js ESM engine supporting **Antigravity**, **Gemini CLI**, **OpenCode** (`~/.config/opencode/AGENTS.md`), **Codex CLI** (`~/.codex/AGENTS.md`), and **Hermes Agent** (`~/.hermes/SOUL.md`) via non-destructive HTML marker blocks and automatic `.hakimi-bak` backups.
- **36-model AI-girl & developer-tool catalog (`skills/hakimi-persona/SKILL.md` + searchable UI table)**: Adapted 1-to-1 from the 36-slide Douyin compilation (`7714005213917033280`) across Core Chat LLMs, Domestic/Vertical models, AI Coding tools (Cursor, Copilot, OpenCode, Kiro), Open Architectures (RWKV), Multimodal platforms (ComfyUI, Suno, SD, MOSS-Image), and Compute/Hub ecosystems (NVIDIA Nemotron, Hugging Face, Huawei Ascend), while keeping idle Skill cost at **0 tokens**.
- **Comment-section consensus corrections**: Documented both mainstream community memes and variant designs for **Tencent Hunyuan** (QQ penguin accessories + iconic red scarf vs ancient abacus gown) and **Baidu ERNIE** (blue hair + breathing mask + wheelchair + book stacks / Baidu Bear ties vs blue-porcelain qipao).
- **Compact Google Gemini Web & App exporter**: Generates a clean ~214-token prompt (`868` bytes default) for `Settings → Saved info` or `Custom Gem` without inflating context with Agent-only skill paths.
- **Zero-token vanilla Light/Dark Antigravity UI plugin (`plugin/`)**: Aux Pane control panel (`SidecarApp`, with live `#rosterSearch` across all 36 models and Antigravity 2.37.0 `.app-shell` + `Cache-Control: no-store` + `window.sidecar.fetch` compatibility) + optional draggable CDP titlebar/floating Shadow DOM pill (`cdp-pill.mjs`, with dual-line `DevToolsActivePort` `/json/version` verification, `/api/cdp/recheck`, and structured status diagnostics) that automatically adapt to native Antigravity Light/Dark themes with **0 MCP tool definitions** and zero `app.asar` modification.
- **5 intensity modes × 3 cat-flavor levels**: `off` (0 tokens), `minimal`, `balanced`, `sweet`, `tsundere` tuned with CN community cat-buddy phrasing across Bilibili, Douyin, Xiaohongshu, and Tieba (natural rotating self/user phrasing and tropes instead of repetitive per-line spam), plus configurable `catFlavor` (`none` / `contextual` default / `high`), Gemini-only model guard, and toggleable flexible AI-girl alias lore (`974–1,089` bytes across all 12 enabled combinations; `1,070` bytes / `~265` tokens default; budget cap `<= 1,100` bytes).
- **Automated validation & CI**: `scripts/validate.py` checks manifests, all 4 × 3 preset rule byte budgets (`<= 1,100` bytes), YAML frontmatter, secrets/path/UI hygiene, Node syntax + `cdp-pill.mjs` browser `vm.Script` compilation, 36-model coverage assertions, and isolated sandbox multi-harness integration tests on Linux and Windows.
