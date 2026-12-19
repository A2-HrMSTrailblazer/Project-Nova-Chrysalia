# Project Nova Chrysalia
**Nova Chrysalia** is an immersive, story-driven website set in Gardenia, the "Flower City" of the fictional nation of Chrysalia. The experience follows the history of the Einzburg family and Victoria Einzburg's journal through the aftermath of the Great Cataclysm.
The primary project is a responsive static website built with HTML, CSS, and JavaScript. A separate Vue 3 + Vite project under `nova-chrysalia/` provides an experimental frontend prototype.
## Features
- Full-screen narrative sections covering Gardenia's history, landmarks, and traditions
- Victoria Einzburg character and journal profiles
- A timeline of key dates and historical mysteries
- Responsive navigation for desktop and mobile
- Scroll-triggered section reveals
- Animated falling petals
- Reduced-motion support
- Sticky header that hides while scrolling down
## Project Structure
```text
.
├── index.html              # Primary static website
├── css/
│   └── style.css           # Site layout, components, and animations
├── js/
│   └── script.js           # Navigation, reveals, petals, and scroll behavior
├── nova-chrysalia/         # Experimental Vue 3 + Vite project
│   ├── src/
│   │   ├── App.vue
│   │   ├── main.js
│   │   └── style.css
│   ├── package.json
│   └── vite.config.js
└── README.md
```
## Run the Static Website
No build step or package installation is required.
From the repository root, start a local HTTP server:
```bash
python3 -m http.server 8000
```
Then open <http://localhost:8000>.
## Run the Vue Prototype
The Vue prototype has its own package manifest and dependencies.
```bash
cd nova-chrysalia
npm install
npm run dev
```
Vite will print a local development URL, usually <http://localhost:5173>.
### Other Vite Commands
```bash
npm run build    # Create a production build in nova-chrysalia/dist/
npm run preview  # Preview the production build locally
```
## Technologies
- HTML5
- CSS3
- JavaScript
- Vue 3
- Vite
## Content and Development
- Edit the narrative and page structure in `index.html`.
- Edit the static site's visual styles in `css/style.css`.
- Edit interactions and animations in `js/script.js`.
- The Vue application lives in `nova-chrysalia/src/`.
## Contributing
Contributions are welcome. For changes, use a descriptive commit or pull request and keep edits focused on the static site or Vue prototype so the two implementations do not diverge unexpectedly.
