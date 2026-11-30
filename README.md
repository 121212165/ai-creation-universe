# AFTR — AI Creative Archive

A responsive, multimodal gallery concept for AI-assisted work across image, video, audio, 3D, text, and code.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Prototype scope

- Search and filter the gallery by medium, sort by featured/latest/popular, and browse trending or saved works.
- Open an artwork dossier with creator, model, tags, and prompt; copy prompts and start a remix submission.
- Submit a work with an optional public media URL. Submitted works, likes, and bookmarks are saved in this browser's local storage.
- Starter gallery entries and generated visual studies are demonstration content. There is no account system, shared database, or cloud file upload in this prototype.

## Deployment

The included GitHub Actions workflow builds and deploys to GitHub Pages on pushes to `main`. Enable Pages for the repository with **Build and deployment → GitHub Actions**. A future shared version can move works and users to Supabase and store larger media in object storage.
