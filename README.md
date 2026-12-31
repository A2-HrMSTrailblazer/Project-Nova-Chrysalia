# Project Nova Chrysalia

**Nova Chrysalia** is an immersive, story-driven website set in Gardenia, the "Flower City" of the
fictional nation of Chrysalia. The experience follows the history of the Einzburg family and
Victoria Einzburg's journal through the aftermath of the Great Cataclysm.

The site text is in English and the journal is in Burmese. *A work by A2.*

## Features

- Full-screen narrative sections covering Gardenia's history, landmarks, and traditions
- Victoria Einzburg's character profile and her complete ten-entry journal
- A page for each entry, with previous/next buttons and a contents list
- Remembers where the reader stopped, and their text size
- Responsive navigation, with a header that hides while scrolling down
- Scroll-triggered section reveals and animated falling petals
- Reduced-motion support

## Project structure

```text
.
├── nova-chrysalia/            # The website (Vue 3 + Vite). New work goes here.
│   ├── src/
│   │   ├── components/
│   │   │   ├── landing/       # Home page sections
│   │   │   ├── layout/        # Header, footer and falling petals
│   │   │   └── reader/        # Journal page, contents list, buttons
│   │   ├── content/           # Journal entries
│   │   ├── directives/        # Fade-in on scroll
│   │   ├── reading/           # Saved reading place and text size
│   │   ├── router/            # Page addresses, scrolling and tab titles
│   │   ├── types/             # TypeScript types
│   │   ├── views/             # Home and reader pages
│   │   └── style.css          # Shared colours, fonts and section styles
│   └── scripts/               # Prepares the build for GitHub Pages
├── .github/workflows/         # Publishes the site
└── index.html, css/, js/      # The original static site, kept as a fallback
```

## Run the website

You need Node.js 22.12 or newer (20.19 or newer also works on version 20).

```bash
cd nova-chrysalia
npm ci
npm run dev
```

Then open <http://localhost:5173>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `nova-chrysalia/dist/` |
| `npm run preview` | Serves the finished build locally |
| `npm run type-check` | Checks types |

### Windows and WSL

`node_modules` only works on the system that installed it. Pick either Windows or WSL and always
run npm from there. If you see "Cannot find native binding", run `npm ci` again.

When running in WSL with the project on a Windows drive, edits made from Windows may not show up
until you restart `npm run dev`.

## Edit the journal

Entries are in `nova-chrysalia/src/content/entries.json`, in reading order. The contents list and
the previous/next buttons follow that order.

```json
{
  "id": "entry-01",
  "number": "ENTRY 01",
  "date": "...",
  "title": "Diary Entry 1",
  "location": "Study Room, Royal Palace of Gardenia",
  "author": "Victoria Einzburg",
  "paragraphs": ["...", "..."]
}
```

The `id` is part of the page address (`/journal/entry-01`), so changing it breaks existing links.

The static site has its own copy of the story in `index.html`. It isn't updated automatically.

## Publish

The site is hosted on GitHub Pages at
<https://a2-hrmstrailblazer.github.io/Project-Nova-Chrysalia/>.

**First time only:** in the repository, open **Settings → Pages** and set **Source** to
**GitHub Actions**. Until then, GitHub keeps publishing the static site from the repository's files.

**Each time you want to publish:**

1. Merge your changes into `main`.
2. Open **Actions → Publish site** and press **Run workflow** on `main`.

Nothing from the Vue app goes live until you press that button. The workflow stops without
publishing if the type check or build fails.

**To go back to the static site:** in **Settings → Pages**, set **Source** to **Deploy from a
branch**, then choose `main` and `/ (root)`.

## Contributing

Contributions are welcome. Use a descriptive commit or pull request and keep edits focused.
