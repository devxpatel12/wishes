# A Little Universe Made Just for You

A one-page interactive birthday story. Frontend only: Next.js, TypeScript, Tailwind, Framer Motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Make it yours

1. **Words:** edit `src/config/birthday.ts` (name, dates, story, letters, final message).
2. **Photos:** drop them into `public/images/` (names are listed in `public/images/README.md`).
3. **Music:** `public/music/our-song.mp3`
4. **Voice note (optional):** `public/audio/voice-note.mp3`

Rebuild after adding files. Missing files never break the page: photos show a placeholder, and the
audio controls are hidden in production (in development they tell you which file to add).

## Before you share it

Anyone with the link can see the page, including your photos. Search engines are asked not to index
it, but that is not password protection. Use a hard-to-guess address or your host's password feature.
