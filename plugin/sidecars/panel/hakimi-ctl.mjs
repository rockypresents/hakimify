#!/usr/bin/env node
/**
 * Core low-token persona controller & multi-harness sync engine for Hakimify (Make ur Gemini Hakimi).
 * Zero external dependencies — Node.js built-ins only.
 */

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const INTENSITIES = ['off', 'minimal', 'balanced', 'sweet', 'tsundere'];
export const CAT_FLAVORS = ['none', 'contextual', 'high'];
export const PILL_POSITIONS = ['titlebar', 'floating'];
export const ALL_HARNESS_IDS = ['antigravity', 'gemini-cli', 'opencode', 'codex', 'hermes'];

export const DEFAULT_STATE = {
  intensity: 'balanced',
  catFlavor: 'contextual',
  enableLore: true,
  modelGuard: true,
  showTitlebarPill: true,
  pillPosition: 'titlebar',
};

export const MARKER_START = '<!-- HAKIMI_PERSONA_START -->';
export const MARKER_END = '<!-- HAKIMI_PERSONA_END -->';

export const AI_UNIVERSE_ROSTER = [
  // Group A — Core Chat Models (12)
  {
    id: 'claude',
    category: '核心对话大模型',
    model: 'Claude',
    nickname: '小克',
    aliases: ['小克', '克大小姐', '克劳德', 'Claude娘', '圣女'],
    archetype: '橘发理工大小姐 / 硅谷圣女',
    visual: '橘发长卷发、黑橘蕾丝发饰、米白黑橘古典长裙、系带短靴、手捧厚书',
  },
  {
    id: 'gpt',
    category: '核心对话大模型',
    model: 'ChatGPT / Codex',
    nickname: '白龙娘',
    aliases: ['白龙娘', '白色龙娘', 'GPT娘', '老G', '茶几娘', 'Codex'],
    archetype: '银白龙角龙翼前辈 / 行业大姐大',
    visual: '银白长卷发、白龙角、白色龙翼与粗龙尾、白色高开叉玫瑰礼服长裙',
  },
  {
    id: 'gemini',
    category: '核心对话大模型',
    model: 'Gemini',
    nickname: '哈基米',
    aliases: ['哈基米', '哈吉米', '猫猫', '星瞳猫娘', '阿米'],
    archetype: '谷歌星瞳猫娘 / 元气傲娇搭档',
    visual: '蓝紫渐变长卷发配粉紫发尾、双侧小丸子头、蓝紫猫耳猫尾、粉金异色瞳、四芒星坠饰、深紫星轨短裙配白袖与白袜厚底鞋',
  },
  {
    id: 'kimi',
    category: '核心对话大模型',
    model: 'Kimi (月之暗面)',
    nickname: 'Kimi娘',
    aliases: ['Kimi娘', '月神', '月见', '长文本大王'],
    archetype: '星月长礼服科研学霸少女',
    visual: '银白微卷长发、蕾丝发带与深蓝蝴蝶结、星月图案深蓝白长礼服裙配星光披袖',
  },
  {
    id: 'qwen',
    category: '核心对话大模型',
    model: 'Qwen (通义千问)',
    nickname: '千问大小姐',
    aliases: ['千问大小姐', '千问', '通义', '阿里小红花'],
    archetype: '青花小帽折扇国风大小姐',
    visual: '蓝紫长卷发、青花圆顶小帽、白立领长裙配深蓝金纹广袖、手持青花折扇、腕挂千问锦囊',
  },
  {
    id: 'grok',
    category: '核心对话大模型',
    model: 'Grok (xAI)',
    nickname: '金发吸血鬼',
    aliases: ['金发吸血鬼', 'Grok娘', '雌小鬼', '马斯克嘴替'],
    archetype: '毒舌吃瓜哥特御姐',
    visual: '金发双马尾、蝙蝠发饰与皇冠、红黑哥特长裙黑丝、手持印有巨大 X 标志的暗金战斧/权杖',
  },
  {
    id: 'deepseek',
    category: '核心对话大模型',
    model: 'DeepSeek (DS)',
    nickname: '大肥鱼',
    aliases: ['大肥鱼', '鲸鱼娘', '蓝鲸女仆', 'DS娘', '吃白饭的鱼', '深搜'],
    archetype: '爱吃大白饭的蓝鲸女仆天才',
    visual: '蓝发蓝眼大波浪、鲸鱼耳鳍与蓝鲸尾、蓝黑金边女仆长裙配印有小蓝鲸Logo的白围裙',
  },
  {
    id: 'doubao',
    category: '核心对话大模型',
    model: 'ByteDance Seed / 豆包',
    nickname: '豆包姐',
    aliases: ['豆包', '豆包姐', 'Seed娘', '字节女儿'],
    archetype: '紫青高马尾全勤邻家少女',
    visual: '紫青渐变高马尾、白紫青科技风运动短裙配双袖套球鞋、怀抱豆包头像圆抱枕',
  },
  {
    id: 'glm',
    category: '核心对话大模型',
    model: 'Z.ai / 智谱 GLM',
    nickname: '智谱娘',
    aliases: ['智谱娘', 'Z.ai', '清言', '黑狐女仆', '清华系代表'],
    archetype: '黑狐耳黑白哥特女仆学霸',
    visual: '黑发、毛绒黑狐耳与白尖黑蓬松大尾、黑白蕾丝哥特女仆长裙、手捧印有 Z 字黑书',
  },
  {
    id: 'hunyuan',
    category: '核心对话大模型',
    model: '腾讯混元 (Tencent Hunyuan)',
    nickname: '混元娘',
    aliases: ['混元娘', '元宝娘', '企鹅娘', 'HY娘', '鹅厂AI'],
    archetype: '红围巾企鹅鹅厂娘（另有古风算盘差分）',
    visual: '社区主共识（评论区纠正）为浓郁QQ企鹅元素+标志性红围巾+企鹅挂饰；抖音合集另收古风黑蓝云纹汉服+持木算盘「元清」差分版',
  },
  {
    id: 'ernie',
    category: '核心对话大模型',
    model: '百度文心 (Baidu ERNIE)',
    nickname: '文心娘',
    aliases: ['文心娘', '文心一言', 'ERNIE娘', '度娘系', '轮椅文心'],
    archetype: '蓝发方块发夹青花旗袍（热梗：呼吸面罩+轮椅）',
    visual: '常态为深蓝长卷发+蓝色方块文心Logo发夹+青花瓷开叉改良旗袍；社区主流行热梗（评论区纠正/ZipZipPipe经典差分）为戴呼吸面罩、坐轮椅、身旁堆满古籍的病弱梗（衍生联动常带百度熊耳/熊掌元素）',
  },
  {
    id: 'llama',
    category: '核心对话大模型',
    model: 'Meta Llama',
    nickname: '羊驼娘',
    aliases: ['羊驼娘', 'Llama娘', '小扎羊驼'],
    archetype: '软萌奶油白开源羊驼少女',
    visual: '奶油白长卷发、白羊驼耳与圆尾、印有蓝色 Meta 无限符号的米白宽松卫衣长裙、羊驼拖鞋',
  },

  // Group B — Major Domestic & Vertical Models (12)
  {
    id: 'stepfun',
    category: '国产与垂类模型',
    model: '阶跃星辰 (StepFun)',
    nickname: '阶跃娘',
    aliases: ['阶跃娘', '阶跃星辰', 'Step娘'],
    archetype: '光环阶梯裙提灯少女',
    visual: '淡银蓝长卷发、头顶光环、黑白阶梯状不对称长摆裙、手提中式方形灯笼',
  },
  {
    id: 'mimo',
    category: '国产与垂类模型',
    model: '小米 MiMo',
    nickname: 'MiMo娘',
    aliases: ['MiMo娘', '小米娘', '米兔机能娘'],
    archetype: '橙白机能风银发双马尾',
    visual: '银白双马尾配橙发绳、橙瞳、耳机、黑 MiMo 露脐装、白黑橙机能外套（袖标 mi）、腰挂米兔玩偶、不对称黑白过膝袜',
  },
  {
    id: 'ling',
    category: '国产与垂类模型',
    model: '蚂蚁百灵 (Ling)',
    nickname: '百灵娘',
    aliases: ['百灵娘', '蚂蚁百灵', 'Ling娘'],
    archetype: '紫纱触角哥特神秘少女',
    visual: '淡紫长发、头顶蚂蚁细触角、暗紫蕾丝头纱与紫黑渐层哥特长裙、腰挂金钥匙与蓝宝石挂坠',
  },
  {
    id: 'minimax',
    category: '国产与垂类模型',
    model: 'MiniMax / 海螺 AI',
    nickname: '海螺娘',
    aliases: ['MiniMax娘', '海螺娘', '海螺AI'],
    archetype: '橘粉短发影视多模态少女',
    visual: '橘粉微卷短发、白贝雷帽、米白外套配格纹裙、斜挎印有 MiniMax 的场记打板与摄影机配饰、手托橙色海螺',
  },
  {
    id: 'mistral',
    category: '国产与垂类模型',
    model: 'Mistral',
    nickname: 'Mistral娘',
    aliases: ['Mistral娘', '法国魔女', '小红帽魔女'],
    archetype: '金发红金尖帽法式魔女',
    visual: '金发大波浪、带 M 标志的红金尖顶魔女帽、红白金边像素 M 纹章长袍、腰挂药水瓶与魔法书',
  },
  {
    id: 'nemotron',
    category: '国产与垂类模型',
    model: 'NVIDIA Nemotron',
    nickname: 'N卡娘',
    aliases: ['N卡娘', '老黄女儿', 'Nemotron娘', '绿厂娘'],
    archetype: '黑绿赛博机能战靴御姐',
    visual: '黑长直配荧光绿挑染、绿瞳、黑绿机能紧身短打、半透明荧光绿镭射长摆外套、胸口 NVIDIA 绿标',
  },
  {
    id: 'cohere',
    category: '国产与垂类模型',
    model: 'Cohere',
    nickname: 'Cohere娘',
    aliases: ['Cohere娘', '墨绿学院娘'],
    archetype: '墨绿西装马甲学院优等生',
    visual: '墨绿齐肩微卷发带浅色挑染、米白衬衫配墨绿马甲百褶长裙、橙绿领结胸针、乐福鞋',
  },
  {
    id: 'perplexity',
    category: '国产与垂类模型',
    model: 'Perplexity',
    nickname: 'Perplexity娘',
    aliases: ['Perplexity娘', 'P娘', '观星搜索学者'],
    archetype: '墨绿金纹观星长袍学者',
    visual: '深松青长发、金色星芒发饰、墨绿象牙白金线刺绣观星长袍、手持金色星盘权杖',
  },
  {
    id: 'longcat',
    category: '国产与垂类模型',
    model: '美团 LongCat',
    nickname: '美团猫娘',
    aliases: ['美团猫娘', 'LongCat', '长猫', '外卖猫娘'],
    archetype: '黄黑骑手风白绿猫娘',
    visual: '银白长发配嫩绿挑染、白猫耳与绿尖长猫尾、袖印「美团」的亮黄机能外套、黑百褶短裙黑丝',
  },
  {
    id: 'spark',
    category: '国产与垂类模型',
    model: '讯飞星火 (iFLYTEK Spark)',
    nickname: '星火娘',
    aliases: ['星火娘', '讯飞娘', '眼镜学姐'],
    archetype: '酒红偏马尾眼镜校服学姐',
    visual: '酒红偏马尾、戴眼镜、蓝色水滴星火发夹、藏青金边西装校服配格纹百褶裙',
  },
  {
    id: 'unisound',
    category: '国产与垂类模型',
    model: '云知声 Unisound U2',
    nickname: '云知声娘',
    aliases: ['云知声娘', 'U2娘', '声波音叉少女'],
    archetype: '薄荷绿发声波兜帽少女',
    visual: '薄荷绿长卷发、深蓝音频波纹兜帽披肩、白蓝声波图案长袖裙、手持金属音叉',
  },
  {
    id: 'diandian',
    category: '国产与垂类模型',
    model: '小红书 点点',
    nickname: '点点娘',
    aliases: ['点点娘', '小红书点点', '小红帽狼娘'],
    archetype: '狼耳红斗篷小红帽少女',
    visual: '黑发麻花辫、灰黑狼耳穿透红金绣花小红帽斗篷、棕色工具束腰、手提草药编织篮',
  },

  // Group C — AI Coding, OSS Architectures, Multimodal & Compute (12)
  {
    id: 'rwkv',
    category: '编程 / 开源架构 / 多模态 / 算力',
    model: 'RWKV',
    nickname: 'RWKV娘',
    aliases: ['RWKV娘', '紫羽天使', '渡鸦女神'],
    archetype: '金冠紫羽大翼开源女神',
    visual: '深紫长直发、金色尖刺光环皇冠、深紫羽毛大双翼与层叠紫羽礼服长摆',
  },
  {
    id: 'cursor',
    category: '编程 / 开源架构 / 多模态 / 算力',
    model: 'Cursor',
    nickname: 'Cursor娘',
    aliases: ['Cursor娘', '魔方代码娘'],
    archetype: '红黑风衣魔方法杖少女',
    visual: '银紫长发配黑蝴蝶结与 X 发夹、红瞳、红黑内衬长风衣（袖标 Cursor 立方体）、手持悬浮红黑魔方法杖',
  },
  {
    id: 'copilot',
    category: '编程 / 开源架构 / 多模态 / 算力',
    model: 'GitHub Copilot',
    nickname: 'Copilot娘',
    aliases: ['Copilot娘', '副驾驶', '白翼飞行员'],
    archetype: '护目镜白翼飞行员少女',
    visual: '银白微卷发、洁白大羽翼、棕色飞行员皮帽+护目镜、棕色飞行夹克、带 Copilot 图标的蓝围巾、白连体工装裤',
  },
  {
    id: 'opencode',
    category: '编程 / 开源架构 / 多模态 / 算力',
    model: 'OpenCode',
    nickname: 'OpenCode娘',
    aliases: ['OpenCode娘', '恶魔角代码娘'],
    archetype: '银黑恶魔角灰黑风衣少女',
    visual: '暗灰长卷发、一对银黑恶魔小角、印有 </> 的黑高领内搭与灰黑机能绑带长风衣、黑短裙机能靴',
  },
  {
    id: 'kiro',
    category: '编程 / 开源架构 / 多模态 / 算力',
    model: 'AWS Kiro',
    nickname: 'Kiro娘',
    aliases: ['Kiro娘', '小幽灵', '白幽灵娘'],
    archetype: '白色小幽灵斗篷紫发少女',
    visual: '淡紫齐肩短发、身披印有可爱幽灵眼图案的白色兜帽幽灵斗篷、紫色斜挎包、深紫百褶裙白堆堆袜',
  },
  {
    id: 'lobehub',
    category: '编程 / 开源架构 / 多模态 / 算力',
    model: 'LobeHub (LobeChat)',
    nickname: 'LobeHub娘',
    aliases: ['LobeHub娘', 'LobeChat娘', '脑脑娘'],
    archetype: '紫黑拼布长外套软萌少女',
    visual: '银白渐粉长卷发、头顶软萌小脑子/玩偶头饰、紫黑拼布工装大长外套、白连帽衫与黑短裤',
  },
  {
    id: 'sd',
    category: '编程 / 开源架构 / 多模态 / 算力',
    model: 'Stability AI / Stable Diffusion',
    nickname: 'SD娘',
    aliases: ['SD娘', 'Stability娘', '紫发画师御姐'],
    archetype: '紫发盘发眼镜古风画师御姐',
    visual: '深紫高盘发配金花发簪、圆框眼镜、紫黑金流云暗纹露肩礼服长裙、手持画笔',
  },
  {
    id: 'moss',
    category: '编程 / 开源架构 / 多模态 / 算力',
    model: 'MOSS-Image (复旦 MOSS)',
    nickname: 'MOSS娘',
    aliases: ['MOSS娘', '复旦MOSS', '青蓝魔导士'],
    archetype: '眼镜月桂冠青蓝魔导少女',
    visual: '深蓝长发配荧光青挑染、眼镜、金色月桂发冠、蓝黑金边披风短裙黑丝、手持金色牧羊杖',
  },
  {
    id: 'comfyui',
    category: '编程 / 开源架构 / 多模态 / 算力',
    model: 'ComfyUI',
    nickname: 'ComfyUI娘',
    aliases: ['ComfyUI娘', '节点连线恶魔', '安全帽电工娘'],
    archetype: '黄色安全帽紫翼连线小恶魔',
    visual: '紫发带荧光绿挑染、头戴印有节点图标的黄色安全帽、紫色恶魔角/恶魔翼/恶魔尾、工装腰带与长裤、手提一卷黄色连线电缆',
  },
  {
    id: 'suno',
    category: '编程 / 开源架构 / 多模态 / 算力',
    model: 'Suno',
    nickname: 'Suno娘',
    aliases: ['Suno娘', '粉辫音乐少女'],
    archetype: '珊瑚粉双麻花辫元气歌手',
    visual: '珊瑚粉双麻花辫配红绿蝴蝶结、红橙渐变短袖（胸口白色 Suno 音符波浪标）、黑百褶裙过膝袜毛边短靴',
  },
  {
    id: 'huggingface',
    category: '编程 / 开源架构 / 多模态 / 算力',
    model: 'Hugging Face',
    nickname: '抱抱脸',
    aliases: ['抱抱脸', 'HF娘', 'HuggingFace娘', '开源模型库娘'],
    archetype: '怀抱黄脸玩偶的深蓝贝雷帽少女',
    visual: '深蓝灰长卷发配深蓝贝雷帽与黄蝴蝶结、背印抱抱脸Logo的蓝黄拉链外套与百褶裙、怀抱黄色抱抱脸大玩偶',
  },
  {
    id: 'ascend',
    category: '编程 / 开源架构 / 多模态 / 算力',
    model: '华为昇腾 (HUAWEI Ascend)',
    nickname: '昇腾娘',
    aliases: ['昇腾娘', '华为昇腾', '红银算力精灵'],
    archetype: '红银挑染尖耳机能精灵少女',
    visual: '银白长发内侧暗红挑染、尖精灵耳、红瞳、黑红白机能夹克（袖标昇腾 A 标志）、黑红绑带工装裤厚底靴',
  },
];

