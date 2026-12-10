# HerPower AI (Static GitHub Pages Edition)

Pure static frontend for **herpower.ai**, built with React + Vite + Tailwind CSS and deployed via GitHub Pages (zero backend, zero database, zero Cloudflare).

## What Is Included

- **Home (`/`)**: Hero video, Community Testimonials, Partner Logos, and Core Pillars.
- **Events (`/events`)**: Live embedded Luma Event Calendar (`lu.ma/embed/calendar/cal-7NibxUYGW25ckMs/events`).
- **About (`/about`)**: Team, Advisory Council, Community Leaders, and Instructors (`src/data/teamProfiles.json`).
- **Footer**: Social links, Announcements, Legal modals, and Contact info (`src/data/`).
- **Local Media (`public/media/`)**: All team photos, partner logos, hero video, and banner images stored directly in the repo.

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev
```

## Production Build

```bash
npm run build
```

Output is generated in `dist/`.

## GitHub Pages Deployment

1. Create a **Public** repository on your GitHub account (GitHub Free requires public repositories for GitHub Pages).
2. Push this directory to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial static herpower.ai site"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/<repo-name>.git
   git push -u origin main
   ```
3. In the GitHub repository go to **Settings → Pages**:
   - **Source**: select **GitHub Actions**
   - **Custom domain**: enter `herpower.ai` and click **Save**
   - Once DNS propagates, check **Enforce HTTPS**.

## Namecheap DNS Settings

In Namecheap **Domain List → Manage → Advanced DNS** (keep your existing Email Forwarding / MX / TXT records untouched!):

- **A Record** `@` → `185.199.108.153`
- **A Record** `@` → `185.199.109.153`
- **A Record** `@` → `185.199.110.153`
- **A Record** `@` → `185.199.111.153`
- **CNAME Record** `www` → `<your-github-username>.github.io.`
