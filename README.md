# Portfolio (Next.js)

This is the Next.js conversion of the static portfolio in the repo root.

## Run locally

From this folder:

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit your content

Update:
- `src/content.ts`

That file controls:
- Hero statement + name
- Social links
- The Big Three projects
- Currently learning
- Portrait image path

## Replace the portrait

Put your image in `public/assets/img/`.

This project is currently set to use:
- `public/assets/img/terrence-rodriguez.jpg`

You can change it in `src/content.ts` (`portraitUrl`).
