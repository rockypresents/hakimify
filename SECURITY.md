# Security Policy

## Scope & Architecture

**Hakimify** contains only local Markdown configurations, zero-dependency installation/sync scripts, and a loopback-only Antigravity Sidecar UI (`SidecarApp`).

- **Zero app binary patching**: Never modifies Antigravity's `app.asar` or executable files.
- **Zero telemetry or external network calls**: Never sends chat logs, prompts, or credentials anywhere.
- **Zero MCP tool injection**: Does not ship `mcp_config.json`, consuming 0 tool-schema tokens.
- **Non-destructive harness sync**: Wraps shared files (`GEMINI.md`, `AGENTS.md`, `SOUL.md`) in `<!-- HAKIMI_PERSONA_START -->` markers and creates a `.hakimi-bak` backup before first edit.
- **Safe CDP UI mounting**: Connects solely to local `127.0.0.1` `DevToolsActivePort` when present and cleans up injected Shadow DOM elements on disable or exit.

## Reporting a Vulnerability

Please report security issues (e.g., unsafe path handling or CDP script edge cases) privately via **GitHub Security Advisories** (**Security → Advisories → Report a vulnerability**) before public disclosure.
