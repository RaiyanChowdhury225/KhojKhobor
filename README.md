# KhojKhobor (খোঁজখবর)

A daily Bangla check-in call for elderly parents, with a dashboard for their children far away.
Built for **Aethermind 2026** (BUCC), Healthcare track, SDG 3.

> **This is a frontend prototype.** There is no backend and no real AI yet. Every call, transcript and
> alert is sample data in `src/data.js`, and "Play call" replays a written transcript line by line.
> The family (the Hossains of Daudkandi, Cumilla) is invented.

## Screens

| Route | What it shows |
| --- | --- |
| `#/` Today | How Amma and Abba are today: the finding, 4 counts, one lane per parent (their words, medicines, sleep, pain, answer time, the 30-day strip) and Abba's answer-time chart against his normal |
| `#/calls` | Every check-in call this month, filterable by parent |
| `#/calls/<id>` | One call: playable transcript (Bangla with English under each line) and what KhojKhobor picked out of it |
| `#/alerts` | What needs the family now, and what was handled this month |
| `#/plan` | Care plan: call time, each parent's medicines, who gets told, the daily WhatsApp summary, voice and consent |

English / বাংলা toggle in the sidebar (or add `?lang=bn` to the URL).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Deploy (free)

**Vercel:** push this folder to a public GitHub repo → vercel.com → Add New Project → import the repo →
Framework preset "Vite" → Deploy. Build command `npm run build`, output `dist`.

**Netlify:** app.netlify.com → Add new site → Import from Git → build `npm run build`, publish `dist`.

## Stack

React 19 + Vite + Tailwind CSS v4. Fonts are self-hosted from npm (Instrument Sans, Instrument Serif,
Hind Siliguri for Bangla). Charts are small dependency-free SVG (`public/charts.js`).

## Licence

MIT (see `LICENSE`).
