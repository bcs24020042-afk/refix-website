# ReFix

ReFix is an interactive electronics repair workbench built with React. A user who knows the symptom can look up a possible cause. A user who recognizes the part can select it on an exploded device diagram. Both paths open a repair guide with a tool checklist, preparation steps, and a final check.

## Explore the workbench

- **Inspect a device.** Switch between smartphone and laptop diagrams, toggle the assembled and exploded views, and select one of five component layers. Numbered callouts support keyboard selection with Enter or Space.
- **Trace a symptom.** Select “Overheating” on the laptop to see the cooling module as a possible cause, then open its guide. Switching to the phone changes the available components and symptoms.
- **Find a model.** Browse the device library by device, family, and model. Model-specific entries supplement the common components with parts such as the iPhone 16 loudspeaker and the MacBook Core Duo memory modules.
- **Resume a repair.** Move through a four-step guide, check off tools, or bookmark it. Reopening the guide in the same browser profile restores the current step and checklist for that device and component.

## Architecture

ReFix runs in the browser. The explorer, symptom picker, component index, and device library share a guide-opening flow. React manages the active selection and dialog state. Browser `localStorage` persists bookmarks and progress across sessions.

| File | Responsibility |
| --- | --- |
| [src/main.jsx](src/main.jsx) | Mounts the app, connects the selection flows, renders guide dialogs, and persists checklist and navigation state per guide. |
| [src/Model.jsx](src/Model.jsx) | Draws the isometric SVG layers, animates their positions, and passes the selected layer index to the workbench. |
| [src/data.js](src/data.js) | Supplies the catalogue, symptom mappings, component metadata, and model-specific parts used by the current UI. |
| [src/data/repairGuides.ts](src/data/repairGuides.ts) | Defines a standalone typed collection of six model-specific repair guides with 34 annotated steps across four device categories. UI integration is pending. |
| [src/style.css](src/style.css) | Defines responsive layouts, interaction states, and reduced-motion styles. |

The TypeScript collection covers the Fairphone 5, Framework Laptop 13, Galaxy Tab Active2, and Nintendo Switch. Each guide pairs diagnostic checks with tools, safety warnings, time estimates, and DIY and shop cost ranges. Each step identifies its target component and gives percentage-based coordinates within a named diagram view.

## Tech stack

- **Application:** React and React DOM with JavaScript/JSX, plus TypeScript for the detailed guide collection.
- **Graphics and interaction:** SVG, Framer Motion, and native HTML dialogs.
- **Presentation:** Responsive CSS, Lucide React icons, and locally bundled Fontsource typefaces.
- **Tooling and storage:** Vite, npm with a committed lockfile, and the Web Storage API.

## Local setup

Use Node.js 22.12 or later and npm. From the project root, install the locked dependencies and start the development server.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. The workbench runs entirely on the client and requires no account, API keys, or database.

To build and inspect the production bundle locally, run these commands from the same directory.

```sh
npm run build
npm run preview
```

Vite writes the production assets to `dist/` and prints the preview URL in the terminal.
