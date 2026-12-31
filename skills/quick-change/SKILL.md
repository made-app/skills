---
name: quick-change
description: Swap outfits, clothing, or styling on a person in a photo or video using Made MCP while preserving identity, pose, lighting, and scene continuity. Use when the user asks to change clothes in a photo/video, run a virtual try-on, or test wardrobe variations for e-commerce and creator content.
---

# Outfit & Wardrobe Swaps (Quick Change) with Made MCP

Use the Made MCP server at `https://mcp.made.app/mcp`.

## Workflow

1. **Gather source media and garment reference.**
   - Get the source photo or video clip plus the target garment photo (or detailed garment description).
   - Use `upload_media` for local files, or pass public `https://` URLs directly in `medias[]`.
   - If the user will generate multiple looks for the same model or product, save them with `save_reference` (`consent: true` for real people once confirmed).
2. **Pick the right model.**
   - Read the `made://recipes` resource if available, or call `list_models` to find the best current image-edit or video-edit model that accepts both the source subject and garment reference.
   - Inspect the model's exact `medias[]` roles with `list_models` (`id: "<model_id>"`).
3. **Preserve everything except the wardrobe.**
   - Explicitly instruct the model to keep face identity, hair, pose, hand positions, background, camera motion, and lighting unchanged while replacing only the specified garment with accurate fabric drape and fit.
4. **Quote, confirm, and run.**
   - Call `generate` with `get_cost: true`, share the quoted cost, and run with `max_cost_cents` once approved. Track video edits with `job_status`.
