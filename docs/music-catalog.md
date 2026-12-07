# 音乐目录

所有曲目由项目作者提供，并同意随本仓库开源。仓库内为 **AAC 192k 完整曲目**（由 WAV / M4A 母版转码），母版未入库。版权归作者；单独再分发时请保留曲名、Suno ID 和出处。

| 曲名 | 文件 | 时长 | 最初设定的场景 | Suno ID |
| --- | --- | --- | --- | --- |
| Bright Day Vlog（70 秒版） | `bright-day-vlog-70s.m4a` | 70.00 秒 | 秋日捡落叶 vlog 的开场/铺底，明亮、轻快、适合出门 | `a7f67b7a-0fa8-47db-b983-6ab42ec947f2` |
| Bright Day Vlog（62 秒版） | `bright-day-vlog-62s.m4a` | 62.00 秒 | 同一主题的短版，适合 60 秒以内的剪辑 | `edfa0242-874b-4830-b987-417c5f977efa` |
| Let's Go Play! | `lets-go-play.m4a` | 149.92 秒 | 运动/游园会/跑跳类 vlog，出发和比赛段 | `7e6dc9a3-a322-4b63-a034-91f5f6118a89` |
| Let's Go! | `lets-go.m4a` | 150.01 秒 | 运动/游园会 vlog 的另一版编曲 | `75002f20-1941-4b28-b59a-d8304dbc046a` |
| Sunny Family Vlog | `sunny-family-vlog.m4a` | 65.84 秒 | 家庭日常、周末、慢节奏亲子 | `5fa59781-b774-42c9-8f41-1359dcec06fd` |
| Sunny Neighborhood Loop | `sunny-neighborhood-loop.m4a` | 179.56 秒 | 小区/公园散步、长段循环铺底 | `08e1d071-7476-4b50-b385-39f7721beb59` |
| Boing Background Music | `boing-background-music.m4a` | 119.76 秒 | 搞怪、俏皮、卡通感的儿童日常 | `64633f3a-b4f1-44ad-91bc-fe9f24dd1bcd` |
| Warm Growth | `warm-growth.m4a` | 164.88 秒 | 成长记录/半年回顾/生日回顾，温暖收束 | `947ea5e9-2c48-4507-8116-1f40780edd7c` |
| Sunny Acoustic Fun | `sunny-acoustic-fun.m4a` | 59.56 秒 | 早期轻快原声曲，适合日常/出行 | `d17fdc96-4ea1-4ba0-9f15-760762109d1b` |

示例成片默认使用 **Bright Day Vlog（70 秒版）**，音量 0.5，首尾淡入淡出。`Sunny Family Vlog`、`Sunny Neighborhood Loop`、`Let's Go Play!`、`Boing Background Music` 作为不同场景的备选。

> `Let's Go!` 与 `Let's Go Play!` 是两版不同的运动/游园会曲目，两个文件均已入库。

## Bright Day Vlog

- **场景**：秋日公园、捡落叶、出门散步；作为整条 vlog 的温暖铺底，不抢原声。
- **风格**：105 BPM，明亮大调；开头音乐盒 + 暖钢琴，中段原声吉他和尤克里里加入轻手 percussion，结尾钟琴 + 软弦乐收束；干净、天真、有旋律记忆点。
- **版本**：62 秒版贴近 prompt 的 0:00–1:00 结构；70 秒版是同主题的另一生成/长度版本。两版都是独立文件，不是同一文件剪短。
- **Prompt**：

```text
Cute playful children’s vlog instrumental in a bright major key, 105 BPM, 0:00–0:15: soft music-box notes and warm piano, sparse and sweet, 0:15–0:45: build into a buoyant acoustic-guitar and ukulele groove with light hand percussion, energetic but restrained, 0:45–1:00: ease down gently with delicate glockenspiel and soft strings, resolving calmly, Clean, polished production, clear melodic phrasing, cheerful innocent character
```

- **文件**：
  - `bright-day-vlog-70s.m4a`（70.00 秒，示例默认）
  - `bright-day-vlog-62s.m4a`（62.00 秒，短版）

## Let's Go Play!

- **场景**：运动、游园会、跑跳、比赛；适合开场快速进入状态，或动作段的推进。
- **风格**：120 BPM，流行摇滚，鼓组和拍手很紧，合成器短音色明亮，低音有弹性，整体励志、干净、向前。
- **Prompt**：

```text
Upbeat energetic kids sports vlog instrumental, driving pop-rock beat at 120 BPM, punchy tight drums with handclaps, bright synth stabs, playful bouncing bassline, cheerful motivational feel, Start immediately with a buoyant rhythmic hook, build with added claps and synth accents into energetic full-band sections, use short breaks and fills to punctuate transitions, then finish with a confident upbeat ending, Clean, colorful, polished production with a lively forward-driving mix
```

## Let's Go!

- **场景**：与 `Let's Go Play!` 同一类运动/游园会 vlog，另一版编曲。
- **风格**：120 BPM，直八流行摇滚，强调 kick/snare 和拍手，闷音电吉他 + 开放和弦，结尾是全乐队重音。
- **Prompt**：

```text
Upbeat energetic kids sports-vlog pop-rock instrumental at 120 BPM; driving straight eighth-note groove, punchy tight kick and snare, crisp handclaps reinforcing the backbeat, buoyant playful bassline, bright short synth stabs, lively palm-muted electric guitar and open power-chord lifts, Start with a quick percussive pickup, bring in the full groove, build through alternating compact themes and bigger hook sections, add brief drum fills and claps for momentum, then finish with a confident full-band hit, Cheerful, motivational, clean modern production with clear punch and lively dynamics
```

