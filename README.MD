# Azure Portfolio

A Next.js portfolio exported as static files.

## Run locally

Requires Node.js 24.

```sh
npm ci
npm run dev
```

Run `npm run build` to verify TypeScript and export to `out/`.

## Customize

Edit `src/data/portfolio.ts` for the bio, projects, skills, learning, and experience. Add your LinkedIn URL under `profile.linkedin` when ready. Add verified details for Pulse when its source or documentation is public. Project source and demo entries also supply the command palette and terminal launch list. Add an optional project slug when the terminal command should differ from the project ID.

Preview graphics are illustrative. Set a project's optional `image` to a path under `public/` and provide alt text to use a real screenshot. The contact form prepares a message in the visitor's email app.

## GitHub Pages

In **Settings → Pages**, set **Source** to **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` deploys pushes to `org` and uses the Pages base path for assets. Set the push branch in the workflow if you choose a different deployment branch.
