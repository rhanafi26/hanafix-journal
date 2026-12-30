# Hanafix Journal

A personal XAUUSD trading journal with a calendar-based P/L view. Track daily profit and loss, attach notes to each trade, and review your monthly performance at a glance.

> **Private use only.** This app is not open for public sign-up. If you'd like access, please contact the owner to have a user and password created for you.

---

## Features

- **Calendar view** — monthly grid showing daily P/L in green (profit) or red (loss)
- **Multiple trades per day** — click any date to view, add, or remove individual trades with notes
- **Monthly P/L summary** — total profit/loss for the current month displayed above the calendar
- **Daily quote** — a rotating motivational quote (5 quotes, cycles every 5 days) shown below the calendar
- **Timezone-aware** — all dates follow WIB (Asia/Jakarta, UTC+7)
- **Dark, TradingView-inspired UI** — minimal, elegant, responsive on MacBook and iPhone
- **Fast navigation** — months are cached client-side, so revisiting a month is instant
- **Optimistic updates** — trades appear immediately when added or removed
- **Rate-limited login** — protects against brute-force attempts

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 |
| Database | Supabase (PostgreSQL) |
| Auth | Hardcoded admin credentials via environment variables, session cookie |
| Hosting | Vercel (free tier) |
| Date handling | Custom WIB helpers (no external date library for grid) |

---

## Access

This application is **private**. There is no public registration.

To request access, contact the owner directly. A username and password will be provisioned for you.

---

## Usage

1. Open the app URL (provided by the owner)
2. Sign in with your credentials
3. The calendar opens on the current month (WIB)
4. Click any date to open the trade modal:
   - **Add** a trade: enter P/L in USD (e.g. `12.50` or `-8.00`) and an optional note (max 500 characters)
   - **Delete** a trade: click the Delete button next to it
5. Use **Prev / Next** to navigate months
6. The monthly total P/L updates automatically
7. A daily quote appears below the calendar

---

## Notes

- P/L is recorded in **USD**
- Pair is fixed to **XAUUSD**
- All dates follow **WIB (UTC+7)**
- Dark theme only

---

## Contact

For access requests, please contact:

- Email: hupomone2024@gmail.com
- Instagram: @rizahanafi_

---

## License

Private project. All rights reserved.