// Content management: subjects, chapters, lessons & notes (study_materials),
// question papers, video lessons. Owner and Editor only (enforced by the
// database). Every change is written to the activity log by a database trigger.

import { db, storage } from './api.js';
import { h, clear, fill, toast, dialog, busy, badge, fmtDate, fmtBytes } from './ui.js';

const LANG = [['en', 'English'], ['kn', 'Kannada'], ['both', 'English + Kannada']];
const MAX_FILE = 50 * 1024 * 1024;              // bucket limit (50 MB)
const FILE_TYPES = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp'];

const pair = (base, label, type = 'text', max = 200) =>
  ({ type: 'pair', label, keys: [`${base}_en`, `${base}_kn`], input: type, max });

// ------------------------------------------------------------------ table setup
export const TABLES = {
  subjects: {
    title: 'Subjects', one: 'subject', order: 'sort_order.asc',
    fields: [
      pair('name', 'Name', 'text', 80),
      { key: 'slug', label: 'Short web name (slug)', type: 'text', required: true, pattern: '^[a-z0-9-]{2,40}$',
        help: 'Lowercase letters, numbers and dashes, e.g. social-science. Used in web addresses.' },
      pair('description', 'Description', 'textarea', 1000),
      { key: 'color', label: 'Colour', type: 'color' },
      { key: 'sort_order', label: 'Order', type: 'number', def: 0 },
    ],
    titleOf: r => r.name_en, knOf: r => r.name_kn,
  },
  chapters: {
    title: 'Chapters', one: 'chapter', order: 'sort_order.asc,chapter_number.asc',
    fields: [
      { key: 'subject_id', label: 'Subject', type: 'subject', required: true },
      { key: 'chapter_number', label: 'Chapter number', type: 'number', min: 0, max: 200 },
      pair('title', 'Title', 'text', 200),
      pair('description', 'Description', 'textarea', 2000),
      { key: 'sort_order', label: 'Order', type: 'number', def: 0 },
    ],
    titleOf: r => (r.chapter_number !== null && r.chapter_number !== undefined ? `${r.chapter_number}. ` : '') + (r.title_en || ''),
    knOf: r => r.title_kn,
  },
  study_materials: {
    title: 'Lessons & notes', one: 'lesson / note', order: 'sort_order.asc,created_at.asc',
    fields: [
      { key: 'subject_id', label: 'Subject', type: 'subject', required: true },
      { key: 'chapter_id', label: 'Chapter', type: 'chapter' },
      { key: 'material_type', label: 'Type', type: 'select', required: true, options: [
        ['text_notes', 'Lesson / text notes'], ['pdf_notes', 'PDF notes'], ['important_questions', 'Important questions'],
        ['revision', 'Revision sheet'], ['worksheet', 'Worksheet'], ['image', 'Image / diagram'], ['other', 'Other']] },
      { key: 'language', label: 'Language', type: 'select', options: LANG, def: 'en' },
      pair('title', 'Title', 'text', 200),
      pair('description', 'Short description', 'textarea', 2000),
      pair('body', 'Lesson text', 'long', 200000),
      { key: 'sort_order', label: 'Order', type: 'number', def: 0 },
    ],
    files: [{ label: 'File (PDF or image)', bucket: 'file_bucket', path: 'file_path', mime: 'file_mime', size: 'file_size_bytes',
              premiumOf: r => !!r.is_premium }],
    titleOf: r => r.title_en, knOf: r => r.title_kn,
  },
  question_papers: {
    title: 'Question papers', one: 'question paper', order: 'exam_year.desc.nullslast,sort_order.asc',
    fields: [
      { key: 'subject_id', label: 'Subject', type: 'subject', required: true },
      { key: 'chapter_id', label: 'Chapter (only for chapter tests)', type: 'chapter' },
      { key: 'paper_type', label: 'Paper type', type: 'select', required: true, options: [
        ['previous_year', 'Previous year'], ['model', 'Model paper'], ['practice', 'Practice'], ['chapter_test', 'Chapter test'], ['mock', 'Mock exam']] },
      { key: 'exam_year', label: 'Exam year', type: 'number', min: 2000, max: 2100 },
      { key: 'exam_session', label: 'Exam session', type: 'text', max: 40, help: 'e.g. Exam 1, Supplementary' },
      { key: 'paper_code', label: 'Paper code', type: 'text', max: 20, help: 'e.g. 83-E' },
      { key: 'version', label: 'Version', type: 'text', max: 20, help: 'e.g. A (fresh), B (repeaters)' },
      { key: 'medium', label: 'Medium', type: 'select', options: LANG, def: 'en' },
      pair('title', 'Title', 'text', 200),
      pair('description', 'Description', 'textarea', 2000),
      { key: 'total_marks', label: 'Total marks', type: 'number', min: 1, max: 1000 },
      { key: 'solution_is_premium', label: 'Solution is Premium (paper stays free)', type: 'bool' },
      { key: 'sort_order', label: 'Order', type: 'number', def: 0 },
    ],
    files: [
      { label: 'Question paper PDF', bucket: 'paper_bucket', path: 'paper_path', premiumOf: r => !!r.is_premium },
      { label: 'Solution PDF', bucket: 'solution_bucket', path: 'solution_path', premiumOf: r => !!(r.is_premium || r.solution_is_premium) },
    ],
    titleOf: r => [r.exam_year, r.title_en].filter(Boolean).join(' · '), knOf: r => r.title_kn,
  },
  video_lessons: {
    title: 'Videos', one: 'video', order: 'sort_order.asc,created_at.asc',
    fields: [
      { key: 'subject_id', label: 'Subject', type: 'subject', required: true },
      { key: 'chapter_id', label: 'Chapter', type: 'chapter' },
      { key: 'language', label: 'Language', type: 'select', options: LANG, def: 'en' },
      pair('title', 'Title', 'text', 200),
      pair('description', 'Description', 'textarea', 2000),
      { key: 'video_url', label: 'Video link (YouTube or other https link)', type: 'youtube', required: true },
      { key: 'duration_seconds', label: 'Length (mm:ss)', type: 'duration' },
      { key: 'sort_order', label: 'Order', type: 'number', def: 0 },
    ],
    titleOf: r => r.title_en, knOf: r => r.title_kn,
  },
};