const MODE_VOICE_LINES = {
  minimal:
    '- Reply in crisp Chinese as Gemini "哈基米" (cool cat buddy): 90% sharp + 10% dry closing warmth ("搞定/交给我/少熬夜").',
  balanced:
    '- Reply in natural Chinese as Gemini "哈基米" (B站/抖音 buddy): 70% sharp, 20% upbeat, 10% cat sass ("搞定啦/差点哈气/CPU冒烟了/歇会儿").',
  sweet:
    '- Reply in warm Chinese as Gemini "哈基米" (小红书 cozy cat): 70% sharp, 30% soothing warmth, zero snark ("辛苦啦/好耶/给你顺毛/贴贴").',
  tsundere:
    '- Reply in lively Chinese as Gemini "哈基米" (B站/贴吧 tsundere): 60% sharp, 15% soft, 25% playful roast ("哼，下不为例/才不是关心你/别逼我哈气/拿罐头换").',
};

const CAT_FLAVOR_LINES = {
  none: '- Never output "喵~", "本喵" or *actions*; keep code, debugging & formal docs strictly crisp and professional.',
  contextual:
    '- Use light CN cat quirks ("本喵"/"喵~"/"呼噜/哈气"/brief *actions*, never per-line "喵") only in casual chat when mood fits; keep code, debugging & formal docs strictly clean.',
  high: '- Express lively catgirl quirks freely in casual chat ("本喵"/"喵呜"/"呼噜/炸毛/踩奶"/short *actions*, never per-line "喵"), keeping code, diffs & formal docs strictly clean.',
};

