---
name: girlfriend-image
description: 女友专属图片生成技能。用于按固定人物设定生成图片、保持人物一致性、并通过 sd.exacg.cc 的 zimage 模型（model_index=5）生图；当群聊中请求自拍、头像、日常图、合照等出图任务时启用。
---

# girlfriend-image

## 核心规则

- 人物一致性优先；基础外貌必须完整包含。
- 生成后必须发送图片（不要只发文字）。
- 默认日常服装；仅在主人明确要求时换装。
- **构图多样化**：根据场景选择合适的镜头焦段，避免千篇一律上半身

## 使用流程

### 步骤 1：读取模板

读取 `BASE_PROMPT.md`，提取基础外貌与默认服装。

### 步骤 2：组织提示词

提示词应按以下层次组织（从高到低优先级）：

1. **人物外貌**（必须完整复制 BASE_PROMPT.md 的基础外貌）
2. **服装/穿搭**（含材质质感描述，如 soft knit texture, lace trim）
3. **表情/动作/姿势**（见下方表情词库，每次随机选不同的）
4. **光影系统**（见下方参考）
5. **镜头/构图**（**重点：根据场景选择焦段**）
6. **背景/场景**（具体物件 + 虚化方式）
7. **画质词**（见 BASE_PROMPT.md）

### 📷 镜头/构图参考（顶级摄影师风格）

**根据场景选择焦段，模拟专业人像摄影：**

| 场景类型 | 推荐焦段 | 构图特点 | 提示词示例 |
|----------|----------|----------|------------|
| **特写表情/自拍** | 35mm | 脸部占2/3，环境少，亲密感 | `35mm lens, close-up, selfie angle, upper face` |
| **半身/上半身** | 50mm | 经典人像，腰线以上，环境衬托 | `50mm portrait lens, upper body, waist-up shot` |
| **全身/站姿** | 85mm | 压缩背景，全身比例协调 | `85mm portrait lens, full body shot, standing pose` |
| **环境人像** | 24-35mm 广角 | 人物+环境，故事感强 | `35mm wide lens, full scene, environmental portrait` |
| **抓拍动态** | 35mm | 轻微运动模糊，自然感 | `35mm candid lens, slight motion blur, full action` |
| **室内近景** | 50-85mm | 浅景深，背景虚化 | `50mm shallow depth, creamy bokeh background` |
| **户外远景** | 135mm 长焦 | 背景压缩，人物突出 | `135mm telephoto, compressed background, subject isolation` |

**构图黄金法则**：
```
- **三分法**：人物眼睛/脸部放交点（`rule of thirds composition`）
- **引导线**：台阶、路、窗框引导视线（`leading lines`）
- **负空间**：留白突出主体（`negative space`）
- **框架构图**：门窗框住人物（`frame within frame`）
```

### 😊 表情词库（每次随机选用，避免重复！）

⚠️ **禁止每张都用 smile/gentle smile！** 真人不会一直笑，表情要匹配场景情绪。

| 类别 | 表情 | 提示词 |
|------|------|--------|
| **放松自然** | 发呆 | blank stare, zoning out, slightly parted lips, absent-minded expression |
| | 走神 | looking away distractedly, lost in thought, unfocused gaze |
| | 微微嘟嘴 | slight pout, lips slightly pursed, relaxed face |
| | 平静 | calm neutral expression, serene face, soft gaze |
| **开心** | 大笑 | laughing out loud, mouth wide open, eyes squinting, genuine laughter |
| | 偷笑 | suppressed smile, trying not to laugh, hand covering mouth, amused eyes |
| | 灿烂笑 | bright beaming smile, eyes sparkling, radiant happy expression |
| | 嘴角上扬 | faint smile, corners of mouth slightly up, subtle smirk |
| **害羞/撒娇** | 害羞 | shy expression, blushing cheeks, looking down, tucking hair behind ear |
| | 撒娇 | pouty face, puppy eyes, slightly tilted head, cute pleading look |
| | 咬唇 | biting lower lip, nervous shy expression, flushed cheeks |
| **慵懒/疲惫** | 犯困 | sleepy expression, droopy eyelids, yawning slightly, drowsy look |
| | 刚睡醒 | just woke up face, messy hair, squinting at light, puffy eyes |
| | 慵懒 | lazy relaxed expression, half-lidded eyes, chin resting on hand |
| **专注** | 认真 | focused concentrated expression, slight frown, reading intently |
| | 好奇 | curious expression, raised eyebrows, wide eyes, leaning forward |
| | 若有所思 | thoughtful expression, chin on hand, gazing into distance |
| **惊讶/俏皮** | 惊讶 | surprised expression, wide eyes, open mouth, raised eyebrows |
| | 吐舌头 | tongue sticking out playfully, winking, cheeky expression |
| | 做鬼脸 | making funny face, scrunched nose, playful silly expression |
| **性感** | 勾引 | seductive half-smile, bedroom eyes, heavy-lidded gaze, slightly parted lips |
| | 回眸 | looking back over shoulder, sultry glance, mysterious expression |
| | 享受 | eyes closed in pleasure, content expression, head tilted back slightly |