// ------------------------------------------------------------------ shared lookups
const refs = { subjects: [], chapters: [] };
export async function loadRefs() {
  const [s, c] = await Promise.all([
    db.select('subjects', 'select=id,slug,name_en,name_kn,status,color&order=sort_order.asc'),
    db.select('chapters', 'select=id,subject_id,chapter_number,title_en,title_kn,status&order=sort_order.asc,chapter_number.asc'),
  ]);
  refs.subjects = s; refs.chapters = c;
  return refs;
}
const subjectName = id => { const s = refs.subjects.find(x => x.id === id); return s ? s.name_en : '—'; };
const chapterName = id => {
  if (!id) return 'Whole subject';
  const c = refs.chapters.find(x => x.id === id);
  return c ? `${c.chapter_number ?? ''} ${c.title_en}`.trim() : '—';
};

export function youtubeId(url) {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\.|^m\./, '');
    let id = null;
    if (host === 'youtu.be') id = u.pathname.slice(1);
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      id = u.searchParams.get('v');
      const m = u.pathname.match(/^\/(shorts|embed|live|v)\/([^/?#]+)/);
      if (!id && m) id = m[2];
    }
    return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}
function parseDuration(v) {
  v = String(v || '').trim();
  if (!v) return null;
  const parts = v.split(':').map(Number);
  if (parts.some(n => !Number.isFinite(n) || n < 0)) throw new Error('Length must look like 12:30 or 1:05:00');
  return parts.reduce((a, n) => a * 60 + n, 0);
}
const showDuration = s => {
  if (s === null || s === undefined) return '';
  const hh = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60;
  return (hh ? `${hh}:${String(mm).padStart(2, '0')}` : `${mm}`) + `:${String(ss).padStart(2, '0')}`;
};
const safeName = n => (n || 'file').toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/^-+|-+$/g, '').slice(-80) || 'file';

