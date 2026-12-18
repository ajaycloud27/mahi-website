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
Mahi's original uploaded video is copied to `public/videos/mahi.mp4` and shown on page 1.
The optional background music toggle is included; add a royalty-free audio file named `public/music.mp3` if you want music. It is off by default.

## Progress
Game completion is saved in localStorage. Page 8 unlocks after page 7, page 9 after page 8, and page 10 after the surprise is opened.
