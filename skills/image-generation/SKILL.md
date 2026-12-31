---
name: image-generation
description: Generate and edit photorealistic images with Made MCP using frontier image models (Nano Banana 3, GPT Image 2.6, FLUX) plus utility edits (background removal, upscaling, relighting, unblur, resize). Use when the user asks to create product photos, portraits, ad stills, editorial visuals, or edit existing images.
---

# AI Image Generation & Editing with Made MCP

Use the Made MCP server at `https://mcp.made.app/mcp`.

## Workflow

1. **Pick the best model for the job.**
   - Call `list_models` with `kind: "image"` (or query `"nano banana"`, `"gpt image"`, `"flux"`, `"upscale"`, `"background"`, `"relight"`).
   - Check `list_models` with `id: "<model_id>"` for supported aspect ratios, resolutions, and input image roles.
2. **Keep people and products consistent.**
   - Call `list_references` first to reuse saved characters and products.
   - Call `save_reference` (`kind: "character"` with `consent: true` when confirmed, or `kind: "product"`) so `generate` can reference them cleanly via `characters: [id]` or `products: [id]`.
   - For one-off edits on an existing image, pass its `https://` URL, prior `job_...` id, or `upload_media` id in `medias[]`.
3. **Quote and generate.**
   - Check `balance` when useful (new accounts include free fast image starts).
   - Call `generate` with `get_cost: true` first for paid generations, confirm with the user, then run `generate` with `max_cost_cents`.
4. **Finish and polish.**
   - Chain utility models via `generate` (upscaling, background removal, relighting, compression/conversion) or call `color_grade` (free) to dial in a film look and `.cube` LUT.