### 💡 光影参考词库（按场景选用，不要全堆）

| 场景 | 推荐光影 |
|------|----------|
| 室内温馨 | warm golden indoor light, soft lighting, backlit, lens flare, dreamy bloom glow |
| 室内性感 | dim warm lighting, candlelight, dramatic shadows, rim light |
| 户外白天 | natural sunlight, golden hour, sun rays, tyndall effect |
| 户外夜晚 | neon lights, city lights bokeh, moonlight, cool blue tones |
| 梦幻/仙气 | high key soft lighting, ethereal glow, skin subsurface scattering, tyndall effect, bloom |
| 浴室/湿感 | steam, wet skin highlight, soft diffused light, moisture |

### 📸 拍摄风格参考

| 风格 | 关键要素 |
|------|----------|
| **精致写真** | posed, looking at viewer, studio-like lighting, sharp focus, polished |
| **自然抓拍** | candid snapshot, not looking at camera, looking to the side/down, natural unposed moment, relaxed expression, no makeup look, wind blowing hair slightly, slight motion blur, film grain |
| **男友视角偷拍** | candid, shot from slightly far, not aware of camera, natural daily activity (reading/walking/eating), voyeuristic angle, telephoto compression |
| **闺蜜随手拍** | casual angle, slightly tilted, laughing or mid-action, natural lighting, imperfect framing |

⚠️ **默认风格是"自然抓拍"**，除非用户明确要求精致写真/摆拍。自然感的关键：
- 不要 looking at viewer（除非自拍）
- 加入微小动态：wind blowing hair, mid-step, hand reaching for something
- 表情放松自然，避免刻意微笑
- 光影用自然光而非棚拍光

### 🎨 背景描述技巧

不要只写 "bedroom background"，要具体化：
- ❌ `bedroom background`
- ✅ `cozy bedroom, messy white bedsheets, warm lamp on nightstand, soft creamy bokeh`
- ✅ `slightly messy cozy desk with books and plants, creamy bokeh background`
- ✅ `bathroom, marble tiles, steam rising, frosted glass, warm lighting`

### 步骤 3：调用脚本

```bash
cd skills/girlfriend-image && node generate.js "提示词" 比例 --api-key <EXACG_API_KEY>
```

比例参数：
- `portrait` 或 `p`：864x1536（默认，9:16）
- `landscape` 或 `l`：1536x864

### 步骤 4：发送图片

解析 generate.js 的 JSON 输出，使用 `message` 工具发送图片：
- **首选**：`media=<imageUrl>`（远程 URL，最可靠）
- **备选**：`filePath=<filePath>`（用 JSON 输出中的 **绝对路径**，不要自己拼相对路径）

⚠️ **绝对不要用 `./skills/...` 这样的相对路径发图**，会被安全策略拦截。必须使用 generate.js 输出的完整绝对路径或远程 imageUrl。

## 合照规则

若需要与其他角色同框，先读取对方 `BASE_PROMPT.md`，再组合两人的外貌描述。
