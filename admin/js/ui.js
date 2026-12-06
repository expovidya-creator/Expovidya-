// Small DOM helpers. Text is always set with textContent, never innerHTML,
// so nothing typed by a student or admin can run as code in this page.

export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'value') el.value = v;
    else if (k === 'checked') el.checked = !!v;
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid === null || kid === undefined || kid === false) continue;
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

export function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }

export function toast(msg, kind = 'ok') {
  const box = document.getElementById('toasts');
  const t = h('div', { class: `toast ${kind}`, role: kind === 'err' ? 'alert' : 'status', text: msg });
  box.append(t);
  setTimeout(() => t.remove(), kind === 'err' ? 9000 : 4000);
}

export function fmtDate(v) {
  if (!v) return '—';
  const d = new Date(v);
  return d.toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function fmtBytes(n) {
  if (n === null || n === undefined) return '';
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1048576).toFixed(1)} MB`;
}

// Modal dialog. Returns a promise resolving to true/false (confirm) or
// to whatever onOk returns. requireText: user must type this to confirm.
export function dialog({ title, body, okText = 'OK', cancelText = 'Cancel', danger = false, requireText = null }) {
  return new Promise(resolve => {
    const input = requireText ? h('input', { type: 'text', 'aria-label': `Type ${requireText} to confirm`, autocomplete: 'off' }) : null;
    const ok = h('button', { class: danger ? 'btn danger' : 'btn primary', text: okText });
    const cancel = h('button', { class: 'btn', text: cancelText });
    const wrap = h('div', { class: 'modal-back' },
      h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
        h('h2', { text: title }),
        typeof body === 'string' ? h('p', { text: body }) : body,
        requireText ? h('p', { class: 'muted' }, 'Type ', h('b', { text: requireText }), ' to confirm:') : null,
        input,
        h('div', { class: 'row end' }, cancel, ok)));
    const done = v => { wrap.remove(); document.removeEventListener('keydown', esc); resolve(v); };
    const esc = e => { if (e.key === 'Escape') done(false); };
    if (input) { ok.disabled = true; input.addEventListener('input', () => { ok.disabled = input.value.trim() !== requireText; }); }
    ok.addEventListener('click', () => done(true));
    cancel.addEventListener('click', () => done(false));
    document.addEventListener('keydown', esc);
    document.body.append(wrap);
    (input || ok).focus();
  });
}

export function busy(btn, on, label) {
  if (!btn) return;
  if (on) { btn.dataset.label = btn.textContent; btn.textContent = label || 'Working…'; btn.disabled = true; }
  else { btn.textContent = btn.dataset.label || btn.textContent; btn.disabled = false; }
}

export function badge(text, kind = '') { return h('span', { class: `badge ${kind}`, text }); }

export function hasKannada(s) { return typeof s === 'string' && /[ಀ-೿]/.test(s); }

// Replace an element's content. Accepts nested lists of nodes/strings.
export function fill(el, ...kids) {
  clear(el);
  for (const k of kids.flat(Infinity)) if (k !== null && k !== undefined && k !== false) el.append(k instanceof Node ? k : String(k));
  return el;
}
