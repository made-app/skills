---
name: dev-assets
description: Generate and ship production web, mobile, and app visual & audio assets directly into a codebase with Made MCP (hero video loops, OG cards, transparent UI icons, illustrations, product renders, and UI sound effects). Use when a developer asks a coding agent to build a landing page, app screen, game UI, or marketing site and needs real bespoke media instead of stock placeholders.
---

# Developer & App Asset Pipeline with Made MCP

Connect to Made's lean coding-agent surface (`https://mcp.made.app/dev/mcp`) or the full surface (`https://mcp.made.app/mcp`).

## When to use this skill

Use this skill whenever you are building or polishing a frontend, landing page, mobile app, game, or docs site that needs real visual or audio assets saved directly into the repository (for example `./public/images/`, `./public/videos/`, or `./public/audio/`).

## Workflow

1. **Plan the full asset set up front.**
   - Inspect the repo's design system first (brand palette, dark/light surfaces, typography, layout aspect ratios, existing `public/` conventions).
   - List every asset needed in one cohesive visual direction so hero art, cards, icons, and OG tags look like they belong to the same product.
   - Standard web/app targets:
     - **Hero artwork / looping background:** `16:9` still (`nano_banana_pro` / `gpt_image_2_6` / `flux`) or subtle seamless ambient loop (`seedance_2_6` / `veo_3_1`).
     - **Open Graph & Twitter cards:** `16:9` or `1200x630`-safe composition with clean negative space on one side if text is overlaid in CSS.
     - **Feature visuals & empty-state illustrations:** consistent style seed/prompt vocabulary across all cards.
     - **Transparent icons / stickers / product cutouts:** generate on a clean solid studio backdrop, then chain a background-removal model (`list_models` with query `"background"`) to produce transparent PNGs.
     - **UI / product audio & micro-SFX:** call `list_models` with `kind: "audio"` for ambient loops or short interaction cues.

2. **Check balance & batch-quote before spending.**
   - Call `balance` if needed (new Made accounts include free fast image starts).
   - Use **`generate_batch`** with `get_cost: true` to quote 2–8 related assets in parallel in one tool call instead of quoting one by one.
   - If running interactively without a pre-authorized budget ceiling (`X-MADE-Budget-Cents`), share the total credit estimate and confirm before running paid generations.
   - If running autonomously with an API key (`made_sk_...`) or `X-MADE-Budget-Cents`, proceed directly within the configured ceiling.

3. **Fan out in parallel and wait cleanly.**
   - Submit the approved set via **`generate_batch`** (passes `max_cost_cents` for the combined batch and runs up to 8 items concurrently).
   - If any video or slow jobs remain in progress after the bounded wait window, collect their `job_id` values and poll them together with **`wait_all`** (respecting `retry_after_seconds` — never hot-loop).

4. **Download into the repo & wire into code.**
   - Save returned CDN URLs directly into the project's static assets folder (e.g. `curl -fsSL "<url>" -o public/images/hero.png`).
   - Prefer modern web delivery: add explicit `width`/`height` or aspect-ratio containers, descriptive `alt` text, `muted loop playsInline autoPlay` + `poster` frame for hero background videos, and verify no broken local paths or external temporary links remain in committed source.

5. **Iterate fast without regenerating from scratch.**
   - Need a transparent cutout, higher resolution, or lighting tweak? Pass the prior `job_...` id or output URL into `generate` with a utility model (upscale, remove background, relight, compress/convert).
   - Need a cohesive brand product across multiple pages? Save it once with `save_reference` (`kind: "product"`) and pass `products: [id]` on subsequent shots.
