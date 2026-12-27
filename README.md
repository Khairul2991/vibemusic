# VibeMusic — Public Marketing Landing Page

Standalone marketing and release landing page for **VibeMusic**, ready to be hosted from the public `vibemusic` GitHub repository via **GitHub Pages** while keeping the Flutter app source repository private.

## Features

- **Calm Mist & Soft Sky Blue** visual identity matching the live VibeMusic app (`Dark` default + `Light` mode toggle)
- **Bilingual** interface (`English` default + `Bahasa Indonesia` instant switch)
- **Exact full-viewport (`100dvh`)** scroll-snap sections (`Hero & Live Player`, `Audio & VibeEQ Pro`, `Lyrics & Shazam`, `Offline & Privacy Sync`, `Download Android/iOS`, `Contact & Footer`)
- **Direct contact (`auni4040@gmail.com`)** via pre-filled `mailto:` + one-click copy message & email (zero third-party limits or tracking)
- **GitHub Pages ready** (`base: './'` + `.github/workflows/deploy.yml`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Publishing to Public Repo (`https://github.com/Khairul2991/vibemusic`)

1. Inside this `landing/` folder, initialize a standalone Git repository and push to your public repo:

   ```bash
   cd landing
   git init
   git branch -M main
   git add .
   git commit -m "Initial VibeMusic marketing landing page"
   git remote add origin https://github.com/Khairul2991/vibemusic.git
   git push -u origin main
   ```

2. On GitHub (`Khairul2991/vibemusic`):
   - Open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
   - Every push to `main` automatically builds and publishes to `https://khairul2991.github.io/vibemusic/`.
3. Upload signed Android `.apk` files under **Releases → Draft a new release** so the **Download APK** buttons resolve directly to your latest release.

## Configuration

All external links and contact settings live in a single file: `src/config/site.ts`.
