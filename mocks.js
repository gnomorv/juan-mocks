/*
  The record of every mock-up. The home page (index.html), the decision log
  (log.html) and the old-link redirect (404.html) are all drawn from this file.
  Field guide and rules: README.md.

  status: Idea | In review | Approved | Shipped | Set aside | Replaced
  history: decisions only, oldest first. {date, event, who, note, commit}
*/
window.MOCK_AREAS = [
  {id: 'documents', title: 'Documents', sub: 'The Documents tab of the Clara Studio app.', aliases: ['screen-mock-ups']},
  {id: 'search', title: 'Search', sub: 'Finding workspaces, projects, documents and issues in the Clara Studio app.'},
  {id: 'workspaces-projects', title: 'Workspaces and projects', sub: 'Detail pages and sales stages in the Clara Studio app.'},
  {id: 'help-docs-site', title: 'Help docs site', sub: 'Proposals for docs.clarastudio.ai itself.', aliases: ['help-site-ideas']},
  {id: 'help-docs-process', title: 'Help docs and ADP process', sub: 'How the help docs are kept up to date and how they can join the Autonomous Dev Pipeline. Numbered in reading order.', numbered: true},
  {id: 'early-concepts', title: 'Early concepts', sub: 'First ideas for the app, before the current product.'}
];

