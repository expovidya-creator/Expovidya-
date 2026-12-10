// Overview statistics, student doubts, students, admins, activity log.
// Student data comes only from the database's logged functions; each call
// writes an activity-log row before any data is returned.

import { db, userId } from './api.js';
import { h, clear, fill, toast, dialog, busy, badge, fmtDate } from './ui.js';
import { loadRefs, TABLES } from './content.js';

const ROLE_INFO = {
  owner: 'Everything, including admins, students and the full activity log',
  editor: 'Create, edit, publish and delete content and files',
  support: 'Answer student doubts',
  viewer: 'Statistics only',
};

// ------------------------------------------------------------------ overview
export async function overviewPage(root, role) {
  fill(root, h('div', { class: 'page-head' }, h('h1', { text: 'Overview' })), h('p', { class: 'muted', text: 'Loading…' }));
  let s;
  try { [s] = await db.rpc('admin_overview_stats'); }
  catch (e) { fill(root, h('h1', { text: 'Overview' }), h('p', { class: 'error', text: e.message })); return; }
  const card = (label, value, sub) => h('div', { class: 'stat' }, h('div', { class: 'stat-num', text: String(value ?? 0) }), h('div', { class: 'stat-label', text: label }), sub ? h('div', { class: 'muted small', text: sub }) : null);
  const pct = (a, b) => (b ? `${Math.round((a / b) * 100)}% of students` : '');
  fill(root, 
    h('div', { class: 'page-head' }, h('div', {}, h('h1', { text: 'Overview' }), h('p', { class: 'muted', text: 'Today at a glance' }))),
    attention(s, role),
    h('h2', { text: 'Students' }),
    h('div', { class: 'stats' },
      card('Students', s.total_students),
      card('Active in last 7 days', s.active_students_7d, pct(s.active_students_7d, s.total_students)),
      card('Premium students', s.premium_students),
      card('Doubts waiting', s.doubts_pending, `${s.doubts_total} in total`)),
    h('h2', { text: 'Content' }),
    h('div', { class: 'stats' },
      card('Subjects', s.total_subjects), card('Chapters', s.total_chapters), card('Lessons & notes', s.total_materials),
      card('Question papers', s.total_papers), card('Videos', s.total_videos)),
    h('p', { class: 'muted small', text: 'Students = accounts that are not admins. Active = signed in or saved progress in the last 7 days. Totals include drafts.' }),
    role === 'owner' || role === 'editor' ? await contentHealth() : null);
}

// "Needs your attention" list: only things that need an action.
function attention(s, role) {
  const items = [];
  if (s.doubts_pending && (role === 'owner' || role === 'support')) items.push([`${s.doubts_pending} student doubt${s.doubts_pending === 1 ? '' : 's'} waiting`, 'Reply in Doubts', '#doubts']);
  const drafts = ['total_chapters', 'total_materials', 'total_papers', 'total_videos'].some(k => s[k] === 0);
  if (drafts && (role === 'owner' || role === 'editor')) items.push(['Some content types are still empty', 'Add chapters, notes, papers or videos', '#chapters']);
  if (!items.length) return h('div', { class: 'card attn calm' }, h('strong', { text: 'All clear' }), h('span', { class: 'muted small', text: ' — nothing needs your action right now.' }));
  return h('div', { class: 'card attn' }, h('h2', { text: 'Needs your attention' }),
    items.map(([t, sub, href]) => h('div', { class: 'attn-row' }, h('div', {}, h('div', { class: 'strong', text: t }), h('div', { class: 'muted small', text: sub })), h('a', { class: 'btn small', href, text: 'Open' }))));
}

