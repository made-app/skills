---
name: video-generation
description: Generate and assemble AI videos with Made MCP using frontier video models (Seedance 2.6, Veo 3.1, Kling, Muse Video 2, MAGI-2) plus multi-clip assembly with voiceover, music, and text via compose_video. Use when the user asks to generate video from text, animate an image, create multi-shot scenes, or edit clips into a finished video.
---

# AI Video Generation with Made MCP

Use the Made MCP server at `https://mcp.made.app/mcp`.

## Workflow

1. **Discover the right model.**
   - Call `list_models` with `kind: "video"` (or a specific `query` such as `"seedance"`, `"veo"`, `"kling"`, `"muse"`, `"magi"`).
   - Call `list_models` with `id: "<model_id>"` to inspect supported durations, aspect ratios, resolutions, audio support, and media input roles before calling `generate`.
2. **Prepare media or references (optional).**
   - Reuse existing assets via `list_assets` or saved characters/products via `list_references`.
   - For local files, call `upload_media` (interactive uploader or `content_type` reservation + confirm). Public `https://` media URLs can be passed straight into `medias[]`.
   - For consistent people or products across shots, save once with `save_reference` and pass `characters: [id]` or `products: [id]`.
3. **Quote before generating.**
   - Call `generate` with `get_cost: true` first to show the user the exact price and model parameters (duration, aspect ratio, resolution, audio).
   - Once approved, call `generate` with `max_cost_cents` set to the quoted ceiling.
4. **Track and assemble.**
   - Poll or wait on long renders with `job_status` (or refund an unwanted running job with `cancel_job`).
   - For multi-shot edits, aspect-ratio reframing, cuts/fades, music, voiceover, or text overlays, call `compose_video` (no generation model runs).

## Prompting tips

- Specify subject, camera movement (dolly, pan, handheld, locked-off), lighting, pacing, and sound/dialogue cues when the selected model supports native audio.
- Match aspect ratio to the destination (`9:16` for Reels/TikTok/Shorts, `16:9` for YouTube/web, `1:1` for feeds).
