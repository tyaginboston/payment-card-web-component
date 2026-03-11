# GitHub Pages Deployment Guide

## Prerequisites

1. Create a new repository on GitHub with the name: `payment-card-web-component`
2. Make sure the repository is public (required for free GitHub Pages)

## Setup Steps

### 1. Repository URLs Updated ✓

All repository URLs have been updated with your GitHub username (tyaginboston).

### 2. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Payment Card Web Component"
git branch -M main
git remote add origin https://github.com/tyaginboston/payment-card-web-component.git
git push -u origin main
```

### 3. Enable GitHub Pages

1. Go to your repository on GitHub
2. Navigate to **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. The workflow will automatically deploy when you push to the `main` branch

### 4. Access Your Live Demo

After the workflow completes (usually takes 1-2 minutes), your site will be available at:

```
https://tyaginboston.github.io/payment-card-web-component/
```

## Manual Deployment

If you want to test the build locally before pushing:

```bash
npm run build:pages
```

This will create a `dist` folder with the built files. You can preview it with:

```bash
npm run preview
```

## Troubleshooting

### Build Fails
- Check that all dependencies are installed: `npm install`
- Verify Node.js version (requires Node 18+)

### Pages Not Loading
- Ensure the repository is public
- Check that GitHub Actions workflow completed successfully
- Verify the base path in `vite.pages.config.js` matches your repository name

### Assets Not Loading
- Make sure the `base` path in `vite.pages.config.js` includes the trailing slash
- Clear browser cache and try again

## Updating the Site

Simply push changes to the `main` branch. The GitHub Actions workflow will automatically rebuild and redeploy your site.
