# StockGyan F&O Levels — Standalone page

Open `index.html` in a browser or deploy this folder as a separate static site/page.

Files:
- `index.html` — page structure
- `levels.css` — responsive dark theme
- `levels.js` — search, filters, manual LTP entry and level-status calculations
- `levels-data.js` — 42 instruments and reference values transcribed from the supplied FNO DEC-2026 PDF

Important:
- The PDF's final column is SAP. It is displayed as SAP/reference data, NOT treated as live LTP.
- This standalone version does not have a live market-data connection. Enter LTP manually to calculate status.
- To enable automatic live LTP, connect an authorised provider API through a secure backend/Cloudflare Worker. Do not put API secrets in browser JavaScript.
- The levels are reference values, not investment recommendations.
