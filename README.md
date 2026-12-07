# Family Vlog Kit · 宝宝成长 vlog 模板

> 给相册里存了几百段宝宝视频、却一直没时间剪的宝妈：把素材交给 AI Agent，做一条 45–60 秒的温暖竖屏 vlog。
>
> 公园、旅行、生日、动物园、第一次骑车/游泳/上学、居家日常……任何亲子场景都适用；示例用「秋日捡落叶」演示，不是限定主题。
>
> An agent-first Remotion starter kit for turning family photos and videos into a warm vertical vlog — park days, trips, birthdays, zoo visits, firsts, everyday moments. Locally, without uploading your child's media.

| 封面 | 开场 | 四宫格 | 片尾 |
| --- | --- | --- | --- |
| <img src="docs/preview/cover.jpg" width="220" alt="3:4 封面示例" /> | <img src="docs/preview/demo-opening.jpg" width="220" alt="开场画面" /> | <img src="docs/preview/demo-grid.jpg" width="220" alt="示例：秋叶四宫格" /> | <img src="docs/preview/demo-ending.jpg" width="220" alt="片尾画面" /> |

> 预览里的孩子、落叶、黑天鹅、钟楼全部是 **AI 生成的占位图**，是「秋日捡落叶」这一种示例，不是任何真实孩子，也不含任何个人照片、原声或位置信息。换成公园、旅行、生日、动物园或居家素材，同样可以套这套骨架。演示音乐由作者提供并同意随本项目开源；具体授权范围见配乐章节。

---

## 这是什么

一套可以直接跑起来的 Remotion 工程，也是一套写给 AI Agent 的工作说明书：

- **场景**：公园遛娃、周末旅行、生日/节日、动物园/水族馆、第一次骑车/游泳/上学、居家日常、祖辈来访，都能套同一套骨架。
- **画面**：1080×1920 / 30fps，奶油相纸拼贴、粗描边标题、原生 emoji、慢推近。
- **节奏**：45–60 秒，12 个左右的分镜，适合小红书 / 视频号 / 朋友圈。
- **封面**：独立 3:4 `Still`，1080×1440，不插进视频时间轴。
- **素材**：照片和视频混用；照片放进相纸卡，视频做满屏；3:4 竖拍单独放 4:5 卡。
- **声音**：保留现场原声的做法、背景音乐音量与 duck 曲线、可随仓库分发的示例音乐。
- **Agent**：`AGENTS.md` + `skills/family-vlog/SKILL.md`，把"看素材 → 定故事 → 搭时间线 → 检查 → 导出"写成可执行流程。
- **隐私默认**：真实素材目录被 `.gitignore` 排除；演示素材全部是 AI 占位图。

示例来自一期真实的「秋日捡落叶」长片（约 130 秒、27 段）：保留相纸拼贴、描边字、对话气泡、安全区和叙事骨架，去掉真实照片、原声、姓名和地点，压缩成 12 段的 60 秒示例。它只是其中一种写法；换成旅行、生日、动物园或居家素材，结构照样成立。也可以按 `docs/storyboard.md` 扩回 2–3 分钟。

## 适用场景

同一套骨架，换素材和文案就能换主题：

- **公园 / 小区遛娃**：出发 → 发现 → 玩设施 → 手和脚的特写 → 回家。
- **周末旅行**：路上 → 到达 → 第一个惊喜 → 吃喝 → 傍晚 → 回程。
- **生日 / 节日**：布置 → 拆礼物 → 吹蜡烛 → 家人合影 → 一句祝福。
- **动物园 / 水族馆**：进门 → 看到动物 → 孩子的反应 → 细节 → 离开。
- **第一次**：第一次骑车、游泳、上学、看海；重点保留“做到的那一刻”。
- **居家 / 祖辈**：做饭、搭积木、晒太阳、睡前；慢节奏、少转场。

不需要秋天，也不需要公园。示例封面只是「捡落叶」这一种；任何一次出门、一个下午、一个第一次，都可以用同样的开场、发现、动作、环境、互动、结尾。每种场景的镜头清单和文案示例见 [docs/scenarios.md](docs/scenarios.md)。

## 为什么做

手机里最不缺的是素材，最缺的是"开始剪"的那一下。宝妈通常没有时间学剪辑软件，也很难判断一条视频该留哪些镜头、字幕放哪、封面怎么选。

这套骨架不是为秋天或公园设计的，而是为“孩子的一次日常”设计的。旅行、生日、动物园、第一次、在家里玩，都只是把同一组镜头换成不同素材。这个仓库把已经验证过的经验固定下来：

1. 先读素材，再写故事，不凭想象补情节。
2. 一张照片 + 一张相纸 + 一句小字，比复杂转场更耐看。
3. 字幕不贴底、不挡脸、不挡动作；底部和右侧给平台控件留位置。
4. 真实原声只保留听得清的部分；听不清就不猜说话人。
5. 封面单独做，保留孩子的完整动作和腿脚。