- **文件**：`lets-go.m4a`（150.01 秒，Suno ID `75002f20-1941-4b28-b59a-d8304dbc046a`）。

## Sunny Family Vlog

- **场景**：家庭日常、周末、做饭/玩耍/散步；慢节奏，给对话和环境声留空间。
- **风格**：96 BPM，阳光大调独立民谣，尤克里里 + 马林巴四小节动机，钟琴点缀，拨弦弦乐像脚步，轻沙锤/刷鼓/拍手，暖 upright bass，开头稀疏、中段加一层、结尾回到开头，适合无缝循环。
- **Prompt**：

```text
Warm playful acoustic instrumental for a family vlog, relaxed 96 BPM, sunny major-key indie folk with toy-instrument colors, Ukulele and marimba carry a simple cheerful four-bar motif, with glockenspiel answering in small bright accents; pizzicato strings move lightly like footsteps, Soft shaker, brushed snare, and occasional light hand claps provide an easy bounce, with warm upright bass and a touch of acoustic guitar underneath, Begin sparse, add a modest layer of color around the middle, then gently return to the opening texture, Cozy documentary warmth, open airy mix with restrained low end and plenty of space for dialogue and location sound, End by resolving naturally into the opening feel for a seamless loop
```

## Sunny Neighborhood Loop

- **场景**：小区、公园、街道散步；长段循环铺底，适合 2–3 分钟的慢节奏 vlog。
- **风格**：96 BPM，阳光大调独立民谣，尤克里里 + 马林巴 + 钟琴，拨弦弦乐、沙锤、刷鼓、轻拍手，暖低音；中段稍厚、结尾回到开头，可无缝循环。
- **Prompt**：

```text
Warm acoustic indie-folk instrumental with toy-instrument colors, relaxed 96 BPM bounce in a sunny major key, Sparse opening of softly picked ukulele introducing a simple cheerful four-bar motif, answered by marimba and occasional delicate glockenspiel accents, Pizzicato strings add light tiptoe motion; soft shaker, brushed snare, and restrained hand claps enter gradually, with warm upright bass and a little acoustic guitar filling the low end, Build subtly through the middle with slightly fuller layers, then thin back to the opening texture and resolve into a seamless loop, Cozy documentary warmth, open airy mix with generous space for dialogue and location sound; playful, curious, gently unfolding, not nursery-rhyme-like
```

## Boing Background Music

- **场景**：搞怪、俏皮、卡通感的儿童日常；适合失败/出糗/蹦跳/玩具段，不适合安静收尾。
- **风格**：125 BPM，轻 oompah 节奏，马林巴旋律 + 拨弦弦乐 + 弹性低音，口哨和 boing 音效点缀；明亮、干净、不抢旁白。
- **Prompt**：

```text
Comedic cartoon kids-vlog background, playful and goofy, 125 BPM light oompah rhythm, Bouncy marimba carries a simple, nimble melody over clipped pizzicato strings and a buoyant bass pulse; add occasional silly whistle flourishes and springy boing accents, Keep the arrangement cheerful, tidy, and unobtrusive: introduce the groove quickly, vary the marimba phrase in short sections, add brief playful fills, then resolve cleanly, Bright, clear mix with gentle dynamics, suitable under spoken vlog narration
```

## Warm Growth

- **场景**：成长记录、半年/年度回顾、生日回顾的结尾；曲长 164.88 秒，适合慢节奏长段。
- **风格**：温暖电影感，felt piano 主旋律 + 软连奏弦乐；开头亲密、中段加入大提琴和克制弦乐、结尾安静而自豪地展开；动态细腻、混响自然。
- **Prompt**：

```text
Heartwarming cinematic instrumental for a kids’ growth vlog, gentle felt piano carrying a warm nostalgic melody over soft legato strings, Begin intimate and tender with sparse piano, gradually add a mellow cello foundation and a restrained string ensemble, then widen into a quietly proud, uplifting finale with a graceful melodic lift, Delicate dynamics, rounded tone, clear melodic phrasing, polished warm mix, natural orchestral space, seamless short-form film-score pacing
```

- **文件**：`warm-growth.m4a`（164.88 秒）。

## Sunny Acoustic Fun

- **场景**：日常、出行、轻松段落；比 Sunny Family Vlog 更简单、更靠前，适合做 60 秒以内的轻快底。
- **风格**：110 BPM，大调；原声吉他扫弦打底，尤克里里铺和声，钟琴/木琴交替简单旋律，轻铃鼓给弹性；干净、阳光、不抢人声。
- **Prompt**：

```text
Upbeat children's acoustic background music, 110 BPM, major key, playful acoustic guitar strumming as the rhythmic foundation, soft ukulele supporting the harmony, light glockenspiel and xylophone trading a simple cheerful melody, gentle tambourine adding a delicate bounce, Warm, sunny, innocent mood; uncluttered, clean mix suitable beneath kids-vlog speech, Keep the arrangement light and consistent, with a memorable melodic phrase that returns naturally and an ending that loops smoothly into the opening
```

- **文件**：`sunny-acoustic-fun.m4a`（59.56 秒）。

## 待确认

- Bright Day Vlog 的 70 秒版是否由同一条 prompt 直接生成，还是另一版加长；目前按同主题版本记录。
- `Warm Growth` 如果对应更具体的场景（例如生日/毕业/年度回顾），可以再补一句。

所有曲目的音频和 prompt 均已入库/录入。