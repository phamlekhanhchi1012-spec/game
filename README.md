# Drunk Pirate — Brainrot Party Cards

Static website. No database, login, backend, or build step.

## Run locally
Open `index.html` with a local static server, or deploy the repository to Vercel as a static site.

## Edit cards
Edit `data/cards.json`. Each card supports:
- `id`: unique card ID
- `category`: `CHALLENGE`, `QUESTION`, `VOTE`, or `BRAINROT`
- `content`: card text
- `subtitle`: optional (not currently displayed)
- `image`: path to a local meme image

## Deploy to Vercel
Import the GitHub repository. Framework preset: Other. Build command: leave empty. Output directory: `.`.