// Per-subject breakdown for Owner/Editor (they can read drafts).
async function contentHealth() {
  try {
    await loadRefs();
    const tables = ['chapters', 'study_materials', 'question_papers', 'video_lessons'];
    const data = await Promise.all(tables.map(t => db.select(t, 'select=id,subject_id,status,is_premium,title_kn&limit=5000')));
    const subjects = (await db.select('subjects', 'select=id,name_en,name_kn,status&order=sort_order.asc'));
    const row = sub => {
      const cells = tables.map((t, i) => {
        const rs = data[i].filter(r => r.subject_id === sub.id);
        const pub = rs.filter(r => r.status === 'published').length;
        return h('td', { text: rs.length ? `${pub} / ${rs.length}` : '—' });
      });
      const all = data.flat().filter(r => r.subject_id === sub.id);
      const noKn = all.filter(r => !r.title_kn).length;
      return h('tr', {}, h('td', {}, h('span', { class: 'strong', text: sub.name_en }), ' ', badge(sub.status === 'published' ? 'Published' : 'Draft', sub.status === 'published' ? 'green' : 'grey')),
        cells, h('td', { class: noKn ? 'warn-text' : '', text: String(noKn) }));
    };
    return h('div', {},
      h('h2', { text: 'Content by subject' }),
      h('p', { class: 'muted small', text: 'Numbers show published / total.' }),
      h('table', { class: 'grid' },
        h('thead', {}, h('tr', {}, h('th', { text: 'Subject' }), tables.map(t => h('th', { text: TABLES[t].title })), h('th', { text: 'Kannada title missing' }))),
        h('tbody', {}, subjects.map(row))));
  } catch (e) { return h('p', { class: 'error', text: e.message }); }
}

