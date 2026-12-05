#!/usr/bin/env bash
set -euo pipefail

PRESET="balanced"
CAT_FLAVOR="contextual"
TARGETS="auto"
NO_PLUGIN=0
UNINSTALL=0
DRY_RUN=0

usage() {
  cat <<'EOF'
Usage: install.sh [OPTIONS]

Install or uninstall Hakimify (Make ur Gemini Hakimi) across Antigravity, Gemini CLI,
OpenCode, Codex CLI, and Hermes Agent.

Options:
  --preset <off|minimal|balanced|sweet|tsundere>  Persona intensity (default: balanced)
  --cat-flavor <none|contextual|high>             Cat quirks level (default: contextual)
  --targets <auto|all|comma-list>                 Target harnesses (default: auto)
  --no-plugin                                     Skip installing Antigravity UI plugin
  --uninstall                                     Remove persona rules, skills, and UI plugin
  --dry-run                                       Show planned actions without modifying files
  -h, --help                                      Show this help message
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --preset)
      [[ $# -ge 2 ]] || { echo "Error: --preset requires a value" >&2; exit 1; }
      PRESET="$2"
      shift 2
      ;;
    --cat-flavor)
      [[ $# -ge 2 ]] || { echo "Error: --cat-flavor requires a value" >&2; exit 1; }
      CAT_FLAVOR="$2"
      shift 2
      ;;
    --targets)
      [[ $# -ge 2 ]] || { echo "Error: --targets requires a value" >&2; exit 1; }
      TARGETS="$2"
      shift 2
      ;;
    --no-plugin)
      NO_PLUGIN=1
      shift
      ;;
    --uninstall)
      UNINSTALL=1
      shift
      ;;
    --dry-run)
      DRY_RUN=1
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown argument: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
done

case "$PRESET" in
  off|minimal|balanced|sweet|tsundere) ;;
  *)
    echo "Invalid preset '$PRESET'. Must be off, minimal, balanced, sweet, or tsundere." >&2
    exit 1
    ;;
esac

case "$CAT_FLAVOR" in
  none|contextual|high) ;;
  *)
    echo "Invalid cat-flavor '$CAT_FLAVOR'. Must be none, contextual, or high." >&2
    exit 1
    ;;
esac

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
CTL_SCRIPT="${SCRIPT_DIR}/hakimi-ctl.mjs"

if [[ "$PRESET" == "balanced" || "$PRESET" == "off" ]]; then
  SRC_RULE="${REPO_ROOT}/rules/hakimi-persona.md"
else
  SRC_RULE="${REPO_ROOT}/presets/${PRESET}.md"
fi
SRC_SKILL="${REPO_ROOT}/skills/hakimi-persona/SKILL.md"
SRC_PLUGIN="${REPO_ROOT}/plugin"

CONFIG_ROOT="${HOME}/.gemini/config"
DST_RULE="${CONFIG_ROOT}/rules/hakimi-persona.md"
DST_SKILL_DIR="${CONFIG_ROOT}/skills/hakimi-persona"
DST_SKILL="${DST_SKILL_DIR}/SKILL.md"
DST_PLUGIN="${CONFIG_ROOT}/plugins/hakimify"

if [[ "$UNINSTALL" -eq 1 ]]; then
  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo "[DryRun] Would uninstall persona from targets ($TARGETS) and remove $DST_PLUGIN"
    exit 0
  fi
  if command -v node >/dev/null 2>&1 && [[ -f "$CTL_SCRIPT" ]]; then
    node "$CTL_SCRIPT" uninstall --targets "$TARGETS"
  else
    rm -rf "$DST_RULE" "$DST_SKILL_DIR"
  fi
  rm -rf "$DST_PLUGIN"
  echo "Uninstall complete."
  exit 0
fi

if [[ "$DRY_RUN" -eq 1 ]]; then
  echo "[DryRun] Preset: $PRESET | CatFlavor: $CAT_FLAVOR | Targets: $TARGETS | Install UI Plugin: $((1 - NO_PLUGIN))"
  echo "[DryRun] Would sync rule ($SRC_RULE) and skill ($SRC_SKILL)"
  if [[ "$NO_PLUGIN" -eq 0 ]]; then
    echo "[DryRun] Would install UI plugin $SRC_PLUGIN -> $DST_PLUGIN"
  fi
  exit 0
fi

mkdir -p "$DST_SKILL_DIR"
cp "$SRC_SKILL" "$DST_SKILL"

if command -v node >/dev/null 2>&1 && [[ -f "$CTL_SCRIPT" ]]; then
  node "$CTL_SCRIPT" set --intensity "$PRESET" --cat "$CAT_FLAVOR" --targets "$TARGETS"
else
  echo "[Warn] Node.js not found; installing Antigravity rule & skill only." >&2
  if [[ "$PRESET" != "off" ]]; then
    mkdir -p "$(dirname "$DST_RULE")"
    cp "$SRC_RULE" "$DST_RULE"
  fi
fi

if [[ "$NO_PLUGIN" -eq 0 ]]; then
  rm -rf "$DST_PLUGIN"
  mkdir -p "$(dirname "$DST_PLUGIN")"
  cp -R "$SRC_PLUGIN" "$DST_PLUGIN"
  echo "[OK] Installed UI Plugin: $DST_PLUGIN"
fi

echo "[OK] Installed Hakimify (preset: $PRESET)"
echo "     Open Antigravity -> Customizations -> Installed -> enable 'Hakimify'."
