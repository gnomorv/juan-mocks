// THE PROPOSAL, part 2 of 2: the script. It marks the sections the line runs through, puts a
// ring on their headings, and switches the motion on when a block scrolls into view.
// Nothing here runs unless <html> carries the class "px" (the Proposed view).
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('px')) return;
  var page = root.dataset.page;

  function thread(section, heading) {
    if (!section || !heading) return;
    section.classList.add('px-thread');
    heading.classList.add('px-has-node');
    var node = document.createElement('span');
    node.className = 'px-node';
    node.setAttribute('aria-hidden', 'true');
    heading.prepend(node);
  }

  function reveal(el, i) {
    if (!el) return;
    el.setAttribute('data-px-r', '');
    el.style.setProperty('--px-i', String(i || 0));
  }

  if (page === 'home') {
    thread(document.getElementById('get-started'), document.getElementById('intro-title'));
    thread(document.getElementById('guides'), document.getElementById('guides-title'));
    thread(document.querySelector('#tutorials > .wrap'), document.getElementById('tutorial-title'));

    document.querySelectorAll('main .section-heading').forEach(function (el) { reveal(el, 0); });
    document.querySelectorAll('.intro-what, .intro-access').forEach(function (el, i) { reveal(el, i + 1); });
    document.querySelectorAll('.feature-card').forEach(function (el, i) { reveal(el, i); });
    document.querySelectorAll('.cards > .card').forEach(function (el, i) { reveal(el, i); });
    document.querySelectorAll('.resource-grid > .resource').forEach(function (el, i) { reveal(el, i); });
  } else {
    var sections = Array.prototype.slice.call(document.querySelectorAll('article > section')).filter(function (s) {
      return s.querySelector(':scope > h2');
    });
    sections.forEach(function (s, i) {
      thread(s, s.querySelector(':scope > h2'));
      if (i === 0) s.classList.add('px-first');
      if (i === sections.length - 1) s.classList.add('px-last');
    });
  }

  // A screenshot that sits under its paragraph can use the docs' own "beside the text" layout.
  // Shown here on one more picture: the paragraph and the screenshot that follows it.
  if (page === 'guide') {
    document.querySelectorAll('article figure.shot img[src*="no-workspaces"]').forEach(function (img) {
      var figure = img.closest('figure');
      var text = figure.previousElementSibling;
      if (!text || text.tagName !== 'P' || figure.parentElement.classList.contains('shot-row')) return;
      var row = document.createElement('div');
      row.className = 'shot-row';
      var cell = document.createElement('div');
      cell.className = 'shot-text';
      figure.before(row);
      cell.appendChild(text);
      row.appendChild(cell);
      row.appendChild(figure);
    });
  }

  // On the connector page every narrow screenshot (a window, a dialog) joins the text of its
  // step: the paragraphs or list just before it. Full-width screenshots stay as they are.
  if (page === 'mcp') {
    document.querySelectorAll('article figure.shot:not(.shot-full)').forEach(function (figure) {
      if (figure.parentElement.classList.contains('shot-row')) return;
      var parts = [];
      var prev = figure.previousElementSibling;
      while (prev && /^(P|UL|OL)$/.test(prev.tagName)) { parts.unshift(prev); prev = prev.previousElementSibling; }
      if (!parts.length) return;
      var row = document.createElement('div');
      row.className = 'shot-row';
      var cell = document.createElement('div');
      cell.className = 'shot-text';
      figure.before(row);
      parts.forEach(function (el) { cell.appendChild(el); });
      row.appendChild(cell);
      row.appendChild(figure);
    });
  }

  root.classList.add('px-js');
  var targets = document.querySelectorAll('.px-thread, [data-px-r]');
  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('in'); });
  } else {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        seen.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
    targets.forEach(function (el) { seen.observe(el); });
  }

  // Mock-up only: the numbered pins that match the notes beside the page.
  function pin(anchor, n, css) {
    if (!anchor) return;
    if (getComputedStyle(anchor).position === 'static') anchor.style.position = 'relative';
    var p = document.createElement('span');
    p.className = 'jm-pin';
    p.textContent = String(n);
    p.setAttribute('aria-hidden', 'true');
    p.style.cssText = css;
    anchor.appendChild(p);
  }
  if (page === 'home') {
    pin(document.getElementById('intro-title'), 1, 'left:0;top:-26px');
    pin(document.querySelector('.feature-pair'), 2, 'left:50%;top:-24px;margin-left:-11px');
    pin(document.querySelector('.resource-grid'), 3, 'right:44px;top:-24px');
  } else if (page === 'guide') {
    pin(document.querySelector('article > section > h2'), 1, 'left:0;top:-26px');
    pin(document.querySelector('article .shot-row'), 4, 'left:50%;top:-24px;margin-left:-11px');
  } else if (page === 'mcp') {
    pin(document.querySelector('article > section > h2'), 1, 'left:0;top:-26px');
    pin(document.querySelector('article .shot-row'), 4, 'left:50%;top:-24px;margin-left:-11px');
  } else if (page === 'faq') {
    pin(document.querySelector('article > section > h2'), 1, 'left:0;top:-26px');
    pin(document.querySelector('article > section > details > summary'), 3, 'right:44px;top:-24px');
  }
})();
