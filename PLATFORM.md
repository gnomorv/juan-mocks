# juan-mocks

**What it is.** Juan's inventory of Clara Studio mock-ups: a home page of cards grouped by product area, a decision log, one folder per mock-up, in the same review format and look as Luciana Oliveira's `razorvision/cs-mocks`. Built 2026-11-06.

**How to start it.** `python3 -m http.server 8096` in this folder, then open <http://localhost:8096>. No build, no dependencies.

**Publishing.** GitHub repository `gnomorv/juan-mocks`, GitHub Pages from `main`, root, live since 2026-11-10 at https://gnomorv.github.io/juan-mocks/. The site is public: keep all data synthetic. Pushing to `main` republishes it in about a minute.

**Sources.** Converted from `docs-nav-mockup/`, the `gnomorv/clara-documents-mockups` repo, `notes/design/` (was `notes/clara-studio-misc/`) and `api-reference-scalar/docs/`. The originals are unchanged.

**Layout.** `mocks.js` is the one record of every mock-up (area, status, ticket, decision history); the home page and `log.html` are drawn from it. Active mock-ups sit at the root, old ones in `archive/`. See `README.md`.

**Adding a mock-up.** See `PAGE-FORMAT.md`.
