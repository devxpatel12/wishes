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

## Sections

Welcome, Our Story (scratch cards), Things I Noticed, Love Coupons, My Letter, Surprise.

Not on the page, but still in the code if you want them back: `LoveReasons`, `Memories`, `OpenWhen` and
`FutureDreams` (import and place them in `src/components/experience.tsx`, and add them to the chapter
list in `shared/progress-nav.tsx`). The microphone for blowing out candles needs `https` or `localhost`.

## Themes and keepsakes

She can switch between the Rose Garden (default) and midnight themes with the button at the top right.
Redeemed coupons, her wish and the theme are saved **only in her browser**. You won't see them unless
she sends them with the share buttons.

## Before you share it

Anyone with the link can see the page, including your photos. Search engines are asked not to index
it, but that is not password protection. Use a hard-to-guess address or your host's password feature.
