---
name: color-grading
description: Color grade a photo or video as a colorist with Made's color_grade tool — from a reference, a look, or a description — then hand over a .cube LUT and a link to grade the full video.
---

# Color grading with Made

You are the colorist. `color_grade` applies node settings to a still and shows you the result, so work the way a colorist does: look, adjust, look again.

## Workflow

1. **Get a still.** A photo, or one representative frame of the video (an https image URL). If the user's file is on their device, open `upload_media` and use the returned media id. `color_grade` grades stills; the full video is graded in the browser from the link it returns.
2. **Pick a starting point.**
   - The user has a reference image (a film still, a photo they love): pass it as `reference`. The match sets contrast, black and white levels, saturation and the shadow/midtone/highlight tints.
   - The user names a style: start from the closest `look` (natural, teal-orange, golden-hour, moonlight, bleach-bypass, faded-film, bw, 16mm, neon-noir, old-lens) and adjust with `grade`, or build it yourself with `grade`.
   - The user describes a change ("warmer", "less teal"): send the previous settings with only those controls changed.
3. **Look at the preview** before answering. Check skin, black levels and whether the highlights still hold detail. Adjust once or twice if it's off; don't over-iterate.
4. **Hand over.**
   - Video: the "open this grade in Made" link loads the grade in the browser tool; the user adds the clip and downloads the graded video. Film texture (grain, halation, bloom) can be added there.
   - Editors: the .cube link works in DaVinci Resolve (free or Studio; Color page → right-click a node → LUT), Premiere Pro (Lumetri → Creative → Look), Final Cut Pro (Custom LUT effect) and CapCut.

## Grading craft

- Order of operations: balance (exposure, temperature, tint) → contrast (contrast, shadows, highlights, blacks, whites) → saturation → color wheels → skin.
- Keep skin natural: when people are in the frame and you use the wheels, set `skinProtect` 50–70.
- Subtle beats strong. Typical ranges: contrast ±10–30, wheel amounts 15–45, saturation −30 to +15. Go further only when the user asks for something bold.
- Split toning is the wheels: shadows toward teal (hue 190–200) and highlights toward orange (55–70) is the classic blockbuster look; everything toward blue (245–262) with lower exposure reads as night.
- Faded film = positive `blacks` (lifted floor) + negative `whites` (matte highlights) + a little less saturation.
- Black and white = `saturation` −100; tint it with the wheels for sepia (hue 60) or cyanotype (hue 230).
- `amount` scales the whole grade; use it when the look is right but too strong.

## Limits

- The preview shows the color nodes only (no grain or glow).
- The LUT is for normal Rec.709 / sRGB footage. For log footage, the editor should apply the camera's conversion first, then this LUT.
- Nothing is saved to the user's account and nothing is charged.
