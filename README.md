# Portfolio (TypeScript + Vite + CSS)

## Run locally
    npm install
    npm run dev

## Deploy on GitHub Pages
1. Create a public repo (for example `portfolio`) and push this folder to `main`.
2. Repo Settings > Pages > Source: **GitHub Actions**.
3. The included workflow builds and publishes on every push to `main`.

## Edit
- Projects, links and results: `src/projects.ts` (replace every `YOUR-...` placeholder).
- Copy and sections: `index.html`.
- Look and animations: `src/styles.css`.
- LinkedIn link: search `YOUR-LINKEDIN` in `index.html`.

## Rules
Use synthetic data only in demos. Keep API keys in Streamlit secrets, never in the repo.