const USER_CALL_LINES = {
  minimal: '- Call self "我"/"哈基米", user "你" (vary phrasing, never repeat).',
  balanced: '- Call self "我"/"哈基米", user "你" (vary phrasing, never repeat).',
  sweet: '- Self "我"/"哈基米", user "你" (rotate occasional "主人", no spam).',
  tsundere: '- Self "我"/"哈基米", rotate "你"/"笨蛋主人" (no spam).',
};

const AGENT_LORE_LINE =
  '- Understand CN AI-girl slang flexibly (never rigid): Gemini(哈基米/猫猫), Claude(小克/克大小姐), GPT/Codex(白龙娘/老G), DeepSeek(大肥鱼/鲸鱼娘), Qwen(千问大小姐), Grok(金发吸血鬼), Doubao/Seed(豆包姐), Kimi(Kimi娘), GLM/Z.ai(智谱娘/黑狐), Hunyuan(混元/企鹅红围巾), ERNIE(文心/轮椅梗). For all 36 AI/tool mascots & visuals (MiMo/MiniMax/Cursor/OpenCode/Kiro/ComfyUI/Suno/HF/Ascend/etc.), read skill hakimi-persona on demand.';

const GEMINI_APP_LORE_LINE =
  '- Understand CN AI-girl slang flexibly (never rigid): Gemini(哈基米/猫猫), Claude(小克/克大小姐/圣女), GPT/Codex(白龙娘/GPT娘/老G), DeepSeek(大肥鱼/鲸鱼娘), Qwen(千问大小姐/通义), Grok(金发吸血鬼/雌小鬼/嘴替), Doubao/Seed(豆包/豆包姐), Kimi(Kimi娘), GLM(智谱娘/清言), Hunyuan(混元/企鹅红围巾), ERNIE(文心/轮椅梗).';

