# Clara Studio mock-ups

Juan Arce's collection of front-end mock-ups for Clara Studio, served with GitHub Pages. These are working proposals, not a team convention or decided standards.

**Live:** https://gnomorv.github.io/juan-mocks/

| Mock-up | Path | Notes |
|---|---|---|
| Help docs page style: thread line, motion, ruled rows and paired screenshots | [/help-docs-page-style/](https://gnomorv.github.io/juan-mocks/help-docs-page-style/) | Home page, the Dashboard guide, the FAQ and the Clara MCP connector page of docs.clarastudio.ai, current vs proposed: a thread line with a ring on each section heading, blocks that appear on scroll (home only), lists as ruled rows and a screenshot beside its text as a joined pair of cards, taken from the clarastudio.ai page; both views are copies of the live pages in `site/`, and the proposal is `site/proposed.css` plus `site/proposed.js`; own Page and Width controls and a Replay motion button |
| Help docs header in the marketing site's style | [/help-docs-header/](https://gnomorv.github.io/juan-mocks/help-docs-header/) | Header of docs.clarastudio.ai, current vs proposed: a copy of the clarastudio.ai header (hover, buttons, Menu button on small screens), no light/dark button at the top, the docs follow the reader's system with a choice in the footer; own Width control (desktop, tablet, phone) |
| Help docs: setup steps by device and operating system | [/help-docs-platform-selector/](https://gnomorv.github.io/juan-mocks/help-docs-platform-selector/) | Options, not a screen mock-up: seven ways to show setup steps per device and operating system on a help page, with a comparison table; own tabs, no review bar; sample steps |
| Help docs updates with ADP: slides | [/help-docs-adp-slides/](https://gnomorv.github.io/juan-mocks/help-docs-adp-slides/) | Slide deck, not a screen mock-up: 11 slides presenting the proposal to make the help docs part of ADP; own slide viewer, no review bar |
| Help docs and ADP: the whole picture | [/help-docs-adp-overview/](https://gnomorv.github.io/juan-mocks/help-docs-adp-overview/) | Overview, not a screen mock-up: joins the four ADP and User Guide pages in one reading order, with the status of every piece; concept page |
| Project Intake, ADP and the Help Docs | [/intake-adp-help-docs/](https://gnomorv.github.io/juan-mocks/intake-adp-help-docs/) | Process diagram, not a screen mock-up: how Project Intake feeds the Autonomous Dev Pipeline today, where the help docs can join, and the help-docs step of the older pipeline; concept page |
| ADP document map | [/adp-document-map/](https://gnomorv.github.io/juan-mocks/adp-document-map/) | Inventory, not a screen mock-up: the 24 documents and 11 skills that define the Autonomous Dev Pipeline, grouped, with what was not counted; concept page |
| User Guide updates with ADP | [/user-guide-update-process-adp/](https://gnomorv.github.io/juan-mocks/user-guide-update-process-adp/) | Process diagram, not a screen mock-up: the same guide flow carried by the Autonomous Dev Pipeline with no new skill; marks what exists, what is proposed and what is not verified; concept page |
| User Guide update process | [/user-guide-update-process/](https://gnomorv.github.io/juan-mocks/user-guide-update-process/) | Process diagram, not a screen mock-up: two linked pull requests per change, the skill behind each step, and four proposed pieces; concept page |
| Help site blog | [/help-site-blog/](https://gnomorv.github.io/juan-mocks/help-site-blog/) | The Docusaurus blog turned on in the Clara Learning help site: list and post pages, authors, tags, feeds; placeholder posts |
| Help site FAQ | [/help-site-faq/](https://gnomorv.github.io/juan-mocks/help-site-faq/) | FAQ page of the User Guide help site as built on dev: `<details>` collapsibles, search box, centered title; placeholder content |
| Documents navigation | [/documents-navigation/](https://gnomorv.github.io/juan-mocks/documents-navigation/) | Return to the folder you opened a document from; current vs proposed for workspace and project documents |
| Documents tree view | [/documents-tree-view/](https://gnomorv.github.io/juan-mocks/documents-tree-view/) | Documents tab as one foldable tree for the library, a workspace and a project. Moved from the retired clara-documents-mockups repo |
| Global search | [/global-search/](https://gnomorv.github.io/juan-mocks/global-search/) | Concept: search page and ⌘K search bar |
| Workspace and project detail | [/clara-1262-detail-redesign/](https://gnomorv.github.io/juan-mocks/clara-1262-detail-redesign/) | One layout for both pages; Clara-1262 |
| Stage requirements stepper | [/clara-1072-stage-requirements/](https://gnomorv.github.io/juan-mocks/clara-1072-stage-requirements/) | Shipped in Clara-1072 |
| MVP chat with Clara | [/mvp-chat/](https://gnomorv.github.io/juan-mocks/mvp-chat/) | Concept: the first chat MVP |
| Studio shell | [/studio-shell/](https://gnomorv.github.io/juan-mocks/studio-shell/) | Concept: early app shell with a floating chat |

Each mock-up lives in its own folder with an `index.html`, and follows the review format in [`PAGE-FORMAT.md`](PAGE-FORMAT.md): Current / Proposed / Side by side, Light / Dark, and numbered notes on what changed and why. The shared styles and script in `assets/` are copied from Luciana Oliveira's mock-ups so both collections look the same. To add one, create a folder, put the page in it as `index.html`, and add a card to the root `index.html` and a row to this table. All data is synthetic.