window.MOCKS = [
  // Documents
  {
    slug: 'documents-navigation',
    title: 'Documents navigation',
    summary: 'Getting back to the folder you opened a document from: a "Back to" link, a breadcrumb that names Documents and the folder, and the folder kept in the address so browser Back works. Shown for workspace and project documents, today and proposed.',
    date: '2026-11-05',
    area: 'documents',
    status: 'In review',
    history: []
  },
  {
    slug: 'documents-tree-view',
    title: 'Documents tree view',
    summary: 'The Documents tab as one foldable tree, the same for the organization library, a workspace and a project. Rows show names only; shelves run 1. Intake to 4. Handover. Compares today\'s List, Grid and Tree views with the proposal.',
    date: '2026-10-01',
    area: 'documents',
    status: 'Shipped',
    ticket: 'Clara-3051',
    archived: true,
    history: [
      {date: '2026-10-06', event: 'Shipped', note: 'The tree view shipped on project documents only (Clara-3051 closed as completed). The library and workspace trees of the mock-up were not part of it.'},
      {date: '2026-12-16', event: 'Archived', who: 'Juan', note: 'Final outcome reached.'}
    ]
  },

  // Search
  {
    slug: 'global-search',
    title: 'Global search',
    summary: 'A search page and a ⌘K search bar: workspaces and projects by name, and documents, issues and comments in full text. Concept only.',
    date: '2026-09-22',
    area: 'search',
    status: 'Idea',
    history: []
  },

  // Workspaces and projects
  {
    slug: 'clara-1262-detail-redesign',
    title: 'Workspace and project detail',
    summary: 'Both detail pages on one layout: shared fields, the same issue rollup and list, and stage readiness leading the project page. Each page compares today and proposed.',
    date: '2026-09-04',
    area: 'workspaces-projects',
    status: 'Shipped',
    ticket: 'Clara-1262',
    history: [
      {date: '2026-08-26', event: 'Shipped', note: 'Clara-1262 closed as completed. Not checked whether the shipped pages match this mock-up.'}
    ]
  },
  {
    slug: 'clara-1072-stage-requirements',
    title: 'Stage requirements stepper',
    summary: 'Every sales stage as a stepper with the current one open; "+ Link" and "Ready to advance" on the current stage only.',
    date: '2026-07-02',
    area: 'workspaces-projects',
    status: 'Shipped',
    ticket: 'Clara-1072',
    archived: true,
    history: [
      {date: '2026-10-23', event: 'Shipped', note: 'Clara-1072 closed as completed.'},
      {date: '2026-12-16', event: 'Archived', who: 'Juan', note: 'Final outcome reached.'}
    ]
  },

  // Help docs site
  {
    slug: 'help-docs-faq-rows',
    title: 'Help docs FAQ: cyan line and question rows',
    summary: 'A change to one page of docs.clarastudio.ai, the FAQ: a cyan line runs down the left of the questions with a ring on each group heading, and each question becomes a row between thin lines with a plus sign, in place of a tinted box. Every other page stays as it is. Current, proposed and side by side, in light and dark, at desktop, tablet and phone widths.',
    date: '2026-12-16',
    area: 'help-docs-site',
    status: 'Shipped',
    history: [
      {date: '2026-12-16', event: 'Approved', who: 'Juan', note: 'Picked for the FAQ page only.'},
      {date: '2026-12-16', event: 'Shipped', note: 'Live on docs.clarastudio.ai (clara-studio-docs PRs #42 and #43).'}
    ]
  },
  {
    slug: 'help-docs-page-style',
    title: 'Help docs screenshots: frame colour and one sizing rule',
    summary: 'Two changes to the screenshots on docs.clarastudio.ai. Every screenshot sits on a light cyan frame with rounded corners, in place of the lavender frame; a switch shows the other option, a white card with a soft shadow. And every screenshot is sized by one rule, so the app looks the same size in all of them: whole screens and phone screens at one scale, parts of a screen at one close-up scale. The rest of the site stays as it is in production. Shown on copies of the live Dashboard guide and the Clara MCP connector page. Current, proposed and side by side, in light and dark, at desktop, tablet and phone widths. The notes list the ideas that were tried and set aside (thread line, motion, ruled rows, paired cards).',
    date: '2026-12-16',
    area: 'help-docs-site',
    status: 'In review',
    history: [
      {date: '2026-12-16', event: 'Reviewed', who: 'Juan', note: 'The production design stays. Set aside: thread line, motion, ruled rows and paired cards. Still open: the frame colour (light cyan or white card) and the one sizing rule.'}
    ]
  },
  {
    slug: 'help-docs-header',
    title: 'Help docs header in the marketing site\'s style',
    summary: 'The header of docs.clarastudio.ai today and a proposal that takes the look of the clarastudio.ai header: the docs menu moves to the right next to the buttons and takes the marketing hover, the marketing site\'s two buttons lead to clarastudio.ai and to the app, the menu folds behind a Menu button on small screens, and the light/dark button leaves the header: the docs follow the reader\'s system, with a small choice in the footer. Current, proposed and side by side, at desktop, tablet and phone width.',
    date: '2026-12-15',
    area: 'help-docs-site',
    status: 'Shipped',
    history: [
      {date: '2026-12-15', event: 'Approved', who: 'Juan', note: 'Asked for it to be built and released.'},
      {date: '2026-12-15', event: 'Shipped', note: 'Live on docs.clarastudio.ai (clara-studio-docs PRs #39 and #40).'}
    ]
  },
  {
    slug: 'help-docs-platform-selector',
    title: 'Help docs: setup steps by device and operating system',
    summary: 'Seven ways a help page can show setup steps that change by device and operating system: tabs as in Docusaurus and Slack, pills as in React Native, a single flow, a page switcher as in GitHub, a menu as in Apple and an accordion, with a side by side comparison. Switch between them with the tabs at the top. Sample steps, not checked.',
    date: '2026-12-11',
    area: 'help-docs-site',
    status: 'Shipped',
    history: [
      {date: '2026-12-14', event: 'Shipped', who: 'Juan', note: 'The tabs option went live in the Claude connector guide (clara-studio-docs PRs #37 and #38).'}
    ]
  },
  {
    slug: 'help-site-faq',
    title: 'Help site FAQ',
    summary: 'The FAQ page of the User Guide help site as built on dev: collapsible questions grouped by topic, a search box that filters as you type, a centered title and Document Info at the bottom. Before and as built. Placeholder questions and answers.',
    date: '2026-11-12',
    area: 'help-docs-site',
    status: 'Shipped',
    archived: true,
    history: [
      {date: '2026-11-12', event: 'Shipped', note: 'Records the FAQ page as it was built on dev.'},
      {date: '2026-12-16', event: 'Archived', who: 'Juan', note: 'Made for the older help site.'}
    ]
  },
  {
    slug: 'help-site-blog',
    title: 'Help site blog',
    summary: 'Turning on the Docusaurus blog in the Clara Learning help site for release notes, announcements and tips: Recent posts sidebar, authors, tags, reading time, "Read more" summaries and feeds. Open a post and come back. Placeholder posts.',
    date: '2026-11-11',
    area: 'help-docs-site',
    status: 'Idea',
    archived: true,
    history: [
      {date: '2026-12-16', event: 'Archived', who: 'Juan', note: 'Made for the older help site. No decision recorded.'}
    ]
  },

  // Help docs and ADP process (order = reading order)
  {
    slug: 'help-docs-adp-overview',
    title: 'Help docs and ADP: the whole picture',
    summary: 'Overview that joins pages 3 to 6 of this section: how the help docs are kept up to date today, how the Autonomous Dev Pipeline works, how to make the help docs part of it, the process end to end with and without ADP, and the status of every piece (in use, ready, proposed, to decide).',
    date: '2026-11-23',
    area: 'help-docs-process',
    order: 1,
    status: 'Idea',
    history: []
  },
  {
    slug: 'help-docs-adp-slides',
    title: 'Help docs updates with ADP: slides',
    summary: 'Slide deck of 11 slides that presents the proposal: the goal, how the help docs are updated today, how the Autonomous Dev Pipeline works, the five pieces that make the help docs part of it, the rollout phases, the status of each piece and what is still to decide. Use the Previous and Next buttons or the arrow keys.',
    date: '2026-11-25',
    area: 'help-docs-process',
    order: 2,
    status: 'Idea',
    history: []
  },
  {
    slug: 'intake-adp-help-docs',
    title: 'Project Intake, ADP and the Help Docs',
    summary: 'Process diagram: how Project Intake feeds the Autonomous Dev Pipeline today, and where the help docs can join that flow. Shows the help-docs step of the older pipeline, which ADP can take over.',
    date: '2026-11-23',
    area: 'help-docs-process',
    order: 3,
    status: 'Idea',
    history: []
  },
  {
    slug: 'adp-document-map',
    title: 'ADP document map',
    summary: 'Inventory: what the Autonomous Dev Pipeline is made of. 24 documents and 11 skills in five groups (skills, reference documents, design, project foundation, supporting notes), what was left out of the count and why, and the limits of the count.',
    date: '2026-11-20',
    area: 'help-docs-process',
    order: 4,
    status: 'Idea',
    history: []
  },
  {
    slug: 'user-guide-update-process-adp',
    title: 'User Guide updates with ADP',
    summary: 'Process diagram: how the Autonomous Dev Pipeline could keep the User Guide up to date with no new skill. The guide travels in the issue\'s testable contract, a linked guide issue writes it, and the issue cannot close until the guide is published. Marks what exists, what is proposed and what is not verified. Example feature invented.',
    date: '2026-11-19',
    area: 'help-docs-process',
    order: 5,
    status: 'Idea',
    history: []
  },
  {
    slug: 'user-guide-update-process',
    title: 'User Guide update process',
    summary: 'Process diagram: how a change in Clara Studio updates the User Guide through two linked pull requests, which existing skill runs each step and when, and four proposed pieces (page to guide map, automatic screenshots, a check after each release, reporting undocumented changes). Example feature invented.',
    date: '2026-11-19',
    area: 'help-docs-process',
    order: 6,
    status: 'Idea',
    history: []
  },
  {
    slug: 'adp-skills-doc-plan',
    title: 'Plan: documenting the ADP skills',
    summary: 'Plan: one short page for each of the 11 skills of the Autonomous Dev Pipeline, written in three waves in the order the skills are used (plan, build, close, backlog), with the eight sections every page carries and the limits of the work.',
    date: '2026-11-25',
    area: 'help-docs-process',
    order: 7,
    status: 'Idea',
    history: []
  },
  {
    slug: 'how-adp-works',
    title: 'How ADP works',
    summary: 'Explainer: the Autonomous Dev Pipeline step by step, in order. The three phases and the backlog, the seven steps with the skill behind each, what changes for a whole epic, and every point where a person decides.',
    date: '2026-11-26',
    area: 'help-docs-process',
    order: 8,
    status: 'Idea',
    history: []
  },

  // Early concepts
  {
    slug: 'mvp-chat',
    title: 'MVP chat with Clara',
    summary: 'The first MVP as a chat: pick the scope, see the tools Clara calls as cards, and open the specification she writes in a side panel. Early concept.',
    date: '2026-02-26',
    area: 'early-concepts',
    status: 'Idea',
    archived: true,
    history: [
      {date: '2026-12-16', event: 'Archived', who: 'Juan', note: 'Early concept, no longer discussed. No decision recorded.'}
    ]
  },
  {
    slug: 'studio-shell',
    title: 'Studio shell',
    summary: 'An early app shell: a client tree with project states, four views in one header, and Clara as a floating chat bubble. Early concept.',
    date: '2026-02-26',
    area: 'early-concepts',
    status: 'Idea',
    archived: true,
    history: [
      {date: '2026-12-16', event: 'Archived', who: 'Juan', note: 'Early concept, no longer discussed. No decision recorded.'}
    ]
  }
];

/* Shared by index.html, log.html and 404.html. */
window.MOCK_UTIL = {
  months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  longDate: function (iso) {
    var p = iso.split('-');
    return this.months[Number(p[1]) - 1] + ' ' + Number(p[2]) + ', ' + p[0];
  },
  path: function (m) { return (m.archived ? 'archive/' : '') + m.slug + '/'; },
  ticketUrl: function (t) { return 'https://app.clarastudio.ai/i/' + t.toUpperCase(); },
  versionUrl: function (commit) { return 'https://github.com/gnomorv/juan-mocks/tree/' + commit; }
};
