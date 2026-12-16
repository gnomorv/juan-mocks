# Clara Studio mock-ups

Juan Arce's collection of front-end mock-ups and process pages for Clara Studio, served with GitHub Pages. These are working proposals, not a team convention or decided standards. All data is synthetic.

**Live:** https://gnomorv.github.io/juan-mocks/ · **Decisions:** https://gnomorv.github.io/juan-mocks/log.html

## Where things live

| Path | What it is |
|---|---|
| `mocks.js` | The one record of every mock-up: title, summary, date, product area, status, ticket and decision history |
| `index.html` | Home page. Draws its cards from `mocks.js`, grouped by product area, with the Archive at the bottom |
| `log.html` | Decision log. Every history entry of every mock-up, newest first |
| `<slug>/` | One folder per active mock-up; the page is its `index.html` |
| `archive/<slug>/` | Mock-ups that shipped, were set aside or are no longer discussed |
| `404.html` | Sends an old link of an archived mock-up to its place in `archive/` |
| `assets/` | Shared styles and script of the review format (see [`PAGE-FORMAT.md`](PAGE-FORMAT.md)) |
| `home.css` | Styles of the home page and the decision log |

The list of mock-ups is not repeated here: the home page is the list.

## Status

Each mock-up has one status in `mocks.js`.

| Status | Meaning |
|---|---|
| Idea | A concept or a process page that nobody has reviewed yet |
| In review | Shown to someone; a decision is pending |
| Approved | Accepted, not built yet |
| Shipped | Built and live |
| Set aside | Reviewed and not going ahead |
| Replaced | A newer mock-up took its place (`replacedBy` names it) |

## Add a mock-up

1. Create the folder, named `<area>-<topic>` in kebab case (`documents-navigation/`). No ticket number in the name: the ticket goes in `mocks.js`.
2. Put the page in it as `index.html`, following [`PAGE-FORMAT.md`](PAGE-FORMAT.md).
3. Add one entry to `mocks.js` with status `Idea` or `In review` and an empty `history`.

## Record a decision

Add one line to the mock-up's `history` in `mocks.js` and update its `status`:

```js
{date: '2026-12-16', event: 'Approved', who: 'Juan', note: 'Picked for the FAQ page only.', commit: 'cd7da32'}
```

- `event` is one of Reviewed, Approved, Shipped, Set aside, Replaced, Archived.
- `commit` is optional: the short hash of the version that was shown, so that exact version can be reopened later.
- Write only what was really decided. When nothing was decided, leave `history` empty; the home page then says "No decision recorded".

## Archive a mock-up

A mock-up is archived when its status is Shipped, Set aside or Replaced and nobody is discussing it anymore.

1. Check that no other page links to it: `grep -rn '\.\./<slug>/' --include='*.html' .`
2. Move it: `git mv <slug> archive/<slug>`
3. In its pages, change `../assets/` to `../../assets/` and the "All mock-ups" link `../` to `../../`.
4. In `mocks.js`, set `archived: true` and add an `Archived` line to its `history`.

Old links keep working through `404.html`.

## Git habits

- One commit per mock-up change, and the message starts with the folder name: `documents-navigation: add the project view`.
- A decision is its own commit that only changes `mocks.js`: `documents-navigation: approved, Clara-1234`.
- `git log --grep '^documents-navigation'` then shows the whole story of that mock-up.
- `main` is the public site. Unfinished mock-ups stay on a branch until they are ready to be seen.
- Dates come from `mocks.js`, not from git: the first seven mock-ups were imported together on 2026-11-10.
