# Outdoor Dining Helper

An unofficial helper for New York City restaurant owners applying for a sidewalk or roadway cafe license through Dining Out NYC. Answer a few questions and get an eligibility check, a cost total, the rules that are still changing, and a document checklist. Follow-up questions are answered live from official city pages.

Live app: https://outdoor-dining-helper.vercel.app

Built at Claude Community x Tavily Build Day, December 12, 2026.

Unofficial. Not affiliated with the City of New York. Information only, not legal advice.

## How it works

- `index.html` is the whole interface, plain HTML and JavaScript. Eligibility and fee math run in code, never in the model.
- `api/ask.js` is one Vercel serverless function behind the "Ask a follow-up" box:
  1. Tavily searches official NYC sites (diningoutnyc.info, nyc.gov, the Comptroller, the Council), with recent news as a fallback.
  2. Claude reads only those results and returns a status label, a short answer, and the pages it used. Only URLs Tavily returned are shown as sources.
- If the live answer is unavailable, the page shows a saved answer so the demo never dead-ends.
- `design.md` is the design language the interface follows.

## Run it locally

Needs Node 20 or newer.

```bash
npm install
npm run dev
```

Put your keys in `.env.local` (never commit it):

```
TAVILY_API_KEY=
ANTHROPIC_API_KEY=
```

Then open http://localhost:3000.

## Deploy

Deployed on Vercel with no framework. Set `TAVILY_API_KEY` and `ANTHROPIC_API_KEY` as Sensitive environment variables in the project settings, then redeploy.
