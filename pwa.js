/* ExpoVidya installable app (PWA) helpers.
   - Catches Chrome/Edge/Samsung's install prompt so the "Install app" buttons ([data-install]) can open it.
   - When no prompt is available (iPhone, Firefox, in-app browsers, already dismissed) shows simple steps instead.
   - Marks <html> with ev-standalone / ev-can-install / ev-ios so the page can show or hide install bits with CSS.
   - Branded launch screen when opened from the home-screen icon, offline bar, theme colour that follows light/dark.
   Loaded in <head> on purpose (before the app script) so an early install prompt is never missed.
   Touches no student data, sign-in or Supabase: it only reads the user agent and display mode. */
(function () {
  var d = document, w = window, root = d.documentElement, deferred = null;
  var ua = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  var inApp = /Instagram|FBAN|FBAV|FB_IAB|Snapchat|Line\/|Telegram|; wv\)/i.test(ua);
  var standalone = function () {
    return !!(navigator.standalone || (w.matchMedia && (w.matchMedia('(display-mode: standalone)').matches || w.matchMedia('(display-mode: minimal-ui)').matches)));
  };
  var ls = { get: function (k) { try { return localStorage.getItem(k) } catch (e) { return null } }, set: function (k, v) { try { localStorage.setItem(k, v) } catch (e) {} } };
  var cls = function (c, on) { root.classList.toggle(c, !!on) };
  var refresh = function () {
    cls('ev-standalone', standalone());
    cls('ev-can-install', !!deferred);
    cls('ev-ios', isIOS);
    cls('ev-inst-hide', ls.get('ev-pwa-card-hide') === '1');
  };
  refresh();

  /* ---- Install prompt ---- */
  w.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; refresh() });
  w.addEventListener('appinstalled', function () {
    deferred = null; ls.set('ev-pwa-installed', '1'); refresh(); closeSheet();
    say('ExpoVidya is installed. Open it from your home screen.');
    (w.dataLayer = w.dataLayer || []).push({ event: 'ev_app_installed' });
  });
  if (w.matchMedia) { try { w.matchMedia('(display-mode: standalone)').addEventListener('change', refresh) } catch (e) {} }

  function install() {
    if (standalone()) { say('You are already using the ExpoVidya app.'); return }
    if (deferred) {
      var p = deferred; deferred = null; refresh();
      p.prompt();
      (p.userChoice || Promise.resolve({})).then(function (c) {
        (w.dataLayer = w.dataLayer || []).push({ event: 'ev_install_prompt', outcome: c && c.outcome });
        if (c && c.outcome === 'dismissed') say('No problem — you can install it any time from this button.');
      }).catch(function () {});
      return;
    }
    showSteps();
  }

  /* ---- Steps when the browser has no prompt to show ---- */
  function steps() {
    var url = location.origin + location.pathname.replace(/index\.html$/, '');
    if (inApp) return { t: 'Open ExpoVidya in Chrome first', s: ['This page opened inside another app, which cannot install apps.', 'Tap the <b>⋮</b> or <b>…</b> menu at the top and choose <b>Open in browser</b> (or <b>Open in Chrome</b>' + (isIOS ? ' / <b>Safari</b>' : '') + ').', 'Or copy this address into Chrome: <b>' + esc(url) + '</b>', 'Then tap <b>Install app</b> again.'] };
    if (isIOS) {
      var safari = !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
      return { t: 'Install on iPhone or iPad', s: (safari ? [] : ['For the best result open <b>' + esc(url) + '</b> in <b>Safari</b>.']).concat(['Tap the <b>Share</b> button (the square with an arrow ↑) at the bottom or top of the screen.', 'Scroll down and tap <b>Add to Home Screen</b>.', 'Keep the name <b>ExpoVidya</b> and tap <b>Add</b>.', 'Open ExpoVidya from the new icon on your Home Screen.']) };
    }
    if (/SamsungBrowser/i.test(ua)) return { t: 'Install in Samsung Internet', s: ['Tap the <b>install icon</b> in the address bar if you see one, or tap the menu <b>≡</b> at the bottom.', 'Tap <b>Add page to</b> → <b>Home screen</b> (or <b>Install</b>).', 'Tap <b>Add</b>. ExpoVidya appears on your home screen.'] };
    if (isAndroid && /EdgA/i.test(ua)) return { t: 'Install in Microsoft Edge', s: ['Tap the <b>…</b> menu at the bottom.', 'Tap <b>Add to phone</b> (or <b>Install app</b>).', 'Tap <b>Install</b>. ExpoVidya appears on your home screen.'] };
    if (isAndroid && /Firefox/i.test(ua)) return { t: 'Install in Firefox', s: ['Tap the <b>⋮</b> menu.', 'Tap <b>Install</b> or <b>Add to Home screen</b>.', 'Tip: Chrome gives the smoothest app on Android.'] };
    if (isAndroid) return { t: 'Install on Android', s: ['Tap the <b>⋮</b> menu at the top right of Chrome.', 'Tap <b>Install app</b> (or <b>Add to Home screen</b> → <b>Install</b>).', 'ExpoVidya appears on your home screen. Open it like any other app.', 'Already installed? Look for the ExpoVidya icon on your home screen or in your app list.'] };
    if (/Edg\//.test(ua)) return { t: 'Install on this computer (Edge)', s: ['Click the <b>App available</b> / install icon at the right end of the address bar.', 'Or open the <b>…</b> menu → <b>Apps</b> → <b>Install this site as an app</b>.', 'Click <b>Install</b>.'] };
    if (/Chrome\//.test(ua)) return { t: 'Install on this computer (Chrome)', s: ['Click the <b>install icon</b> (a screen with a down arrow) at the right end of the address bar.', 'Or open the <b>⋮</b> menu → <b>Cast, save and share</b> → <b>Install page as app</b>.', 'Click <b>Install</b>.'] };
    return { t: 'Install ExpoVidya', s: ['This browser cannot install apps.', 'Open <b>' + esc(url) + '</b> in <b>Chrome</b> or <b>Microsoft Edge</b> (Android or computer), or in <b>Safari</b> on iPhone, and tap <b>Install app</b>.'] };
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] }) }
  var sheet = null, lastFocus = null;
  function closeSheet() { if (sheet) { sheet.remove(); sheet = null; d.removeEventListener('keydown', onKey); if (lastFocus && lastFocus.focus) lastFocus.focus() } }
  function onKey(e) { if (e.key === 'Escape') closeSheet() }
  function showSteps() {
    closeSheet(); lastFocus = d.activeElement;
    var st = steps();
    sheet = d.createElement('div');
    sheet.className = 'evi-bg';
    sheet.innerHTML = '<div class="evi" role="dialog" aria-modal="true" aria-labelledby="evi-t">' +
      '<div class="evi-hd"><img src="img/icon-96.png" alt="" width="44" height="44"><div><h2 id="evi-t">' + st.t + '</h2><p>Free · no Play Store needed</p></div></div>' +
      '<ol>' + st.s.map(function (x) { return '<li>' + x + '</li>' }).join('') + '</ol>' +
      '<button type="button" class="evi-ok">Got it</button></div>';
    sheet.addEventListener('click', function (e) { if (e.target === sheet || e.target.closest('.evi-ok')) closeSheet() });
    d.body.appendChild(sheet); d.addEventListener('keydown', onKey);
    sheet.querySelector('.evi-ok').focus();
  }

  /* ---- Small status bar (offline / back online / messages) ---- */
  var bar = null, barT = 0;
  function say(msg, stay) {
    if (!d.body) return;
    if (!bar) { bar = d.createElement('div'); bar.className = 'evi-bar'; bar.setAttribute('role', 'status'); d.body.appendChild(bar) }
    bar.textContent = msg; bar.classList.add('on'); clearTimeout(barT);
    if (!stay) barT = setTimeout(function () { bar && bar.classList.remove('on') }, 3200);
  }
  w.addEventListener('offline', function () { root.classList.add('ev-offline'); say('You are offline — saved chapters, notes and PDFs still open.', true) });
  w.addEventListener('online', function () {
    root.classList.remove('ev-offline'); say('Back online — everything is up to date.');
    if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistration().then(function (r) { r && r.update() }).catch(function () {});
  });

  /* ---- Clicks on install buttons and the "hide" link of the home card ---- */
  d.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-install]');
    if (b) { e.preventDefault(); install(); return }
    var h = e.target.closest && e.target.closest('[data-install-hide]');
    if (h) { e.preventDefault(); ls.set('ev-pwa-card-hide', '1'); refresh(); say('Hidden. You can still install ExpoVidya from the Help page.') }
  });

  /* ---- Theme colour (phone status bar) follows the app's light/dark theme ---- */
  function syncTheme() {
    var m = d.querySelector('meta[name="theme-color"]:not([media])'); if (!m || !d.body) return;
    var t = root.dataset.theme, dark = t ? t === 'dark' : (w.matchMedia && w.matchMedia('(prefers-color-scheme: dark)').matches);
    m.setAttribute('content', dark ? '#111215' : '#FAF6EE');
  }
  try { new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] }) } catch (e) {}
  if (w.matchMedia) { try { w.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncTheme) } catch (e) {} }

  /* ---- Launch screen (only when opened as an installed app) ---- */
  function splashOff() {
    var s = d.getElementById('ev-splash'); if (!s || s.dataset.off) return;
    s.dataset.off = 1; s.classList.add('out'); setTimeout(function () { s.remove() }, 450);
  }
  d.addEventListener('DOMContentLoaded', function () {
    syncTheme();
    if (!navigator.onLine) { root.classList.add('ev-offline'); say('You are offline — saved chapters, notes and PDFs still open.', true) }
    var s = d.getElementById('ev-splash'); if (!s) return;
    // Motion-graphic loading screen on every open / refresh (website and installed app).
    // Stays until the animation has played (head → scribble → spinner → bulb, ~1.9 s) and the app is drawn; tap to skip.
    var lines = ['Getting your brain ready…', 'Untangling today’s doubts…', 'Switching on your ideas…', 'Small step today, big success tomorrow', 'Don’t study hard, study smart', 'Your marks are loading…'];
    var tg = d.getElementById('sp-tag'); if (tg) tg.textContent = lines[Math.floor(Math.random() * lines.length)];
    var calm = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var MIN = calm ? 500 : 1900;
    var t0 = (w.performance && performance.now) ? 0 : Date.now(), now = function () { return t0 ? Date.now() - t0 : performance.now() };
    var app = d.getElementById('app');
    var done = function () { setTimeout(splashOff, Math.max(0, MIN - now())) };
    s.addEventListener('click', splashOff);
    if (app && app.firstElementChild) done();
    else if (app) { try { var mo = new MutationObserver(function () { if (app.firstElementChild) { mo.disconnect(); done() } }); mo.observe(app, { childList: true }) } catch (e) { done() } }
    setTimeout(splashOff, 5000); // never longer than 5 s, even on a slow connection
  });

  w.evInstall = install; // for testing in the console
})();
