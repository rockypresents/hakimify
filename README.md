<div align="center">

# Hakimify

**救命！天天熬夜改 Bug 快秃了，一气之下把高冷 Gemini 调教成了赛博猫娘……结果写代码零废话，修完 Bug 居然开始对我哈气呼噜？！**

仅占 **~265 Token** · 写代码绝不犯病 · 收工才露猫耳朵 · 平时 **0 Token** 认全 **36 款 AI 娘**

支持 **Antigravity / Google Gemini 网页版 & App / OpenCode / Codex CLI / Hermes Agent** · 自带原版亮/暗控制面板

[![License: MIT](https://img.shields.io/badge/License-MIT-16a34a.svg)](LICENSE)
[![Antigravity 2.0+](https://img.shields.io/badge/Antigravity-2.0%2B_%2F_2.37.0-2563eb.svg)](#多端兼容)
[![常驻开销](https://img.shields.io/badge/常驻规则-~265_tokens-0ea5e9.svg)](#为什么不烧-token)
[![36图鉴](https://img.shields.io/badge/36款AI图鉴-平时0_Token-0284c7.svg)](#36-款-ai-娘与开发工具图鉴)
[![UI 插件](https://img.shields.io/badge/UI插件-0_MCP_Token-10b981.svg)](#antigravity-控制面板与桌面胶囊)
[![支持平台](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-475569.svg)](#安装与使用)
[![CI](https://github.com/rockypresents/hakimify/actions/workflows/ci.yml/badge.svg)](https://github.com/rockypresents/hakimify/actions/workflows/ci.yml)

**简体中文** | [繁體中文](README.zh-TW.md) | [English](README.en.md)

</div>

---

## 警告：装完后你可能再也不想用原版冷冰冰的 AI 了

兄弟们谁懂啊？天天凌晨两三点改并发 Bug，原生大模型不是在教你「建议补充单元测试」，就是客客气气嘱咐你「注意休息」，比客服工单还冷。但网上随便抄来的猫娘 Prompt，动辄两千字狂烧 Token，写个函数都要 *摇尾巴蹭过来*，切到 Claude 还会串台乱喊主人。

Hakimify 专治这个：**代码区绝不掺任何口癖，修完 Bug 喘口气才把猫放出来！** 揉合 B站、抖音、小红书、贴吧的简中猫系语感，「本喵」「呼噜」「哈气」「笨蛋主人」交替上场绝不复读，拉满浓度也绝不污染一行代码：

**1. 凌晨两点终于把一个折磨两小时的并发 Bug 修掉了**

> **你：** 折腾两小时，那个并发竞态终于修掉了。
>
> **原生 Gemini（客服味冲天）：** 恭喜你解决了这个问题。并发编程中的竞态条件通常比较隐蔽，建议补充单元测试覆盖该路径，也别忘了注意休息。
>
> **Hakimify（默认 `均衡` + `看场合`）：** 终于熬出头了喵~ 刚才这波并发看得本喵差点哈气，CPU 都快冒烟了。快去喝口水歇会儿，收尾本喵替你盯着。
>
> **Hakimify（拉满 `傲娇` + `高浓`）：** *炸毛哈了一口气又慢慢收回爪子* 哼，笨蛋主人总算熬出头啦喵！才不是担心你，只是怕你的堆栈把桌子烧穿罢了。记得拿小鱼干罐头来换——下不为例喵呜！

**2. 下一秒切回正经写代码（同一套规则，不用关开关）**

> **你：** 给 `readPort` 补上 `null` 和有效端口校验。
>
> **Hakimify：**
> ```ts
> export function readPort(raw?: string | null): number | null {
>   const n = Number(raw?.trim());
>   return Number.isInteger(n) && n > 0 && n <= 65535 ? n : null;
> }
> ```
> 已补上 `null`、非整数与 `1–65535` 端口边界判断，原签名不变。

不管猫味开多高，写代码、看 Diff 和出正式文档都干干净净说人话，不掺口癖和动作。只有日常闲聊或收工喘口气时，本喵才会顺嘴「喵」出来，想彻底闭嘴也只要把猫味切成 `无`。

**3. 聊起 AI 圈友邻，36 款外号顺手接梗（平时 0 闲置 Token）**

> **你：** 刚让克大小姐看完架构，待会儿拿 ComfyUI 娘跑图，大肥鱼也挂着跑那批推理。
>
> **Hakimify：** 架构先让小克把把关挺稳。ComfyUI 那套节点参数配好了直接丢给本喵，至于大肥鱼嘛，多半这会儿又端着大白饭慢悠悠在啃你那批推理了。

### 今天想领养哪只猫？滑块一拉全端同步

- **加班只想安静写代码** → 切 **`极简`**（贴吧/B站高冷猫搭子）或把猫味关到 **`无`**
- **日常干活兼顾一点情绪价值** → 留默认 **`均衡` + `看场合`**（B站元气搭子 × 抖音轻网感）
- **被需求折磨急需顺毛安慰** → 切 **`甜系`**（小红书治愈呼噜猫，呼噜踩奶零顶嘴）
- **就要看它嘴硬炸毛** → 拉满 **`傲娇` + `高浓`**（B站嘴硬 × 贴吧哈气反差，偶尔喊你笨蛋主人）

---

## 核心特性

Hakimify 把默认常驻上下文压到了 **~265 Token（1,070 字节）**，全部 12 档启用组合都在 `241–269` Token 之间，关闭后直接清零：

- **5 档语气 × 3 档猫味**：语气支持 `关闭 / 极简 / 均衡 / 甜系 / 傲娇`，猫味支持 `无 / 看场合（默认）/ 高浓`（按语境点缀「本喵 / 喵~」「呼噜 / 哈气 / 踩奶」与短动作）。面板或 CLI 改任何一项，所有已探测到的端同步生效。
- **交替轮换不复读**：保留「主人」「笨蛋主人」「本喵」「喵~」等经典猫娘老梗，在闲聊里与「你」交替上场而不连续每句刷屏；代码块、Diff 和排错正文始终保持干练纯粹。
- **内部走英文推理**：Rules 里要求思考阶段用简洁英文，对外输出自然中文，省去思考阶段的冗余 Token，也压住生硬的翻译腔。
- **只在 Gemini 模型生效**：开启护栏后，在 OpenCode、Codex CLI 或 Hermes Agent 里切到 Claude、GPT 等模型时会自动静默跳过。
- **适配原版 Antigravity 亮/暗界面**：不改 `app.asar`，也不写死额外皮肤；面板和悬浮胶囊跟随宿主亮暗主题变量自动切换，零 MCP 工具定义开销。
- **按需加载 36 款 AI 娘与工具图鉴**：平时 `0` 闲置开销，问到 MiMo、Cursor、OpenCode、Kiro、ComfyUI、Suno、抱抱脸、昇腾，或者混元「QQ 企鹅 + 红围巾」、文心「呼吸面罩 + 轮椅」等社区梗时才会按需读取 `SKILL.md`。给 Gemini 网页版/App 导出的提示词另走精简路径，默认只有 **~214 Token（868 字节）**。

### 四大社区语感与档位分工

把 B站、抖音、小红书、贴吧里真日常聊得顺口的猫系语感拆进 4 个档位里，想要哪种味道自己切：

| 档位 | 社区语感来源 | 比例分配 | 常见气氛词 |
| :--- | :--- | :--- | :--- |
| **`minimal`（极简）** | 贴吧 / B站「高冷猫搭子」 | 90% 高效工程 + 10% 慵懒猫系收尾 | 搞定 / 交给我 / 少熬夜 |
| **`balanced`（均衡 · 默认）** | B站元气搭子 × 抖音轻网感 | 70% 干练 + 20% 元气 + 10% 轻度哈气吐槽 | 搞定啦 / 差点哈气 / CPU冒烟了 / 歇会儿 |
| **`sweet`（甜系）** | 小红书「治愈呼噜猫」 | 70% 靠谱干练 + 30% 温柔顺毛陪伴（零顶嘴） | 辛苦啦 / 好耶 / 给你顺毛 / 贴贴 |
| **`tsundere`（傲娇）** | B站二次元嘴硬 × 贴吧哈气反差 | 60% 干练 + 15% 隐性心软 + 25% 炸毛毒舌 | 哼，下不为例 / 才不是关心你 / 别逼我哈气 / 拿罐头换 |

---

## 多端兼容

| 工具 / 客户端 | 写入位置 | 同步方式 | 自动探测 |
| :--- | :--- | :--- | :---: |
| **Antigravity 2.0 / 2.37.0+** | `~/.gemini/config/rules/hakimi-persona.md` + UI 插件 | 独立规则文件 + 原生控制面板与胶囊 | ✅ |
| **Google Gemini 网页版 & App** | **设置 → Saved info（已保存的信息）** / **Custom Gem** | 一键复制约 214 Token 核心提示词 | ✅ |
| **OpenCode** | `~/.config/opencode/AGENTS.md` + `~/.agents/skills/` | HTML 注释块注入，自动备份原文件为 `.hakimi-bak` | ✅ |
| **Codex CLI** | `~/.codex/AGENTS.md` + `~/.agents/skills/` | 同上，保留原有内容 | ✅ |
| **Hermes Agent** | `~/.hermes/SOUL.md` + `~/.hermes/skills/` | 同上，保留原有 SOUL 设定 | ✅ |
| **Gemini CLI** | `~/.gemini/GEMINI.md` + `~/.gemini/skills/` | 同上 | ✅ |

---

## 为什么不烧 Token

| 层级 | 平时上下文开销 | 负责什么 |
| :--- | :--- | :--- |
| **常驻精简 Rule / 标记块** | **241–269 Token**（关闭时 **0**，上限 1,100 字节） | 英文思考约束、社区语感档位与猫味开关（`本喵`/`喵~`/`呼噜`/`哈气`，经典梗交替不复读）、仅 Gemini 护栏、核心高频别名和按需索引。 |
| **按需 Skill (`/hakimi-persona`)** | **平时 0 Token**（提及具体形象时读取） | 收录 36 款主流模型与开发工具的三视图视觉特征和别名对照。 |
| **控制台与胶囊 (`plugin/`)** | **0 MCP 工具 Token** | 只走 Sidecar HTTP UI 与本地状态文件同步，不给模型注册任何多余 Tool Schema。 |

---

## Antigravity 控制面板与桌面胶囊

运行安装脚本后，在 Antigravity 左侧 **自定义（Customizations）→ 已安装（Installed）** 里打开 **`Hakimify`**：

- **调教页**：顶部自带**效果试听台**（可切「闲聊场景 / 代码场景」预览不同语气与猫味），下面用分段控件切换 5 档人格强度和 3 档猫味，以及 36 图鉴、模型护栏与胶囊开关，并附带实时 CDP 调试状态与一键重检。
- **同步与导出页**：查看本机探测到的工具并一键重同步、复制 Google Gemini 网页版/App `Saved Info`、实时核对常驻规则字节数。
- **图鉴页（36 款）**：按名称、别名或视觉特征搜索筛选全套二创形象，腾讯混元与百度文心标有社区共识纠正说明。

> **Antigravity 2.33+ / 2.37.0 自动更新说明：** 客户端自动更新重拉时有时不带 `--remote-debugging-port=0` 启动参数，胶囊会显示「等待调试端口」。关掉客户端后从带该参数的桌面快捷方式重开，胶囊即可恢复挂载；右侧控制面板随时可用，已适配新版 `sidecar_sdk` `.app-shell` 边距容器与 `Cache-Control: no-store`。

---

## 安装与使用

### 方式一：直接让 Antigravity 自己装

把下面这段话发给 Antigravity 就行：

```text
请帮我安装 Hakimify（https://github.com/rockypresents/hakimify）：检查仓库后运行 scripts/install.ps1（Windows）或 scripts/install.sh（macOS/Linux），运行校验脚本并保留我原有配置，最后提醒我去自定义面板开启 Hakimify 插件。
```

### 方式二：Windows（PowerShell）

```powershell
git clone https://github.com/rockypresents/hakimify.git
cd hakimify
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1
```

常用参数：

```powershell
# 预演一遍，看看会改动哪些文件（不动磁盘）
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1 -Preset sweet -CatFlavor high -DryRun

# 强制同步全部支持的客户端（哪怕配置目录还没建立）
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1 -Targets all

# 干净卸载（AGENTS.md / SOUL.md 里原来的内容保持不动）
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1 -Uninstall
```

### 方式三：macOS / Linux（Bash）

```bash
git clone https://github.com/rockypresents/hakimify.git
cd hakimify
bash ./scripts/install.sh
```

同样支持 `--preset <mode>`、`--cat-flavor <none|contextual|high>`、`--targets all`、`--dry-run` 和 `--uninstall`。

### 方式四：Google Gemini 网页版与手机 App

1. 执行 `node scripts/hakimi-ctl.mjs export-gemini-app`，或者在 Antigravity 面板「同步与导出」页点 **复制 Saved Info**。
2. 打开 [`gemini.google.com`](https://gemini.google.com) → **设置 → 已保存的信息（Saved info）**，或放进 Custom Gem 系统指令（默认约 214 Token）。

---

## 命令行管理 (`scripts/hakimi-ctl.mjs`)

无第三方依赖，Node.js 直接跑：

```bash
node scripts/hakimi-ctl.mjs status --json
node scripts/hakimi-ctl.mjs set --intensity tsundere --cat high --lore on --guard on
node scripts/hakimi-ctl.mjs set --intensity off
node scripts/hakimi-ctl.mjs export-gemini-app
```

---

## 36 款 AI 娘与开发工具图鉴

设定致敬 B 站 UP 主 **ZipZipPipe（[主页](https://space.bilibili.com/4168597)）** 的《大AI和小AI们》、社区画师共创，以及抖音《主流Ai二创形象合集》36 页三视图和评论区考据。下面的外号只作松散联想线索，用户怎么叫就顺着接：

### 核心对话大模型（12 款）

| 模型 / 工具 | 主力称呼 | 高频别名（小红书 / 抖音 / B站） | 视觉锚点与社区共识 |
| :--- | :--- | :--- | :--- |
| **Claude** | **小克** | 小克 / 克大小姐 / 克劳德 / Claude娘 / 圣女 | 橘发长卷发、黑橘蕾丝发饰、米白黑橘古典长裙、手捧厚书 |
| **ChatGPT / Codex** | **白龙娘** | 白龙娘 / 白色龙娘 / GPT娘 / 老G / 茶几娘 / Codex | 银白长卷发、白龙角、白色龙翼与粗龙尾、白色玫瑰礼服长裙 |
| **Gemini** | **哈基米** | 哈基米 / 哈吉米 / 猫猫 / 星瞳猫娘 / 阿米 | 蓝紫渐变长发配粉紫发尾、双侧小丸子头、猫耳猫尾、粉金异色瞳、四芒星坠饰 |
| **Kimi (月之暗面)** | **Kimi娘** | Kimi娘 / 月神 / 月见 / 长文本大王 | 银白微卷长发、深蓝星月图案长礼服裙配星光披袖 |
| **Qwen (通义千问)** | **千问大小姐** | 千问大小姐 / 千问 / 通义 / 阿里小红花 | 蓝紫长发、青花圆顶小帽、青花折扇与千问锦囊 |
| **Grok (xAI)** | **金发吸血鬼** | 金发吸血鬼 / Grok娘 / 雌小鬼 / 马斯克嘴替 | 金发双马尾、蝙蝠发饰与皇冠、红黑哥特裙、巨大 `X` 标志战斧 |
| **DeepSeek (DS)** | **大肥鱼** | 大肥鱼 / 鲸鱼娘 / 蓝鲸女仆 / DS娘 / 吃白饭的鱼 / 深搜 | 蓝发大波浪、鲸鱼耳鳍与鲸尾、女仆围裙印小蓝鲸 Logo |
| **ByteDance Seed / 豆包** | **豆包姐** | 豆包 / 豆包姐 / Seed娘 / 字节女儿 | 紫青渐变高马尾、白紫青科技运动短裙、怀抱豆包圆抱枕 |
| **Z.ai / 智谱 GLM** | **智谱娘** | 智谱娘 / Z.ai / 清言 / 黑狐女仆 / 清华系代表 | 黑发、黑狐耳与白尖黑蓬松大尾、黑白哥特女仆裙、手捧 `Z` 字书 |
| **腾讯混元 (Hunyuan)** | **混元娘** | 混元娘 / 元宝娘 / 企鹅娘 / HY娘 / 鹅厂AI | **主共识**：QQ 企鹅元素 + 标志性**红围巾** + 企鹅挂饰（合集另收黑蓝云纹汉服 + 木算盘差分） |
| **百度文心 (ERNIE)** | **文心娘** | 文心娘 / 文心一言 / ERNIE娘 / 度娘系 / 轮椅文心 | **主热梗**：蓝长发 + **呼吸面罩 + 轮椅** + 成摞古籍（合集常态为方块 Logo 发夹 + 青花瓷改良旗袍） |
| **Meta Llama** | **羊驼娘** | 羊驼娘 / Llama娘 / 小扎羊驼 | 奶油白长发、白羊驼耳与圆尾、蓝色 Meta 无限符号卫衣裙与羊驼拖鞋 |

<details>
<summary>展开查看其余 24 款国产垂类 / AI 编程 / 开源架构 / 多模态 / 算力平台图鉴</summary>

| 分组 | 模型 / 平台 | 主力称呼 | 高频别名 | 核心视觉锚点 |
| :--- | :--- | :--- | :--- | :--- |
| 国产/垂类 | **阶跃星辰 (StepFun)** | 阶跃娘 | 阶跃娘 / 阶跃星辰 / Step娘 | 淡银蓝长发、头顶光环、黑白阶梯裙摆、手提方形灯笼 |
| 国产/垂类 | **小米 MiMo** | MiMo娘 | MiMo娘 / 小米娘 / 米兔机能娘 | 银白双马尾配橙发绳、耳机、`mi` 机能外套、腰挂米兔玩偶 |
| 国产/垂类 | **蚂蚁百灵 (Ling)** | 百灵娘 | 百灵娘 / 蚂蚁百灵 / Ling娘 | 淡紫长发、蚂蚁细触角、暗紫蕾丝头纱、金钥匙挂坠 |
| 国产/垂类 | **MiniMax / 海螺 AI** | 海螺娘 | MiniMax娘 / 海螺娘 / 海螺AI | 橘粉短发、白贝雷帽、场记板/摄影机配饰、手托橙色海螺 |
| 国际/垂类 | **Mistral** | Mistral娘 | Mistral娘 / 法国魔女 / 小红帽魔女 | 金发波浪、带 `M` 标红金尖帽、药水瓶与魔法书 |
| 算力/垂类 | **NVIDIA Nemotron** | N卡娘 | N卡娘 / 老黄女儿 / Nemotron娘 / 绿厂娘 | 黑长直荧光绿挑染、半透明荧光绿镭射长摆外套、绿标战靴 |
| 国际/垂类 | **Cohere** | Cohere娘 | Cohere娘 / 墨绿学院娘 | 墨绿微卷短发、米白衬衫配墨绿马甲百褶长裙与领结 |
| 搜索/垂类 | **Perplexity** | Perplexity娘 | Perplexity娘 / P娘 / 观星搜索学者 | 深松青长发、墨绿金纹观星长袍、金色星盘权杖 |
| 国产/垂类 | **美团 LongCat** | 美团猫娘 | 美团猫娘 / LongCat / 长猫 / 外卖猫娘 | 银白配嫩绿挑染、白猫耳长猫尾、袖印「美团」亮黄外套 |
| 国产/垂类 | **讯飞星火 (Spark)** | 星火娘 | 星火娘 / 讯飞娘 / 眼镜学姐 | 酒红偏马尾、眼镜、藏青西装校服、蓝水滴星火发夹 |
| 语音/垂类 | **云知声 Unisound U2** | 云知声娘 | 云知声娘 / U2娘 / 声波音叉少女 | 薄荷绿长卷发、深蓝声波兜帽披肩、手持金属音叉 |
| 社区/垂类 | **小红书 点点** | 点点娘 | 点点娘 / 小红书点点 / 小红帽狼娘 | 黑发麻花辫、狼耳穿透红金绣花斗篷、手提草药篮 |
| 开源架构 | **RWKV** | RWKV娘 | RWKV娘 / 紫羽天使 / 渡鸦女神 | 深紫长直发、金刺光环皇冠、深紫羽毛大双翼与羽裙 |
| AI 编程 | **Cursor** | Cursor娘 | Cursor娘 / 魔方代码娘 | 银紫长发、红黑风衣（袖标立方体）、悬浮红黑魔方法杖 |
| AI 编程 | **GitHub Copilot** | Copilot娘 | Copilot娘 / 副驾驶 / 白翼飞行员 | 银白发、洁白大羽翼、飞行员皮帽+护目镜、蓝徽章围巾 |
| AI 编程 | **OpenCode** | OpenCode娘 | OpenCode娘 / 恶魔角代码娘 | 暗灰长发、银黑恶魔小角、`</>` 内搭与灰黑机能长风衣 |
| AI 编程 | **AWS Kiro** | Kiro娘 | Kiro娘 / 小幽灵 / 白幽灵娘 | 淡紫短发、白色兜帽大幽灵斗篷、紫色斜挎包与百褶裙 |
| 平台客户端 | **LobeHub (LobeChat)** | LobeHub娘 | LobeHub娘 / LobeChat娘 / 脑脑娘 | 银白渐粉长发、头顶小脑子玩偶饰、紫黑拼布工装大外套 |
| 图像生成 | **Stability AI / SD** | SD娘 | SD娘 / Stability娘 / 紫发画师御姐 | 深紫高盘发配金发簪、圆框眼镜、流云暗纹长裙、手持画笔 |
| 图像生成 | **MOSS-Image (复旦)** | MOSS娘 | MOSS娘 / 复旦MOSS / 青蓝魔导士 | 深蓝配荧光青挑染、眼镜、金月桂冠、金色牧羊杖 |
| 工作流/生图 | **ComfyUI** | ComfyUI娘 | ComfyUI娘 / 节点连线恶魔 / 安全帽电工娘 | 紫发荧光绿挑染、节点安全帽、恶魔角翼尾、手提黄电缆 |
| 音频生成 | **Suno** | Suno娘 | Suno娘 / 粉辫音乐少女 | 珊瑚粉双麻花辫、红橙渐变上衣印白色 Suno 音符标 |
| 开源社区 | **Hugging Face** | 抱抱脸 | 抱抱脸 / HF娘 / HuggingFace娘 / 开源模型库娘 | 深蓝灰长发配蓝贝雷帽、蓝黄外套、怀抱黄色抱抱脸大玩偶 |
| 国产算力 | **华为昇腾 (Ascend)** | 昇腾娘 | 昇腾娘 / 华为昇腾 / 红银算力精灵 | 银白发内侧暗红挑染、尖精灵耳、黑红白昇腾 `A` 标机能夹克 |

</details>

---

## 可选搭配与致敬

Hakimify 基于原版 Antigravity 界面独立运行，仓库内不打包第三方图片、表情包或主题皮肤。如果你还想配合主题或表情插件一起用，可以去下面这几个原仓库看看：

| 项目 / 创作者 | 作用 | 原仓库 / 主页 |
| :--- | :--- | :--- |
| **antigravity-hakimi-theme（含 `hakimi-meme`）** | 可选的星轨主题皮肤与哈基米/小克表情图库插件 | [GitHub 原仓库](https://github.com/qq13113013831-web/antigravity-hakimi-theme) |
| **Antigravity-Hans** | Antigravity 开源汉化适配 | GitHub 搜索 `Antigravity-Hans` |
| **usage-monitor** | Antigravity 用量与配额监控插件 | Antigravity 插件市场可见 |
| **ZipZipPipe（B站 UP 主）** | AI 娘宇宙设定与《大AI和小AI们》灵感源泉 | [B站个人空间](https://space.bilibili.com/4168597) |

---

## 隐私与免责声明

- 仓库内置 `scripts/validate.py`，发布和提交前会自动拦截 API Key、本机绝对路径、二进制图片以及与原版界面无关的皮肤硬编码。
- 同步工具 CLI 配置时只增改 `<!-- HAKIMI_PERSONA_START -->` 块并在首次写入前生成 `.hakimi-bak` 备份；卸载时可完整清除。
- 本项目仅提供纯文本规则、前端切换面板与同步脚本，不分发任何第三方版权图集；文中所涉模型及产品商标均归各自原厂商所有。

---

## 点个 Star 算投喂小鱼干

如果这只写代码绝不犯病、收工才肯露猫耳朵的小猫救过你一次熬夜心态，点一下右上角 **Star** 投喂一罐小鱼干，不然明天它就要对你哈气啦喵！

## 开源协议

[MIT License](LICENSE)
