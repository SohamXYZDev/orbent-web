# Orbent Marketing Website (`orbent.tech`)

Standalone landing page for **Orbent**, deployed automatically to **https://orbent.tech** via GitHub Pages.

## Quick Edit & Auto-Deploy

1. Edit the landing page copy, leads, or simulator in **`src/pages/Waitlist.tsx`** (or legal pages in `src/pages/Privacy.tsx` / `src/pages/Terms.tsx`).
2. Commit directly on GitHub (`github.com/SohamXYZDev/orbent-web`) or push to `main`:
   ```bash
   git add . && git commit -m "update copy" && git push origin main
   ```
3. GitHub Actions (`.github/workflows/deploy.yml`) builds and publishes the live site to **https://orbent.tech** in ~45 seconds.
