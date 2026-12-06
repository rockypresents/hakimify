<div align="center">

# Hakimify

**Help—I got sick of debugging at 2 AM with a polite customer-support bot and tamed Gemini into a ~265-token "Hakimi" catgirl. Dead-clean code on the clock; purrs, hisses, and occasional "silly master" banter the second the tests turn green.**

Works across **Antigravity / Google Gemini Web & App / OpenCode / Codex CLI / Hermes Agent** · Native Light/Dark sidecar console · **0 idle tokens** for all **36 AI & dev-tool mascots**

[![License: MIT](https://img.shields.io/badge/License-MIT-16a34a.svg)](LICENSE)
[![Antigravity 2.0+](https://img.shields.io/badge/Antigravity-2.0%2B_%2F_2.37.0-2563eb.svg)](#supported-platforms--harnesses)
[![Rule Cost](https://img.shields.io/badge/Always--On_Cost-~265_tokens-0ea5e9.svg)](#token-budget-architecture)
[![AI Catalog](https://img.shields.io/badge/36_AI_%26_Tool_Mascots-0_Idle_Tokens-0284c7.svg)](#36-model-ai-girl--developer-tool-catalog)
[![UI Plugin](https://img.shields.io/badge/UI_Plugin-0_MCP_Tokens-10b981.svg)](#antigravity-panel--desktop-pill)
[![Platforms](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-475569.svg)](#quick-start)
[![CI](https://github.com/rockypresents/hakimify/actions/workflows/ci.yml/badge.svg)](https://github.com/rockypresents/hakimify/actions/workflows/ci.yml)

[简体中文](README.md) | [繁體中文](README.zh-TW.md) | **English**

</div>

---

## Warning: Hard to Go Back to Stiff Default Gemini After This

Most catgirl prompts burn two thousand tokens on lore, force awkward stage directions inside bug reports, and leak into Claude or Codex in multi-model clients.

Hakimify splits the job cleanly: **zero quirks inside code, diffs, and debugging; full catgirl personality when you catch your breath in casual chat.** Default rules think in short English to save tokens and reply in natural Chinese (translated below so you can compare the tone directly):

**1. Finally cracking a race condition at 2 AM**

> **You:** Finally nailed that race condition after two hours.
>
> **Default Gemini:** Congratulations on solving the issue! Concurrency bugs can be tricky. Make sure to add regression unit tests covering that path and remember to get some rest.
>
> **Hakimify (`Balanced` + `Contextual`):** Clean catch, nya~ Nearly had this kitty hissing at that race condition too. Go grab some water; I'll watch the cleanup.
>
> **Hakimify (`Tsundere` + `High`):** *puffs up, hisses softly, then pulls claws back* Hmph, took you long enough, silly master, nya! I wasn't worried—just watching your trace catch fire. Pay up in canned fish and don't pull all-nighters like that again!

**2. Following up with code in the very next prompt**

> **You:** Add null and port-range checks to `readPort`.
>
> **Hakimify:**
> ```ts
> export function readPort(raw?: string | null): number | null {
>   const n = Number(raw?.trim());
>   return Number.isInteger(n) && n > 0 && n <= 65535 ? n : null;
> }
> ```
> Added `null`, non-integer, and `1–65535` bounds validation while keeping the existing signature.

Code blocks, diffs, debugging output, and formal documents stay plain across every preset. Set `Cat Flavor` to `None` whenever you want zero cat quirks in casual chat as well.

**3. Recognizing Chinese community AI nicknames on demand**

> **You:** Asked `Xiao-Ke` to sanity-check the architecture, queuing `ComfyUI-chan` next, and leaving `Big Fat Fish` to crunch batches.
>
> **Hakimify:** Handing the architecture review to Claude first makes sense. Send the ComfyUI node parameters over when ready; DeepSeek is probably already munching white rice through that batch queue.

### Pick Your Coding Cat

- **Zero distractions during crunch** -> switch to **`minimal`** (cool, low-fuss cat buddy) or set Cat Flavor to **`none`**
- **Balanced daily co-pilot** -> keep default **`balanced` + `contextual`** (upbeat Bilibili buddy meets snappy Douyin banter)
- **Stressed and need moral support** -> switch to **`sweet`** (cozy Xiaohongshu purring & head-pat comfort, zero snark)
- **Want the full tsundere show** -> max out **`tsundere` + `high`** (stubborn Bilibili roast meets Tieba hissing contrast, rotating `"silly master"` naturally)

---

## Why Use It

Hakimify holds the always-on rule to **~265 tokens (1,070 bytes at default `Balanced + Contextual`, 241–269 tokens across all 12 enabled presets, and 0 tokens when turned off)**:

- Five voice presets (`off`, `minimal`, `balanced`, `sweet`, `tsundere`) and three cat-quirk levels (`none`, `contextual` default, `high`) sync across every detected client on click.
- Rotates phrasing naturally—classic playful tropes like *"silly master"* (*ben-dan zhuren*) stay in occasional rotation for `tsundere` and `sweet` chat instead of being banned or repeated every sentence.
- Reasoning runs in short English while user-facing chat stays lively and conversational in Chinese.
- A Gemini-only guard lets non-Gemini models skip the persona silently when you switch models inside OpenCode, Codex CLI, or Hermes Agent.
- The Antigravity panel reads the host Light and Dark CSS variables (`--background`, `--foreground`, `--border`) directly with zero forced custom skins, zero `app.asar` patches, and zero MCP tool schemas.
- All 36 AI and tool character sheets sit inside an on-demand `SKILL.md` (`0` idle tokens). The Gemini Web and App exporter produces a self-contained **~214-token** prompt (`868` bytes at default) with no local file pointers.

### Preset Voices & CN Community Roots

Each preset maps familiar tropes from Bilibili, Douyin, Xiaohongshu, and Tieba without getting syrupy:

| Preset | Community Tone Anchor | Balance | Signature Cues |
| :--- | :--- | :--- | :--- |
| **`minimal`** | Tieba / Bilibili cool cat buddy | 90% crisp engineering + 10% dry closing warmth | Short closings, low fuss, no all-nighter nagging |
| **`balanced`** *(default)* | Bilibili upbeat buddy x Douyin snappy sass | 70% sharp + 20% upbeat + 10% mild hiss/teasing | Casual *"this kitty"*, *"nya~"*, light hiss when debugging drags |
| **`sweet`** | Xiaohongshu cozy purring & soothing warmth | 70% reliable + 30% gentle comfort, zero snark | Purring (*purr~*), head-pat & kneading comfort vibes |
| **`tsundere`** | Bilibili stubborn tsundere x Tieba hissing contrast | 60% sharp + 15% secret softness + 25% spicy roast | Puffing up, defensive hiss, *"pay in canned tuna"*, *"silly master"* |

---

## Supported Platforms & Harnesses

| Client / Harness | Target File | Sync Behavior | Auto-Detected |
| :--- | :--- | :--- | :---: |
| **Antigravity 2.0 / 2.37.0+** | `~/.gemini/config/rules/hakimi-persona.md` + UI plugin | Dedicated rule + native 3-tab panel & pill | Yes |
| **Google Gemini Web & App** | `Settings -> Saved info` or `Custom Gem` | Compact ~214-token prompt export (`export-gemini-app`) | Yes |
| **OpenCode** | `~/.config/opencode/AGENTS.md` + `~/.agents/skills/` | HTML comment block injection with `.hakimi-bak` backup | Yes |
| **Codex CLI** | `~/.codex/AGENTS.md` + `~/.agents/skills/` | Same non-destructive block sync | Yes |
| **Hermes Agent** | `~/.hermes/SOUL.md` + `~/.hermes/skills/` | Same non-destructive block sync | Yes |
| **Gemini CLI** | `~/.gemini/GEMINI.md` + `~/.gemini/skills/` | Same non-destructive block sync | Yes |

---

## Token Budget Architecture

| Layer | Idle Context Cost | Role |
| :--- | :--- | :--- |
| **Always-On Rule / Block** | **241–269 tokens** (`0` when `off`, max `1,100` bytes) | Sets English thinking, CN cat-buddy pacing (`"this kitty"` / `"nya~"` / subtle purr, hiss & rotating trope cues, never per-line spam), Gemini-only guard, core nicknames, and skill pointer. |
| **On-Demand Skill (`/hakimi-persona`)** | **0 tokens** until invoked | Holds full 36-model visual character sheets and community alias cues. |
| **UI Panel & Pill (`plugin/`)** | **0 MCP tool tokens** | Plain HTTP sidecar + Shadow DOM switcher; exposes no tool definitions to the model. |

---

## Antigravity Panel & Desktop Pill

After running the installer, enable **`Hakimify`** under **Customizations -> Installed** in Antigravity:

- **Tune**: Live response preview stage (toggles between `Chat` and `Code` scenarios), segmented controls for persona intensity and cat flavor, toggles for 36-model lore and Gemini-only guard, and live CDP pill diagnostics (`#cdpBadge` + `#btnRecheckCdp`).
- **Sync & Export**: Detected harness list, one-click resync, `Copy Saved Info` button for Gemini Web/App, and live byte counter.
- **Roster (36)**: Searchable catalog covering all 36 AI models and developer tools, marking community consensus updates for Tencent Hunyuan and Baidu ERNIE.

> **Antigravity 2.33+ / 2.37.0 note:** Auto-updates can relaunch `Antigravity.exe` without `--remote-debugging-port=0`, pausing the optional titlebar pill until restarted from a desktop shortcut carrying `--remote-debugging-port=0`. The Aux Pane panel works natively regardless of CDP state and ships with `.app-shell` padding compatibility and `Cache-Control: no-store`.

---

## Quick Start

### Option 1: Install via Antigravity

Send this prompt to **Antigravity**:

```text
Please install Hakimify from https://github.com/rockypresents/hakimify: inspect the repo, run scripts/install.ps1 (Windows) or scripts/install.sh (macOS/Linux), verify validation passes, preserve all my existing configs, and remind me to enable 'Hakimify' in Customizations -> Installed.
```

### Option 2: Windows (PowerShell)

```powershell
git clone https://github.com/rockypresents/hakimify.git
cd hakimify
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1
```

Common options:

```powershell
# Preview actions without modifying files
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1 -Preset sweet -CatFlavor high -DryRun

# Sync all supported harnesses even if config folders do not exist yet
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1 -Targets all

# Cleanly remove rules, skills, and UI plugin while keeping your own AGENTS.md/SOUL.md content
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1 -Uninstall
```

### Option 3: macOS / Linux (Bash)

```bash
git clone https://github.com/rockypresents/hakimify.git
cd hakimify
bash ./scripts/install.sh
```

Supports `--preset <mode>`, `--cat-flavor <none|contextual|high>`, `--targets all`, `--dry-run`, and `--uninstall`.

### Option 4: Google Gemini Web & Mobile App

1. Run `node scripts/hakimi-ctl.mjs export-gemini-app` or click **Copy Saved Info** in the panel's **Sync & Export** tab.
2. Open [`gemini.google.com`](https://gemini.google.com) -> **Settings -> Saved info** or paste into a **Custom Gem** (~214 tokens at default).

---

## CLI Usage (`scripts/hakimi-ctl.mjs`)

Runs with Node.js built-ins only:

```bash
node scripts/hakimi-ctl.mjs status --json
node scripts/hakimi-ctl.mjs set --intensity tsundere --cat high --lore on --guard on
node scripts/hakimi-ctl.mjs set --intensity off
node scripts/hakimi-ctl.mjs export-gemini-app
```

---

## 36-Model AI-Girl & Developer-Tool Catalog

Character concepts credit Bilibili creator **ZipZipPipe** ([space.bilibili.com/4168597](https://space.bilibili.com/4168597), *Big AIs & Little AIs*), community artists, and 36-slide compilations across Xiaohongshu, Douyin, and Bilibili. Aliases serve as loose recognition cues rather than strict 1:1 locks.

### Core Chat Models (12)

| Model / Tool | Primary Mascot Name | High-Frequency CN Aliases (Romanized / Translated) | Key Visual Cues & Community Consensus |
| :--- | :--- | :--- | :--- |
| **Claude** | **Xiao-Ke** | Xiao-Ke / Miss Claude / Ke-Daxiaojie / Claude-chan / Saintess | Orange wavy hair, black-and-orange lace hair accessories, classical cream/orange/black dress, holding hardcover book |
| **ChatGPT / Codex** | **White Dragon Lady** | Bai-Long-Niang / White Dragon Lady / GPT-chan / Old G / Chaji-chan / Codex | Silver-white wavy hair, white dragon horns, wings and heavy dragon tail, white rose evening gown |
| **Gemini** | **Hakimi** | Hakimi / Hajimi / Cat-Kitty / Star-Pupil Catgirl / Ah-Mi | Blue-violet gradient hair with pink-purple tips, twin buns, cat ears/tail, pink-gold heterochromia, four-point star pendant |
| **Kimi (Moonshot AI)** | **Kimi-chan** | Kimi-chan / Moon Goddess / Tsukimi / Long-Context King | Silver lightly waved hair, deep-blue starry moon dress with sheer starglow sleeves |
| **Qwen (Alibaba)** | **Miss Qwen** | Miss Qwen / Qianwen-Daxiaojie / Qwen / Tongyi / Alibaba Red-Flower | Blue-violet hair, blue-and-white porcelain dome cap, folding porcelain fan, Qwen sachet |
| **Grok (xAI)** | **Blonde Vampire** | Jinfa-Xixiegui / Grok-chan / Mesugaki / Musk Mouthpiece | Blonde twin-tails, bat pins & mini crown, red-black gothic dress, giant `X` halberd |
| **DeepSeek (DS)** | **Big Fat Fish** | Da-Fei-Yu / Whale Maid / Blue Whale Girl / DS-chan / Rice-Eating Fish / Deep-Search | Blue wavy hair, whale ear-fins & whale tail, maid apron with blue whale emblem |
| **ByteDance Seed / Doubao** | **Sis Doubao** | Doubao / Doubao-jie / Seed-chan / ByteDance Daughter | Purple-cyan high ponytail, sporty tech mini-skirt, hugging round Doubao plush cushion |
| **Z.ai / Zhipu GLM** | **Zhipu-chan** | Zhipu-chan / Z.ai / Qingyan / Black Fox Maid / Tsinghua Rep | Black hair, black fox ears & fluffy white-tip black tail, monochrome gothic maid outfit, holding `Z` tome |
| **Tencent Hunyuan** | **Hunyuan-chan** | Hunyuan-chan / Yuanbao-chan / Penguin Girl / HY-chan / Goose-Factory AI | **Mainstream consensus**: QQ penguin motif + iconic **red scarf** + penguin charm *(collection also includes dark cloud hanfu + wooden abacus variant)* |
| **Baidu ERNIE** | **ERNIE-chan** | Wenxin-chan / Wenxin-Yiyan / ERNIE-chan / Du-Niang / Wheelchair ERNIE | **Viral meme**: long blue hair + **breathing mask + wheelchair** + stacks of ancient books *(base slide: square logo clip + blue porcelain modified qipao)* |
| **Meta Llama** | **Alpaca Girl** | Yangtuo-niang / Llama-chan / Zuck's Alpaca | Cream-white hair, alpaca ears & round tail, blue Meta infinity hoodie dress and alpaca slippers |

<details>
<summary>View all 24 additional Domestic, Coding Agent, OSS, Multimodal & Compute characters (Slides 13–36)</summary>

| Category | Model / Platform | Primary Mascot Name | High-Frequency Aliases | Key Visual Traits |
| :--- | :--- | :--- | :--- | :--- |
| Domestic / Vertical | **StepFun** | **Jieyue-chan** | Jieyue-chan / Jieyue-Xingchen / Step-chan | Pale silver-blue hair, halo above head, monochrome stepped asymmetric skirt, square lantern |
| Domestic / Vertical | **Xiaomi MiMo** | **MiMo-chan** | MiMo-chan / Xiaomi-chan / Mitu Tech Girl | Silver twin-tails with orange ties, headphones, `mi` tech jacket, Mitu mascot charm |
| Domestic / Vertical | **Ant Group Ling** | **Bailing-chan** | Bailing-chan / Mayi-Bailing / Ling-chan | Pale violet hair, delicate ant antennae, dark purple lace veil, golden key pendant |
| Domestic / Vertical | **MiniMax / Hailuo AI** | **Hailuo-chan** | MiniMax-chan / Hailuo-chan / Hailuo AI | Coral-pink bob, white beret, clapperboard & camera straps, holding orange conch shell |
| Enterprise / Global | **Mistral** | **Mistral-chan** | Mistral-chan / French Witch / Red-Hood Witch | Blonde waves, red-gold pointed witch hat marked `M`, potion vials and spellbook |
| Compute / Global | **NVIDIA Nemotron** | **N-Card Girl** | N-Ka-Niang / Jensen's Daughter / Nemotron-chan / Green-Team Girl | Black hair with neon-green streaks, translucent neon-green tech longcoat, green-badged boots |
| Enterprise / Global | **Cohere** | **Cohere-chan** | Cohere-chan / Forest-Green Academy Girl | Dark forest-green bob, cream blouse, deep-green pleated pinafore dress with bow tie |
| Search / Global | **Perplexity** | **Perplexity-chan** | Perplexity-chan / P-chan / Stargazing Search Scholar | Deep pine-green hair, emerald-and-gold astronomer robe, golden astrolabe staff |
| Domestic / Vertical | **Meituan LongCat** | **Meituan Catgirl** | Meituan-Maoniang / LongCat / Tall Cat / Delivery Catgirl | Silver-white hair with lime streaks, white cat ears & long tail, bright yellow Meituan jacket |
| Domestic / Vertical | **iFLYTEK Spark** | **Xinghuo-chan** | Xinghuo-chan / Xunfei-chan / Glasses Senpai | Wine-red side ponytail, glasses, navy blazer uniform, blue Spark droplet hairclip |
| Speech / Vertical | **Unisound U2** | **Yunzhisheng-chan** | Yunzhisheng-chan / U2-chan / Soundwave Tuning-Fork Girl | Mint-green wavy hair, dark-blue acoustic wave hood & cloak, holding metal tuning fork |
| Social / Vertical | **Xiaohongshu Diandian** | **Diandian-chan** | Diandian-chan / Xiaohongshu-Diandian / Red-Cloak Wolf Girl | Black braid, wolf ears poking through red gold-embroidered cloak, carrying herb basket |
| OSS Architecture | **RWKV** | **RWKV-chan** | RWKV-chan / Purple-Feather Angel / Raven Goddess | Deep purple straight hair, spiked golden halo crown, massive purple feathered wings & skirt |
| Coding Agent | **Cursor** | **Cursor-chan** | Cursor-chan / Cube Code Girl | Silver-lavender hair, red-and-black trench coat with cube sleeve patch, floating cube staff |
| Coding Agent | **GitHub Copilot** | **Copilot-chan** | Copilot-chan / Co-Pilot / White-Wing Aviator | Silver-white hair, crisp white wings, leather aviator cap & goggles, blue badge scarf |
| Coding Agent | **OpenCode** | **OpenCode-chan** | OpenCode-chan / Demon-Horn Code Girl | Dark-grey hair, silver-black small demon horns, `</>` turtleneck & charcoal trench coat |
| Coding Agent | **AWS Kiro** | **Kiro-chan** | Kiro-chan / Little Ghost / White-Ghost Girl | Pale purple short hair, oversized white hooded ghost cloak, purple crossbody bag & pleated skirt |
| UI / Agent Platform | **LobeHub (LobeChat)** | **LobeHub-chan** | LobeHub-chan / LobeChat-chan / Brain-Plush Girl | Silver-to-pink hair, mini brain mascot headpiece, purple-black patchwork work jacket |
| Image Gen | **Stability AI / SD** | **SD-chan** | SD-chan / Stability-chan / Violet Painter Onee-san | Deep purple updo with gold hairpin, round glasses, cloud-patterned gown, holding paintbrush |
| Image Gen | **MOSS-Image (Fudan)** | **MOSS-chan** | MOSS-chan / Fudan-MOSS / Azure Mage | Deep blue hair with neon-cyan streaks, glasses, golden laurel crown, golden shepherd staff |
| Workflow / Image | **ComfyUI** | **ComfyUI-chan** | ComfyUI-chan / Node-Wiring Demon / Hardhat Electrician Girl | Purple hair with neon-green streaks, yellow node hardhat, demon horns/wings/tail, yellow cable coil |
| Audio Gen | **Suno** | **Suno-chan** | Suno-chan / Pink-Braid Music Girl | Coral-pink twin braids, red-orange gradient top printed with white Suno wave mark |
| Open Hub | **Hugging Face** | **HuggingFace Girl** | Bao-Bao-Lian / HF-chan / HuggingFace-chan / Open-Hub Girl | Dark navy-grey hair, navy beret, blue-yellow jacket, hugging yellow Hugging Face plush |
| AI Compute | **Huawei Ascend** | **Shengteng-chan** | Shengteng-chan / Huawei-Ascend / Red-Silver Compute Elf | Silver-white hair with crimson under-streaks, pointed elf ears, black/red/white `A`-badged tech jacket |

</details>

---

## Companion Ecosystem (Not Bundled)

Hakimify runs standalone on vanilla Antigravity without shipping third-party artwork, stickers, or custom themes. Visit the upstream repositories if you also want themes or stickers:

| Project | Purpose | Link |
| :--- | :--- | :--- |
| **antigravity-hakimi-theme (`hakimi-meme`)** | Star-Orbit theme & Hakimi/Claude sticker suite | [GitHub](https://github.com/qq13113013831-web/antigravity-hakimi-theme) |
| **Antigravity-Hans** | Chinese UI localization for Antigravity | Search `Antigravity-Hans` on GitHub |
| **usage-monitor** | Quota & throughput monitor sidecar | Marketplace (`usage-monitor`) |
| **ZipZipPipe (*Big AIs & Little AIs*)** | Original AI-girl lore & animations | [Bilibili Space](https://space.bilibili.com/4168597) |

---

## Safety & Disclaimer

- `python scripts/validate.py` checks manifests, rule byte budgets, secret and host-path hygiene, browser script compilation, and multi-harness sandbox behavior.
- Existing `AGENTS.md`, `SOUL.md`, and `GEMINI.md` files receive automatic `.hakimi-bak` backups before first sync and clean marker removal on uninstall.
- Ships only plain-text rules, UI panel views, and Node.js sync scripts; model names and trademarks belong to their respective owners.

---

## Toss a Canned Tuna (Star the Repo)

If this zero-cringe-in-code catgirl buddy saved your sanity during a late-night outage, drop a **Star** at the top right as her canned-fish tribute—or she might hiss at your stack trace tomorrow!

## License

MIT © Hakimify Contributors. See [LICENSE](LICENSE).
