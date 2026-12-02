# xiaoke-editor-motion

A 30-second motion piece built entirely with **Remotion** (React + TypeScript), reproducing a hand-drawn
"video editor" screen-recording animation: a cartoon paper editor UI where a little red mascot cuts a
travel vlog, drops clips on the timeline, slaps on transitions and captions, then exports.

Everything is code — no video footage, images, or Lottie files. The editor chrome, phone preview,
timeline, stickers and characters are React/SVG components animated frame by frame.

```
1280 × 720 · 30 fps · 900 frames (30s) · silent
```

## Run it

```bash
npm install
npm run dev          # Remotion Studio on http://localhost:3000
```

## Render

```bash
npm run render       # -> out/xiaoke-editor.mp4
npm run still        # -> out/frame.png (single frame)
```

Render a specific frame or a different composition size:

```bash
npx remotion still XiaokeEditor --frame=520 out/frame-520.png
npx remotion render XiaokeEditor out/xiaoke-editor.mp4 --concurrency=4
```

## Storyboard

| Time | Beat |
| --- | --- |
| 0.0 – 2.0s | A hand-drawn terminal types `const 剪辑软件 = 小克,写代码`, then the window flies away |
| 2.0 – 5.0s | The editor builds itself: media library, phone preview ("对焦中..."), inspector, timeline. Mascot walks in with a `开工！` bubble |
| 5.0 – 8.5s | Five clips drop onto the timeline with `唰！` impact lettering, preview scrubs city → ramen |
| 8.5 – 11.5s | `转场` tab: six transition cards (旋转 / 翻页 / 故障 / 缩放 / 滑动 / 溶解), red marker arrow |
| 11.5 – 14.5s | `文字` tab: sticker presets, `Ctrl+Z` keycap, `已修正` stamp slam |
| 14.5 – 18.0s | Inspector sliders animate: 闪光 70% · 饱和度 110% · 缩放冲击 60%; preview turns into a disco shot with a light bloom |
| 18.0 – 21.5s | Camera punches into the phone, then releases |
| 21.5 – 26.5s | Beat markers (卡点) populate the audio track, paper plane + `咻！`, 导出 → 完成 |
| 26.5 – 30.0s | Outro: phone becomes a finished post (`拿捏了!`, @小克 · Opus 5.5), sticky note slides in — `30 秒剪完，Opus 5.5` |

## How the hand-drawn look is made

* **Wobbly outlines** — every panel is a `<SketchBox>`: a flat fill layer plus two stroked layers
  displaced by an SVG `feTurbulence` + `feDisplacementMap` filter (`wobbleA/B/C` in `src/ui/Sketch.tsx`).
  Only the outline layers carry the filter, so text stays crisp.
* **Paper** — warm cream base, radial warm wash, `feTurbulence` grain at 9% multiply, faint vertical
  fibre lines and a soft vignette (`src/XiaokeEditor.tsx` → `<Paper/>`).
* **Type** — ZCOOL KuaiLe for the rounded Chinese UI copy, Ma Shan Zheng for the handwritten
  `Opus 5.5` on the sticky note. Both are self-hosted in `public/fonts` and registered with the
  `FontFace` API behind `delayRender`, so headless renders never fall back to a system font.
* **Characters & props** — pure SVG (`src/art/Art.tsx`): mascot, shiba, ramen bowl, night skyline,
  disco ball, sparkles. The mascot has a `pose` prop (stand / walk / cheer) and optional sunglasses.
* **Motion** — `spring()` for entries, `interpolate()` with clamped ranges for scrubs, a single
  camera transform (`drift × punch`) for the slow push and the phone close-up, plus deterministic
  pseudo-randomness (`rnd()`) so every render of the frame is identical.

## Palette

| Token | Hex | Use |
| --- | --- | --- |
| paper | `#EADFD1` | background |
| panel | `#FCF7EE` | window / cards |
| ink | `#2B241F` | outlines, type |
| mint | `#8ED3BC` | primary action, active tab |
| yellow | `#F8D978` | highlight, captions |
| red | `#D25B4C` | mascot, arrows, playhead |
| purple | `#A99BE6` | audio waveform, disco scene |
| navy | `#283566` | night preview |

## Project layout

```
public/fonts/            self-hosted display fonts
src/
  XiaokeEditor.tsx       composition root: paper, three sequences, transition flash
  Root.tsx               <Composition> registration
  fonts.ts               FontFace loading + delayRender
  theme.ts               palette, font stacks, helpers
  ui/Sketch.tsx          hand-drawn panel + global SVG filters
  art/Art.tsx            mascot, shiba, ramen, city, disco ball, sparkles
  editor/
    Chrome.tsx           title bar, timecode, export button
    MediaPanel.tsx       media library, transition cards, text stickers
    AdjustPanel.tsx      inspector sliders
    Timeline.tsx         ruler, clips, waveform, playhead, beat markers
    Phone.tsx            phone frame + preview scenes (city / focus / ramen / shiba / disco)
    Stickers.tsx         sound-effect lettering, bubble, keycap, stamp, plane
    Arrow.tsx            self-drawing marker arrow
  scenes/
    Intro.tsx            terminal typing
    Editor.tsx           main editor body — all timings live here
    Outro.tsx            dimmed UI, finished post, sticky note
```

## Notes

* The audio track is visual only — the piece renders silent; the waveform is generated, not a real file.
* Timings are frame-based at 30 fps. To retime a beat, edit the numbers in `src/scenes/Editor.tsx`
  (every element has its own start frame) — the composition length is set in `src/Root.tsx`.
* Built as a Remotion recreation study of a reference screen-recording motion piece.
