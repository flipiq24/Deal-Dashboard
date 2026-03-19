# FlipIQ Tenant Performance Dashboard

Matches the FlipIQ Command CRM "My Stats" UI pattern.

## Stack
- Next.js 14 (Pages Router)
- Tailwind CSS
- Recharts
- Data: `data/records.json` (pre-built from Tenant_Performance.xlsx)

## Setup & Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Features

- **Team Leaderboard** — grouped columns: Communication / Relationships / Deal Progress
  - Click any row to drill into that user's stats
- **Date presets** — Today / This Week / This Month / All Time
- **Tenant filter** — filter leaderboard + all stats by tenant
- **Deal Pipeline panel** — per-user pipeline metrics with trend indicators
- **Agent Outreach panel** — per-user outreach metrics
- **Performance Report** — full card breakdown: Communication, Relationships, On Open/Revisit, Deal Progress

## Data
The `data/records.json` file contains 3,135 records from the Excel source covering:
- 8 Tenants (Acquired, Command, DBTM, Dev Command, Diversified Capital Partners, Flip IQ, Hegemark, STJ)
- 52 Users
- Date range: 2026-01-17 → 2026-03-12

## To update data
Replace `data/records.json` with a new export from the Excel file using:
```python
import pandas as pd, json
df = pd.read_excel('Tenant_Performance.xlsx', sheet_name='Raw Data')
df['Date'] = df['Date'].dt.strftime('%Y-%m-%d')
json.dump(df.to_dict(orient='records'), open('data/records.json','w'))
```

## Claude Code instructions
Pass this entire folder to Claude Code. Entry point is `pages/index.js`.
Components live in `components/`. Data in `data/records.json`.