// ------------------------------------------------------------------ doubts
export async function doubtsPage(root) {
  await loadRefs().then(r => rememberSubjects(r.subjects)).catch(() => {});
  const state = { status: 'pending', offset: 0, limit: 50 };
  const list = h('div');
  const statusSel = h('select', { 'aria-label': 'Status' },
    [['pending', 'Waiting for an answer'], ['answered', 'Answered'], ['resolved', 'Resolved'], ['', 'All']].map(([v, t]) => h('option', { value: v, text: t })));
  statusSel.onchange = () => { state.status = statusSel.value; state.offset = 0; load(); };

  async function load() {
    fill(list, h('p', { class: 'muted', text: 'Loading…' }));
    try {
      const rows = await db.rpc('admin_list_doubts', { p_status: state.status || null, p_subject: null, p_chapter: null, p_limit: state.limit, p_offset: state.offset });
      const total = rows.length ? Number(rows[0].total_count) : 0;
      clear(list);
      if (!rows.length) { list.append(h('p', { class: 'empty', text: 'No doubts here.' })); return; }
      list.append(h('table', { class: 'grid' },
        h('thead', {}, h('tr', {}, ['Asked', 'Student', 'Subject', 'Question', 'Status', ''].map(t => h('th', { text: t })))),
        h('tbody', {}, rows.map(d => h('tr', {},
          h('td', { class: 'small', text: fmtDate(d.created_at) }),
          h('td', { text: `${d.student_name || 'Student'}${d.student_class ? ' · ' + d.student_class : ''}` }),
          h('td', { class: 'small', text: subj(d.subject_id) }),
          h('td', { class: 'clip', lang: d.language === 'kn' ? 'kn' : 'en', text: d.question }),
          h('td', {}, statusBadge(d.status), d.answer_count > 0 ? h('div', { class: 'muted small', text: `${d.answer_count} answer(s)` }) : null),
          h('td', {}, h('button', { class: 'btn small', text: 'Open', onclick: () => openDoubt(d.id) })))))),
      pager(total, state, load));
    } catch (e) { fill(list, h('p', { class: 'error', text: e.message })); }
  }

  async function openDoubt(id) {
    fill(root, h('p', { class: 'muted', text: 'Loading…' }));
    let d;
    try { [d] = await db.rpc('admin_get_doubt', { p_doubt_id: id }); }
    catch (e) { toast(e.message, 'err'); return doubtsPage(root); }
    if (!d) { toast('Doubt not found', 'err'); return doubtsPage(root); }
    const answer = h('textarea', { rows: 6, maxlength: 5000, id: 'ans', lang: d.language === 'kn' ? 'kn' : 'en', placeholder: 'Write the answer the student will see…' });
    const send = h('button', { class: 'btn primary', text: 'Send answer' });
    send.onclick = async () => {
      if (!answer.value.trim()) { toast('Write an answer first.', 'err'); return; }
      busy(send, true, 'Sending…');
      try { await db.rpc('admin_answer_doubt', { p_doubt_id: id, p_answer: answer.value }); toast('Answer sent'); openDoubt(id); }
      catch (e) { toast(e.message, 'err'); busy(send, false); }
    };
    const setStatus = async st => {
      try { await db.rpc('admin_set_doubt_status', { p_doubt_id: id, p_status: st }); toast('Status changed'); openDoubt(id); }
      catch (e) { toast(e.message, 'err'); }
    };
    fill(root, 
      h('div', { class: 'page-head' }, h('h1', { text: 'Student doubt' }), h('button', { class: 'btn', text: '← All doubts', onclick: () => doubtsPage(root) })),
      h('div', { class: 'card' },
        h('div', { class: 'row' }, statusBadge(d.status), h('span', { class: 'muted small', text: `${d.student_name || 'Student'}${d.student_class ? ' · ' + d.student_class : ''} · ${subj(d.subject_id)} · asked ${fmtDate(d.created_at)}` })),
        h('p', { class: 'question', lang: d.language === 'kn' ? 'kn' : 'en', text: d.question })),
      h('h2', { text: 'Answers' }),
      d.answers.length ? d.answers.map(a => {
        const tog = h('button', { class: 'btn small', text: a.is_visible ? 'Hide from student' : 'Show to student' });
        tog.onclick = async () => {
          try { await db.rpc('admin_set_answer_visible', { p_answer_id: a.id, p_visible: !a.is_visible }); openDoubt(id); }
          catch (e) { toast(e.message, 'err'); }
        };
        return h('div', { class: `card answer ${a.is_visible ? '' : 'hidden-answer'}` },
          h('p', { text: a.answer }),
          h('div', { class: 'row' }, h('span', { class: 'muted small', text: `${fmtDate(a.created_at)}${a.is_visible ? '' : ' · hidden'}` }), tog));
      }) : h('p', { class: 'muted', text: 'No answer yet.' }),
      h('div', { class: 'card' }, h('label', { for: 'ans', text: 'New answer' }), answer,
        h('div', { class: 'row end' },
          d.status !== 'resolved' ? h('button', { class: 'btn', text: 'Mark resolved', onclick: () => setStatus('resolved') }) : h('button', { class: 'btn', text: 'Reopen', onclick: () => setStatus('pending') }),
          send)),
      h('p', { class: 'muted small', text: 'Opening a doubt and every answer is recorded in the activity log. Students see only visible answers.' }));
  }

  fill(root, 
    h('div', { class: 'page-head' }, h('h1', { text: 'Student doubts' })),
    h('div', { class: 'filters' }, statusSel),
    list);
  load();
}
const subj = id => (id && subjCache[id]) || '—';
const subjCache = {};
export function rememberSubjects(subjects) { for (const s of subjects) subjCache[s.id] = s.name_en; }
const statusBadge = s => badge({ pending: 'Waiting', answered: 'Answered', resolved: 'Resolved' }[s] || s, s === 'pending' ? 'gold' : s === 'answered' ? 'blue' : 'green');

function pager(total, state, reload) {
  if (total <= state.limit) return h('p', { class: 'muted small', text: `${total} in total` });
  const prev = h('button', { class: 'btn small', text: '← Previous', disabled: state.offset === 0 });
  const next = h('button', { class: 'btn small', text: 'Next →', disabled: state.offset + state.limit >= total });
  prev.onclick = () => { state.offset = Math.max(0, state.offset - state.limit); reload(); };
  next.onclick = () => { state.offset += state.limit; reload(); };
  return h('div', { class: 'row' }, prev, h('span', { class: 'muted small', text: `${state.offset + 1}–${Math.min(total, state.offset + state.limit)} of ${total}` }), next);
}

