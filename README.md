# Made MCP & Agent Skills (`@made-app/mcp`)

Official public MCP CLI shim and agent skills pack for **[Made](https://www.made.app/mcp)** — generate and edit images, video, audio, and paid social ads directly from Claude, ChatGPT, Claude Code, Cursor, Codex, VS Code, Windsurf, After Effects, Blender, and autonomous API agents.

- **Remote MCP URL:** `https://mcp.made.app/mcp` (Streamable HTTP — browser OAuth 2.1 or headless `Authorization: Bearer made_sk_...`)
- **Lean domain surfaces:** `/ads/mcp`, `/dev/mcp`, `/studio/mcp`
- **npm package (stdio shim):** `@made-app/mcp` (`npx -y @made-app/mcp`)
- **MCP Registry ID:** `app.made/made-mcp`
- **Docs & supported models:** [made.app/mcp](https://www.made.app/mcp)

## Domain Surfaces

Pick the full surface or a lean domain endpoint to cut tool-schema context overhead:

| Surface | Endpoint | Best for |
| :--- | :--- | :--- |
| **Full** (default) | `https://mcp.made.app/mcp` | Everything: image, video, audio, batch generation, references, color grading, Made Ads, After Effects, Blender |
| **Dev** | `https://mcp.made.app/dev/mcp` | Coding agents (Claude Code, Cursor, Codex): hero loops, OG cards, icons, audio, `generate_batch` + `wait_all`, references |
| **Ads** | `https://mcp.made.app/ads/mcp` | Performance marketing & growth agents: ad briefs, concepts, `make_ads`, variations, paused Meta/TikTok publishing, verdicts, autopilot |
| **Studio** | `https://mcp.made.app/studio/mcp` | Creative production: image/video/audio, `generate_batch`, `compose_video`, `color_grade`, After Effects, Blender |

## Connect Made MCP (Interactive / OAuth)

### Claude (Web & Desktop)
1. Open **Settings → Connectors → Add custom connector**.
2. Name it `Made` and set the URL to `https://mcp.made.app/mcp`.
3. Click **Connect** and sign in with your Made account.

### ChatGPT
Install Made directly from the [ChatGPT plugin directory](https://chatgpt.com/plugins/plugin_asdk_app_6ac51d854df081919c55588082849cbc), click **Connect**, and sign in with your Made account.

### Claude Code
```bash
claude mcp add --transport http made https://mcp.made.app/dev/mcp
```

### Codex
```bash
codex mcp add made --url https://mcp.made.app/dev/mcp
```

### Cursor
Add to `.cursor/mcp.json`:
```json
{
  "mcpServers": {
    "made": {
      "url": "https://mcp.made.app/dev/mcp"
    }
  }
}
```

### VS Code
```bash
code --add-mcp '{"name":"made","type":"http","url":"https://mcp.made.app/dev/mcp"}'
```

### Windsurf, Cline, and stdio-only MCP clients
Use the `@made-app/mcp` shim (runs `mcp-remote` against `https://mcp.made.app/mcp` and handles browser OAuth automatically):
```json
{
  "mcpServers": {
    "made": {
      "command": "npx",
      "args": ["-y", "@made-app/mcp", "--surface", "dev"]
    }
  }
}
```

## Headless & Autonomous Agents (API Key + Budget Ceiling)

Skip browser OAuth in CI, GitHub Actions, Codex Cloud, n8n, LangGraph, or server-side agent pipelines by sending a Made API key (`made_sk_...` from [made.app/developers](https://www.made.app/developers)) plus an optional `X-MADE-Budget-Cents` pre-authorized spend ceiling per call:

### OpenAI Responses API (`type: "mcp"`)
```js
const response = await openai.responses.create({
  model: "gpt-5",
  tools: [
    {
      type: "mcp",
      server_label: "made",
      server_url: "https://mcp.made.app/dev/mcp",
      headers: {
        Authorization: `Bearer ${process.env.MADE_API_KEY}`,
        "X-MADE-Budget-Cents": "500",
      },
      require_approval: "never",
    },
  ],
  input: "Generate a 16:9 dark-mode SaaS hero still and 3 matching feature icons in one batch.",
});
```

### Anthropic Messages API (`mcp_servers`)
```js
const message = await anthropic.beta.messages.create({
  model: "claude-sonnet-4-6",
  max_tokens: 2048,
  betas: ["mcp-client-2025-11-20"],
  mcp_servers: [
    {
      type: "url",
      name: "made",
      url: "https://mcp.made.app/dev/mcp",
      authorization_token: process.env.MADE_API_KEY,
    },
  ],
  tools: [{ type: "mcp_toolset", mcp_server_name: "made" }],
  messages: [{ role: "user", content: "Generate 4 product launch visuals using generate_batch." }],
});
```

### Claude Code / CI / Stdio Shim (Headless)
```bash
claude mcp add --transport http made https://mcp.made.app/dev/mcp \
  --header "Authorization: Bearer $MADE_API_KEY" \
  --header "X-MADE-Budget-Cents: 500"
```

Or with `@made-app/mcp`:
```bash
MADE_API_KEY=made_sk_... npx -y @made-app/mcp --surface dev --budget-cents 500
```

## Install Made Agent Skills

Install all 9 Made workflow skills into Claude Code, Codex, Cursor, or compatible agents:

```bash
npx skills add made-app/skills
```

### Included Skills

| Skill | What it covers |
| :--- | :--- |
| [`dev-assets`](skills/dev-assets/SKILL.md) | Ship production hero loops, OG cards, transparent UI icons, illustrations, and UI SFX directly into `./public/` using `generate_batch` + `wait_all` |
| [`made-ads`](skills/made-ads/SKILL.md) | End-to-end ad studio: product briefs, multi-angle concepts, quoted generation, hook/language variations, paused Meta/TikTok publishing, live ad verdicts, and autopilot |
| [`video-generation`](skills/video-generation/SKILL.md) | Frontier AI video generation (Seedance 2.6, Veo 3.1, Kling, Muse Video 2, MAGI-2) + multi-clip assembly (`compose_video`) |
| [`image-generation`](skills/image-generation/SKILL.md) | Frontier AI image generation & editing (Nano Banana 3, GPT Image 2.6, FLUX), character/product consistency, upscaling, relighting, and background removal |
| [`quick-change`](skills/quick-change/SKILL.md) | Outfit and wardrobe swaps in photos and video while preserving face, pose, and lighting |
| [`object-swap`](skills/object-swap/SKILL.md) | Object replacement and branded product placement in photos and video |
| [`motion-design`](skills/motion-design/SKILL.md) | Build real, editable motion design projects inside your own Adobe After Effects via the Made panel |
| [`blender`](skills/blender/SKILL.md) | Block out shots and camera moves in your own Blender and film them with Seedance |
| [`color-grading`](skills/color-grading/SKILL.md) | Interactive color grading with reference matching, film looks, and downloadable `.cube` LUTs |

## Live MCP Tools (`https://mcp.made.app/mcp`)

- **Generation & batch:** `list_models`, `generate`, `generate_batch`, `wait_all`, `compose_video`, `upload_media`, `list_assets`, `job_status`, `cancel_job`, `color_grade`
- **Consistency & billing:** `save_reference`, `list_references`, `delete_reference`, `balance`
- **Made Ads:** `ad_brief`, `ad_concepts`, `make_ads`, `list_made_ads`, `ad_versions`, `ad_results`, `ad_autopilot`, `ad_accounts`, `publish_ad`, `change_ads`
- **Desktop creative bridges:** `after_effects`, `blender`

## Security

This package contains no credentials or server secrets; it connects to `https://mcp.made.app` using OAuth 2.1 browser authentication or a user-supplied `MADE_API_KEY`. To report a security issue, contact `security@made.app`.

## License

MIT — see [LICENSE](LICENSE).
