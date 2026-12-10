// ExpoVidya admin dashboard — sign-in, two-step verification, navigation.
import { auth, db, getSession, currentAal } from './api.js';
import { h, clear, fill, toast, busy, badge } from './ui.js';
import { contentPage } from './content.js';
import { overviewPage, doubtsPage, studentsPage, adminsPage, logsPage } from './people.js';
import { plannedPage } from './planned.js';
import { icon } from './icons.js';

const app = document.getElementById('app');
const IDLE_MINUTES = 30;
let role = null;
let idleTimer = null;

const NAV = [
  { id: 'overview', label: 'Overview',          roles: ['owner', 'editor', 'support', 'viewer'], show: r => overviewPage(r, role) },
  { group: 'Content', roles: ['owner', 'editor'] },
  { id: 'subjects', label: 'Subjects',          roles: ['owner', 'editor'], show: r => contentPage(r, 'subjects', role) },
  { id: 'chapters', label: 'Chapters',          roles: ['owner', 'editor'], show: r => contentPage(r, 'chapters', role) },
  { id: 'lessons',  label: 'Lessons & notes',   roles: ['owner', 'editor'], show: r => contentPage(r, 'study_materials', role) },
  { id: 'papers',   label: 'Question papers',   roles: ['owner', 'editor'], show: r => contentPage(r, 'question_papers', role) },
  { id: 'videos',   label: 'Videos',            roles: ['owner', 'editor'], show: r => contentPage(r, 'video_lessons', role) },
  { group: 'Students', roles: ['owner', 'support'] },
  { id: 'doubts',   label: 'Doubts',            roles: ['owner', 'support'], show: r => doubtsPage(r) },
  { id: 'students', label: 'Students',          roles: ['owner'], show: r => studentsPage(r) },
  { id: 'safety',   label: 'Chat safety',       roles: ['owner'], soon: true, show: r => plannedPage(r, 'safety') },
  { group: 'Grow', roles: ['owner'] },
  { id: 'reports',  label: 'Reports',           roles: ['owner'], soon: true, show: r => plannedPage(r, 'reports') },
  { id: 'announce', label: 'Announcements',     roles: ['owner'], soon: true, show: r => plannedPage(r, 'announce') },
  { id: 'payments', label: 'Payments',          roles: ['owner'], soon: true, show: r => plannedPage(r, 'payments') },
  { group: 'Security', roles: ['owner', 'editor', 'support', 'viewer'] },
  { id: 'admins',   label: 'Admins & roles',    roles: ['owner'], show: r => adminsPage(r) },
  { id: 'activity', label: 'Activity log',      roles: ['owner', 'editor', 'support', 'viewer'], show: r => logsPage(r, role) },
  { id: 'settings', label: 'Settings',          roles: ['owner'], soon: true, show: r => plannedPage(r, 'settings') },
];

// ------------------------------------------------------------------ screens
function authCard(...kids) {
  fill(app, h('main', { class: 'auth' },
    h('div', { class: 'auth-card' },
      h('div', { class: 'brand' }, h('img', { src: 'img/logo.svg', alt: '', width: 36, height: 36 }), h('span', {}, 'ExpoVidya ', h('b', { text: 'Admin' }))),
      ...kids)));
}

function loginView(message) {
  const email = h('input', { type: 'email', id: 'email', autocomplete: 'username', required: true, maxlength: 254 });
  const pass = h('input', { type: 'password', id: 'password', autocomplete: 'current-password', required: true });
  const btn = h('button', { class: 'btn primary wide', type: 'submit', text: 'Sign in' });
  const form = h('form', {},
    h('h1', { text: 'Sign in' }),
    message ? h('p', { class: 'note', text: message }) : null,
    h('label', { for: 'email', text: 'Admin email' }), email,
    h('label', { for: 'password', text: 'Password' }), pass,
    btn,
    h('p', { class: 'muted small', text: 'For ExpoVidya team members only. Student accounts cannot use this page.' }));
  form.addEventListener('submit', async e => {
    e.preventDefault();
    busy(btn, true, 'Signing in…');
    try { await auth.signIn(email.value.trim(), pass.value); pass.value = ''; await afterPassword(); }
    catch (err) {
      busy(btn, false);
      toast(err.status === 400 ? 'Email or password is wrong, or the email is not confirmed yet.' : err.message, 'err');
    }
  });
  authCard(form);
  email.focus();
}