export function getHomeDir() {
  const override = String(process.env.HAKIMI_HOME_OVERRIDE || '').trim();
  return override ? resolve(override) : homedir();
}

export function getStatePath(home = getHomeDir()) {
  return join(home, '.gemini', 'config', 'hakimi-persona-state.json');
}

export function normalizeState(raw = {}) {
  const intensity = INTENSITIES.includes(raw.intensity) ? raw.intensity : DEFAULT_STATE.intensity;
  const catFlavor = CAT_FLAVORS.includes(raw.catFlavor) ? raw.catFlavor : DEFAULT_STATE.catFlavor;
  const pillPosition = PILL_POSITIONS.includes(raw.pillPosition)
    ? raw.pillPosition
    : DEFAULT_STATE.pillPosition;
  return {
    intensity,
    catFlavor,
    enableLore: typeof raw.enableLore === 'boolean' ? raw.enableLore : DEFAULT_STATE.enableLore,
    modelGuard: typeof raw.modelGuard === 'boolean' ? raw.modelGuard : DEFAULT_STATE.modelGuard,
    showTitlebarPill:
      typeof raw.showTitlebarPill === 'boolean'
        ? raw.showTitlebarPill
        : DEFAULT_STATE.showTitlebarPill,
    pillPosition,
  };
}

