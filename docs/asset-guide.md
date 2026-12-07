# 素材指南

## 目录

```
public/
  family/     ← 你自己的照片和视频（默认不进 Git）
  demo/       ← 示例 AI 占位图（不要换成真实素材后提交）
  audio/      ← 示例音轨
```

把素材放进 `public/family/`，用 `staticFile("family/xxx.jpg")` 引用。不要直接在 `src/` 里 import 图片。

## 推荐规格

| 类型 | 规格 | 用途 |
| --- | --- | --- |
| 竖屏视频 | 1080×1920，H.264，30fps | 满屏镜头、动作 |
| 竖屏照片 | 长边 2400px，JPEG 90 | 满屏缓慢推近 |
| 3:4 照片 | 1080×1440 或更长 | 相纸卡、四宫格 |
| 4:5 竖拍 | 1080×1350 | 竖拍聊天卡 |
| 封面主图 | 3:4，长边 ≥1600px | 1080×1440 封面 |

照片不要用截图放大；视频不要用聊天软件二次压缩的副本。

## 命名

用两位序号 + 内容，方便 Agent 排序。下面只是秋叶示例；旅行/生日/动物园按实际内容命名，例如 `01-arrive.mp4`、`02-cake.jpg`、`03-zoo.mp4`：

```
01-bike.mp4
02-crouch.jpg
03-big-leaf.mp4
04-bag.jpg
05-full-bag.mp4
06-look-up.mp4
07-swans.mp4
08-selfie.jpg
09-sunset.mp4
```

## 照片处理（macOS）

```bash
# 长边 2400，JPEG 90
sips -Z 2400 -s format jpeg -s formatOptions 90 "原图.jpg" --out "public/family/02-crouch.jpg"

# 只缩尺寸，不转格式
sips -Z 2400 "原图.png" --out "public/family/02-crouch.png"

# 看尺寸
sips -g pixelWidth -g pixelHeight "public/family/02-crouch.jpg"
```

去 EXIF/GPS 可以用系统“预览 → 导出”或 `exiftool -all=`（如已安装）。至少不要带着家庭住址的 GPS 直接发布。

## 视频处理

先看旋转信息：

```bash
ffprobe -v error -show_streams -show_format -of json input.mp4
```

如果 `width/height` 与 `stream_side_data.rotation` 不一致，说明存储方向不是显示方向。转码时不要加 `-noautorotate`，否则竖屏会被拉成横屏。

统一成 1080×1920 / 30fps / H.264 / AAC：

```bash
ffmpeg -i input.mov \
  -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30" \
  -c:v libx264 -crf 18 -pix_fmt yuv420p \
  -c:a aac -b:a 160k -movflags +faststart \
  "public/family/01-bike.mp4"
```

如果原片是 3:4 或 4:5 竖拍，不要强行裁成 9:16；用 `PaperCard` / `SelfieCard` 保留完整画面。裁脸、裁腿通常比留一点奶油边更糟。

## 接入时间线

在 `src/FamilyVlog.tsx`：

```tsx
<FullBleed
  src={staticFile("family/01-bike.mp4")}
  frames={150}
  label="LEAF HUNT"
  title="捡落叶"
  emoji="🍂"
  lines={OPENING.lines}
  focus="50% 46%"
  mediaName="骑车出发"
/>
```

照片和视频都用 `src`，组件会根据扩展名自动选择 `CanvasImage` 或 `Video`。视频可以用 `startAt`（秒）、`playbackRate`、`volume`。

相纸卡：

```tsx
<PaperCard
  src={staticFile("family/02-crouch.jpg")}
  frames={120}
  caption="蹲在叶子堆里，认真挑。"
  emoji="🍂"
  tilt={-2}
  focus="50% 56%"
/>
```

## 时长

总时长 = 各场景 `durationInFrames` 之和 − 过渡帧数 ×（场景数 − 1）。

示例：12 段共 1890 帧，11 个 9 帧过渡 → 1890 − 99 = 1791 帧 = 59.7 秒。

改完时间线后同步改 `src/Root.tsx` 的 `durationInFrames`，否则结尾会被截断或拖长。

## 封面

- 3:4、1080×1440，独立 `Still`，不进时间轴。
- 主图选动作完整、有笑容的一帧；先保证脸和腿脚，再考虑铺满。
- 可以放 1 张主图 + 2 张副图，但不要堆满；留白是风格的一部分。
- 封面上的“AI 占位图”标签只属于示例仓库；用自家素材时删掉。

## 常见问题

**视频在 Studio 里发黑？**
先确认编码是 H.264/AAC；HEVC 或 ProRes 可能无法在浏览器可靠预览，转一份 H.264 副本即可，保留原文件。

**照片方向不对？**
iPhone 照片可能带 EXIF orientation。用 `sips -s format jpeg` 重新导出，或 `ffmpeg -vf "transpose=..."` 处理。

**人物被裁？**
优先调 `objectPosition` / `focus`，再考虑换一张图；不要用 `zoom` 硬推。相纸卡可以用 `objectFit: contain` 留边。

**可以放别人的孩子吗？**
需要对方家长明确同意。公开仓库和演示素材一律不要放。