async function afterPassword() {
  // 1. Is this an admin at all? (works before two-step verification)
  let me;
  try { [me] = await db.rpc('my_admin_status'); }
  catch (e) { await auth.signOut(); return loginView(e.message); }
  if (!me || !me.is_active) {
    await auth.signOut();
    return loginView(me ? 'This admin account is deactivated. Ask the Owner.' : 'This account is not an ExpoVidya admin.');
  }
  // 2. Two-step verification
  if (currentAal() !== 'aal2' || !me.mfa_ok) {
    const factors = await auth.factors();
    const verified = factors.filter(f => f.status === 'verified');
    if (verified.length) return mfaVerifyView(verified[0]);
    return mfaEnrollView(factors);
  }
  role = me.role;
  startShell();
}

function codeInput() {
  return h('input', { type: 'text', id: 'code', inputmode: 'numeric', autocomplete: 'one-time-code', pattern: '[0-9]{6}', maxlength: 6, required: true, class: 'code' });
}

function mfaVerifyView(factor) {
  const code = codeInput();
  const btn = h('button', { class: 'btn primary wide', type: 'submit', text: 'Verify' });
  const form = h('form', {},
    h('h1', { text: 'Two-step verification' }),
    h('p', { text: 'Open your authenticator app and enter the 6-digit code for “ExpoVidya Admin”.' }),
    h('label', { for: 'code', text: '6-digit code' }), code, btn,
    h('button', { class: 'btn link', type: 'button', text: 'Use a different account', onclick: async () => { await auth.signOut(); loginView(); } }));
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!/^\d{6}$/.test(code.value)) { toast('Enter the 6 digits from your app.', 'err'); return; }
    busy(btn, true, 'Checking…');
    try { await auth.verifyTotp(factor.id, code.value); await afterPassword(); }
    catch (err) { busy(btn, false); code.value = ''; code.focus(); toast(err.status === 422 || err.status === 400 ? 'That code is wrong or expired. Try the newest code.' : err.message, 'err'); }
  });
  authCard(form);
  code.focus();
}

async function mfaEnrollView(existing) {
  authCard(h('p', { class: 'muted', text: 'Preparing your authenticator setup…' }));
  let f;
  try {
    // Remove half-finished setups from earlier attempts (never verified ones).
    for (const old of existing.filter(x => x.status !== 'verified')) await auth.unenroll(old.id);
    f = await auth.enrollTotp();
  } catch (e) {
    return authCard(h('h1', { text: 'Two-step verification' }), h('p', { class: 'error', text: e.message }),
      h('p', { class: 'muted small', text: 'If this says MFA is disabled, turn on TOTP in Supabase → Authentication → Multi-Factor.' }),
      h('button', { class: 'btn', text: 'Back to sign in', onclick: async () => { await auth.signOut(); loginView(); } }));
  }
  const code = codeInput();
  const btn = h('button', { class: 'btn primary wide', type: 'submit', text: 'Turn on two-step verification' });
  const secret = h('code', { class: 'secret hidden', text: f.totp.secret });
  const form = h('form', {},
    h('h1', { text: 'Set up two-step verification' }),
    h('p', { text: 'Admin access needs a code from an authenticator app every time you sign in. This protects student data if your password is ever stolen.' }),
    h('ol', { class: 'steps' },
      h('li', { text: 'Install Google Authenticator, Microsoft Authenticator or a similar app on your phone.' }),
      h('li', { text: 'In the app, add an account and scan this QR code.' })),
    h('div', { class: 'qr' }, h('img', { src: f.totp.qr_code, alt: 'QR code for your authenticator app', width: 200, height: 200 })),
    h('button', { class: 'btn link', type: 'button', text: 'Can’t scan? Show the setup key', onclick: () => secret.classList.toggle('hidden') }),
    secret,
    h('ol', { class: 'steps', start: 3 }, h('li', { text: 'Enter the 6-digit code the app shows.' })),
    h('label', { for: 'code', text: '6-digit code' }), code, btn,
    h('p', { class: 'muted small', text: 'Keep this phone safe. If you lose it, another Owner (or Supabase support) must remove the old authenticator before you can sign in again.' }));
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!/^\d{6}$/.test(code.value)) { toast('Enter the 6 digits from your app.', 'err'); return; }
    busy(btn, true, 'Checking…');
    try { await auth.verifyTotp(f.id, code.value); toast('Two-step verification is on'); await afterPassword(); }
    catch (err) { busy(btn, false); code.value = ''; code.focus(); toast(err.status === 422 || err.status === 400 ? 'That code is wrong or expired. Try the newest code.' : err.message, 'err'); }
  });
  authCard(form);
  code.focus();
}

