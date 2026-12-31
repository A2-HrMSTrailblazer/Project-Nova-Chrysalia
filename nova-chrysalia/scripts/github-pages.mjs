// GitHub Pages only serves files that exist, but the app has a single index.html.
// This copies it to every journal address, so shared links and refreshes work.
// Run it after `npm run build`.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const dist = new URL('dist/', root)
const entries = JSON.parse(readFileSync(new URL('src/content/entries.json', root), 'utf8'))

const pages = ['404.html', 'journal/index.html', ...entries.map(e => `journal/${e.id}.html`)]

mkdirSync(new URL('journal/', dist), { recursive: true })
for (const page of pages) copyFileSync(new URL('index.html', dist), new URL(page, dist))
console.log(`Created ${pages.length} pages for GitHub Pages.`)
