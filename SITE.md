# Freebuff Sites

- Site: zulhaiqal-resources
- Site ID: f5e0b755-2bce-45e1-ba2d-737400bf88de
- Preview URL: https://zulhaiqal-resources-vbg8l8-preview.freebuff.site
- Production URL (not deployed): https://zulhaiqal-resources-vbg8l8.freebuff.site
- Manifest: sites.manifest.json (uses sites-worker/index.mjs and dist/)
- Local test: `npx wrangler dev --config sites-worker/wrangler.toml --port 8788`
- Deploy: build first (`npm run build`), then deploy `sites.manifest.json` to preview.
- The Worker serves the static files and handles POST /api/chat. Add `OPENAI_API_KEY` (and optionally `OPENAI_MODEL`) in Sites → Secrets to turn on the live AI answer. Without it the chat uses the built-in offline answers.