Agent 负责重复劳动，你负责最后一眼：这条片子像不像你家孩子。

## 快速开始（人类）

需要 Node.js 20.19+（或 22.13+ / 24+）。

```bash
npm install
npm run dev        # 打开 Remotion Studio 预览
```

工程里已经有一份可播放的示例：`FamilyVlogDemo`（约 59.7 秒，主题是秋日捡落叶）和 `FamilyVlogCover`（3:4 封面）。示例只是版式参考，换成任何亲子场景都可以。

改完之后：

```bash
npm run lint                    # ESLint + TypeScript
npm run render:demo             # 导出 out/family-vlog-demo.mp4
npm run render:cover            # 导出 out/family-vlog-cover.png
```

在 Studio 里也可以直接点 Render。首次渲染时 Remotion 会自动准备浏览器，不需要额外安装。

### 换成你家素材（任何场景）

1. 把照片/视频放进 `public/family/`（这个目录默认不会进 Git）。
2. 在 `src/FamilyVlog.tsx` 里把 `IMG("bike")` 换成你的文件，例如 `staticFile("family/01-arrive.mp4")`、`family/02-cake.jpg`、`family/03-zoo.mp4`。
3. 在 `src/data/copy.ts` 改标题、说明和对话；场景、时间、人物都按真实素材写。
4. 在 `src/Root.tsx` 改总时长（各分镜帧数之和 − 过渡重叠帧数）。
5. `npm run lint`，再在 Studio 里逐段看一遍。

更细的素材规格、命名、转码和封面要求见 [docs/asset-guide.md](docs/asset-guide.md)。

## 给 AI Agent

仓库根目录的 [AGENTS.md](AGENTS.md) 是硬约束，[skills/family-vlog/SKILL.md](skills/family-vlog/SKILL.md) 是可复用的工作流。Claude Code、Cursor、Qoder、Codex 等支持本地文件的 Agent 都可以直接读。

最小工作流：

1. **盘点**：列目录、看尺寸/时长/旋转信息，不先改文件。
2. **看素材**：抽帧读图，找真实发生的事；听不清的对话不猜。
3. **定故事**：6–12 个分镜，写清每段用哪张图/哪段视频、几秒、什么字。
4. **搭时间线**：复用 `src/design/` 的组件，在 `src/FamilyVlog.tsx` 里一段段写；文案进 `src/data/copy.ts`。
5. **检查**：`npm run lint`；渲染代表帧；看安全区、脸、腿脚、emoji 遮挡；检查音频电平。
6. **交付**：先给 Studio 预览；只有用户明确说"导出"才渲染 MP4，且不代替用户发布。

硬规则（详见 `AGENTS.md`）：

- 不把真实宝宝照片/视频/原声提交进 Git，不上传到第三方服务。
- 不凭空编地点、设施、日期和对话；不确定就不写。
- 不覆盖用户已有修改；先读当前文件。
- 不自动发布到小红书/视频号，不代替家长做隐私判断。
- 没有明确授权不导出；导出前确认成片和封面。

## 素材与隐私

演示目录 `public/demo/` 里的 17 张图全部由 AI 生成，提示词与用途见 [docs/placeholders.md](docs/placeholders.md)。它们没有真实人物、真实地址或可识别背景。

用自家素材时，至少检查：

- 画面里有没有幼儿园园服、门牌、车牌、学校名字、常去的固定地点。
- 背景里有没有其他孩子或家长；未经同意不要发布别人的孩子。
- 照片 EXIF 是否还带 GPS；发布前建议去掉。
- 原声里有没有全名、住址、电话。

`public/family/` 已在 `.gitignore` 中。提交前仍然建议跑一次：

```bash
git status --short
```

确认没有 `public/family/`、`out/`、`.env` 或原始素材。更多见 [docs/privacy.md](docs/privacy.md)。

## 配乐

仓库自带 9 个完整示例音频（8 首曲目；Bright Day Vlog 有 62 秒和 70 秒两版），均由项目作者提供并同意随本仓库开源：

- `bright-day-vlog-70s.m4a` / `bright-day-vlog-62s.m4a`：示例成片默认用 70 秒版
- `lets-go-play.m4a` / `lets-go.m4a`：运动/游园会/跑跳，两版编曲
- `sunny-family-vlog.m4a`：家庭日常/周末
- `sunny-neighborhood-loop.m4a`：小区/公园散步，长循环
- `boing-background-music.m4a`：搞怪/卡通/俏皮
- `warm-growth.m4a`、`sunny-acoustic-fun.m4a`：温暖/轻快备选

每首歌最初的场景设定、风格、完整 prompt 和 Suno ID 见 [docs/music-catalog.md](docs/music-catalog.md)。不是 CC0，也不在代码的 MIT 许可范围内；版权归原权利人。随仓库分发仅用于演示这套模板，第三方复用或商用前请先确认授权范围。

给真实成片配乐时：

