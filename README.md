# Mansi Bhardwaj — Portfolio

A portfolio site for a Salesforce Developer, built with [LWC Open Source](https://lwc.dev/) (no Salesforce org required) and bundled with webpack.

## Stack

- LWC OSS components (`src/modules/c/*`)
- webpack 5 + webpack-dev-server for local dev
- `lwc-webpack-plugin` + `@lwc/module-resolver` to compile `.js/.html/.css` LWC bundles
- `gh-pages` for one-command deploys to GitHub Pages

## Setup

```bash
npm install
```

## Run locally

```bash
npm start
```

Opens the site at `http://localhost:3000` with hot reload.

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`.

## Deploy to GitHub Pages

1. Create a new GitHub repo and push this project:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. Deploy:
   ```bash
   npm run deploy
   ```
   This builds the site and pushes `dist/` to the `gh-pages` branch.
3. In your repo settings → **Pages**, set the source to the `gh-pages` branch (this is usually configured automatically the first time `gh-pages` pushes).
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

> If the site loads with broken asset paths on GitHub Pages, set `output.publicPath` in `webpack.config.js` to `'/<repo-name>/'` and rebuild.

## Content

All copy is sourced from Mansi Bhardwaj's CV (profile, experience, skills, education) and lives directly in each component's `.js` file — edit those to update content:

- `src/modules/c/hero` — headline, tagline, quick stats
- `src/modules/c/about` — profile summary
- `src/modules/c/experience` — role history and key project highlights
- `src/modules/c/skills` — areas of expertise, grouped
- `src/modules/c/education` — education history
- `src/modules/c/footer` — contact details (⚠️ update the LinkedIn link — the CV's hyperlink couldn't be extracted, so it's a placeholder)
