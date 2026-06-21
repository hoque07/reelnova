# Deployment Guide

## 1. Open in VS Code

Extract the ZIP file, then open the folder in VS Code.

## 2. Install dependencies

```bash
npm install
```

## 3. Run locally

```bash
npm run dev
```

## 4. Build

```bash
npm run build
```

## 5. Create a GitHub repository

Recommended repository name:

```text
reelnova
```

## 6. Push to GitHub

```bash
git init
git add .
git commit -m "Initial ReelNova version 1"
git branch -M main
git remote add origin https://github.com/hoque07/reelnova.git
git push -u origin main
```

## 7. Enable GitHub Pages

Go to your repository:

Settings → Pages → Build and deployment → Source → GitHub Actions

The workflow will deploy the `dist` folder.

## 8. Live URL

If your GitHub username is `hoque07` and repository name is `reelnova`, your link should be:

```text
https://hoque07.github.io/reelnova/
```

## Routing Note

This project uses HashRouter. This makes it safer for GitHub Pages because direct page refreshes will not break routes.
