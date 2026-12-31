---
name: object-swap
description: Replace an object or place a real product into an existing photo or video using Made MCP while preserving motion, perspective, lighting, and hands/occlusion. Use when the user asks to swap objects in video, do AI product placement, or insert a branded SKU into creator footage.
---

# Object Swap & Product Placement with Made MCP

Use the Made MCP server at `https://mcp.made.app/mcp`.

## Workflow

1. **Collect the base shot and replacement product.**
   - Get the source video/photo and a clean reference image of the replacement object or product (front label sharp and readable for branded SKUs).
   - Upload local files via `upload_media`, or save reusable SKUs via `save_reference` (`kind: "product"`).
2. **Select the best edit model.**
   - Check `made://recipes` (if served by the client) and `list_models` to select the current video/image editing model supporting multi-image or video+reference inputs.
   - Call `list_models` with `id: "<model_id>"` to confirm exact media input roles and duration limits.
3. **Write a tight swap prompt.**
   - Name the exact original object to replace, the exact replacement object/product from the reference, and require preserving camera motion, hand grip/occlusion, reflections, shadows, and label legibility.
4. **Quote, confirm, and deliver.**
   - Run `generate` with `get_cost: true`, get user approval, then run `generate` with `max_cost_cents` and monitor via `job_status`.
