# Conspiracy Theory Explorer

A dark dossier-style research dashboard for browsing categorized conspiracy-theory records, reading source-backed summaries, reviewing timelines, and saving dossiers locally in the current browser session.

This is a static React/Vite frontend, so it can run on GitHub Pages without a backend server.

## Features

- Search existing dossiers by title, category, summary, and research text.
- Browse collapsible category folders.
- Open a detailed research panel with citations, timeline, and suppression evidence.
- Toggle saved/bookmarked dossiers.
- Switch between display model options: Claude 4.5, GPT-5.2, and Gemini 3 Flash.
- Run a simulated live-research loading state.

## Local Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://127.0.0.1:5173`.

## Build

```bash
npm run build
```

The static site is generated in `dist`.

## GitHub Pages Deployment

This repo includes `.github/workflows/deploy-pages.yml`.

To publish it:

1. Create a new GitHub repository.
2. Upload or push this project to the repository.
3. Go to `Settings -> Pages`.
4. Set `Build and deployment -> Source` to `GitHub Actions`.
5. Push to the `main` branch.
6. Open the workflow run from the repository `Actions` tab.
7. When it finishes, GitHub shows the live Pages URL.

The Vite base path is set to `./`, so the build works whether the site is served from a custom domain or from `https://USERNAME.github.io/REPOSITORY/`.

## Current Scope

The current app uses local seed data and simulated AI research. To make it fully live, add a backend for:

- User auth and persistent saved dossiers.
- Web search and source ingestion.
- AI research requests.
- Citation storage and audit trails.
