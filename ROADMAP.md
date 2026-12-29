# Roadmap

## Milestone 0 — usable local foundation

- [x] Navigation skeleton and design tokens
- [x] Notes, links and snippets with local persistence
- [x] Tags, collections, pin/archive/delete
- [x] Explicit links and graph view
- [x] Local search, filters, sorting and grid/list views
- [x] Command palette and capture shortcuts
- [x] JSON import/export
- [x] Theme, density and motion preferences

## Milestone 1 — reliable everyday workflow

- [ ] Replace localStorage with SQLite through a native shell or a tested browser database adapter
- [ ] Add backup/restore workflow with recovery copy and migration tests
- [ ] Add Markdown preview with safe, local rendering
- [ ] Add undo for archive, delete and relationship changes
- [ ] Add backlinks and related-item panels
- [ ] Add accessible keyboard traversal tests and a reduced-motion pass

## Milestone 2 — advanced knowledge tools

- [ ] Graph pan, zoom, filtering and accessible list alternative
- [ ] Saved searches and richer filter chips
- [ ] Duplicate detection with confirmation
- [ ] Collection-level export
- [ ] Optional document indexing with clear format and storage disclosures
- [ ] Native packaging and global quick-capture shortcut

## Quality gates

Each milestone should run `npm test` and `npm run build`. New storage behavior requires migration, import/export or integrity coverage. Do not add network-backed or AI features to the core workflow without a documented opt-in design.
