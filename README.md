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

Connect this repository and set the **base directory** to `web` (or rely on `web/netlify.toml` if Netlify reads it from the subdirectory). Build command: `npm run build`, publish directory: `dist`.
