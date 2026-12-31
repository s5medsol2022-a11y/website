# AITR-01 — AI Integrated Trauma Rescue & Diagnostic Platform

A clean, responsive, zero-build static website created from the **AITR-01** reference poster. Ready to push straight to Git and host on any custom domain (GitHub Pages, Netlify, Cloudflare Pages, or Vercel).

## Project Structure

```text
aitr-01-website/
├── index.html          # Main semantic HTML page
├── styles.css          # Responsive styling inspired by the poster palette
├── script.js           # Mobile menu, scroll reveal, interactive architecture & poster modal
├── favicon.svg         # SVG site icon
├── CNAME.example       # Rename to CNAME with your real domain if using GitHub Pages
├── .gitignore
├── README.md
└── assets/
    ├── aitr01-hero.jpg         # Product hero visual
    ├── app-road-accidents.jpg  # Applications photo
    ├── app-disaster-response.jpg
    ├── app-ambulance.jpg
    ├── app-hospital.jpg
    └── poster-reference.png    # Original reference poster (lightbox modal)
```

## Quick Customization Before Publishing

1. **Email address**: In `index.html`, replace `hello@your-domain.com` with your real contact email.
2. **Contact form backend** (optional): Currently the form validates and shows an instant confirmation message locally. To receive real emails without a server, point `<form id="contactForm">` at a free static form endpoint such as [Formspree](https://formspree.io/), [Web3Forms](https://web3forms.com/), or add `netlify` if hosting on Netlify.
3. **Preview locally**: Open `index.html` directly in your browser, or run a quick local server:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Push to GitHub

Initialize Git inside this folder, create an empty repository on GitHub (e.g., `aitr-01-website`), then run:

```bash
git init -b main
git add .
git commit -m "Initial AITR-01 website"
git remote add origin https://github.com/<your-username>/aitr-01-website.git
git push -u origin main
```

## Host on a Custom Domain

### Option 1: GitHub Pages (Free)
1. Rename `CNAME.example` to `CNAME` and replace `yourdomain.com` with your actual domain, then commit and push.
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)` and click **Save**.
4. Under **Custom domain**, verify your domain and enable **Enforce HTTPS**.
5. At your DNS provider, add:
   - **Apex domain (`yourdomain.com`)** — 4 `A` records pointing to:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **Subdomain (`www.yourdomain.com`)** — 1 `CNAME` record pointing to `<your-username>.github.io`.

### Option 2: Netlify / Cloudflare Pages / Vercel (Free, automatic SSL)
1. Import your GitHub repository in the dashboard.
2. Leave the **Build command** empty and set the **Publish / Output directory** to `.` (root).
3. Go to **Domains / Custom Domains**, add your domain, and copy the DNS record (`A` / `CNAME`) they give you into your domain registrar.
