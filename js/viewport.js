/* iOS home-screen app: after the on-screen keyboard has been open, WebKit can leave the viewport wrong
   until the app is killed — the whole app (lesson panel, bottom tab bar) sits lifted with a strip of
   background below. Seen in two forms:
   - innerHeight / 100dvh stay shorter than the screen (iOS 17–18 standalone; about 59px);
   - visualViewport.offsetTop stays above 0 (iOS 26), so fixed bars ride up.
   After a text field loses focus (several times while the keyboard slides away), when a lesson closes and
   when the app comes back to the front: nudge the scroll (clears a stuck offsetTop), hide and show the
   root element (makes WebKit measure the viewport again), and if it is still short, --vpfix (px) extends
   the lesson, sheets and tab bar down to the real screen bottom (css/app.css).
   Only on touch devices in standalone mode. G.viewport.info() gives the numbers (tap the version in settings). */
(function () {
  'use strict';
  var touchUI = window.matchMedia('(hover: none) and (pointer: coarse)');
  var maxVH = {}, fix = 0, log = [], lastVV = 0;
  function standalone() { return navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches; }
  function orient() { return window.innerWidth > window.innerHeight ? 'l' : 'p'; }
  function isField(el) { return el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && /^(text|search)?$/.test(el.type || ''))); }
  function typing() { return isField(document.activeElement); }
  function scroller() { return G.app && G.app.scroller ? G.app.scroller() : (document.scrollingElement || document.documentElement); }
  function noteVH() {
    if (typing()) return;   // the keyboard may be open
    var o = orient(); maxVH[o] = Math.max(maxVH[o] || 0, window.innerHeight);
  }
  function setFix(px) {
    px = Math.max(0, Math.round(px));
    if (px === fix) return;
    fix = px;
    document.documentElement.style.setProperty('--vpfix', px + 'px');
  }
  function short() { var m = maxVH[orient()]; return m ? m - window.innerHeight : 0; }
  function vvTop() { return window.visualViewport ? window.visualViewport.offsetTop : 0; }
  function heal(why) {
    if (!touchUI.matches || !standalone() || typing()) return;
    var before = short(), top = vvTop();
    if (before <= 4 && top <= 1) { setFix(0); return; }
    var sc = scroller(), y = sc.scrollTop;
    var body = document.querySelector('.lesson:not([hidden]) .lesson-body'), by = body ? body.scrollTop : 0;
    if (top > 1) { sc.scrollTop = y - 1; sc.scrollTop = y + 1; }
    if (short() > 4) {
      var r = document.documentElement;
      r.style.display = 'none';
      void r.offsetHeight;
      r.style.display = '';
      void r.offsetHeight;
    }
    sc.scrollTop = y;
    if (body) body.scrollTop = by;
    var after = short();
    setFix(after > 4 ? after : 0);
    log.unshift((why || '') + ' ' + before + '→' + after + (top > 1 ? ' top ' + Math.round(top) + '→' + Math.round(vvTop()) : ''));
    log.length = Math.min(log.length, 4);
  }
  function soon(why) { [150, 450, 900].forEach(function (ms) { setTimeout(function () { heal(why); }, ms); }); }

  noteVH();
  window.addEventListener('resize', function () {
    noteVH();
    if (fix && short() <= 4) setFix(0);
  });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', function () {
    // healing itself can fire this again: at most once every 2 s
    if (typing() || Date.now() - lastVV < 2000) return;
    lastVV = Date.now(); soon('vv');
  });
  document.addEventListener('focusout', function (e) { if (isField(e.target)) soon('blur'); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) soon('show'); });

  G.viewport = {
    heal: function () { soon('close'); },
    info: function () {
      var vv = window.visualViewport;
      return 'inner ' + window.innerHeight + ' / max ' + (maxVH[orient()] || '?') + ' · screen ' + screen.height +
        ' · vv ' + (vv ? Math.round(vv.height) + ' +' + Math.round(vv.offsetTop) : '-') + ' · fix ' + fix +
        (standalone() ? '' : ' · not standalone') + (log.length ? ' · ' + log.join(', ') : '');
    }
  };
})();
