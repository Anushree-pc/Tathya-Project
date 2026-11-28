# Tathya

Tathya is an evidence-first claim verification app. Submit text, an image, or a PDF to extract factual claims and review verdicts, explanations, evidence summaries, limitations, and source links.

## Features

- Check claims in the Food, News, Health, Sports, and Education categories.
- Submit text, or upload PNG, JPG, WEBP, or GIF images and PDF documents (up to 10 MB).
- In Live AI Search mode, use Gemini with Google Search grounding to analyze claims and retrieve current sources.
- Choose concise or detailed explanations, filter verdicts, copy a result summary, and revisit recent checks.
- Try Demo Mock Mode for offline examples when live verification is unavailable.

> **Demo mode is illustrative.** It uses curated/offline responses and does not perform live searches or actual image/PDF text extraction. Verify important claims using the linked primary sources.

## Requirements

- Node.js 20 or newer
- npm
- A Google AI Studio API key for Live AI Search

## Run locally

1. Install dependencies:

   ```powershell
   npm install
   ```

2. Create a local environment file:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Edit `.env` and replace the placeholder with your API key:

   ```dotenv
   GEMINI_API_KEY=your_google_ai_studio_api_key
   PORT=3001
   ```

   Keep `.env` private; it is excluded from Git. Do not commit or share your API key.

4. Start the API server and Vite frontend:

   ```powershell
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173). The Express API listens on port `3001`; Vite proxies `/api` requests to it.

If no API key is configured, or live verification encounters an upstream error, the API returns demo results with a notice. A configured key must also have access to the selected Gemini model and sufficient quota. Google Search grounding may require billing to be enabled for the associated project. See [Google's rate-limit and quota guidance](https://aistudio.google.com/docs/rate-limits).

## Production build

Build the frontend, then start the Express server:

```powershell
npm run build
npm start
```

The server listens on the port in `.env` (default `3001`) and serves the production frontend from `dist` when that directory exists.

## Useful commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the API server and Vite development server |
| `npm run dev:server` | Start only the API server |
| `npm run dev:client` | Start only the Vite frontend |
| `npm run build` | Create the production frontend in `dist` |
| `npm run preview` | Preview the production build with Vite |
| `npm start` | Start the Express server |

## API endpoints

- `GET /api/health` — API status, API-key configuration status, and supported categories.
- `GET /api/examples` — example claims by category.
- `POST /api/check-claim` — verify text and/or an image/PDF attachment.

## Data and privacy

The app does not save uploaded files on its server. In Live AI Search mode, submitted text and attachments are sent to the configured Gemini API for analysis and Google Search grounding. Recent checks and settings are stored in the browser's `localStorage`; clear recent checks from Settings when you want to remove that local history.

## Technology

- React 19 and Vite
- Tailwind CSS 4 and Lucide icons
- Express
- Google GenAI SDK, using the `gemini-3.8-flash` model with Google Search grounding
