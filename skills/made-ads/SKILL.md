---
name: made-ads
description: Create, test, iterate, and publish video and static ad creatives with Made Ads over MCP. Covers product briefs, multi-angle concept writing, quoted generation, hook and language variations, Meta/TikTok publishing (paused by default), live ad performance leaderboards, and autopilot recommendations. Use when a user asks to make ads, UGC video ads, product ads, hook variations, or review paid social performance.
---

# Made Ads over MCP

Use the Made MCP server at `https://mcp.made.app/mcp`. Made Ads handles the full creative lifecycle from product URL to finished ads, variations, and paused Meta/TikTok posts.

## Workflow

1. **Save or pick the product.**
   - Call `list_references` to see saved products and characters.
   - If the product is new, call `save_reference` with `kind: "product"` and the product `url` (Made imports the page), photos, or description.
2. **Build and confirm the brief.**
   - Call `ad_brief` with `action: "get"` for the product.
   - If no brief exists, quote first (`action: "draft"` with `get_cost: true`), confirm the price with the user, then draft and confirm it via `ad_brief` (`action: "save"`, `confirm: true`). Never invent product claims that are not in the brief.
3. **Write and quote concepts.**
   - Call `ad_concepts` with `action: "write"` (quote first with `get_cost: true`) to generate distinct angles, hook tactics, formats, and offers. Pass `avoid` when asking for additional rounds so concepts stay distinct.
   - Call `ad_concepts` with `action: "quote"` (free) on the chosen concepts to get storyboards, prices, `quoteId`s, and any problems to fix before spending.
4. **Generate only after approval.**
   - Present the total price and concepts to the user. Wait for an explicit yes.
   - Call `make_ads` passing `max_total_cents` equal to the approved total. Share each returned ad `url`.
5. **Iterate winning ads.**
   - Call `ad_versions` to write three fresh hooks (`write_hooks`), or `quote` then `make` new hooks, languages, faces, outfits, settings, or finals.
6. **Publish and review results (when connected).**
   - Use `ad_accounts` (`view: "accounts"` or `"report"`) and `ad_results` to inspect synced performance verdicts (`winner`, `loser`, `tired`, `dead hook`).
   - To publish a finished ad, call `publish_ad` with `action: "options"` first, confirm the target campaign/ad set with the user, then `action: "publish"`. Posts are always created paused.
   - Use `ad_autopilot` to review proposals (pause a loser, scale a winner, iterate a winner) and apply only after the user's explicit yes.

## Guardrails

- Always quote (`get_cost: true` or `action: "quote"`) and get user approval before any paid generation or ad-account write.
- Never publish or mutate a live ad account without showing the exact preview and getting an explicit yes.
