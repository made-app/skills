# Made MCP & Agent Skills (`@made-app/mcp`)

Official public MCP CLI shim and agent skills pack for **[Made](https://www.made.app/mcp)** — generate and edit images, video, audio, and paid social ads directly from Claude, ChatGPT, Claude Code, Cursor, Codex, VS Code, Windsurf, After Effects, and Blender.

- **Remote MCP URL:** `https://mcp.made.app/mcp` (Streamable HTTP, browser OAuth — no API key needed)
- **npm package (stdio shim):** `@made-app/mcp` (`npx -y @made-app/mcp`)
- **MCP Registry ID:** `app.made/made-mcp`
- **Docs & supported models:** [made.app/mcp](https://www.made.app/mcp)

## Connect Made MCP

### Claude (Web & Desktop)
1. Open **Settings → Connectors → Add custom connector**.
2. Name it `Made` and set the URL to `https://mcp.made.app/mcp`.
3. Click **Connect** and sign in with your Made account.

### ChatGPT
Install Made directly from the [ChatGPT plugin directory](https://chatgpt.com/plugins/plugin_asdk_app_6ac51d854df081919c55588082849cbc), click **Connect**, and sign in with your Made account.

### Claude Code
```bash
claude mcp add --transport http made https://mcp.made.app/mcp
```

### Codex
```bash
codex mcp add made --url https://mcp.made.app/mcp
```

### Cursor
Add to `.cursor/mcp.json`:
```json
{
  "mcpServers": {
    "made": {
      "url": "https://mcp.made.app/mcp"
    }
  }
}
```

### VS Code
```bash
code --add-mcp '{"name":"made","type":"http","url":"https://mcp.made.app/mcp"}'
```

### Windsurf, Cline, and stdio-only MCP clients
Use the `@made-app/mcp` shim (runs `mcp-remote` against `https://mcp.made.app/mcp` and handles browser OAuth automatically):
```json
{
  "mcpServers": {
    "made": {
      "command": "npx",
      "args": ["-y", "@made-app/mcp"]
    }
  }
}
```

## Install Made Agent Skills

Install all 8 Made workflow skills into Claude Code, Codex, Cursor, or compatible agents:

```bash
npx skills add MunkeeAppsLLC/made-skills
```

### Included Skills

| Skill | What it covers |
| :--- | :--- |
| [`made-ads`](skills/made-ads/SKILL.md) | End-to-end ad studio: product briefs, multi-angle concepts, quoted generation, hook/language variations, paused Meta/TikTok publishing, live ad verdicts, and autopilot |
| [`video-generation`](skills/video-generation/SKILL.md) | Frontier AI video generation (Seedance 2.6, Veo 3.1, Kling, Muse Video 2, MAGI-2) + multi-clip assembly (`compose_video`) |
| [`image-generation`](skills/image-generation/SKILL.md) | Frontier AI image generation & editing (Nano Banana 3, GPT Image 2.6, FLUX), character/product consistency, upscaling, relighting, and background removal |
| [`quick-change`](skills/quick-change/SKILL.md) | Outfit and wardrobe swaps in photos and video while preserving face, pose, and lighting |
| [`object-swap`](skills/object-swap/SKILL.md) | Object replacement and branded product placement in photos and video |
| [`motion-design`](skills/motion-design/SKILL.md) | Build real, editable motion design projects inside your own Adobe After Effects via the Made panel |
| [`blender`](skills/blender/SKILL.md) | Block out shots and camera moves in your own Blender and film them with Seedance |
| [`color-grading`](skills/color-grading/SKILL.md) | Interactive color grading with reference matching, film looks, and downloadable `.cube` LUTs |

## Live MCP Tools (`https://mcp.made.app/mcp`)

- **Generation & editing:** `list_models`, `generate`, `compose_video`, `upload_media`, `list_assets`, `job_status`, `cancel_job`, `color_grade`
- **Consistency & billing:** `save_reference`, `list_references`, `delete_reference`, `balance`
- **Made Ads:** `ad_brief`, `ad_concepts`, `make_ads`, `list_made_ads`, `ad_versions`, `ad_results`, `ad_autopilot`, `ad_accounts`, `publish_ad`, `change_ads`
- **Desktop creative bridges:** `after_effects`, `blender`

## Security

This package contains no credentials or server secrets; it only connects to `https://mcp.made.app/mcp` using OAuth 2.1 browser authentication. To report a security issue, contact `security@made.app`.

## License

MIT — see [LICENSE](LICENSE).
