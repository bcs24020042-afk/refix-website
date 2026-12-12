# ReFix

ReFix is an interactive electronics repair studio. Select a component on the exploded Fairphone 5, search the guide library, or choose a symptom to enter a model-specific repair.

## Repair coverage

| Device | Model | Visual guides |
| --- | --- | --- |
| Smartphone | Fairphone 5 | OLED display, removable battery, USB-C port |
| Laptop | Framework Laptop 13, 12th Gen Intel Core | Heatsink and fan assembly |
| Tablet | Samsung Galaxy Tab Active2 | Removable battery |
| Handheld console | Nintendo Switch HAC-001 | Blower and thermal interfaces |

The six guides contain 34 steps. Each step includes a component schematic, an interactive detail pin, a zoom control, layer inspection, and an estimated duration. The schematics illustrate the operations. Each guide links to its model service reference for physical hardware identification.

The symptom checker provides a preliminary check, a possible explanation, a DIY or shop recommendation, difficulty, and estimated US-dollar costs. Cost figures use the midpoints of the guide's planning ranges. They are illustrative estimates.

## Local setup

Install the locked dependencies with `npm ci`, then start Vite with `npm run dev`. The project uses Node.js 22.12 or newer.

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | Check TypeScript guide data |
| `npm run build` | Check types and produce the production bundle in `dist/` |
| `npm run preview` | Serve the production bundle locally |
| `npm run test:e2e` | Test the production build using Chrome and a local preview server |

Build before running the browser tests. The test suite expects Google Chrome. Set `REFIX_TEST_URL` to test an existing deployment instead of starting a preview server.

## Architecture

React connects the guide library, explorer, diagnostics, and saved workbench. The visual studio reads the typed catalog in `src/data/repairGuides.ts`. Per-step drawing details are in `src/Diagram.jsx`, and the exploded illustration and guide previews are in `src/Hardware.jsx`.

GSAP drives the cursor-following mascot, counters, and scroll-responsive tickers. Framer Motion handles the exploded layers, magnetic controls, and draggable cards and footer badges. The studio loads Big Shoulders Display and Funnel Sans from locally bundled font files.

Studio bookmarks, completed steps, current position, and checked tools are stored under `refix-studio-v1` in browser localStorage. The original model catalog at `/?view=catalog` retains its existing bookmark and progress keys. Both catalogs work without a sign-in.

## Deployment

Netlify uses the build and SPA routing settings in `netlify.toml`. With an authenticated Netlify project, deploy the built `dist/` directory using `npx netlify-cli deploy --prod --dir dist --no-build`.