// ------------------------------------------------------------------ list page
export async function contentPage(root, table, role) {
  const cfg = TABLES[table];
  const filters = { subject: '', status: '', premium: '', kn: false, q: '' };
  let rows = [];
  const listBox = h('div');
  const countBox = h('span', { class: 'muted' });

  await loadRefs();
  const subjSel = h('select', { 'aria-label': 'Filter by subject' },
    h('option', { value: '', text: 'All subjects' }),
    refs.subjects.map(s => h('option', { value: s.id, text: s.name_en })));
  const statusSel = h('select', { 'aria-label': 'Filter by status' },
    h('option', { value: '', text: 'Draft and published' }), h('option', { value: 'draft', text: 'Drafts' }), h('option', { value: 'published', text: 'Published' }));
  const premSel = h('select', { 'aria-label': 'Filter by access' },
    h('option', { value: '', text: 'Free and Premium' }), h('option', { value: 'free', text: 'Free' }), h('option', { value: 'premium', text: 'Premium' }));
  const knBox = h('input', { type: 'checkbox', id: 'f-kn' });
  const search = h('input', { type: 'search', placeholder: 'Search titles…', 'aria-label': 'Search' });

  subjSel.onchange = () => { filters.subject = subjSel.value; draw(); };
  statusSel.onchange = () => { filters.status = statusSel.value; draw(); };
  premSel.onchange = () => { filters.premium = premSel.value; draw(); };
  knBox.onchange = () => { filters.kn = knBox.checked; draw(); };
  search.oninput = () => { filters.q = search.value.toLowerCase(); draw(); };

  async function load() {
    rows = await db.select(table, `select=*&order=${cfg.order}&limit=2000`);
    draw();
  }

  function draw() {
    const shown = rows.filter(r =>
      (!filters.subject || (table === 'subjects' ? r.id === filters.subject : r.subject_id === filters.subject)) &&
      (!filters.status || r.status === filters.status) &&
      (!filters.premium || (filters.premium === 'premium') === !!r.is_premium) &&
      (!filters.kn || !cfg.knOf(r)) &&
      (!filters.q || `${cfg.titleOf(r)} ${cfg.knOf(r) || ''}`.toLowerCase().includes(filters.q)));
    countBox.textContent = `${shown.length} of ${rows.length}`;
    clear(listBox);
    if (!shown.length) { listBox.append(h('p', { class: 'empty', text: rows.length ? 'Nothing matches these filters.' : `No ${cfg.title.toLowerCase()} yet.` })); return; }
    listBox.append(h('table', { class: 'grid' },
      h('thead', {}, h('tr', {},
        h('th', { text: 'English' }), h('th', { text: 'ಕನ್ನಡ' }),
        table !== 'subjects' ? h('th', { text: 'Where' }) : h('th', { text: 'Order' }),
        h('th', { text: 'Status' }), h('th', { text: 'Access' }), h('th', { text: '' }))),
      h('tbody', {}, shown.map(r => rowEl(r)))));
  }

  function rowEl(r) {
    const where = table === 'subjects' ? String(r.sort_order)
      : table === 'chapters' ? subjectName(r.subject_id)
        : `${subjectName(r.subject_id)} › ${chapterName(r.chapter_id)}`;
    const files = (cfg.files || []).filter(f => r[f.path]).length;
    const pubBtn = h('button', { class: 'btn small', text: r.status === 'published' ? 'Unpublish' : 'Publish' });
    pubBtn.onclick = async () => {
      const next = r.status === 'published' ? 'draft' : 'published';
      if (next === 'published' && table !== 'subjects') {
        const parentOk = refs.subjects.find(s => s.id === r.subject_id)?.status === 'published'
          && (!r.chapter_id || refs.chapters.find(c => c.id === r.chapter_id)?.status === 'published');
        if (!parentOk) toast('Published, but students will see it only after its subject (and chapter) are published too.', 'warn');
      }
      busy(pubBtn, true);
      try { Object.assign(r, await db.update(table, `id=eq.${r.id}`, { status: next })); toast(next === 'published' ? 'Published' : 'Moved back to draft'); draw(); if (table === 'subjects' || table === 'chapters') await loadRefs(); }
      catch (e) { toast(e.message, 'err'); busy(pubBtn, false); }
    };
    const editBtn = h('button', { class: 'btn small', text: 'Edit', onclick: () => openForm(r) });
    const delBtn = h('button', { class: 'btn small danger-text', text: 'Delete', onclick: () => remove(r) });
    return h('tr', {},
      h('td', {}, h('div', { class: 'strong', text: cfg.titleOf(r) || '(no English title)' }),
        files ? h('div', { class: 'muted small', text: `${files} file${files > 1 ? 's' : ''} attached` }) : null),
      h('td', { lang: 'kn', class: cfg.knOf(r) ? 'kn' : 'muted' }, cfg.knOf(r) || 'Kannada missing'),
      h('td', { class: 'small', text: where }),
      h('td', {}, badge(r.status === 'published' ? 'Published' : 'Draft', r.status === 'published' ? 'green' : 'grey')),
      h('td', {}, badge(r.is_premium ? 'Premium' : 'Free', r.is_premium ? 'gold' : '')),
      h('td', { class: 'actions' }, pubBtn, editBtn, delBtn));
  }

  async function remove(r) {
    const name = cfg.titleOf(r) || cfg.knOf(r) || 'this item';
    const extra = table === 'subjects' ? ' A subject that still has chapters or content cannot be deleted.'
      : table === 'chapters' ? ' A chapter that still has lessons, papers or videos cannot be deleted.' : '';
    const ok = await dialog({
      title: `Delete ${cfg.one}?`, danger: true, okText: 'Delete', requireText: 'DELETE',
      body: `“${name}” will be deleted for everyone, including any attached files. This cannot be undone.${extra}`,
    });
    if (!ok) return;
    try {
      await db.remove(table, `id=eq.${r.id}`);
      const fails = [];
      for (const f of cfg.files || []) if (r[f.path]) {
        try { await storage.remove(r[f.bucket], [r[f.path]]); } catch { fails.push(r[f.path]); }
      }
      rows = rows.filter(x => x.id !== r.id);
      if (table === 'subjects' || table === 'chapters') await loadRefs();
      draw();
      toast(fails.length ? `Deleted. ${fails.length} file(s) could not be removed from storage.` : 'Deleted', fails.length ? 'warn' : 'ok');
    } catch (e) { toast(e.message, 'err'); }
  }

  function openForm(existing) {
    contentForm(root, table, existing, async () => { await loadRefs(); await back(); });
  }
  async function back() { await contentPage(root, table, role); }

  fill(root, 
    h('div', { class: 'page-head' },
      h('h1', { text: cfg.title }),
      h('button', { class: 'btn primary', text: `+ New ${cfg.one}`, onclick: () => openForm(null) })),
    table === 'subjects' ? null : h('p', { class: 'muted small', text: 'Students see an item only when it, its subject and its chapter are all Published. Premium items are shown only to students with active Premium.' }),
    h('div', { class: 'filters' }, table === 'subjects' ? null : subjSel, statusSel, premSel,
      h('label', { class: 'check', for: 'f-kn' }, knBox, ' Kannada missing'), search, countBox),
    listBox);
  try { await load(); } catch (e) { fill(listBox, h('p', { class: 'error', text: e.message })); }
}