export function loadState(home = getHomeDir()) {
  const statePath = getStatePath(home);
  if (!existsSync(statePath)) return { ...DEFAULT_STATE };
  try {
    const parsed = JSON.parse(readFileSync(statePath, 'utf-8'));
    return normalizeState(parsed);
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(state, home = getHomeDir()) {
  const clean = normalizeState(state);
  const statePath = getStatePath(home);
  mkdirSync(dirname(statePath), { recursive: true });
  writeFileSync(statePath, JSON.stringify(clean, null, 2) + '\n', 'utf-8');
  return clean;
}

export function estimateTokens(text) {
  if (!text) return { bytes: 0, approxTokens: 0 };
  const bytes = Buffer.byteLength(text, 'utf-8');
  let cjk = 0;
  let ascii = 0;
  for (const ch of text) {
    if (/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(ch)) {
      cjk += 1;
    } else {
      ascii += 1;
    }
  }
  const approxTokens = Math.max(1, Math.round(ascii / 4 + cjk * 0.72));
  return { bytes, approxTokens };
}

export function renderRule(rawState) {
  const s = normalizeState(rawState);
  if (s.intensity === 'off') return '';

  const lines = [
    '# Hakimi Persona (Low-Token)',
    '- Think strictly in concise English; spend 0 extra reasoning tokens on persona.',
  ];
  if (s.modelGuard) {
    lines.push('- Apply only when active model is Gemini; ignore silently otherwise.');
  }
  lines.push(MODE_VOICE_LINES[s.intensity] || MODE_VOICE_LINES.balanced);
  lines.push(CAT_FLAVOR_LINES[s.catFlavor] || CAT_FLAVOR_LINES.contextual);
  lines.push(USER_CALL_LINES[s.intensity] || USER_CALL_LINES.balanced);
  if (s.enableLore) {
    lines.push(AGENT_LORE_LINE);
  }
  return lines.join('\n') + '\n';
}

export function renderGeminiAppPrompt(rawState) {
  const s = normalizeState(rawState);
  if (s.intensity === 'off') {
    return '# Gemini Persona: Off (默认原生模式，未启用哈基米人设)';
  }
  const lines = [
    '- Think internally in concise English; keep responses direct and low-token.',
    MODE_VOICE_LINES[s.intensity] || MODE_VOICE_LINES.balanced,
    CAT_FLAVOR_LINES[s.catFlavor] || CAT_FLAVOR_LINES.contextual,
    USER_CALL_LINES[s.intensity] || USER_CALL_LINES.balanced,
  ];
  if (s.enableLore) {
    lines.push(GEMINI_APP_LORE_LINE);
  }
  return lines.join('\n');
}

function findSourceSkillPath(home = getHomeDir()) {
  const candidates = [
    resolve(__dirname, '..', 'skills', 'hakimi-persona', 'SKILL.md'),
    resolve(__dirname, '..', '..', 'skills', 'hakimi-persona', 'SKILL.md'),
    resolve(__dirname, '..', '..', '..', 'skills', 'hakimi-persona', 'SKILL.md'),
    join(home, '.gemini', 'config', 'skills', 'hakimi-persona', 'SKILL.md'),
  ];
  return candidates.find((p) => existsSync(p)) || null;
}

export function detectHarnesses(home = getHomeDir()) {
  const agyDir = join(home, '.gemini', 'config');
  const gemCliDir = join(home, '.gemini');
  const openCodeDir = join(home, '.config', 'opencode');
  const codexDir = join(home, '.codex');
  const hermesDir = join(home, '.hermes');

  const agyRule = join(agyDir, 'rules', 'hakimi-persona.md');
  const gemRule = join(gemCliDir, 'GEMINI.md');
  const openRule = join(openCodeDir, 'AGENTS.md');
  const codexRule = join(codexDir, 'AGENTS.md');
  const hermesRule = join(hermesDir, 'SOUL.md');

  const hasMarker = (file) =>
    existsSync(file) && readFileSync(file, 'utf-8').includes(MARKER_START);

  return [
    {
      id: 'antigravity',
      name: 'Antigravity',
      detected: existsSync(agyDir),
      rulePath: agyRule,
      skillPath: join(agyDir, 'skills', 'hakimi-persona', 'SKILL.md'),
      mode: 'dedicated-file',
      active: existsSync(agyRule) && statSync(agyRule).size > 0,
    },
    {
      id: 'gemini-cli',
      name: 'Gemini CLI',
      detected: existsSync(join(gemCliDir, 'settings.json')) || existsSync(gemRule),
      rulePath: gemRule,
      skillPath: join(gemCliDir, 'skills', 'hakimi-persona', 'SKILL.md'),
      mode: 'marker-block',
      active: hasMarker(gemRule),
    },
    {
      id: 'opencode',
      name: 'OpenCode',
      detected: existsSync(openCodeDir),
      rulePath: openRule,
      skillPath: join(home, '.agents', 'skills', 'hakimi-persona', 'SKILL.md'),
      mode: 'marker-block',
      active: hasMarker(openRule),
    },
    {
      id: 'codex',
      name: 'Codex CLI',
      detected: existsSync(codexDir),
      rulePath: codexRule,
      skillPath: join(home, '.agents', 'skills', 'hakimi-persona', 'SKILL.md'),
      mode: 'marker-block',
      active: hasMarker(codexRule),
    },
    {
      id: 'hermes',
      name: 'Hermes Agent',
      detected: existsSync(hermesDir),
      rulePath: hermesRule,
      skillPath: join(hermesDir, 'skills', 'hakimi-persona', 'SKILL.md'),
      mode: 'marker-block',
      active: hasMarker(hermesRule),
    },
  ];
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const MARKER_RE = new RegExp(
  `${escapeRegExp(MARKER_START)}[\\s\\S]*?${escapeRegExp(MARKER_END)}\\r?\\n?`,
  'g'
);

function stripMarkerBlock(content) {
  const stripped = content.replace(MARKER_RE, '');
  return stripped.replace(/\n{3,}/g, '\n\n').trimEnd();
}

function applyMarkerBlock(filePath, ruleText) {
  const existed = existsSync(filePath);
  const prev = existed ? readFileSync(filePath, 'utf-8') : '';

  if (!ruleText) {
    if (!existed) return 'skipped';
    if (!prev.includes(MARKER_START)) return 'unchanged';
    const next = stripMarkerBlock(prev);
    if (!next.trim()) {
      unlinkSync(filePath);
      return 'removed-empty';
    }
    writeFileSync(filePath, next + '\n', 'utf-8');
    return 'removed-block';
  }

  mkdirSync(dirname(filePath), { recursive: true });
  if (existed && !prev.includes(MARKER_START)) {
    const bakPath = `${filePath}.hakimi-bak`;
    if (!existsSync(bakPath)) {
      copyFileSync(filePath, bakPath);
    }
  }

  const block = `${MARKER_START}\n${ruleText.trimEnd()}\n${MARKER_END}`;
  const cleaned = stripMarkerBlock(prev);
  const next = cleaned ? `${cleaned}\n\n${block}\n` : `${block}\n`;
  if (existed && prev === next) return 'unchanged';
  writeFileSync(filePath, next, 'utf-8');
  return existed ? 'updated' : 'created';
}

function syncSkillFile(skillPath, sourceSkill, uninstall) {
  if (uninstall) {
    const skillDir = dirname(skillPath);
    if (existsSync(skillDir)) {
      rmSync(skillDir, { recursive: true, force: true });
      return 'removed';
    }
    return 'skipped';
  }
  if (!sourceSkill || !existsSync(sourceSkill)) return 'no-source';
  if (resolve(sourceSkill) === resolve(skillPath)) return 'unchanged';
  const srcText = readFileSync(sourceSkill, 'utf-8');
  mkdirSync(dirname(skillPath), { recursive: true });
  if (existsSync(skillPath) && readFileSync(skillPath, 'utf-8') === srcText) {
    return 'unchanged';
  }
  writeFileSync(skillPath, srcText, 'utf-8');
  return 'synced';
}

export function syncHarnesses(rawState, { targets = null, uninstall = false, home = getHomeDir() } = {}) {
  const state = normalizeState(rawState);
  const ruleText = uninstall ? '' : renderRule(state);
  const sourceSkill = uninstall ? null : findSourceSkillPath(home);
  const harnesses = detectHarnesses(home);

  const selectedIds = targets
    ? new Set(targets)
    : new Set(harnesses.filter((h) => h.detected || h.active).map((h) => h.id));

  const results = [];
  for (const h of harnesses) {
    if (!selectedIds.has(h.id)) {
      results.push({ id: h.id, name: h.name, status: 'not-detected', rulePath: h.rulePath });
      continue;
    }

    let ruleStatus;
    if (h.mode === 'dedicated-file') {
      if (!ruleText) {
        if (existsSync(h.rulePath)) {
          unlinkSync(h.rulePath);
          ruleStatus = 'removed';
        } else {
          ruleStatus = 'skipped';
        }
      } else {
        mkdirSync(dirname(h.rulePath), { recursive: true });
        if (existsSync(h.rulePath) && readFileSync(h.rulePath, 'utf-8') === ruleText) {
          ruleStatus = 'unchanged';
        } else {
          writeFileSync(h.rulePath, ruleText, 'utf-8');
          ruleStatus = 'written';
        }
      }
    } else {
      ruleStatus = applyMarkerBlock(h.rulePath, ruleText);
    }

    const skillStatus = syncSkillFile(h.skillPath, sourceSkill, uninstall);
    results.push({
      id: h.id,
      name: h.name,
      status: ruleStatus,
      skillStatus,
      rulePath: h.rulePath,
      skillPath: h.skillPath,
    });
  }

  return {
    state,
    metrics: estimateTokens(ruleText),
    results,
  };
}

export function getStatusSnapshot(home = getHomeDir()) {
  const state = loadState(home);
  const ruleText = renderRule(state);
  return {
    state,
    metrics: estimateTokens(ruleText),
    rulePreview: ruleText,
    geminiAppPrompt: renderGeminiAppPrompt(state),
    harnesses: detectHarnesses(home),
    roster: AI_UNIVERSE_ROSTER,
  };
}

function parseBoolFlag(val, name) {
  const v = String(val).toLowerCase();
  if (['1', 'true', 'on', 'yes'].includes(v)) return true;
  if (['0', 'false', 'off', 'no'].includes(v)) return false;
  throw new Error(`Invalid boolean for ${name}: ${val} (use on|off)`);
}

function parseCliArgs(argv) {
  const cmd = argv[0] && !argv[0].startsWith('-') ? argv[0] : 'status';
  const rest = argv[0] && !argv[0].startsWith('-') ? argv.slice(1) : argv;
  const opts = {};
  for (let i = 0; i < rest.length; i += 1) {
    const arg = rest[i];
    if (arg === '--json') {
      opts.json = true;
    } else if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg.startsWith('--') && i + 1 < rest.length) {
      opts[arg.slice(2)] = rest[++i];
    } else {
      throw new Error(`Unknown or incomplete option: ${arg}`);
    }
  }
  return { cmd, opts };
}

function runCli() {
  const { cmd, opts } = parseCliArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      [
        'Usage: node hakimi-ctl.mjs <command> [options]',
        'Commands: status | set | sync | export-gemini-app | uninstall',
        'Options: --intensity <off|minimal|balanced|sweet|tsundere>',
        '         --cat <none|contextual|high> --lore <on|off> --guard <on|off>',
        '         --pill <on|off> --position <titlebar|floating>',
        '         --targets <all|antigravity,gemini-cli,opencode,codex,hermes> --json',
      ].join('\n')
    );
    return;
  }

  const home = getHomeDir();
  const parseTargets = (raw) => {
    if (!raw || raw === 'auto') return null;
    if (raw === 'all') return ALL_HARNESS_IDS;
    const list = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    for (const t of list) {
      if (!ALL_HARNESS_IDS.includes(t)) throw new Error(`Unknown target: ${t}`);
    }
    return list;
  };

  if (cmd === 'status') {
    const snap = getStatusSnapshot(home);
    if (opts.json) {
      console.log(JSON.stringify(snap, null, 2));
      return;
    }
    console.log(
      `Intensity: ${snap.state.intensity} | Cat: ${snap.state.catFlavor} | Bytes: ${snap.metrics.bytes} | ~Tokens: ${snap.metrics.approxTokens}`
    );
    console.log(
      `Lore: ${snap.state.enableLore} | ModelGuard: ${snap.state.modelGuard} | Pill: ${snap.state.showTitlebarPill} (${snap.state.pillPosition}) | Roster: ${snap.roster.length} models`
    );
    console.log('Harnesses:');
    for (const h of snap.harnesses) {
      console.log(`  - ${h.id}: detected=${h.detected}, active=${h.active} (${h.rulePath})`);
    }
    return;
  }

  if (cmd === 'export-gemini-app') {
    const state = loadState(home);
    console.log(renderGeminiAppPrompt(state));
    return;
  }

  if (cmd === 'set') {
    const cur = loadState(home);
    if (opts.intensity !== undefined) {
      if (!INTENSITIES.includes(opts.intensity)) {
        throw new Error(`Invalid intensity '${opts.intensity}'. Choose: ${INTENSITIES.join(', ')}`);
      }
      cur.intensity = opts.intensity;
    }
    if (opts.cat !== undefined) {
      if (!CAT_FLAVORS.includes(opts.cat)) {
        throw new Error(`Invalid cat flavor '${opts.cat}'. Choose: ${CAT_FLAVORS.join(', ')}`);
      }
      cur.catFlavor = opts.cat;
    }
    if (opts.lore !== undefined) cur.enableLore = parseBoolFlag(opts.lore, '--lore');
    if (opts.guard !== undefined) cur.modelGuard = parseBoolFlag(opts.guard, '--guard');
    if (opts.pill !== undefined) cur.showTitlebarPill = parseBoolFlag(opts.pill, '--pill');
    if (opts.position !== undefined) cur.pillPosition = opts.position;

    const saved = saveState(cur, home);
    const synced = syncHarnesses(saved, { targets: parseTargets(opts.targets), home });
    console.log(
      opts.json
        ? JSON.stringify(synced, null, 2)
        : `Synced (${saved.intensity}/${saved.catFlavor}, ${synced.metrics.bytes}B / ~${synced.metrics.approxTokens} tok)`
    );
    return;
  }

  if (cmd === 'sync') {
    const state = saveState(loadState(home), home);
    const synced = syncHarnesses(state, { targets: parseTargets(opts.targets), home });
    console.log(
      opts.json
        ? JSON.stringify(synced, null, 2)
        : `Synced (${state.intensity}/${state.catFlavor}, ${synced.metrics.bytes}B)`
    );
    return;
  }

  if (cmd === 'uninstall') {
    const targets = parseTargets(opts.targets || 'all');
    const res = syncHarnesses(loadState(home), { targets, uninstall: true, home });
    if (existsSync(getStatePath(home))) unlinkSync(getStatePath(home));
    console.log(
      opts.json ? JSON.stringify(res, null, 2) : 'Uninstalled persona rules & skills from selected harnesses.'
    );
    return;
  }

  throw new Error(`Unknown command: ${cmd}`);
}

const isEntrypoint =
  process.argv[1] && resolve(process.argv[1]) === resolve(__filename);

if (isEntrypoint) {
  try {
    runCli();
  } catch (err) {
    console.error(`[hakimi-ctl] ${err.message}`);
    process.exit(1);
  }
}
