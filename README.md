# NTK vs TVK — Compared

Next.js + Tailwind + Recharts site that compares two Tamil Nadu political parties (NTK and TVK) by issues, protests, press meets, and conferences. Data loads from Google Sheets using a service account.

## Quick start

1. Copy `.env.local.example` to `.env.local` and paste your real secrets:
   - `GOOGLE_SHEETS_CLIENT_EMAIL`
   - `GOOGLE_SHEETS_PRIVATE_KEY` (keep the `\n` literals)
   - `GSHEET_ID`, `GID_ISSUES`, `GID_PROTEST`, `GID_PRESS`, `GID_CONFERENCE`

2. Install & run:
```bash
npm i
npm run dev
```

3. Build for prod:
```bash
npm run build && npm start
```

## Notes
- All data is from November 1, 2024. In every chart, "lifetime" refers to the period starting on November 1 to ensure a fair comparison.
- App Router with a server `page.tsx` and client child components per page.
- `viewport` & `themeColor` are exported separately (see `app/layout.tsx`).
- No `"type": "module"` in `package.json`; configs use CommonJS.
- Google Sheets auth via `googleapis` and JWT. GID -> sheet title resolution before reading values.
- Tables: search, sort, filter, pagination; emojis glow; confirm before opening external links.
- Charts update with filters; home tiles are non-clickable summaries. Speech time is lifetime (from protests + press + conferences).
- Navbar hidden on home. Loading overlay blocks concurrent actions during nav & fetching.
- Unique color usage across page items ensured by palette allocation.
- YouTube thumbnails derived as `https://img.youtube.com/vi/{id}/maxresdefault.jpg`.