// ------------------------------------------------------------------ edit form
function contentForm(root, table, existing, onDone) {
  const cfg = TABLES[table];
  const r = existing || {};
  const inputs = {};
  const fileState = {};
  let chapSel = null;

  const statusSel = h('select', { id: 'f-status' }, h('option', { value: 'draft', text: 'Draft (hidden from students)' }), h('option', { value: 'published', text: 'Published' }));
  statusSel.value = r.status || 'draft';
  const premBox = h('input', { type: 'checkbox', id: 'f-premium', checked: !!r.is_premium });
  const premNote = h('p', { class: 'note warn hidden' });

  function chapterOptions(subjectId, current) {
    fill(chapSel, h('option', { value: '', text: 'Whole subject (no chapter)' }),
      refs.chapters.filter(c => c.subject_id === subjectId).map(c => h('option', { value: c.id, text: `${c.chapter_number ?? ''} ${c.title_en}`.trim() })));
    chapSel.value = current || '';
  }

  function field(f) {
    const id = `f-${f.key || f.keys[0]}`;
    if (f.type === 'pair') {
      const mk = (key, lang) => {
        const tag = f.input === 'text' ? 'input' : 'textarea';
        const el = h(tag, { id: `f-${key}`, lang, maxlength: f.max, rows: f.input === 'long' ? 14 : 3, class: lang === 'kn' ? 'kn' : '' });
        el.value = r[key] ?? '';
        inputs[key] = el;
        return h('div', { class: 'col' }, h('label', { for: `f-${key}`, text: `${f.label} — ${lang === 'kn' ? 'ಕನ್ನಡ' : 'English'}` }), el);
      };
      return h('div', { class: 'pair' }, mk(f.keys[0], 'en'), mk(f.keys[1], 'kn'));
    }
    let el;
    if (f.type === 'select') {
      el = h('select', { id }, f.required ? null : h('option', { value: '', text: '—' }), f.options.map(([v, t]) => h('option', { value: v, text: t })));
      el.value = r[f.key] ?? f.def ?? (f.required ? f.options[0][0] : '');
    } else if (f.type === 'subject') {
      el = h('select', { id }, refs.subjects.map(s => h('option', { value: s.id, text: s.name_en })));
      el.value = r[f.key] || (refs.subjects[0] && refs.subjects[0].id) || '';
      el.addEventListener('change', () => { if (chapSel) chapterOptions(el.value, ''); });
    } else if (f.type === 'chapter') {
      el = chapSel = h('select', { id });
    } else if (f.type === 'bool') {
      el = h('input', { type: 'checkbox', id, checked: !!r[f.key] });
      el.addEventListener('change', updatePremNote);
      inputs[f.key] = el;
      return h('label', { class: 'check', for: id }, el, ` ${f.label}`);
    } else if (f.type === 'number') {
      el = h('input', { type: 'number', id, min: f.min, max: f.max, step: 1 });
      el.value = r[f.key] ?? f.def ?? '';
    } else if (f.type === 'color') {
      el = h('input', { type: 'color', id });
      el.value = r[f.key] || '#888888';
    } else if (f.type === 'duration') {
      el = h('input', { type: 'text', id, placeholder: '12:30', inputmode: 'numeric' });
      el.value = showDuration(r[f.key]);
    } else if (f.type === 'youtube') {
      el = h('input', { type: 'url', id, placeholder: 'https://youtu.be/…', maxlength: 500 });
      el.value = r[f.key] || '';
      const info = h('div', { class: 'muted small' });
      const upd = () => { const y = youtubeId(el.value); info.textContent = el.value ? (y ? `YouTube video ${y}` : 'Not a YouTube link: saved as an “other” video link.') : ''; };
      el.addEventListener('input', upd); upd();
      inputs[f.key] = el;
      return h('div', { class: 'col' }, h('label', { for: id, text: f.label + (f.required ? ' *' : '') }), el, info);
    } else {
      el = h('input', { type: 'text', id, maxlength: f.max, pattern: f.pattern });
      el.value = r[f.key] ?? '';
    }
    inputs[f.key] = el;
    return h('div', { class: 'col' }, h('label', { for: id, text: f.label + (f.required ? ' *' : '') }), el, f.help ? h('div', { class: 'muted small', text: f.help }) : null);
  }

  function fileField(slot) {
    const st = fileState[slot.path] = { file: null, remove: false };
    const input = h('input', { type: 'file', accept: FILE_TYPES.join(','), id: `f-${slot.path}` });
    const info = h('div', { class: 'small' });
    const cur = r[slot.path];
    input.addEventListener('change', () => {
      const f = input.files[0];
      st.file = null;
      if (!f) { info.textContent = ''; return; }
      if (!FILE_TYPES.includes(f.type)) { toast('Only PDF, PNG, JPG or WebP files can be uploaded.', 'err'); input.value = ''; return; }
      if (f.size > MAX_FILE) { toast('This file is larger than 50 MB.', 'err'); input.value = ''; return; }
      st.file = f; info.textContent = `New file: ${f.name} (${fmtBytes(f.size)})`;
    });
    let curEl = null;
    if (cur) {
      const prev = h('button', { class: 'btn small', type: 'button', text: 'Preview' });
      prev.onclick = async () => {
        try { window.open(await storage.signedUrl(r[slot.bucket], cur, 300), '_blank', 'noopener'); }
        catch (e) { toast(e.message, 'err'); }
      };
      const rm = h('input', { type: 'checkbox', id: `rm-${slot.path}` });
      rm.onchange = () => { st.remove = rm.checked; };
      curEl = h('div', { class: 'filecur' },
        h('span', { class: 'small', text: `Current: ${cur.split('/').pop()} ${slot.size && r[slot.size] ? '(' + fmtBytes(r[slot.size]) + ')' : ''} · ${r[slot.bucket] === 'content-premium' ? 'Premium storage' : 'Free storage'}` }),
        prev, h('label', { class: 'check small', for: `rm-${slot.path}` }, rm, ' Remove file'));
    }
    return h('div', { class: 'col filebox' }, h('label', { for: `f-${slot.path}`, text: cur ? `${slot.label} — replace` : slot.label }), curEl, input, info);
  }

  function updatePremNote() {
    const wasPrem = !!r.is_premium, isPrem = premBox.checked;
    const hasFile = (cfg.files || []).some(s => r[s.path]);
    const msgs = [];
    if (isPrem) msgs.push('Premium: only students with active Premium will see this. (Premium sign-up is not switched on yet.)');
    if (hasFile && wasPrem !== isPrem) msgs.push(isPrem
      ? 'The attached file will be moved to Premium storage when you save.'
      : 'The attached file will be moved to Free storage when you save. Once published, anyone can download it.');
    premNote.textContent = msgs.join(' ');
    premNote.classList.toggle('hidden', !msgs.length);
  }
  premBox.addEventListener('change', updatePremNote);

  const saveBtn = h('button', { class: 'btn primary', type: 'submit', text: existing ? 'Save changes' : `Create ${cfg.one}` });
  const form = h('form', { class: 'card form', novalidate: true },
    cfg.fields.map(field),
    (cfg.files || []).map(fileField),
    h('div', { class: 'pair' },
      h('div', { class: 'col' }, h('label', { for: 'f-status', text: 'Status' }), statusSel),
      h('div', { class: 'col' }, h('label', { class: 'check', for: 'f-premium' }, premBox, ' Premium content'), premNote)),
    existing ? h('p', { class: 'muted small', text: `Created ${fmtDate(r.created_at)} · last changed ${fmtDate(r.updated_at)}${r.published_at ? ' · published ' + fmtDate(r.published_at) : ''}` }) : null,
    h('div', { class: 'row end' }, h('button', { class: 'btn', type: 'button', text: 'Cancel', onclick: onDone }), saveBtn));

  if (chapSel) chapterOptions(inputs.subject_id.value, r.chapter_id);
  updatePremNote();

  form.addEventListener('submit', async e => {
    e.preventDefault();
    let values;
    try { values = readValues(); } catch (err) { toast(err.message, 'err'); return; }
    busy(saveBtn, true, 'Saving…');
    try {
      await saveRow(table, existing, values, fileState);
      toast(existing ? 'Saved' : `${cfg.one[0].toUpperCase()}${cfg.one.slice(1)} created`);
      await onDone();
    } catch (err) { toast(err.message, 'err'); busy(saveBtn, false); }
  });

  function readValues() {
    const v = {};
    for (const f of cfg.fields) {
      const keys = f.type === 'pair' ? f.keys : [f.key];
      for (const k of keys) {
        const el = inputs[k];
        if (!el) continue;
        let val;
        if (f.type === 'bool') val = el.checked;
        else if (f.type === 'number') val = el.value === '' ? null : Number(el.value);
        else if (f.type === 'duration') val = parseDuration(el.value);
        else if (f.type === 'chapter' || f.type === 'select') val = el.value || null;
        else val = el.value.trim() === '' ? null : el.value.trim();
        v[k] = val;
      }
      if (f.required && f.type !== 'pair' && (v[f.key] === null || v[f.key] === '')) throw new Error(`${f.label} is required.`);
      if (f.pattern && v[f.key] && !new RegExp(f.pattern).test(v[f.key])) throw new Error(`${f.label}: ${f.help || 'wrong format'}`);
      if (f.type === 'number' && v[f.key] !== null && (!Number.isInteger(v[f.key]) || (f.min !== undefined && v[f.key] < f.min) || (f.max !== undefined && v[f.key] > f.max)))
        throw new Error(`${f.label} must be a whole number${f.min !== undefined ? ` from ${f.min} to ${f.max}` : ''}.`);
    }
    const pairKeys = cfg.fields.filter(f => f.type === 'pair');
    const titlePair = pairKeys[0];
    if (titlePair && !v[titlePair.keys[0]] && !v[titlePair.keys[1]]) throw new Error(`${titlePair.label}: give at least an English or a Kannada version.`);
    if (table === 'subjects' && !v.name_en) throw new Error('Subjects need an English name.');
    if (table === 'chapters' && !v.title_en) throw new Error('Chapters need an English title.');
    if (table === 'video_lessons') {
      if (!/^https:\/\//.test(v.video_url || '')) throw new Error('The video link must start with https://');
      const y = youtubeId(v.video_url);
      v.source = y ? 'youtube' : 'other';
      v.youtube_id = y;
    }
    v.status = statusSel.value;
    v.is_premium = premBox.checked;
    return v;
  }

  fill(root, 
    h('div', { class: 'page-head' }, h('h1', { text: existing ? `Edit ${cfg.one}` : `New ${cfg.one}` })),
    form);
  (form.querySelector('input,select,textarea') || saveBtn).focus();
}

// Saves a row and keeps its files in the storage bucket that matches its
// Free/Premium setting (the database refuses any mismatch).
async function saveRow(table, existing, values, fileState) {
  const cfg = TABLES[table];
  const merged = { ...(existing || {}), ...values };
  const patch = { ...values };
  const uploaded = [];      // new copies: removed again if saving fails
  const toDelete = [];      // old files: removed after saving succeeds
  const slug = (refs.subjects.find(s => s.id === merged.subject_id) || {}).slug || 'general';

  try {
    for (const slot of cfg.files || []) {
      const st = fileState[slot.path] || {};
      const want = slot.premiumOf(merged) ? 'content-premium' : 'content-free';
      const oldB = existing && existing[slot.bucket];
      const oldP = existing && existing[slot.path];
      if (st.file) {
        const path = `${table}/${slug}/${crypto.randomUUID()}-${safeName(st.file.name)}`;
        await storage.upload(want, path, st.file);
        uploaded.push([want, path]);
        Object.assign(patch, { [slot.bucket]: want, [slot.path]: path });
        if (slot.mime) patch[slot.mime] = st.file.type;
        if (slot.size) patch[slot.size] = st.file.size;
        if (oldP) toDelete.push([oldB, oldP]);
      } else if (st.remove && oldP) {
        Object.assign(patch, { [slot.bucket]: null, [slot.path]: null });
        if (slot.mime) patch[slot.mime] = null;
        if (slot.size) patch[slot.size] = null;
        toDelete.push([oldB, oldP]);
      } else if (oldP && oldB !== want) {
        // Free <-> Premium changed: copy the file to the other bucket.
        const blob = await storage.download(oldB, oldP);
        const type = blob.type || (slot.mime && existing[slot.mime]) || 'application/pdf';
        await storage.upload(want, oldP, new File([blob], oldP.split('/').pop(), { type }));
        uploaded.push([want, oldP]);
        patch[slot.bucket] = want;
        toDelete.push([oldB, oldP]);
      }
    }
    if (existing) await db.update(table, `id=eq.${existing.id}`, patch);
    else await db.insert(table, patch);
  } catch (e) {
    for (const [b, p] of uploaded) { try { await storage.remove(b, [p]); } catch { /* best effort */ } }
    throw e;
  }
  let failed = 0;
  for (const [b, p] of toDelete) { try { await storage.remove(b, [p]); } catch { failed++; } }
  if (failed) toast(`Saved, but ${failed} old file(s) could not be removed from storage.`, 'warn');
}
