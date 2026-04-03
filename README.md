# AI consulting site

Marketing site (Vite + React + TypeScript + Tailwind) and the project brief in the repo root.

## Local development

```bash
cd web
npm install
npm run dev
```

## Push updates

```bash
git add -A
git status
git commit -m "Describe your change"
git push origin main
```

## Netlify

This repo includes **`netlify.toml` at the root** with `base = "web"`, so Netlify builds from `web/` and publishes `web/dist`. Link the GitHub repo as-is; you should not need to set base directory manually in the UI (if you did, clear it or match `web`).

If you still see Netlify’s generic “Page not found”, trigger **Deploys → Trigger deploy → Clear cache and deploy site**.
