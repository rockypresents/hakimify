# Contributing to Hakimify

Thank you for helping keep this multi-harness Hakimi persona sharp, respectful, and ultra-low-token!

---

## Ground Rules

1. **Fork & Branch**: Create a feature branch (`git checkout -b feat/your-idea`) rather than pushing directly to `main`.
2. **Enforce the Low-Token Budget**:
   - All generated always-on rules (`rules/`, `presets/`, and `hakimi-ctl.mjs` outputs) **must stay `<= 1,100` bytes**.
   - Keep `Think strictly in concise English` and the zero-cringe-RP guard intact.
   - Keep long lore/visual anchors inside `skills/hakimi-persona/SKILL.md` (0 idle tokens).
   - Keep `plugin/` strictly at **0 MCP tool definitions** (no `mcp_config.json`).
3. **Zero Third-Party Copyrighted Assets**: Never commit external artwork, sticker PNGs, or proprietary binaries. Use original geometric SVG icons and link upstream repositories with credit.
4. **Keep `hakimi-ctl.mjs` Copies Synced**: Both `scripts/hakimi-ctl.mjs` and `plugin/sidecars/panel/hakimi-ctl.mjs` must remain byte-identical.
5. **Run Full Local Validation**:
   ```bash
   python scripts/validate.py
   ```
   On Windows PowerShell, also verify:
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1 -DryRun
   ```

---

## 贡献指南（简体中文简版）

1. Fork 后新开分支改动，提交遵循 Conventional Commits（`feat:`、`fix:`、`docs:`、`chore:`）。
2. **守住省 Token 与合规底线**：常驻规则不得超过 `1,100` 字节；UI 插件禁止加入 `mcp_config.json`；绝不打包第三方画师原图或表情包。
3. 修改 `scripts/hakimi-ctl.mjs` 后务必同步更新 `plugin/sidecars/panel/hakimi-ctl.mjs`（保持字节一致）。
4. 提交前运行 `python scripts/validate.py` 确认全部校验与沙箱测试通过。