// ------------------------------------------------------------------ students (Owner)
export async function studentsPage(root) {
  const state = { q: '', offset: 0, limit: 50 };
  const list = h('div');
  const search = h('input', { type: 'search', placeholder: 'Search email or name…', maxlength: 100, 'aria-label': 'Search students' });
  const go = h('button', { class: 'btn', text: 'Search' });
  go.onclick = () => { state.q = search.value.trim(); state.offset = 0; load(); };
  search.onkeydown = e => { if (e.key === 'Enter') go.click(); };

  async function load() {
    fill(list, h('p', { class: 'muted', text: 'Loading…' }));
    try {
      const rows = await db.rpc('admin_list_students', { p_search: state.q || null, p_limit: state.limit, p_offset: state.offset });
      const total = rows.length ? Number(rows[0].total_count) : 0;
      clear(list);
      if (!rows.length) { list.append(h('p', { class: 'empty', text: 'No students found.' })); return; }
      list.append(h('table', { class: 'grid' },
        h('thead', {}, h('tr', {}, ['Name', 'Email', 'Class', 'Joined', 'Last active', 'Plan', ''].map(t => h('th', { text: t })))),
        h('tbody', {}, rows.map(s => h('tr', {},
          h('td', { text: s.name || '—' }),
          h('td', { class: 'small' }, s.email, s.email_confirmed ? null : h('div', { class: 'muted small', text: 'email not confirmed' })),
          h('td', { text: s.class || '—' }),
          h('td', { class: 'small', text: fmtDate(s.joined_at) }),
          h('td', { class: 'small', text: fmtDate(s.last_activity_at || s.last_sign_in_at) }),
          h('td', {}, s.has_premium ? badge('Premium', 'gold') : badge('Free'), s.is_blocked ? badge('Blocked', 'red') : null),
          h('td', {}, h('button', { class: 'btn small', text: 'View', onclick: () => openStudent(s.id) })))))),
      pager(total, state, load));
    } catch (e) { fill(list, h('p', { class: 'error', text: e.message })); }
  }

  async function openStudent(id) {
    let s;
    try { [s] = await db.rpc('admin_get_student', { p_user_id: id }); }
    catch (e) { toast(e.message, 'err'); return; }
    if (!s) { toast('Student not found', 'err'); return; }
    const p = s.progress || {};
    const summary = Object.entries(p).map(([k, v]) => {
      const n = Array.isArray(v) ? `${v.length} items` : v && typeof v === 'object' ? `${Object.keys(v).length} entries` : String(v).slice(0, 40);
      return h('tr', {}, h('td', { class: 'strong', text: k }), h('td', { text: n }));
    });
    const raw = h('pre', { class: 'json hidden', text: JSON.stringify(p, null, 2) });
    fill(root, 
      h('div', { class: 'page-head' }, h('h1', { text: s.name || 'Student' }), h('button', { class: 'btn', text: '← All students', onclick: () => studentsPage(root) })),
      h('div', { class: 'card' },
        h('dl', { class: 'facts' },
          h('dt', { text: 'Email' }), h('dd', { text: s.email }),
          h('dt', { text: 'Class' }), h('dd', { text: s.class || '—' }),
          h('dt', { text: 'Joined' }), h('dd', { text: fmtDate(s.joined_at) }),
          h('dt', { text: 'Last sign-in' }), h('dd', { text: fmtDate(s.last_sign_in_at) }),
          h('dt', { text: 'Account' }), h('dd', {}, s.is_blocked ? badge('Blocked', 'red') : badge('Active', 'green')))),
      h('h2', { text: 'Premium history' }),
      (s.subscriptions || []).length
        ? h('table', { class: 'grid' }, h('thead', {}, h('tr', {}, ['Plan', 'Status', 'Source', 'From', 'Until'].map(t => h('th', { text: t })))),
          h('tbody', {}, s.subscriptions.map(x => h('tr', {}, [x.plan, x.status, x.source, fmtDate(x.starts_at), fmtDate(x.expires_at)].map(t => h('td', { text: t }))))))
        : h('p', { class: 'muted', text: 'No Premium records.' }),
      h('h2', { text: 'Saved learning data' }),
      summary.length ? h('table', { class: 'grid narrow' }, h('tbody', {}, summary)) : h('p', { class: 'muted', text: 'No saved progress.' }),
      summary.length ? h('button', { class: 'btn small', text: 'Show raw data', onclick: e => { raw.classList.toggle('hidden'); e.target.textContent = raw.classList.contains('hidden') ? 'Show raw data' : 'Hide raw data'; } }) : null,
      raw,
      h('p', { class: 'muted small', text: 'This view was recorded in the activity log.' }));
  }

  fill(root, 
    h('div', { class: 'page-head' }, h('h1', { text: 'Students' })),
    h('p', { class: 'note', text: 'Student emails and progress are private. Every list, search and student you open is recorded in the activity log. Only the Owner can see this page.' }),
    h('div', { class: 'filters' }, search, go),
    list);
  load();
}

