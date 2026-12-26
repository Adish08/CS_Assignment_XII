# 🎓 CS Assignment XII Distribution Portal

[![PDF Downloads](https://img.shields.io/github/downloads/Adish08/CS_Assignment_XII/v2026/total?label=PDF%20Downloads&color=blue)](https://github.com/Adish08/CS_Assignment_XII/releases/tag/v2026)

A student portal for distributing Class XII Computer Science (083) practical assignments for a new batch of 73 students. Roll numbers can be selected from **01–80** across **Sections A–G**, and every `(Section, Roll Number)` is linked to one of **11 practical sets**.

## ✨ What’s included

- 🎯 **Balanced random mapping**: A seeded shuffle maps every `(Section, Roll Number)` to a fixed set. Each section gets a balanced share of all 11 sets (7 or 8 rolls per set across rolls 01–80), and the same mapping is used in the portal, admin panel, download API and mapping API.
- 🔍 **Verifiable mapping code**: Every student gets a code like `A-07-S04` (Section A, Roll 07, Set 04). The admin panel lists all mappings and can export them as CSV.
- ⚠️ **Own-assignment confirmation**: After downloading, students can still switch their section and roll number after confirming a warning popup reminding them to only print their own assignment.
- 📥 **Pop-up safe downloads**: The download button opens a same-tab `/api/download` request that tracks the download and `302`-redirects directly to the GitHub Release (`v2026`) PDF asset (`Content-Disposition: attachment`). No `target="_blank"`, no pop-up window, and zero PDF bandwidth on Vercel.
- 📊 **Admin dashboard**: `/?admin=true` shows download stats, all 11 set counts, a roll-wise chart, mapping verification and unrestricted downloads.
- 📚 **11 practical sets**: `assignments/CS_Assignment_Set01.pdf` … `Set11.pdf` (8 clean styled submission sets + 3 original sets mapped to Set 06, Set 08, and Set 11).

## 🛠️ Tech stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Components**: [Shadcn UI](https://ui.shadcn.com/) / [Radix UI](https://www.radix-ui.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **PDF generation**: Headless Chrome + per-set HTML/CSS themes

## 🚀 Getting started

```bash
git clone https://github.com/Adish08/CS_Assignment_XII.git
cd CS_Assignment_XII
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Admin access

Open [http://localhost:3000/?admin=true](http://localhost:3000/?admin=true) to see statistics, verify mappings and download any set.

### Resetting a locked student session

Use the “Request a second chance?” link on the portal, or open `/?reset=true`.

## 🔌 API routes

| Route | Purpose |
| --- | --- |
| `GET /api/download?section=A&roll=07` | Records the download and `302`-redirects to the mapped PDF on the `v2026` GitHub Release. Add `track=0` for an untracked download (used by admin/fallback links). |
| `GET /api/mapping` | Returns all sections, 11 sets and all 560 mappings. |
| `GET /api/mapping?section=A&roll=07` | Returns the single mapping (set, file, mapping code) for verification. |
| `GET /api/release-stats` | Fetches persistent per-PDF download counts from the `v2026` GitHub Release (cached 60s). |
| `GET /api/download-stats` | Returns in-memory download counts per section + roll. |
| `POST /api/track-download` | Body `{ "section": "A", "rollNumber": 7 }`. Kept for manual/legacy tracking; the download route tracks automatically. |

All endpoints validate Section (`A`–`G`) and Roll Number (`1`–`80`).

> Note: download statistics are stored in memory on the server process, matching the original app. They reset when the server restarts.

## 📄 Regenerating the styled PDF sets

The shared question bank and per-set data live in `scripts/pdf-sets/`. Each styled set has a theme in `scripts/pdf-sets/themes/set-XX.mjs`. Sets `06`, `08`, and `11` are the standalone original PDFs (`Set A`, `Set B`, `Set C`).

```bash
node scripts/pdf-sets/build.mjs 1 2 3 4 5 7 9 10  # active styled sets
```

The script uses local Chrome or Edge to print each HTML theme to `assignments/CS_Assignment_SetXX.pdf`. See `scripts/pdf-sets/THEME_GUIDE.md` for the theme API and styling requirements.

---

Built with ❤️ by **Adish Sagarawat**
