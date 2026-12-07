# AGENTS.md

This repository is an agent-ready Remotion template for family vlogs about any outing — park days, trips, birthdays, zoo visits, firsts, everyday moments. The autumn-leaf demo is one example, not a required theme. Read this file before editing. The reusable workflow lives in `skills/family-vlog/SKILL.md`.

## Hard rules

1. **Real child media never enters Git.** Photos, videos, voices and names go in `public/family/` (git-ignored) or stay outside the repo. Never `git add` them, never upload them to a third-party service, never paste them into an issue or PR.
2. **Do not publish.** Do not upload to Xiaohongshu, Douyin, WeChat Channels, YouTube or any other platform. The human reviews and publishes.
3. **Do not export without explicit permission.** A Studio preview is the default deliverable. Render MP4/PNG only when the user says "export", "render" or "give me the file" for this specific video.
4. **Do not invent facts.** No made-up park names, addresses, routes, dates, facilities or dialogue. If speech is unclear, write only what is audible; if attribution is unclear, omit speaker labels.
5. **Preserve user edits.** Read the current file before changing it. Do not reformat unrelated code. If a surprising change appears, assume it was intentional and ask before overwriting.
6. **Keep the demo safe.** The shipped `public/demo/` images are AI-generated placeholders. Do not replace them with real family media in a commit.
7. **Keep Remotion versions aligned.** All `@remotion/*` packages share one version. Add packages with `npx remotion add`, do not upgrade casually.
8. **Use Remotion's bundled browser.** Do not pass `--browser-executable`, `browserExecutable` or `chromeMode` unless the user explicitly asks.

## Defaults for this template

- 1080×1920, 30 fps, 45–60 seconds.
- Cream paper `#f6f0e4`, paper `#fffdf8`, sage `#e5ebd8`, warm yellow `#ffd45c`, outline `#4f3b25`, body text `#554d3f`.
- Native emoji (Apple Color Emoji on macOS), outlined headline 118–158px with a 16–18px brown stroke and `paintOrder: "stroke fill"`.
- Bottom 370px and right 160–180px are platform safe zones. Important small text should end by y≈1550.
- No page numbers, chapter numbers or production labels in the video.
- One music track per episode; bed ≈0.5, duck to ≈0.05 under dialogue, original audio 1.0.
- Cover is a standalone 3:4 Still (1080×1440), never inserted into the timeline.

## Workflow

### 1. Inventory (read-only)

List the media folder and inspect dimensions, duration, rotation and audio:

```bash
ls -la /path/to/media
ffprobe -v error -show_streams -show_format -of json input.mp4
```

For WeChat clips, width/height may describe storage orientation while `rotation` side data describes display orientation. Check `stream_side_data=rotation` before transcoding, or faces get stretched.

### 2. Look at the material

Extract frames and read them as images. Do not build a story from filenames. If transcription is useful, use a local model; do not upload audio.

### 3. Storyboard

Write 6–12 beats: opening, discovery, close-up, action, detail, environment, interaction, ending. For each: source file, in/out, duration, on-screen copy. Keep the original audio only where it is clear and worth hearing.

### 4. Implement

- Copy assets to `public/family/` and reference with `staticFile()`.
- Write scenes in `src/FamilyVlog.tsx` using `src/design/*`.
- Put text in `src/data/copy.ts`.
- One `TransitionSeries.Sequence` per beat; fade 9 frames between beats.
- Total duration = sum of scenes − 9 × (scene count − 1).
- Keep frame-dependent animation inside small components; use `interpolate()` with `scale`/`translate`/`rotate`, never CSS transitions.

### 5. Verify

```bash
npm run lint
npx remotion still FamilyVlogDemo out/check/frame.png --frame=120 --is-production=false
npx remotion still FamilyVlogCover out/check/cover.png --is-production=false
```

Read the rendered PNGs. Check:

- titles do not overflow or wrap unexpectedly;
- faces, hands, wheels and feet are not cropped;
- emoji do not cover faces or key actions;
- subtitles stay above the bottom safe zone and inside the right margin;
- cover is 1080×1440 and keeps the full action.

### 6. Deliver

Open Studio for the user. Only render on request:

```bash
npm run render:demo
npm run render:cover
```

After rendering, probe the real file (frame count, duration, dimensions, fps, codec, audio) and do a full decode pass. Report what was checked and what was not.

## File map

| Path | Purpose |
| --- | --- |
| `src/FamilyVlog.tsx` | demo timeline, 12 scenes |
| `src/FamilyCover.tsx` | 1080×1440 cover Still |
| `src/data/copy.ts` | Chinese/English copy |
| `src/design/` | reusable scene components |
| `src/design/theme.ts` | palette, fonts, safe zones |
| `public/demo/` | AI placeholder images |
| `public/audio/` | 9 demo audio files; catalog in `docs/music-catalog.md` |
| `docs/` | asset, scenario, music, privacy and placeholder notes |
| `skills/family-vlog/SKILL.md` | agent workflow |

## Escalation

Ask the human before:

- deleting or replacing source media;
- committing or pushing;
- rendering a final MP4;
- using a new font, music track or external asset with unclear licensing;
- any action that could publish a child's image or location.
