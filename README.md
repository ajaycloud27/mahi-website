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
`mahi-first-page.mp4` is the page 1 video and `mahi-final-page.mp4` (page 10) are kept.
A soft built-in lullaby (synthesised in the browser, no mp3 needed) plays when you press Unmute. It is off by default.

## Progress
Game completion is saved in localStorage. Page 8 unlocks after passing page 7 (4/6 correct), page 9 after page 8, and page 10 after the surprise is opened.

## Routing
The site uses HashRouter (URLs look like `/#/8`) so refreshing any page works on Render static hosting without rewrite rules. Use the footer link "Restart journey" to clear saved progress.

## Journey (15 pages)
Pages 1-9 are the original journey. Pages 10-14 are new game gates (Sunflower Shower, Word Tower, Flower Echo, Night Sky Stars, Wheel of Wishes), and page 15 is the final friendship page. Every page change plays a gate-opening animation. Each game unlocks the next page.
