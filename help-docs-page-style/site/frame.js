// Mock-up plumbing only, shared by the Current and the Proposed view. Not part of the proposal.
// The page copies carry no site script, so this file stands in for the few things a reader
// can press (menu button, questions, enlarging a picture, theme choice) and talks to the
// review page around the frame.
(function () {
  var root = document.documentElement;
  var q = new URLSearchParams(location.search);
  var framed = window.parent !== window;
  var state = {
    theme: q.get('theme') === 'dark' ? 'dark' : 'light',
    pins: q.get('pins') !== '0',
    white: q.get('frame') === 'white',
    size: q.get('size') || 'rule75',
    choice: 'system',
  };
  if (q.get('v') === 'proposed') root.classList.add('px');

  function apply() {
    root.setAttribute('data-theme', state.theme);
    root.setAttribute('data-theme-choice', state.choice);
    root.classList.toggle('hide-pins', !state.pins);
    root.classList.toggle('px-white', state.white);
    root.classList.toggle('px-size', state.size !== 'today');
    root.classList.toggle('px-close55', state.size === 'rule55');
    document.querySelectorAll('.foot-theme [data-choice]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.choice === state.choice));
    });
  }
  apply();

  function tell(msg) {
    if (framed) window.parent.postMessage(Object.assign({ jm: true }, msg), '*');
  }

  var quietUntil = 0;
  window.addEventListener('message', function (e) {
    var m = e.data;
    if (!m || !m.jm) return;
    if (m.type === 'state') {
      state.theme = m.theme;
      state.pins = m.pins;
      state.white = m.frame === 'white';
      state.size = m.size || 'rule75';
      if (m.scale) root.style.setProperty('--jm-pin-scale', String(Math.min(2.4, 1 / m.scale)));
      apply();
    } else if (m.type === 'showPart') {
      // Bring the nearest close-up fully into view, unless one already is.
      var parts = Array.prototype.filter.call(document.querySelectorAll('article figure.shot.px-part'), function (f) { return f.offsetParent !== null; });
      var mid = innerHeight / 2;
      var seen = parts.some(function (f) { var r = f.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; });
      if (!seen && parts.length) {
        parts.sort(function (a, b) { var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return Math.abs((ra.top + ra.bottom) / 2 - mid) - Math.abs((rb.top + rb.bottom) / 2 - mid); });
        parts[0].scrollIntoView({ block: 'center', behavior: 'instant' });
      }
    } else if (m.type === 'goPin') {
      // Open at the numbered change. Pictures above it load late and push it down, so aim again.
      var want = String(m.n);
      var aim = function () {
        var pin = Array.prototype.filter.call(document.querySelectorAll('.jm-pin'), function (p) { return p.textContent === want; })[0];
        if (pin && pin.parentElement) pin.parentElement.scrollIntoView({ block: 'center', behavior: 'instant' });
      };
      document.querySelectorAll('img[loading="lazy"]').forEach(function (img) { img.loading = 'eager'; });
      [0, 350, 900, 1600].forEach(function (ms) { setTimeout(aim, ms); });
    } else if (m.type === 'scrollTo') {
      quietUntil = Date.now() + 160;
      window.scrollTo({ top: m.y, left: 0, behavior: 'instant' });
    }
  });

  var queued = false;
  window.addEventListener('scroll', function () {
    if (queued || Date.now() < quietUntil) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      if (Date.now() >= quietUntil) tell({ type: 'scroll', y: window.scrollY });
    });
  }, { passive: true });

  function toggleDetails(details) {
    var body = details.querySelector(':scope > div');
    var open = details.getAttribute('data-collapsed') !== 'false';
    details.setAttribute('data-collapsed', String(!open));
    details.open = open;
    if (body) body.style.cssText = open ? 'display: block; overflow: visible; height: auto;' : 'display: none; overflow: hidden; height: 0px;';
  }

  document.addEventListener('click', function (e) {
    var t = e.target;

    var summary = t.closest('summary');
    if (summary && summary.parentElement.hasAttribute('data-collapsed')) {
      e.preventDefault();
      toggleDetails(summary.parentElement);
      return;
    }

    var tab = t.closest('[role="tab"]');
    if (tab) {
      var tabs = Array.prototype.slice.call(tab.parentElement.children);
      var panels = tab.closest('.tabs-container').querySelectorAll(':scope > div > [role="tabpanel"]');
      tabs.forEach(function (el, i) {
        var on = el === tab;
        el.setAttribute('aria-selected', String(on));
        el.classList.toggle('tabs__item--active', on);
        if (panels[i]) panels[i].hidden = !on;
      });
      return;
    }

    var menu = t.closest('.mast-menu-btn');
    if (menu) {
      var panel = document.getElementById('mast-menu');
      var open = !panel.classList.contains('open');
      panel.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', String(open));
      return;
    }

    var choice = t.closest('.foot-theme [data-choice]');
    if (choice) {
      var v = choice.dataset.choice;
      state.choice = v;
      if (v === 'system') v = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      state.theme = v;
      apply();
      tell({ type: 'theme', value: v });
      return;
    }

    var shot = t.closest('.shot-open');
    if (shot) {
      var dialog = shot.closest('figure').querySelector('dialog');
      if (dialog && dialog.showModal) dialog.showModal();
      return;
    }
    var close = t.closest('.shot-close');
    if (close) {
      close.closest('dialog').close();
      return;
    }
    if (t.matches && t.matches('dialog.shot-zoom')) {
      t.close();
      return;
    }

    var link = t.closest('a[data-page]');
    if (link) {
      e.preventDefault();
      var hash = link.hash || '';
      var panelOpen = document.querySelector('.mast-panel.open');
      if (panelOpen) {
        panelOpen.classList.remove('open');
        var btn = document.querySelector('.mast-menu-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
      if (link.dataset.page === root.dataset.page) {
        var target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
        if (target) target.scrollIntoView();
        else window.scrollTo(0, 0);
      } else if (framed) {
        tell({ type: 'nav', page: link.dataset.page, hash: hash });
      } else {
        location.href = link.dataset.page + '.html' + location.search + hash;
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (e.key === 'Escape') {
      var panel = document.querySelector('.mast-panel.open');
      if (panel) {
        panel.classList.remove('open');
        var btn = document.querySelector('.mast-menu-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
      return;
    }
    if ('cpsd'.indexOf(e.key) !== -1 && e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) tell({ type: 'key', key: e.key });
  });

  document.addEventListener('DOMContentLoaded', function () {
    apply();
    tell({ type: 'ready' });
  });
})();
