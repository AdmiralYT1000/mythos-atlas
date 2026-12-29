# Mythos Atlas

Mythos Atlas is a local-first knowledge workspace for notes, links, snippets, collections and explicit relationships. This repository contains the first usable desktop-style web app milestone. It runs fully in the browser today and is structured so a native shell can be added later.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://127.0.0.1:4173/`.

## Verify

```powershell
npm test
npm run build
```

## Current capabilities

- Capture notes, links and plain-text snippets
- Persist content in browser `localStorage` with schema versioning
- Edit titles and content with a visible local-save state
- Add tags and assign collections
- Pin, archive and delete items
- Connect items explicitly and view those connections in Graph
- Search title, body, description, URL and tags locally
- Filter by item type and tag, sort results and switch grid/list views
- Command palette and keyboard shortcuts for capture and navigation
- Portable JSON export and validated JSON import
- Dark and light themes, density controls and Full/Reduced/Off motion preferences

The repository contains no seed records. Empty states represent the user's actual local data.

## Data and privacy

Content is stored under the browser origin in `localStorage` using the `mythos-atlas:data:v1` key. Preferences use `mythos-atlas:settings:v1`. The app makes no content upload, analytics, telemetry or third-party API call. JSON export is explicit and user initiated.

## Project structure

- `src/main.jsx` application shell, views and interactions
- `src/storage.js` schema normalization, migration boundary and import/export helpers
- `src/styles.css` design system and responsive layout
- `tests/storage.test.mjs` storage normalization tests
- `ARCHITECTURE.md` implementation decisions and future native-shell path
- `ROADMAP.md` planned work
- `HANDOFF.md` continuation state

## Limitations in this milestone

- Storage is browser localStorage rather than a native database
- Markdown editing currently stores Markdown text, with preview still to come
- Graph layout is a responsive radial view for the current collection, without pan/zoom controls yet
- URL metadata is user-entered and does not fetch remote page metadata
- There is no native packaging or system-wide global shortcut yet
