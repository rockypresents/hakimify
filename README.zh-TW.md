<div align="center">

# Hakimify

**救命！天天熬夜修 Bug 快禿頭了，一氣之下把高冷 Gemini 調教成賽博貓娘……結果寫程式碼零廢話，修完 Bug 居然開始對我哈氣呼嚕？！**

只佔 **~265 Token** · 寫扣絕對不犯病 · 收工才露貓耳朵 · 平時 **0 Token** 認全 **36 款 AI 娘**

支援 **Antigravity / Google Gemini 網頁版 & App / OpenCode / Codex CLI / Hermes Agent** · 內建原生亮/暗色控制面板

[![License: MIT](https://img.shields.io/badge/License-MIT-16a34a.svg)](LICENSE)
[![Antigravity 2.0+](https://img.shields.io/badge/Antigravity-2.0%2B_%2F_2.37.0-2563eb.svg)](#多端相容)
[![常駐開銷](https://img.shields.io/badge/常駐規則-~265_tokens-0ea5e9.svg)](#為什麼不燒-token)
[![36圖鑑](https://img.shields.io/badge/36款AI圖鑑-平時0_Token-0284c7.svg)](#36-款-ai-娘與開發工具圖鑑)
[![UI 外掛](https://img.shields.io/badge/UI外掛-0_MCP_Token-10b981.svg)](#antigravity-控制面板與桌面膠囊)
[![支援平台](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-475569.svg)](#安裝與使用)
[![CI](https://github.com/rockypresents/hakimify/actions/workflows/ci.yml/badge.svg)](https://github.com/rockypresents/hakimify/actions/workflows/ci.yml)

[简体中文](README.md) | **繁體中文** | [English](README.en.md)

</div>

---

## 警告：裝完後你可能再也回不去原生冷冰冰的 AI 了

工程師誰懂啊？天天半夜兩三點追併發 Bug，原生大模型不是在提醒「建議補充單元測試」，就是客客氣氣叮囑「注意休息」，比客服工單還冷。但網路上隨便抄來的貓娘 Prompt 動輒兩千字狂燒 Token，寫個函式都要 *搖尾巴蹭過來*，切去 Claude 還會串場亂叫主人。

Hakimify 專治這個：**程式碼區塊絕不摻任何口癖，修完 Bug 喘口氣才把貓放出來！** 融合 B站、抖音、小紅書、貼吧的社群貓系語感，「本喵」「呼嚕」「哈氣」「笨蛋主人」輪流登場絕不重複洗版，濃度拉滿也絕不污染任何一行程式碼：

**1. 凌晨兩點終於把卡了兩小時的併發 Bug 修通了**

> **你：** 折騰兩小時，那個併發競態終於修掉了。
>
> **原生 Gemini（客服味滿滿）：** 恭喜你解決了這個問題。併發程式設計中的競態條件通常較為隱蔽，建議補充單元測試覆蓋該路徑，也別忘了注意休息。
>
> **Hakimify（預設 `均衡` + `看場合`）：** 終於熬出頭了喵~ 剛才這波併發看得本喵差點哈氣，CPU 都快冒煙了。快去喝口水歇會兒，收尾本喵幫你盯著。
>
> **Hakimify（拉滿 `傲嬌` + `高濃`）：** *炸毛哈了一口氣又慢慢收回爪子* 哼，笨蛋主人總算熬出頭啦喵！才不是擔心你，只是怕你的堆疊把桌子燒穿罷了。記得拿小魚乾罐頭來換——下不為例喵嗚！

**2. 下一秒切回正經寫扣（同一套規則，免關開關）**

> **你：** 幫 `readPort` 補上 `null` 與有效埠號驗證。
>
> **Hakimify：**
> ```ts
> export function readPort(raw?: string | null): number | null {
>   const n = Number(raw?.trim());
>   return Number.isInteger(n) && n > 0 && n <= 65535 ? n : null;
> }
> ```
> 已補上 `null`、非整數與 `1–65535` 埠號邊界判斷，原呼叫簽章不變。

不管貓味開多高，寫扣、看 Diff 與產出正式文件都乾乾淨淨說人話，不夾帶口癖與動作。只有日常閒聊或收工喘口氣時，本喵才會順嘴「喵」一聲；想徹底關掉也只要把貓味切成 `無`。

**3. 聊到 AI 圈友鄰，36 款暱稱順手接梗（平時 0 閒置 Token）**

> **你：** 剛讓克大小姐看完架構，待會兒拿 ComfyUI 娘跑圖，大肥魚也掛著跑那批推論。
>
> **Hakimify：** 架構先讓小克把把關挺穩的。ComfyUI 那套節點參數配好直接丟給本喵，至於大肥魚嘛，多半這會兒又端著大白飯慢悠悠啃完那批推論了。

### 今天想領養哪隻貓？滑桿一拉全端同步

- **加班只想安靜寫程式碼** → 切 **`極簡`**（貼吧/B站高冷貓搭檔）或把貓味設成 **`無`**
- **日常開發兼顧一點陪伴感** → 留預設 **`均衡` + `看場合`**（B站元氣搭檔 × 抖音輕網感）
- **被需求折磨急需順毛安慰** → 切 **`甜系`**（小紅書治癒呼嚕貓，呼嚕踩奶零頂嘴）
- **就愛看牠嘴硬炸毛** → 拉滿 **`傲嬌` + `高濃`**（B站嘴硬 × 貼吧哈氣反差，偶爾喊你笨蛋主人）

---

## 核心特色

Hakimify 把預設常駐上下文壓縮到 **~265 Token（1,070 位元組）**，全部 12 檔啟用組合都落在 `241–269` Token 之間，關閉後直接歸零：

- **5 檔語氣 × 3 檔貓味**：語氣支援 `關閉 / 極簡 / 均衡 / 甜系 / 傲嬌`，貓味支援 `無 / 看場合（預設）/ 高濃`（依語境點綴「本喵 / 喵~」「呼嚕 / 哈氣 / 踩奶」與短動作）。面板或 CLI 調整任意一項，所有偵測到的客戶端同步生效。
- **交替輪換不洗版**：保留「主人」「笨蛋主人」「本喵」「喵~」等經典貓娘梗，閒聊時與「你」交替上陣不每句重複；程式碼、Diff 與除錯輸出始終保持俐落純淨。
- **內部採英文思考**：Rules 約定模型在推理階段使用簡潔英文，對外回覆自然華語，省下思考階段冗餘 Token 並壓低翻譯腔。
- **僅在 Gemini 模型生效**：啟用防護欄後，於 OpenCode、Codex CLI 或 Hermes Agent 切換到 Claude、GPT 等模型時自動靜默略過。
- **原生適配亮/暗色 Antigravity 介面**：不改寫 `app.asar`，也不綁死特定佈景主題；面板與懸浮膠囊跟隨宿主亮暗 CSS 變數自動切換，零 MCP 工具定義開銷。
- **按需載入 36 款 AI 娘與工具圖鑑**：平時 `0` 閒置開銷，聊到 MiMo、Cursor、OpenCode、Kiro、ComfyUI、Suno、抱抱臉、昇騰，或混元「QQ 企鵝 + 紅圍巾」、文心「呼吸面罩 + 輪椅」等社群共識梗時才按需讀取 `SKILL.md`。Gemini 網頁版/App 匯出另走精簡路徑，預設僅 **~214 Token（868 位元組）**。

### 四大社群語感與檔位分工

| 檔位 | 社群語感來源 | 比例分配 | 常見氣氛詞 |
| :--- | :--- | :--- | :--- |
| **`minimal`（極簡）** | 貼吧 / B站「高冷貓搭檔」 | 90% 高效工程 + 10% 慵懶貓系收尾 | 搞定 / 交給我 / 少熬夜 |
| **`balanced`（均衡 · 預設）** | B站元氣搭檔 × 抖音輕網感 | 70% 俐落 + 20% 元氣 + 10% 輕度哈氣吐槽 | 搞定啦 / 差點哈氣 / CPU冒煙了 / 歇會兒 |
| **`sweet`（甜系）** | 小紅書「治癒呼嚕貓」 | 70% 靠譜俐落 + 30% 溫柔順毛陪伴（零頂嘴） | 辛苦啦 / 好耶 / 給你順毛 / 貼貼 |
| **`tsundere`（傲嬌）** | B站二次元嘴硬 × 貼吧哈氣反差 | 60% 俐落 + 15% 隱性心軟 + 25% 炸毛毒舌 | 哼，下不為例 / 才不是關心你 / 別逼我哈氣 / 拿罐頭換 |

---

## 多端相容

| 工具 / 客戶端 | 寫入位置 | 同步方式 | 自動偵測 |
| :--- | :--- | :--- | :---: |
| **Antigravity 2.0 / 2.37.0+** | `~/.gemini/config/rules/hakimi-persona.md` + UI 外掛 | 獨立規則檔 + 原生控制面板與膠囊 | ✅ |
| **Google Gemini 網頁版 & App** | **設定 → Saved info（已儲存的資訊）** / **Custom Gem** | 一鍵複製約 214 Token 核心提示詞 | ✅ |
| **OpenCode** | `~/.config/opencode/AGENTS.md` + `~/.agents/skills/` | HTML 註解區塊注入，自動備份原檔為 `.hakimi-bak` | ✅ |
| **Codex CLI** | `~/.codex/AGENTS.md` + `~/.agents/skills/` | 同上，保留原有設定 | ✅ |
| **Hermes Agent** | `~/.hermes/SOUL.md` + `~/.hermes/skills/` | 同上，保留原有 SOUL 設定 | ✅ |
| **Gemini CLI** | `~/.gemini/GEMINI.md` + `~/.gemini/skills/` | 同上 | ✅ |

---

## 為什麼不燒 Token

| 層級 | 平時上下文開銷 | 負責範圍 |
| :--- | :--- | :--- |
| **常駐精簡 Rule / 標記區塊** | **241–269 Token**（關閉時 **0**，上限 1,100 位元組） | 英文思考約束、社群語感檔位與貓味開關（`本喵`/`喵~`/`呼嚕`/`哈氣`，經典梗交替不洗版）、僅 Gemini 防護、核心高頻別名與按需索引。 |
| **按需 Skill (`/hakimi-persona`)** | **平時 0 Token**（提及具體角色時讀取） | 收錄 36 款主流模型與開發工具的三視圖視覺特徵與別名對照。 |
| **控制面板與膠囊 (`plugin/`)** | **0 MCP 工具 Token** | 僅走 Sidecar HTTP UI 與本地狀態檔同步，不向模型註冊多餘 Tool Schema。 |

---

## Antigravity 控制面板與桌面膠囊

執行安裝腳本後，在 Antigravity 左側 **自訂（Customizations）→ 已安裝（Installed）** 開啟 **`Hakimify`**：

- **調教頁**：頂部附帶**即時效果試聽台**（可切換「閒聊場景 / 扣碼場景」預覽不同語氣與貓味），下方提供 5 檔人格強度與 3 檔貓味分段切換，以及 36 圖鑑、模型防護、膠囊開關與 CDP 狀態重檢。
- **同步與匯出頁**：檢視偵測到的工具並一鍵重同步、複製 Google Gemini 網頁版/App `Saved Info`、即時核對常駐規則位元組數。
- **圖鑑頁（36 款）**：依名稱、別名或視覺特徵搜尋篩選全套二創角色，並標註騰訊混元與百度文心的社群共識修正。

> **Antigravity 2.33+ / 2.37.0 自動更新說明：** 用戶端自動更新重啟時若未帶入 `--remote-debugging-port=0`，頂欄膠囊會顯示「等待除錯埠」。關閉後由帶有該參數的桌面捷徑重開即可恢復掛載；右側控制面板隨時可用，已相容新版 `sidecar_sdk` `.app-shell` 容器與 `Cache-Control: no-store`。

---

## 安裝與使用

### 方式一：直接交給 Antigravity 自動安裝

將下面這段話貼給 Antigravity：

```text
請幫我安裝 Hakimify（https://github.com/rockypresents/hakimify）：檢查倉庫後執行 scripts/install.ps1（Windows）或 scripts/install.sh（macOS/Linux），通過驗證腳本並保留我原本的配置，最後提醒我前往 Customizations -> Installed 開啟 Hakimify 外掛。
```

### 方式二：Windows（PowerShell）

```powershell
git clone https://github.com/rockypresents/hakimify.git
cd hakimify
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1
```

常用參數：

```powershell
# 預演流程，預覽將更動的檔案（不寫入磁碟）
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1 -Preset sweet -CatFlavor high -DryRun

# 強制同步所有支援的客戶端（即使設定資料夾尚未建立）
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1 -Targets all

# 乾淨移除（AGENTS.md / SOUL.md 內原有內容保持不動）
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1 -Uninstall
```

### 方式三：macOS / Linux（Bash）

```bash
git clone https://github.com/rockypresents/hakimify.git
cd hakimify
bash ./scripts/install.sh
```

同樣支援 `--preset <mode>`、`--cat-flavor <none|contextual|high>`、`--targets all`、`--dry-run` 與 `--uninstall`。

### 方式四：Google Gemini 網頁版與手機 App

1. 執行 `node scripts/hakimi-ctl.mjs export-gemini-app`，或在面板「同步與匯出」頁點擊 **複製 Saved Info**。
2. 開啟 [`gemini.google.com`](https://gemini.google.com) → **設定 → 已儲存的資訊（Saved info）**，或貼進 Custom Gem 系統指令（預設約 214 Token）。

---

## 命令列管理 (`scripts/hakimi-ctl.mjs`)

零第三方依賴，Node.js 直接執行：

```bash
node scripts/hakimi-ctl.mjs status --json
node scripts/hakimi-ctl.mjs set --intensity tsundere --cat high --lore on --guard on
node scripts/hakimi-ctl.mjs set --intensity off
node scripts/hakimi-ctl.mjs export-gemini-app
```

---

## 36 款 AI 娘與開發工具圖鑑

設定主要致敬 B 站創作者 **ZipZipPipe（[個人空間](https://space.bilibili.com/4168597)）**《大AI和小AI們》、社群繪師共創，以及抖音《主流Ai二創形象合集》36 頁三視圖與留言區考據。下列別名僅作為寬鬆辨識線索，依對話習慣自然承接：

### 核心對話大模型（12 款）

| 模型 / 工具 | 主力稱呼 | 高頻別名（小紅書 / 抖音 / B站） | 視覺錨點與社群共識 |
| :--- | :--- | :--- | :--- |
| **Claude** | **小克** | 小克 / 克大小姐 / 克勞德 / Claude娘 / 聖女 | 橘髮長捲髮、黑橘蕾絲髮飾、米白黑橘古典長裙、手捧厚書 |
| **ChatGPT / Codex** | **白龍娘** | 白龍娘 / 白色龍娘 / GPT娘 / 老G / 茶幾娘 / Codex | 銀白長捲髮、白龍角、白色龍翼與粗龍尾、白色玫瑰禮服長裙 |
| **Gemini** | **哈基米** | 哈基米 / 哈吉米 / 貓貓 / 星瞳貓娘 / 阿米 | 藍紫漸層長髮配粉紫髮尾、雙側丸子頭、貓耳貓尾、粉金異色瞳、四芒星墜飾 |
| **Kimi (月之暗面)** | **Kimi娘** | Kimi娘 / 月神 / 月見 / 長文本大王 | 銀白微捲長髮、深藍星月圖案長禮服裙配星光披袖 |
| **Qwen (通義千問)** | **千問大小姐** | 千問大小姐 / 千問 / 通義 / 阿里小紅花 | 藍紫長髮、青花圓頂小帽、青花摺扇與千問錦囊 |
| **Grok (xAI)** | **金髮吸血鬼** | 金髮吸血鬼 / Grok娘 / 雌小鬼 / 馬斯克嘴替 | 金髮雙馬尾、蝙蝠髮飾與皇冠、紅黑哥德裙、巨大 `X` 標誌戰斧 |
| **DeepSeek (DS)** | **大肥魚** | 大肥魚 / 鯨魚娘 / 藍鯨女僕 / DS娘 / 吃白飯的魚 / 深搜 | 藍髮大波浪、鯨魚耳鰭與鯨尾、女僕圍裙印小藍鯨 Logo |
| **ByteDance Seed / 豆包** | **豆包姐** | 豆包 / 豆包姐 / Seed娘 / 字節女兒 | 紫青漸層高馬尾、白紫青科技運動短裙、懷抱豆包圓抱枕 |
| **Z.ai / 智譜 GLM** | **智譜娘** | 智譜娘 / Z.ai / 清言 / 黑狐女僕 / 清華系代表 | 黑髮、黑狐耳與白尖黑蓬鬆大尾、黑白哥德女僕裙、手捧 `Z` 字書 |
| **騰訊混元 (Hunyuan)** | **混元娘** | 混元娘 / 元寶娘 / 企鵝娘 / HY娘 / 鵝廠AI | **主共識**：QQ 企鵝元素 + 標誌性**紅圍巾** + 企鵝掛飾（合集另收黑藍雲紋漢服 + 木算盤差分） |
| **百度文心 (ERNIE)** | **文心娘** | 文心娘 / 文心一言 / ERNIE娘 / 度娘系 / 輪椅文心 | **主熱梗**：藍長髮 + **呼吸面罩 + 輪椅** + 成摞古籍（合集常態為方塊 Logo 髮夾 + 青花瓷改良旗袍） |
| **Meta Llama** | **羊駝娘** | 羊駝娘 / Llama娘 / 小扎羊駝 | 奶油白長髮、白羊駝耳與圓尾、藍色 Meta 無限符號連帽長裙與羊駝拖鞋 |

<details>
<summary>展開檢視其餘 24 款國產垂類 / AI 編程 / 開源架構 / 多模態 / 算力平台圖鑑</summary>

| 分組 | 模型 / 平台 | 主力稱呼 | 高頻別名 | 核心視覺錨點 |
| :--- | :--- | :--- | :--- | :--- |
| 國產/垂類 | **階躍星辰 (StepFun)** | 階躍娘 | 階躍娘 / 階躍星辰 / Step娘 | 淡銀藍長髮、頭頂光環、黑白階梯裙擺、手提方形燈籠 |
| 國產/垂類 | **小米 MiMo** | MiMo娘 | MiMo娘 / 小米娘 / 米兔機能娘 | 銀白雙馬尾配橙髮繩、耳機、`mi` 機能外套、腰掛米兔玩偶 |
| 國產/垂類 | **螞蟻百靈 (Ling)** | 百靈娘 | 百靈娘 / 螞蟻百靈 / Ling娘 | 淡紫長髮、螞蟻細觸角、暗紫蕾絲頭紗、金鑰匙掛墜 |
| 國產/垂類 | **MiniMax / 海螺 AI** | 海螺娘 | MiniMax娘 / 海螺娘 / 海螺AI | 橘粉短髮、白貝雷帽、場記板/攝影機配飾、手托橙色海螺 |
| 國際/垂類 | **Mistral** | Mistral娘 | Mistral娘 / 法國魔女 / 小紅帽魔女 | 金髮波浪、帶 `M` 標紅金尖帽、藥水瓶與魔法書 |
| 算力/垂類 | **NVIDIA Nemotron** | N卡娘 | N卡娘 / 老黃女兒 / Nemotron娘 / 綠廠娘 | 黑長直螢光綠挑染、半透明螢光綠雷射長擺外套、綠標戰靴 |
| 國際/垂類 | **Cohere** | Cohere娘 | Cohere娘 / 墨綠學院娘 | 墨綠微捲短髮、米白襯衫配墨綠馬甲百褶長裙與領結 |
| 搜尋/垂類 | **Perplexity** | Perplexity娘 | Perplexity娘 / P娘 / 觀星搜尋學者 | 深松青長髮、墨綠金紋觀星長袍、金色星盤權杖 |
| 國產/垂類 | **美團 LongCat** | 美團貓娘 | 美團貓娘 / LongCat / 長貓 / 外賣貓娘 | 銀白配嫩綠挑染、白貓耳長貓尾、袖印「美團」亮黃外套 |
| 國產/垂類 | **訊飛星火 (Spark)** | 星火娘 | 星火娘 / 訊飛娘 / 眼鏡學姐 | 酒紅偏馬尾、眼鏡、藏青西裝校服、藍水滴星火髮夾 |
| 語音/垂類 | **雲知聲 Unisound U2** | 雲知聲娘 | 雲知聲娘 / U2娘 / 聲波音叉少女 | 薄荷綠長捲髮、深藍聲波兜帽披肩、手持金屬音叉 |
| 社群/垂類 | **小紅書 點點** | 點點娘 | 點點娘 / 小紅書點點 / 小紅帽狼娘 | 黑髮麻花辮、狼耳穿透紅金繡花斗篷、手提草藥籃 |
| 開源架構 | **RWKV** | RWKV娘 | RWKV娘 / 紫羽天使 / 渡鴉女神 | 深紫長直髮、金刺光環皇冠、深紫羽毛大雙翼與羽裙 |
| AI 編程 | **Cursor** | Cursor娘 | Cursor娘 / 魔方代碼娘 | 銀紫長髮、紅黑風衣（袖標立方體）、懸浮紅黑魔方法杖 |
| AI 編程 | **GitHub Copilot** | Copilot娘 | Copilot娘 / 副駕駛 / 白翼飛行員 | 銀白髮、潔白大羽翼、飛行員皮帽+護目鏡、藍徽章圍巾 |
| AI 編程 | **OpenCode** | OpenCode娘 | OpenCode娘 / 惡魔角代碼娘 | 暗灰長髮、銀黑惡魔小角、`</>` 內搭與灰黑機能長風衣 |
| AI 編程 | **AWS Kiro** | Kiro娘 | Kiro娘 / 小幽靈 / 白幽靈娘 | 淡紫短髮、白色兜帽大幽靈斗篷、紫色斜背包與百褶裙 |
| 平台客戶端 | **LobeHub (LobeChat)** | LobeHub娘 | LobeHub娘 / LobeChat娘 / 腦腦娘 | 銀白漸粉長髮、頭頂小腦子玩偶飾、紫黑拼布工裝大外套 |
| 圖像生成 | **Stability AI / SD** | SD娘 | SD娘 / Stability娘 / 紫髮畫師御姐 | 深紫高盤髮配金髮簪、圓框眼鏡、流雲暗紋長裙、手持畫筆 |
| 圖像生成 | **MOSS-Image (復旦)** | MOSS娘 | MOSS娘 / 復旦MOSS / 青藍魔導士 | 深藍配螢光青挑染、眼鏡、金月桂冠、金色牧羊杖 |
| 工作流/生圖 | **ComfyUI** | ComfyUI娘 | ComfyUI娘 / 節點連線惡魔 / 安全帽電工娘 | 紫髮螢光綠挑染、節點安全帽、惡魔角翼尾、手提黃電纜 |
| 音訊生成 | **Suno** | Suno娘 | Suno娘 / 粉辮音樂少女 | 珊瑚粉雙麻花辮、紅橙漸層上衣印白色 Suno 音符標 |
| 開源社群 | **Hugging Face** | 抱抱臉 | 抱抱臉 / HF娘 / HuggingFace娘 / 開源模型庫娘 | 深藍灰長髮配藍貝雷帽、藍黃外套、懷抱黃色抱抱臉大玩偶 |
| 國產算力 | **華為昇騰 (Ascend)** | 昇騰娘 | 昇騰娘 / 華為昇騰 / 紅銀算力精靈 | 銀白髮內側暗紅挑染、尖精靈耳、黑紅白昇騰 `A` 標機能夾克 |

</details>

---

## 可選搭配與致敬

Hakimify 基於原版 Antigravity 介面獨立運作，倉庫內不打包第三方圖片、貼圖包或主題佈景。若想搭配主題或貼圖外掛，歡迎前往原倉庫：

| 專案 / 創作者 | 用途 | 原倉庫 / 主頁 |
| :--- | :--- | :--- |
| **antigravity-hakimi-theme（含 `hakimi-meme`）** | 可選星軌主題皮膚與哈基米/小克表情圖庫外掛 | [GitHub 原倉庫](https://github.com/qq13113013831-web/antigravity-hakimi-theme) |
| **Antigravity-Hans** | Antigravity 開源中文化適配 | GitHub 搜尋 `Antigravity-Hans` |
| **usage-monitor** | Antigravity 用量與配額監控外掛 | Antigravity 外掛市集可見 |
| **ZipZipPipe（B站 UP 主）** | AI 娘宇宙設定與《大AI和小AI們》靈感來源 | [B站個人空間](https://space.bilibili.com/4168597) |

---

## 隱私與免責聲明

- 倉庫內建 `scripts/validate.py`，發佈與提交前自動攔截 API Key、本機絕對路徑、二進位圖片以及無關主題硬編碼。
- 同步工具 CLI 設定時僅增改 `<!-- HAKIMI_PERSONA_START -->` 區塊並在首次寫入前自動建立 `.hakimi-bak` 備份；移除時可完整清除。
- 本專案僅提供純文字規則、前端切換面板與同步腳本，不散佈任何第三方版權圖集；文中提及之模型與產品商標皆歸各自原廠商所有。

---

## 點個 Star 當作投餵小魚乾

如果這隻寫扣絕不犯病、收工才肯露貓耳朵的小貓救過你一次半夜崩潰現場，點一下右上角 **Star** 投餵一罐小魚乾，不然明天牠就要對你哈氣啦喵！

## 開源授權

[MIT License](LICENSE)
