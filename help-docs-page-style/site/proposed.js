// Mock-up only. Two jobs:
// 1. Stand in for the Screenshot component: tell each picture its real width in the app and
//    whether it is a whole screen, a whole phone screen or a part of a screen. On the real site
//    the component reads this from the file (captures are saved at twice their real size).
// 2. Place the numbered pins that match the notes beside the page.
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('px')) return;
  // file name: [real width in pixels, kind]
  var REAL = {
    'dashboard-main-screen': [1440, 'screen'], 'dashboard-answer-dialog': [1440, 'screen'],
    'dashboard-phone': [390, 'phone'],
    'dashboard-no-workspaces': [468, 'part'], 'dashboard-greeting': [592, 'part'],
    'dashboard-waiting-on-you': [534, 'part'], 'dashboard-needs-you': [534, 'part'],
    'dashboard-activity-filter': [585, 'part'],
    '01-connectors-add-custom': [962, 'part'], '02-add-custom-connector-dialog': [962, 'part'],
    '03-connect': [962, 'part'], '04-clara-sign-in': [496, 'part'],
    '04b-clara-studio-sign-in': [440, 'part'], '05-google-account-chooser': [1140, 'part'],
    '06-oauth-consent': [502, 'part'], '07-connected-back-to-app': [1140, 'part'],
    '08-tool-permissions': [997, 'part'], '09-connectors-list-connected': [997, 'part'],
  };
  var figures = Array.prototype.slice.call(document.querySelectorAll('article figure.shot'));
  figures.forEach(function (f) {
    var img = f.querySelector('.shot-open img');
    var name = img ? img.getAttribute('src').split('/').pop().replace(/\.[a-z]+$/, '') : '';
    var real = REAL[name];
    if (!real) return;
    f.style.setProperty('--px-real', String(real[0]));
    f.classList.add('px-' + real[1]);
  });

  function pin(figure, n) {
    if (!figure) return;
    if (getComputedStyle(figure).position === 'static') figure.style.position = 'relative';
    var el = document.createElement('span');
    el.className = 'jm-pin';
    el.textContent = String(n);
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = 'left:28px;top:-14px';
    figure.appendChild(el);
  }
  pin(figures[0], 1);
  // the first picture that sits beside its text: the phone on the guide, the sign-in window on the connector page
  pin(document.querySelector('article .shot-row > figure.shot'), 2);
})();