// ------------------------------------------------------------------ admins (Owner)
export async function adminsPage(root) {
  const list = h('div');
  const me = userId();

  async function load() {
    fill(list, h('p', { class: 'muted', text: 'Loading…' }));
    try {
      const rows = await db.select('admin_roles', 'select=*&order=created_at.asc');
      fill(list, h('table', { class: 'grid' },
        h('thead', {}, h('tr', {}, ['Admin', 'Role', 'Status', 'Added', ''].map(t => h('th', { text: t })))),
        h('tbody', {}, rows.map(r => {
          const roleSel = h('select', { 'aria-label': 'Role' }, Object.keys(ROLE_INFO).map(k => h('option', { value: k, text: k[0].toUpperCase() + k.slice(1) })));
          roleSel.value = r.role;
          roleSel.onchange = async () => {
            const ok = await dialog({ title: 'Change role?', body: `New role: ${roleSel.value} — ${ROLE_INFO[roleSel.value]}.`, okText: 'Change role' });
            if (!ok) { roleSel.value = r.role; return; }
            try { await db.update('admin_roles', `user_id=eq.${r.user_id}`, { role: roleSel.value }); toast('Role changed'); load(); }
            catch (e) { toast(e.message, 'err'); roleSel.value = r.role; }
          };
          const act = h('button', { class: 'btn small', text: r.is_active ? 'Deactivate' : 'Activate' });
          act.onclick = async () => {
            if (r.is_active && !(await dialog({ title: 'Deactivate admin?', body: 'They lose admin access immediately. Their account stays.', okText: 'Deactivate', danger: true }))) return;
            try { await db.update('admin_roles', `user_id=eq.${r.user_id}`, { is_active: !r.is_active }); toast('Updated'); load(); }
            catch (e) { toast(e.message, 'err'); }
          };
          const del = h('button', { class: 'btn small danger-text', text: 'Remove' });
          del.onclick = async () => {
            if (!(await dialog({ title: 'Remove admin?', body: 'The admin role is removed. Their login account is not deleted.', okText: 'Remove', danger: true, requireText: 'REMOVE' }))) return;
            try { await db.remove('admin_roles', `user_id=eq.${r.user_id}`); toast('Admin removed'); load(); }
            catch (e) { toast(e.message, 'err'); }
          };
          return h('tr', {},
            h('td', {}, h('div', { class: 'strong', text: r.note || 'No label' }), h('div', { class: 'muted small mono', text: r.user_id }), r.user_id === me ? badge('You', 'blue') : null),
            h('td', {}, roleSel, h('div', { class: 'muted small', text: ROLE_INFO[r.role] })),
            h('td', {}, badge(r.is_active ? 'Active' : 'Inactive', r.is_active ? 'green' : 'grey')),
            h('td', { class: 'small', text: fmtDate(r.created_at) }),
            h('td', { class: 'actions' }, act, del));
        }))),
      h('p', { class: 'muted small', text: 'The database always keeps at least one active Owner: removing or demoting the last one is refused.' }));
    } catch (e) { fill(list, h('p', { class: 'error', text: e.message })); }
  }

  // Add admin: the person must already have a login account.
  const email = h('input', { type: 'email', placeholder: 'their.email@example.com', id: 'new-admin-email', maxlength: 100 });
  const role = h('select', { id: 'new-admin-role' }, ['editor', 'support', 'viewer', 'owner'].map(k => h('option', { value: k, text: `${k[0].toUpperCase() + k.slice(1)} — ${ROLE_INFO[k]}` })));
  const note = h('input', { type: 'text', id: 'new-admin-note', maxlength: 200, placeholder: 'Label, e.g. name + what they do' });
  const add = h('button', { class: 'btn primary', text: 'Find account and add' });
  add.onclick = async () => {
    const e = email.value.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) { toast('Enter a valid email.', 'err'); return; }
    busy(add, true, 'Finding…');
    try {
      const found = (await db.rpc('admin_list_students', { p_search: e, p_limit: 10, p_offset: 0 })).filter(x => (x.email || '').toLowerCase() === e);
      if (!found.length) { toast('No account with this exact email (or it is already an admin). Create the login first: Supabase → Authentication → Add user.', 'err'); return; }
      const ok = await dialog({
        title: `Make ${e} a${role.value === 'owner' ? 'n' : ''} ${role.value}?`,
        body: `${ROLE_INFO[role.value]}. They must set up an authenticator app at their first dashboard sign-in. This account will no longer appear in the student list.`,
        okText: 'Add admin', danger: role.value === 'owner',
      });
      if (!ok) return;
      await db.insert('admin_roles', { user_id: found[0].id, role: role.value, note: note.value.trim() || e, created_by: userId() });
      toast('Admin added');
      email.value = ''; note.value = '';
      load();
    } catch (err) { toast(err.message, 'err'); }
    finally { busy(add, false); }
  };

  fill(root, 
    h('div', { class: 'page-head' }, h('h1', { text: 'Admins & roles' })),
    list,
    h('h2', { text: 'Add an admin' }),
    h('div', { class: 'card form' },
      h('p', { class: 'muted small', text: 'Use a separate email for admin work, not a student account. First create the login in Supabase (Authentication → Add user), then add it here.' }),
      h('div', { class: 'pair' },
        h('div', { class: 'col' }, h('label', { for: 'new-admin-email', text: 'Account email' }), email),
        h('div', { class: 'col' }, h('label', { for: 'new-admin-role', text: 'Role' }), role)),
      h('div', { class: 'col' }, h('label', { for: 'new-admin-note', text: 'Label' }), note),
      h('div', { class: 'row end' }, add)));
  load();
}

