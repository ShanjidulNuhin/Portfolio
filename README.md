# MD. Shanjidul Islam — Frontend Developer Portfolio

A clean, smooth 3D glassmorphic portfolio built as an **installable, offline-capable Progressive Web App (PWA)** — zero build steps, zero dependencies.

## Features

- **Works on Every Device & Offline**: Cached automatically by [`sw.js`](sw.js) after the first visit. Installable as a standalone app on **Windows, Mac, iOS, and Android** via [`manifest.webmanifest`](manifest.webmanifest).
- **3D Interactive Hero**: Smooth perspective depth grid canvas, interactive 3D tilting portrait card with your photo (`assets/avatar.jpg`), and floating tech badges.
- **8 Featured Projects**: Direct GitHub links on every card, filter tabs, 3D tilt, and a detail modal.
- **Direct Email Form**:
  - Paste your free **Web3Forms** access key in [`js/data.js`](js/data.js) (`profile.web3formsKey`) for instant silent in-page email delivery to `shanjidshanjidulislam1234@gmail.com`.
  - Without a key, falls back to a native FormSubmit POST in a new tab (or one-click **Open in Gmail ↗**).
  - Offline viewing works 100%; sending an email requires an active internet connection.

## Deploy Live (One Click Link for Any Device)

1. Push to `https://github.com/ShanjidulNuhin/Portfolio`:
   ```powershell
   git add .
   git commit -m "Launch 3D Frontend Developer PWA portfolio"
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages → Build and deployment**.
3. Choose **Deploy from a branch** → Branch `main` → Folder `/ (root)` → **Save**.
4. After ~1 minute, your live link is ready:
   **`https://shanjidulnuhin.github.io/Portfolio/`**

## Install Offline on Any Device

Open your live link once, then:
- **Android (Chrome):** Menu `⋮` → **Install app** / **Add to Home screen**
- **iOS (Safari):** Share button → **Add to Home Screen**
- **Windows / Mac (Chrome or Edge):** Click the **Install** icon in the address bar
