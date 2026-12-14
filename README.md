# BETIQ V2

A premium dark sports-betting research and tracking workspace built with Next.js 14 and React 18.

## Features
- Responsive desktop and mobile shell with six work areas.
- Overview dashboard and discipline-first workflow.
- Match-centre UI with clearly labelled illustrative examples (not live fixtures).
- Manual value calculator: implied probability, fair odds, edge and expected value.
- Selection tracker with pending/won/lost/void settlement.
- Browser-local persistence via localStorage and CSV export.
- Performance metrics: net P/L, hit rate, ROI and sample size.

## Run locally
```bash
npm install
npm run dev
```

## Deploy
Import the repository into Vercel. Framework: Next.js. Root directory: `./`. Build command: `npm run build`.

## Important limitations
This version does not connect to live sports fixtures, bookmaker odds, injuries, lineups, external AI models, accounts or a cloud database. Match cards are illustrative UI examples. Tracker data is stored only in the current browser and can be cleared with browser storage; export CSV for a backup. Do not treat a user-entered probability as a verified model output.
