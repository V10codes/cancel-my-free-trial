# Cancel My Free Trial 📺⏳

A comedy browser game where you race a 10-minute countdown clock to cancel your fictional **StreamMax Ultra+™** free trial ($49.99/mo forever) through **15 levels of absurd dark patterns**, ending with the **Retention Chad** boss fight.

## Live Demo

- **Cloudflare Workers:** https://cancel-my-free-trial.rainyday27.workers.dev
- **GitHub Pages:** https://v10codes.github.io/cancel-my-free-trial/

## Run Locally

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

This outputs a static site in `dist/` ready for **Cloudflare Workers / Pages**, **GitHub Pages**, **Vercel**, or **Netlify**.

## Optional: Enable Live AI Retention Chad (Cloudflare Worker + Gemini Flash-Lite)

By default, Retention Chad uses the built-in **Scripted Chad** engine so the game works 100% offline at $0 cost. To enable live AI Chad:

1. Deploy the worker in `worker/`:
   ```bash
   cd worker
   npm install
   npx wrangler secret put GEMINI_API_KEY
   npx wrangler deploy
   ```
2. Set `VITE_CHAD_API_URL=https://<your-worker>.workers.dev` in your Cloudflare environment variables (or local `.env`) and rebuild.
