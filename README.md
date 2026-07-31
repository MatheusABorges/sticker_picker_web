# Sticker Picker (web)

A PWA port of the [sticker_picker](../sticker_picker) Android app: pick a pool of images (or use
the bundled defaults), randomly draw N of them, and view them fullscreen. Built with Vite + React
+ TypeScript, installable as a PWA on both Android and iOS.

Your picked images are stored locally in the browser (IndexedDB) — nothing is uploaded anywhere.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview   # serve the production build locally
```

## Deploy (free, via Vercel)

1. Push this folder to a new GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and "Add New… → Project".
3. Import the repo — Vercel auto-detects Vite, no config needed. Deploy.
4. Open the resulting `*.vercel.app` URL on your phone.
5. **Install it**: on iOS Safari, Share → "Add to Home Screen"; on Android Chrome, the browser
   will offer an "Install app" prompt (or use the menu → "Add to Home screen").

Every push to the repo's default branch redeploys automatically.
