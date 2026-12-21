# S7R-d {Doc-Organizer}

Smart document organizer and auto file manager for legal and office work. Organizes files into a Year > Month > Date structure, with a live folder monitor, print templates for KPK Peshawar stamp-duty documents, an OCR lab, document repair, a case explorer, a vault lock and a WhatsApp message helper. Built with React, Vite, Express and the Gemini API.

Part of the **S7R-d [Built Different]** project line.

## Screenshots

<p align="center"><img src="dashboard.png" alt="Dashboard" width="32%"> <img src="docx-sorter.png" alt="DOCX Sorter" width="32%"> <img src="repair-center.png" alt="Repair Center" width="32%"></p>

<sub>Screenshots use the app's built-in sample data.</sub>

## Run locally

Requires Node.js 18+.

```bash
npm install
cp .env.example .env.local     # then put your own GEMINI_API_KEY in it
npm run dev
```

Production build: `npm run build && npm start`.

Without a `GEMINI_API_KEY` the server falls back to offline drafting and simulated OCR, so the app still runs.

## Notes

- `db_users.json` is created at runtime and is git-ignored. Do not commit real user data.
- Keep API keys out of the repo. `.env*` files are ignored except `.env.example`.

License: MIT
