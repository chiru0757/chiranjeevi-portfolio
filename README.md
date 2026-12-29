# The Chiranjeevi Series

[View the live portfolio](https://chiru0757.github.io/chiranjeevi-portfolio/)

I'm K. Chiranjeevi, a BCA student in Bengaluru exploring AI, data and software development. This site brings together my projects, education, experience, achievements and certificates.

## Design credit

Based on [The Series](https://github.com/Sushmitadasari/Portfolio_series).

## Run locally

The site uses React, TypeScript, Vite, Tailwind CSS and Framer Motion. Use Node.js 20 to match the deployment workflow.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite, including the `/chiranjeevi-portfolio/` path.

## Update the portfolio

- Edit [portfolio.ts](src/data/portfolio.ts) to update the profile, education, projects, achievements and certificates.
- Store PDFs in [public/assets](public/assets). When updating the resume, replace `Chiranjeevi_Resume.pdf` and its `Chiranjeevi_Resume.webp` preview together.
- Edit [FinalCTA.tsx](src/components/FinalCTA.tsx) to change the contact section or footer.

## Build and preview

```bash
npm run build
npm run preview
```

The production build goes into `dist/`. Pushes to `main` trigger the [GitHub Pages deployment workflow](.github/workflows/deploy.yml).
