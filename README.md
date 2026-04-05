# BF TUNING Website

Professional ECU remapping and performance tuning website for BF TUNING, based in Lifford, Donegal.

## Deployment Options

### 1. Vercel (Recommended)
This project is ready to be deployed to Vercel.
- Push this repository to GitHub.
- Connect your GitHub repository to Vercel.
- Vercel will automatically detect the Vite configuration and deploy the React application.

### 2. Static HTML (Alternative)
If you prefer to host a single static file, you can use `VERCEL_FULL_SITE.html`.
- This file contains the entire website (HTML, CSS, and JS) in one document.
- You can rename it to `index.html` and host it on any static hosting provider.

### 3. Squarespace Embed
If you are using Squarespace, use the code in `SQUARESPACE_EMBED.html`.
- Copy the contents of this file into a "Code Block" on your Squarespace page.

## Development

To run the project locally:

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## Coming Soon & Preview Mode

The website currently features a **Coming Soon** landing page by default. This allows you to link your domain (`bftuning.com`) while keeping the full site hidden from the public.

### How to access the full site (Preview Mode):
1.  **Direct Link:** Visit `bftuning.com?preview=true`
2.  **Admin Button:** Scroll to the bottom of the Coming Soon page and click the **"Admin Login"** link in the footer.

Once you've accessed the preview mode, your browser will remember the setting (using `localStorage`), so you won't have to do it again on that device.
