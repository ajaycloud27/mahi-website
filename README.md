# A Little World of Mahi 🌻

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open Terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Video
Mahi's uploaded video is `public/videos/mahi.mp4` and is shown on page 1. `mahi-first-page.mp4` (page 2) and `mahi-final-page.mp4` (page 10) are kept.
A soft built-in lullaby (synthesised in the browser, no mp3 needed) plays when you press Unmute. It is off by default.

## Progress
Game completion is saved in localStorage. Page 8 unlocks after passing page 7 (4/6 correct), page 9 after page 8, and page 10 after the surprise is opened.

## Routing
The site uses HashRouter (URLs look like `/#/8`) so refreshing any page works on Render static hosting without rewrite rules. Use the footer link "Restart journey" to clear saved progress.