// ------------------------------------------------------------------ main shell
function startShell() {
  try {
    if (!sessionStorage.getItem('ev-admin-logged')) {
      db.rpc('admin_log_event', { p_action: 'dashboard_login' }).catch(() => {});
      sessionStorage.setItem('ev-admin-logged', '1');
    }
  } catch { /* storage blocked */ }
  const main = h('main', { id: 'main', class: 'main', tabindex: '-1' });
  const nav = h('nav', { class: 'side', 'aria-label': 'Sections' },
    NAV.filter(n => n.roles.includes(role)).map(n => n.group
      ? h('div', { class: 'nav-group', text: n.group })
      : h('a', { href: `#${n.id}`, dataset: { id: n.id }, class: n.soon ? 'soon' : null, title: n.soon ? 'Coming soon' : null }, icon(n.id), n.label)));
  fill(app, 
    h('header', { class: 'top' },
      h('div', { class: 'brand' }, h('img', { src: 'img/logo.svg', alt: '', width: 28, height: 28 }), h('span', {}, 'ExpoVidya ', h('b', { text: 'Admin' }))),
      h('div', { class: 'who' }, h('span', { class: 'small muted', text: (getSession() || {}).email || '' }), badge(role[0].toUpperCase() + role.slice(1), 'blue'),
        h('button', { class: 'btn small', text: 'Sign out', onclick: () => signOut() }))),
    h('div', { class: 'layout' }, nav, main));
  window.addEventListener('hashchange', route);
  ['click', 'keydown', 'pointermove', 'scroll'].forEach(ev => window.addEventListener(ev, resetIdle, { passive: true }));
  resetIdle();
  route();
}

async function route() {
  if (!role) return;
  const allowed = NAV.filter(n => n.id && n.roles.includes(role));
  const id = location.hash.slice(1);
  const page = allowed.find(n => n.id === id) || allowed[0];
  if (page.id !== id) { history.replaceState(null, '', `#${page.id}`); }
  document.querySelectorAll('.side a').forEach(a => a.classList.toggle('on', a.dataset.id === page.id));
  const main = document.getElementById('main');
  if (!main) return;
  try { await page.show(main); } catch (e) { fill(main, h('p', { class: 'error', text: e.message })); }
  main.focus({ preventScroll: true });
  document.title = `${page.label} · ExpoVidya Admin`;
}

function resetIdle() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => signOut('You were signed out after 30 minutes without activity.'), IDLE_MINUTES * 60 * 1000);
}

async function signOut(message) {
  clearTimeout(idleTimer);
  try { await db.rpc('admin_log_event', { p_action: 'dashboard_logout' }); } catch { /* session may be gone */ }
  await auth.signOut();
  try { sessionStorage.removeItem('ev-admin-logged'); } catch { /* ignore */ }
  role = null;
  window.removeEventListener('hashchange', route);
  loginView(message);
}

window.addEventListener('ev-auth-expired', () => {
  if (!role) return;
  role = null;
  auth.forget();
  loginView('Your session ended. Please sign in again.');
});

// ------------------------------------------------------------------ start
(async () => {
  if (!getSession()) return loginView();
  try { await afterPassword(); }
  catch { auth.forget(); loginView(); }
})();
