// THE PROPOSAL, part 2 of 2: the script. It marks the question groups the line runs through
// and puts a ring on each group heading. Nothing here runs unless <html> carries the class
// "px" (the Proposed view). The rows need no script: they are the style sheet alone.
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('px')) return;

  var sections = Array.prototype.slice.call(document.querySelectorAll('article > section')).filter(function (s) {
    return s.querySelector(':scope > h2');
  });
  sections.forEach(function (s, i) {
    var heading = s.querySelector(':scope > h2');
    s.classList.add('px-thread');
    heading.classList.add('px-has-node');
    var node = document.createElement('span');
    node.className = 'px-node';
    node.setAttribute('aria-hidden', 'true');
    heading.prepend(node);
    if (i === 0) s.classList.add('px-first');
    if (i === sections.length - 1) s.classList.add('px-last');
  });

  // each stretch of the line draws itself the first time its group scrolls into view
  root.classList.add('px-js');
  if (!('IntersectionObserver' in window)) {
    sections.forEach(function (el) { el.classList.add('in'); });
  } else {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        seen.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
    sections.forEach(function (el) { seen.observe(el); });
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
  pin(document.querySelector('article > section > h2'), 1, 'left:0;top:-26px');
  pin(document.querySelector('article > section > details > summary'), 2, 'right:44px;top:-24px');
})();
