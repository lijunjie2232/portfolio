# 李 俊傑 (Junjie Li) — AI Engineer Portfolio

Personal portfolio website built with **React**, **TypeScript**, **Vite**, and **Material UI (MUI)**, ready for **Cloudflare Pages** deployment.

## Features

- **Bilingual (日本語 / English)** instant switcher
- **Dark / Light** theme toggle
- **Filterable Engineering Projects** with full-detail MUI modal dialogs and live demo links
- **Academic Research & Publications** (`arXiv:2507.13359`, Master's & Bachelor's Theses)
- **Career, GPU Cluster Infra & Education Timeline**
- **Categorized Technical Skills, Certifications & Trilingual Proficiency**

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Outputs static files to `dist/`.

## Deploy to Cloudflare Pages

### Option 1: GitHub Integration (Recommended)
1. Push this repository to GitHub (`git@github.com:lijunjie2232/portfolio.git`).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select the `portfolio` repository.
3. Configure build settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**.

### Option 2: Direct Upload via Wrangler CLI
```bash
npx wrangler pages deploy dist --project-name=junjie-li-portfolio
```
