# BETIQ

A premium black-and-gold sports betting analysis workspace for football and NBA.

## Included in this starter
- Responsive dashboard and navigation
- Value calculator (cash and free-bet EV)
- Accumulator odds/probability baseline
- Bet-builder joint probability calculator
- Session-local bet tracker and CSV export
- Structured research prompt launcher

## Run locally
Install Node.js 20 or newer, then in this folder run:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Free launch path
1. Create a free GitHub account and repository.
2. Upload this project (excluding `node_modules` and `.next`).
3. Import the repository into Vercel.
4. Deploy with the default Next.js settings.

Free-tier availability and limits can change. A custom domain, live sports data, odds feeds and OpenAI API usage may cost money.

## Important limitations
This is a frontend starter, not a live betting data service. No bookmaker accounts, odds feeds, injury feeds, automatic settlements, cloud database or bet placement are connected. The tracker currently lives in browser memory and resets on refresh. The research button opens ChatGPT with a research prompt; it does not fetch data itself.

All probability estimates are user-entered. Positive EV is not proof of a real edge. Accumulator multiplication assumes independence and is not reliable for correlated selections.