- 优先用你已购买/已获授权的曲目，保留收据或授权截图。
- 不要把来源不明的音乐提交进仓库。
- 背景音乐约 0.5；有现场对话时压到 0.05 左右，原声保持 1.0。
- 开场 1 秒淡入，结尾 2 秒淡出。

不同场景适合什么风格、BPM 和音量，见 [docs/music-guide.md](docs/music-guide.md)。

## 自定义

- **颜色/字体**：`src/design/theme.ts`（奶油 `#f6f0e4`、相纸 `#fffdf8`、鼠尾草 `#e5ebd8`、暖黄 `#ffd45c`、深棕 `#4f3b25`）。
- **文案**：`src/data/copy.ts`，中文 + 一行英文；对话只写真实听到的话。
- **分镜**：`src/FamilyVlog.tsx`，每个 `TransitionSeries.Sequence` 就是一个可拖动的时间线段。
- **安全区**：底部 370px、右侧 160–180px 留给平台控件；小字末行尽量不超过 y≈1550。
- **封面**：`src/FamilyCover.tsx`，1080×1440；不要塞进视频时间轴。
- **组件**：`FullBleed` 满屏、`PaperCard` 相纸、`PhotoGrid` 四宫格、`SelfieCard` 竖拍聊天、`Ending` 片尾。

## 常见问题

**只能做秋天或公园吗？**
不是。示例只是用「秋日捡落叶」展示版式；旅行、生日、动物园、第一次、居家日常都可以套。换素材、换文案、重新排分镜即可，组件不用重写。

**一定要用 AI Agent 吗？**
不。工程本身是普通 Remotion 项目，人可以自己改。Agent 只是把重复步骤自动化。

**必须会 React 吗？**
改文案和换素材不需要。改时间线、加新分镜需要一点点 JSX；`AGENTS.md` 里写了给 Agent 的指令。

**可以用自己的字体吗？**
可以。`theme.ts` 里默认用 macOS 的 `Hiragino Sans GB` / `PingFang SC`；换机器时改成系统里有的中文字体。

**能直接发小红书吗？**
仓库不包含发布动作。成片先自己完整看一遍，再决定是否上传；平台安全区也建议在上传预览里再确认一次。

**Remotion 需要商业授权吗？**
个人/小团队通常适用免费许可；公司使用请先看 [Remotion License](https://www.remotion.dev/license)。本仓库代码是 MIT，但 Remotion 本身是独立项目。

## 目录

```
src/
  design/       相纸、满屏、四宫格、对话气泡、竖拍卡、片尾
  data/copy.ts  示例文案（中文 + 英文）
  FamilyVlog.tsx  12 段示例时间线
  FamilyCover.tsx 3:4 封面
  Music.tsx     示例配乐音量曲线
public/
  demo/         AI 占位图（可替换）
  audio/        作者提供的示例音乐
docs/           素材、场景、音乐、隐私、占位图说明
skills/family-vlog/SKILL.md  Agent 工作流
AGENTS.md       Agent 硬约束
```

## 发布到 GitHub

先在 GitHub 建一个空仓库（不要勾选自动生成 README），然后在本地：

```bash
cd family-vlog-kit
git init -b main
git add .
git commit -m "Initial family vlog starter kit"
git remote add origin git@github.com:<你的账号>/family-vlog-kit.git
git push -u origin main
```

提交前再确认一次：

```bash
git status --short
# 不应出现 public/family/、out/、.env 或任何原始素材
```

GitHub 的仓库描述可以写：

> An agent-ready Remotion starter for turning family photos and videos into warm vertical vlogs — park days, trips, birthdays, zoo visits, firsts, everyday moments. AI placeholders only; real family media stays local.

## License

- 代码：MIT，见 [LICENSE](LICENSE)。
- 演示占位图：AI 生成，按 CC0 释出（在适用法律允许的范围内）。
- 示例音乐：`Bright Day Vlog`、`Sunny Acoustic Fun`，由项目作者提供并同意随本仓库开源；版权归原权利人，不在 MIT 范围内。第三方复用或商用前请确认授权。
- Remotion：遵循其自身许可，见上方链接。

---

## English summary

Family Vlog Kit is an agent-ready Remotion starter for parents who have a phone full of baby photos and videos but no time to edit. It renders a 45–60s vertical (1080×1920, 30fps) vlog with a warm paper-collage look, plus a standalone 3:4 cover — for any family outing: park days, trips, birthdays, zoo visits, firsts, or everyday moments. The autumn-leaf demo is just one example, not a required theme.

The demo uses 17 AI-generated placeholder images only — no real child, no personal media, no location data. Real family media should live in `public/family/`, which is git-ignored, and never be uploaded to third-party services without consent.

Read [AGENTS.md](AGENTS.md) for hard rules and [skills/family-vlog/SKILL.md](skills/family-vlog/SKILL.md) for the workflow. Code is MIT; demo images are CC0. The demo music is provided by the project author (not CC0), so check the rights before reusing it outside this repo.
