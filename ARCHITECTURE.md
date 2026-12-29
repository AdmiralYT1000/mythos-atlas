# Architecture

## Current stack

Mythos Atlas uses Vite with React and `lucide-react` for a compact, maintainable desktop-style interface. Rust is not available in the current environment, so a Rust desktop backend was not introduced prematurely. The current app is a browser-first local workspace that can later be wrapped by Tauri or another native shell without changing the core view model.

## State model

The application keeps a single versioned store:

- `items` contains notes, links and snippets
- `collections` contains user-created collection records
- `tags` is a derived-compatible list of known tags
- each item has a stable ID, timestamps, tags, collection ID, pin/archive flags and `linkedIds`

`src/storage.js` is the boundary for loading, saving, normalization, migration and portable JSON import/export. All updates replace the current store and are written to localStorage. A future native shell can replace these functions with an SQLite-backed repository while keeping the component-facing shape stable.

## Security and privacy

No network request is needed for core operation. Imported JSON is parsed and normalized as data only. Imported content is never executed. Export is explicit and produces a portable JSON snapshot. There are no credentials, telemetry hooks or provider configuration files in this repository.

## UI structure

`App` owns navigation, search, filters, modal state, selection and persistence. Major views are presentational components for Today, Library, Graph, Collections, Settings, Editor, CreateModal and CommandPalette. The visual system is tokenized in `styles.css` with dark-first colors, responsive breakpoints and motion classes for Full, Reduced and Off modes.

## Native-shell path

1. Introduce a small Rust/Tauri host only after the browser workflows are stable.
2. Move `loadStore`, `saveStore`, import/export and backup behavior behind a typed IPC repository.
3. Use SQLite with migrations for durable larger collections and full-text search.
4. Keep the React component contract and the local-only default.
5. Add native packaging, global capture shortcut and OS backup location only when each behavior has an actual implementation and test.