// ------------------------------------------------------------------ activity log
export async function logsPage(root, role) {
  const state = { offset: 0, limit: 50, action: '', table: '' };
  const list = h('div');
  const names = {};
  if (role === 'owner') {
    try { for (const a of await db.select('admin_roles', 'select=user_id,note,role')) names[a.user_id] = a.note || a.role; } catch { /* list stays by id */ }
  }
  const actionSel = h('select', { 'aria-label': 'Action' },
    [['', 'All actions'], ['insert', 'Created'], ['update', 'Changed'], ['delete', 'Deleted'], ['view_student_list', 'Viewed student list'],
     ['view_student_detail', 'Viewed a student'], ['view_doubt_list', 'Viewed doubts'], ['view_doubt', 'Opened a doubt'],
     ['dashboard_login', 'Signed in'], ['dashboard_logout', 'Signed out'], ['bootstrap_owner', 'Owner created']].map(([v, t]) => h('option', { value: v, text: t })));
  const tableSel = h('select', { 'aria-label': 'Area' },
    [['', 'All areas'], ['subjects', 'Subjects'], ['chapters', 'Chapters'], ['study_materials', 'Lessons & notes'], ['question_papers', 'Question papers'],
     ['video_lessons', 'Videos'], ['student_doubts', 'Doubts'], ['doubt_answers', 'Answers'], ['admin_roles', 'Admins'], ['user_subscriptions', 'Premium'], ['auth.users', 'Students']]
      .map(([v, t]) => h('option', { value: v, text: t })));
  actionSel.onchange = () => { state.action = actionSel.value; state.offset = 0; load(); };
  tableSel.onchange = () => { state.table = tableSel.value; state.offset = 0; load(); };

  async function load() {
    fill(list, h('p', { class: 'muted', text: 'Loading…' }));
    let q = `select=*&order=created_at.desc,id.desc&limit=${state.limit}&offset=${state.offset}`;
    if (state.action) q += `&action=eq.${encodeURIComponent(state.action)}`;
    if (state.table) q += `&table_name=eq.${encodeURIComponent(state.table)}`;
    try {
      const { rows, total } = await db.select('admin_activity_logs', q, { count: true });
      clear(list);
      if (!rows.length) { list.append(h('p', { class: 'empty', text: 'No activity.' })); return; }
      list.append(h('table', { class: 'grid' },
        h('thead', {}, h('tr', {}, ['When', 'Who', 'What', 'Where', 'Details'].map(t => h('th', { text: t })))),
        h('tbody', {}, rows.map(l => h('tr', {},
          h('td', { class: 'small nowrap', text: fmtDate(l.created_at) }),
          h('td', { class: 'small' }, h('div', { text: l.actor_id ? (names[l.actor_id] || l.actor_id.slice(0, 8)) : 'Database / SQL editor' }), l.actor_role ? h('div', { class: 'muted small', text: l.actor_role }) : null),
          h('td', { text: l.action }),
          h('td', { class: 'small' }, h('div', { text: l.table_name || '—' }), l.record_id ? h('div', { class: 'muted small mono', text: l.record_id.slice(0, 13) }) : null),
          h('td', { class: 'small' }, l.summary ? h('div', { text: l.summary }) : null, changes(l))))),
      pager(total, state, load)));
    } catch (e) { fill(list, h('p', { class: 'error', text: e.message })); }
  }

  fill(root, 
    h('div', { class: 'page-head' }, h('h1', { text: 'Activity log' })),
    h('p', { class: 'muted small', text: role === 'owner' ? 'Everything every admin has done. The log is written by the database and cannot be edited or deleted from here.' : 'Your own admin actions.' }),
    h('div', { class: 'filters' }, actionSel, tableSel),
    list);
  load();
}

const SKIP = new Set(['updated_at', 'created_at']);
function changes(l) {
  const o = l.old_data || {}, n = l.new_data || {};
  if (!l.old_data && !l.new_data) return null;
  const keys = [...new Set([...Object.keys(o), ...Object.keys(n)])].filter(k => !SKIP.has(k) && JSON.stringify(o[k]) !== JSON.stringify(n[k]));
  if (!keys.length) return null;
  const short = v => { const s = v === undefined || v === null ? '—' : typeof v === 'string' ? v : JSON.stringify(v); return s.length > 60 ? s.slice(0, 57) + '…' : s; };
  const det = h('details', {}, h('summary', { text: `${keys.length} field${keys.length > 1 ? 's' : ''}` }),
    h('ul', { class: 'diff' }, keys.slice(0, 30).map(k => h('li', {}, h('b', { text: k }), ': ',
      l.old_data && l.new_data ? [h('span', { class: 'old', text: short(o[k]) }), ' → ', h('span', { class: 'new', text: short(n[k]) })] : short(l.new_data ? n[k] : o[k])))));
  return det;
}
