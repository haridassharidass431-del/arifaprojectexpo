# GitHub & Vercel Deployment Guide

## 1. Push to GitHub
Run these commands from the project root (`c:\Users\WELCOME\Downloads\college website`):

```bash
git init
git add .
git commit -m "Build PROJECT EXPO 2027 website for Arifa Institute of Technology"
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/ait-project-expo-2027.git
git push -u origin main
```

## 2. Deploy to Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and import your `ait-project-expo-2027` repository.
2. Vercel auto-detects **Vite** (`npm run build` → `dist`, SPA routing configured in `vercel.json`).
3. Add **Environment Variables** in Vercel Project Settings:
   - `VITE_APPS_SCRIPT_URL` = your Google Apps Script Web App `/exec` URL
   - `VITE_WHATSAPP_NUMBER` = `919994445396` (optional override)
   - `VITE_PUBLIC_SITE_URL` = *(leave blank for first deploy; fill with your final `https://...vercel.app` URL and redeploy once live so the Promo Kit generates the authentic QR code!)*
4. Click **Deploy**.
5. Copy your final live Vercel URL, set `VITE_PUBLIC_SITE_URL` to it (or paste it into `/promo-banners`), and download your `1920x700` Desktop Banner and `1080x1350` Mobile Poster with the live QR code.
