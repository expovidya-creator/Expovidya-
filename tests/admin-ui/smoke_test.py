"""
ExpoVidya admin dashboard — browser smoke test against a FAKE Supabase.

Nothing here talks to the real project: every request to the Supabase
address is answered by the in-memory mock below (Playwright page.route).
The mock imitates the API shapes and the main access rules (aal2 needed,
roles), so the UI flows can be clicked through end to end.

Run:  python3 tests/admin-ui/smoke_test.py     (from the repo root)
"""
import base64, json, os, re, sys, threading, uuid, http.server, socketserver, functools, time
from urllib.parse import urlparse, parse_qs, unquote
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'admin'))
OUT = os.environ.get('SHOT_DIR', '/tmp/admin-shots')
os.makedirs(OUT, exist_ok=True)
SB = 'https://bplcotcjkgxgyzbozukb.supabase.co'
NOW = '2026-12-06T15:00:00Z'

def b64(d): return base64.urlsafe_b64encode(json.dumps(d).encode()).decode().rstrip('=')
def tok(uid, aal): return f"{b64({'alg':'HS256'})}.{b64({'sub':uid,'aal':aal,'session_id':str(uuid.uuid4()),'exp':int(time.time())+3600})}.sig"
def claims(t):
    p = t.split('.')[1]; p += '=' * (-len(p) % 4)
    return json.loads(base64.urlsafe_b64decode(p))

class Mock:
    def __init__(self):
        self.users = {
            'owner@ev.test':   {'id': 'u-owner',   'pw': 'Owner-pass-1', 'factors': []},
            'support@ev.test': {'id': 'u-support', 'pw': 'Support-pass-1', 'factors': [{'id': 'f-sup', 'factor_type': 'totp', 'status': 'verified'}]},
            'kid@ev.test':     {'id': 'u-kid',     'pw': 'Kid-pass-1', 'factors': []},
            'helper@ev.test':  {'id': 'u-helper',  'pw': 'x', 'factors': []},
        }
        self.tokens = {}
        self.t = {
            'admin_roles': [
                {'user_id': 'u-owner', 'role': 'owner', 'is_active': True, 'note': 'First owner', 'created_at': NOW, 'updated_at': NOW, 'created_by': None},
                {'user_id': 'u-support', 'role': 'support', 'is_active': True, 'note': 'Support person', 'created_at': NOW, 'updated_at': NOW, 'created_by': 'u-owner'}],
            'admin_activity_logs': [{'id': 1, 'actor_id': None, 'actor_role': None, 'action': 'bootstrap_owner', 'table_name': 'admin_roles', 'record_id': 'u-owner', 'summary': 'First owner created from SQL editor', 'old_data': None, 'new_data': None, 'created_at': NOW}],
            'subjects': [dict(id=f's-{slug}', slug=slug, name_en=en, name_kn=kn, description_en=None, description_kn=None, color=c, sort_order=i + 1,
                              status='draft', is_premium=False, created_at=NOW, updated_at=NOW, created_by=None)
                         for i, (slug, en, kn, c) in enumerate([('mathematics', 'Mathematics', 'ಗಣಿತ', '#D18B0B'), ('science', 'Science', 'ವಿಜ್ಞಾನ', '#1F9D7A'),
                                                              ('social-science', 'Social Science', 'ಸಮಾಜ ವಿಜ್ಞಾನ', '#E4572E'), ('kannada', 'Kannada', 'ಕನ್ನಡ', '#7B5EA7'), ('english', 'English', 'ಇಂಗ್ಲಿಷ್', None)])],
            'chapters': [], 'study_materials': [], 'question_papers': [], 'video_lessons': [],
        }
        self.doubts = [{'id': 'd-1', 'subject_id': 's-science', 'chapter_id': None, 'question': 'Why is the sky blue? <script>alert(1)</script>',
                        'language': 'en', 'status': 'pending', 'created_at': NOW, 'resolved_at': None, 'student_name': 'Asha', 'student_class': '10'}]
        self.answers = []
        self.students = [{'id': 'u-kid', 'email': 'kid@ev.test', 'name': 'Kiran', 'class': '10', 'joined_at': NOW, 'last_sign_in_at': NOW, 'last_activity_at': NOW,
                          'email_confirmed': True, 'is_blocked': False, 'has_premium': False, 'premium_until': None},
                         {'id': 'u-helper', 'email': 'helper@ev.test', 'name': 'Helper', 'class': None, 'joined_at': NOW, 'last_sign_in_at': None, 'last_activity_at': None,
                          'email_confirmed': True, 'is_blocked': False, 'has_premium': False, 'premium_until': None}]
        self.storage = {}       # (bucket, path) -> bytes
        self.log_id = 1
        self.calls = []

    # ---------------------------------------------------------------- helpers
    def user_of(self, req):
        a = req.headers.get('authorization', '')
        if not a.startswith('Bearer '): return None, None
        c = claims(a[7:])
        return c['sub'], c['aal']

    def role_of(self, uid, aal):
        r = next((x for x in self.t['admin_roles'] if x['user_id'] == uid and x['is_active']), None)
        if not r or aal != 'aal2': return None
        if not any(f['status'] == 'verified' for u in self.users.values() if u['id'] == uid for f in u['factors']): return None
        return r['role']

    def log(self, uid, role, action, table=None, rec=None, summary=None, old=None, new=None):
        self.log_id += 1
        self.t['admin_activity_logs'].append({'id': self.log_id, 'actor_id': uid, 'actor_role': role, 'action': action, 'table_name': table,
                                             'record_id': rec, 'summary': summary, 'old_data': old, 'new_data': new, 'created_at': NOW})

    def session(self, uid, email, aal):
        return {'access_token': tok(uid, aal), 'refresh_token': f'r|{uid}|{aal}', 'expires_in': 3600, 'expires_at': int(time.time()) + 3600,
                'token_type': 'bearer', 'user': {'id': uid, 'email': email}}

    # ---------------------------------------------------------------- dispatcher
    def handle(self, route):
        req = route.request
        u = urlparse(req.url)
        q = parse_qs(u.query)
        path = u.path
        body = req.post_data_buffer
        try: js = json.loads(body) if body and req.headers.get('content-type', '').startswith('application/json') else None
        except Exception: js = None
        self.calls.append((req.method, path))
        status, payload, headers = self.dispatch(req, path, q, js, body)
        h = {'content-type': 'application/json', 'access-control-allow-origin': '*', **headers}
        if status == 204: return route.fulfill(status=204, headers=h, body='')
        if isinstance(payload, (bytes, bytearray)): return route.fulfill(status=status, headers={**h, 'content-type': 'application/pdf'}, body=payload)
        route.fulfill(status=status, headers=h, body=json.dumps(payload))

    def err(self, status, code, msg): return status, {'code': code, 'message': msg}, {}

    def dispatch(self, req, path, q, js, raw):
        m = req.method
        if req.method == 'OPTIONS': return 204, None, {'access-control-allow-headers': '*', 'access-control-allow-methods': '*'}
        uid, aal = self.user_of(req)
        # ---- auth
        if path == '/auth/v1/token':
            if q['grant_type'][0] == 'password':
                usr = self.users.get(js['email'])
                if not usr or usr['pw'] != js['password']: return 400, {'error': 'invalid_grant', 'error_description': 'Invalid login credentials'}, {}
                return 200, self.session(usr['id'], js['email'], 'aal1'), {}
            _, rid, raal = js['refresh_token'].split('|')
            return 200, self.session(rid, '', raal), {}
        usr = next((x for x in self.users.values() if x['id'] == uid), None)
        email = next((e for e, x in self.users.items() if x['id'] == uid), '')
        if path == '/auth/v1/logout': return 204, None, {}
        if path == '/auth/v1/user': return 200, {'id': uid, 'email': email, 'factors': usr['factors']}, {}
        if path == '/auth/v1/factors' and m == 'POST':
            f = {'id': 'f-' + uuid.uuid4().hex[:6], 'factor_type': 'totp', 'status': 'unverified'}
            usr['factors'].append(f)
            return 200, {'id': f['id'], 'type': 'totp', 'totp': {'qr_code': 'data:image/svg+xml;utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="black"/></svg>', 'secret': 'JBSWY3DPEHPK3PXP', 'uri': 'otpauth://x'}}, {}
        mm = re.match(r'^/auth/v1/factors/([^/]+)(/challenge|/verify)?$', path)
        if mm:
            fid, act = mm.group(1), mm.group(2)
            if m == 'DELETE': usr['factors'] = [f for f in usr['factors'] if f['id'] != fid]; return 200, {'id': fid}, {}
            if act == '/challenge': return 200, {'id': 'ch-1', 'expires_at': int(time.time()) + 300}, {}
            if act == '/verify':
                if js.get('code') != '123456': return 422, {'code': 'mfa_verification_failed', 'msg': 'Invalid TOTP code entered'}, {}
                for f in usr['factors']:
                    if f['id'] == fid: f['status'] = 'verified'
                return 200, self.session(uid, email, 'aal2'), {}
        # ---- rpc
        if path.startswith('/rest/v1/rpc/'):
            return self.rpc(path.split('/')[-1], js or {}, uid, aal)
        # ---- tables
        if path.startswith('/rest/v1/'):
            return self.table(m, path.split('/')[-1], q, js, uid, aal, req)
        # ---- storage
        if path.startswith('/storage/v1/'):
            return self.store(m, path[len('/storage/v1/'):], js, raw, uid, aal)
        return 404, {'message': 'not mocked ' + path}, {}

    def rpc(self, fn, a, uid, aal):
        if fn == 'my_admin_status':
            r = next((x for x in self.t['admin_roles'] if x['user_id'] == uid), None)
            return 200, ([{'role': r['role'], 'is_active': r['is_active'], 'mfa_ok': self.role_of(uid, aal) is not None}] if r else []), {}
        role = self.role_of(uid, aal)
        if not role: return self.err(403, '42501', 'ExpoVidya: admin access requires an active admin role and two-step verification')
        def need(*roles):
            if role != 'owner' and role not in roles: raise PermissionError()
        try:
            if fn == 'admin_overview_stats':
                return 200, [{'total_students': 2, 'active_students_7d': 1, 'premium_students': 0, 'total_subjects': len(self.t['subjects']), 'total_chapters': len(self.t['chapters']),
                              'total_materials': len(self.t['study_materials']), 'total_papers': len(self.t['question_papers']), 'total_videos': len(self.t['video_lessons']),
                              'doubts_total': len(self.doubts), 'doubts_pending': sum(d['status'] == 'pending' for d in self.doubts)}], {}
            if fn == 'admin_log_event': self.log(uid, role, a['p_action']); return 204, None, {}
            if fn == 'admin_list_doubts':
                need('support'); self.log(uid, role, 'view_doubt_list', 'student_doubts', summary=f"status={a.get('p_status')}")
                rows = [d for d in self.doubts if not a.get('p_status') or d['status'] == a['p_status']]
                return 200, [{**d, 'answer_count': sum(x['doubt_id'] == d['id'] for x in self.answers), 'total_count': len(rows)} for d in rows], {}
            if fn == 'admin_get_doubt':
                need('support'); self.log(uid, role, 'view_doubt', 'student_doubts', a['p_doubt_id'])
                d = next(x for x in self.doubts if x['id'] == a['p_doubt_id'])
                return 200, [{**d, 'answers': [x for x in self.answers if x['doubt_id'] == d['id']]}], {}
            if fn == 'admin_answer_doubt':
                need('support'); aid = 'a-' + uuid.uuid4().hex[:6]
                self.answers.append({'id': aid, 'doubt_id': a['p_doubt_id'], 'answer': a['p_answer'].strip(), 'is_visible': True, 'admin_id': uid, 'created_at': NOW})
                for d in self.doubts:
                    if d['id'] == a['p_doubt_id'] and d['status'] == 'pending': d['status'] = 'answered'
                self.log(uid, role, 'insert', 'doubt_answers', aid, new={'answer': a['p_answer']}); return 200, aid, {}
            if fn == 'admin_set_doubt_status':
                need('support')
                for d in self.doubts:
                    if d['id'] == a['p_doubt_id']: self.log(uid, role, 'update', 'student_doubts', d['id'], old={'status': d['status']}, new={'status': a['p_status']}); d['status'] = a['p_status']
                return 204, None, {}
            if fn == 'admin_set_answer_visible':
                need('support')
                for x in self.answers:
                    if x['id'] == a['p_answer_id']: x['is_visible'] = a['p_visible']
                return 204, None, {}
            if fn == 'admin_list_students':
                need(); self.log(uid, role, 'view_student_list', 'auth.users', summary=f"search={a.get('p_search')}")
                admins = {r['user_id'] for r in self.t['admin_roles']}
                s = (a.get('p_search') or '').lower()
                rows = [x for x in self.students if x['id'] not in admins and (not s or s in x['email'] or s in (x['name'] or '').lower())]
                return 200, [{**x, 'total_count': len(rows)} for x in rows], {}
            if fn == 'admin_get_student':
                need(); self.log(uid, role, 'view_student_detail', 'auth.users', a['p_user_id'])
                x = next(s for s in self.students if s['id'] == a['p_user_id'])
                return 200, [{**x, 'progress': {'done': [1, 2, 3], 'tests': {'sci-1': 4}, 'plan': 'board'}, 'subscriptions': []}], {}
        except PermissionError:
            return self.err(403, '42501', 'ExpoVidya: your admin role is not allowed to do this')
        return 404, {'message': 'rpc not mocked ' + fn}, {}

    def table(self, m, name, q, js, uid, aal, req):
        role = self.role_of(uid, aal)
        rows = self.t[name]
        key = 'user_id' if name == 'admin_roles' else 'id'
        filt = {k: v[0][3:] for k, v in q.items() if v[0].startswith('eq.')}
        match = lambda r: all(str(r.get(k)) == unquote(v) for k, v in filt.items())
        content = name in ('subjects', 'chapters', 'study_materials', 'question_papers', 'video_lessons')
        can_write = (role in ('owner', 'editor')) if content else (role == 'owner')
        if m == 'GET':
            if name == 'admin_activity_logs':
                vis = [r for r in rows if role == 'owner' or (role and r['actor_id'] == uid)]
            elif name == 'admin_roles':
                vis = rows if role == 'owner' else [r for r in rows if r['user_id'] == uid and role]
            else:
                vis = rows if role in ('owner', 'editor') else [r for r in rows if r['status'] == 'published' and not r['is_premium']]
            out = [r for r in vis if match(r)]
            if name == 'admin_activity_logs': out = sorted(out, key=lambda r: -r['id'])
            off = int(q.get('offset', ['0'])[0]); lim = int(q.get('limit', ['1000'])[0])
            page = out[off:off + lim]
            return 200, page, {'content-range': f"{off}-{off + len(page) - 1}/{len(out)}"}
        if not can_write: return 200 if m != 'POST' else 403, ([] if m != 'POST' else {'code': '42501', 'message': 'new row violates row-level security policy'}), {}
        if m == 'POST':
            r = {**js}
            if name != 'admin_roles':
                r.setdefault('id', f"{name[:3]}-{uuid.uuid4().hex[:6]}")
            r.update({'created_at': NOW, 'updated_at': NOW})
            if content: self.check_buckets(name, r)
            if name == 'subjects' and any(x['slug'] == r['slug'] for x in rows): return self.err(409, '23505', 'duplicate key')
            rows.append(r); self.log(uid, role, 'insert', name, r[key], new=r)
            return 201, [r], {}
        if m == 'PATCH':
            out = []
            for r in rows:
                if match(r):
                    old = dict(r); new = {**r, **js}
                    if content: self.check_buckets(name, new)
                    if name == 'admin_roles' and old['role'] == 'owner' and (new['role'] != 'owner' or not new['is_active']) and \
                            not any(x['role'] == 'owner' and x['is_active'] and x['user_id'] != old['user_id'] for x in rows):
                        return 400, {'code': 'P0001', 'message': 'ExpoVidya: cannot remove or demote the last active owner'}, {}
                    r.update(js); r['updated_at'] = NOW; out.append(r); self.log(uid, role, 'update', name, r[key], old=old, new=dict(r))
            return 200, out, {}
        if m == 'DELETE':
            out = [r for r in rows if match(r)]
            for r in out:
                if name == 'subjects' and any(c['subject_id'] == r['id'] for t in ('chapters', 'study_materials', 'question_papers', 'video_lessons') for c in self.t[t]):
                    return self.err(409, '23503', 'violates foreign key constraint')
                if name == 'admin_roles' and r['role'] == 'owner' and not any(x['role'] == 'owner' and x['is_active'] and x['user_id'] != r['user_id'] for x in rows):
                    return 400, {'code': 'P0001', 'message': 'ExpoVidya: cannot remove or demote the last active owner'}, {}
            self.t[name] = [r for r in rows if r not in out]
            for r in out: self.log(uid, role, 'delete', name, r[key], old=r)
            return 200, out, {}

    def check_buckets(self, name, r):
        def ok(b, prem): assert b is None or b == ('content-premium' if prem else 'content-free'), f'bucket mismatch {name} {b} {prem}'
        if name == 'study_materials': ok(r.get('file_bucket'), r.get('is_premium'))
        if name == 'question_papers':
            ok(r.get('paper_bucket'), r.get('is_premium')); ok(r.get('solution_bucket'), r.get('is_premium') or r.get('solution_is_premium'))

    def store(self, m, rest, js, raw, uid, aal):
        role = self.role_of(uid, aal)
        if role not in ('owner', 'editor'): return 403, {'statusCode': '403', 'error': 'Unauthorized', 'message': 'new row violates row-level security policy'}, {}
        parts = rest.split('/')
        if parts[0] == 'object' and parts[1] == 'sign':
            return 200, {'signedURL': f"/object/sign/{parts[2]}/{'/'.join(parts[3:])}?token=t"}, {}
        if parts[0] == 'object' and parts[1] == 'authenticated':
            return 200, self.storage[(parts[2], unquote('/'.join(parts[3:])))], {}
        if parts[0] == 'object' and m == 'POST':
            k = (parts[1], unquote('/'.join(parts[2:])))
            if k in self.storage: return 409, {'statusCode': '409', 'error': 'Duplicate', 'message': 'The resource already exists'}, {}
            self.storage[k] = raw; return 200, {'Key': '/'.join(k)}, {}
        if parts[0] == 'object' and m == 'DELETE':
            for p in js['prefixes']: self.storage.pop((parts[1], p), None)
            return 200, [], {}
        return 404, {'message': 'storage not mocked'}, {}


# ===================================================================== runner
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

def serve():
    h = functools.partial(Quiet, directory=ROOT)
    s = socketserver.TCPServer(('127.0.0.1', 0), h)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s, f'http://127.0.0.1:{s.server_address[1]}/index.html'

RESULTS = []
def check(name, cond):
    RESULTS.append((name, bool(cond)))
    print(('PASS ' if cond else 'FAIL ') + name)

def main():
    srv, URL = serve()
    mock = Mock()
    pdf = '/tmp/ev-test.pdf'
    with open(pdf, 'wb') as f: f.write(b'%PDF-1.4\n% test\n')
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = b.new_context(viewport={'width': 1280, 'height': 860})
        page = ctx.new_page()
        errors, csp = [], []
        page.on('console', lambda m: (errors.append(m.text) if m.type == 'error' else None, csp.append(m.text) if 'Content Security Policy' in m.text else None))
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('dialog', lambda d: (errors.append('browser dialog: ' + d.message), d.dismiss()))
        ctx.route(f'{SB}/**', mock.handle)
        ctx.route('https://i.ytimg.com/**', lambda r: r.fulfill(status=404, body=''))

        def toast(expect=''):
            # wait for a NEW toast containing the expected text (older toasts may still be on screen)
            try: page.wait_for_selector(f'.toast:has-text("{expect}")', timeout=5000) if expect else page.wait_for_selector('.toast', timeout=5000)
            except Exception: pass
            t = page.locator('.toast').all_inner_texts()
            page.evaluate("document.querySelectorAll('.toast').forEach(t => t.remove())")
            return ' | '.join(t)
        def nav(label):
            page.click(f'.side a:text-is("{label}")')
            page.wait_for_function('l => document.querySelector(".page-head h1")?.textContent === l', arg=label if label != 'Doubts' else 'Student doubts')
            page.wait_for_load_state('networkidle')

        # ---------- sign in + authenticator setup
        page.goto(URL); page.wait_for_selector('#email')
        check('login form shown', page.is_visible('#password'))
        page.fill('#email', 'kid@ev.test'); page.fill('#password', 'Kid-pass-1'); page.click('button[type=submit]')
        page.wait_for_selector('.note'); check('student account refused', 'not an ExpoVidya admin' in page.inner_text('.note'))
        page.fill('#email', 'owner@ev.test'); page.fill('#password', 'wrong'); page.click('button[type=submit]')
        check('wrong password message', 'wrong' in toast('wrong'))
        page.fill('#password', 'Owner-pass-1'); page.click('button[type=submit]')
        page.wait_for_selector('.qr img'); page.screenshot(path=f'{OUT}/01-mfa-setup.png')
        check('authenticator QR shown on first sign-in', page.is_visible('.qr img'))
        page.click('text=Can’t scan? Show the setup key'); check('setup key revealed', page.is_visible('.secret'))
        page.fill('#code', '000000'); page.click('button[type=submit]')
        check('wrong code refused', 'wrong or expired' in toast('wrong or expired'))
        page.fill('#code', '123456'); page.click('button[type=submit]')
        page.wait_for_selector('.stat'); page.wait_for_load_state('networkidle')
        check('overview after MFA', page.locator('.stat').count() >= 9)
        check('login logged', any(l['action'] == 'dashboard_login' for l in mock.t['admin_activity_logs']))
        page.screenshot(path=f'{OUT}/02-overview.png', full_page=True)

        # ---------- subjects
        nav('Subjects'); page.wait_for_selector('table.grid')
        check('5 subjects listed', page.locator('table.grid tbody tr').count() == 5)
        page.locator('tr:has-text("Science") >> text=Edit').first.click()
        page.fill('#f-description_kn', 'ವಿಜ್ಞಾನ ವಿಷಯ'); page.fill('#f-description_en', 'Science subject')
        page.click('button:text("Save changes")'); page.wait_for_selector('table.grid')
        check('subject saved with Kannada', mock.t['subjects'][1]['description_kn'] == 'ವಿಜ್ಞಾನ ವಿಷಯ')
        page.locator('tr:has-text("Science") >> text=Publish').first.click(); page.wait_for_timeout(300)
        check('subject published', mock.t['subjects'][1]['status'] == 'published')
        page.click('text=+ New subject'); page.fill('#f-name_en', 'Bad slug'); page.fill('#f-slug', 'Bad Slug!'); page.click('button:text("Create subject")')
        check('slug format checked in form', 'lowercase' in toast('slug').lower())
        page.click('button:text("Cancel")'); page.wait_for_selector('table.grid')
        page.locator('tr:has-text("English") >> text=Delete').first.click()
        page.fill('.modal input', 'DELETE'); page.click('.modal .btn.danger'); page.wait_for_timeout(300)
        check('empty subject deleted', len(mock.t['subjects']) == 4)

        # ---------- chapters
        nav('Chapters'); page.click('text=+ New chapter')
        page.select_option('#f-subject_id', 's-science'); page.fill('#f-chapter_number', '1')
        page.fill('#f-title_en', 'Chemical Reactions and Equations'); page.fill('#f-title_kn', 'ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು ಮತ್ತು ಸಮೀಕರಣಗಳು')
        page.click('button:text("Create chapter")'); page.wait_for_selector('table.grid')
        check('chapter created (en + kn)', len(mock.t['chapters']) == 1 and mock.t['chapters'][0]['title_kn'].startswith('ರಾಸಾ'))
        ch = mock.t['chapters'][0]['id']

        # ---------- lessons & notes with a file
        nav('Lessons & notes'); page.click('text=+ New lesson / note')
        page.select_option('#f-subject_id', 's-science')
        page.select_option('#f-chapter_id', ch)
        page.fill('#f-title_en', 'Balancing equations'); page.fill('#f-title_kn', 'ಸಮೀಕರಣ ಸಮತೋಲನ')
        page.fill('#f-body_en', 'Count atoms on both sides.'); page.fill('#f-body_kn', 'ಎರಡೂ ಬದಿಯ ಪರಮಾಣುಗಳನ್ನು ಎಣಿಸಿ.')
        page.set_input_files('#f-file_path', pdf)
        page.click('button:text("Create lesson / note")'); page.wait_for_selector('table.grid')
        m0 = mock.t['study_materials'][0]
        check('lesson saved with file in Free storage', m0['file_bucket'] == 'content-free' and ('content-free', m0['file_path']) in mock.storage)
        page.locator('tr:has-text("Balancing") >> text=Edit').first.click()
        page.check('#f-premium'); check('premium move warning shown', 'Premium storage' in page.inner_text('.note.warn'))
        page.click('button:text("Save changes")'); page.wait_for_selector('table.grid')
        m0 = mock.t['study_materials'][0]
        check('switching to Premium moved the file', m0['file_bucket'] == 'content-premium' and ('content-premium', m0['file_path']) in mock.storage
              and ('content-free', m0['file_path']) not in mock.storage)
        page.check('#f-kn'); check('Kannada-missing filter hides complete item', page.locator('table.grid').count() == 0)
        page.uncheck('#f-kn')
        page.screenshot(path=f'{OUT}/03-lessons.png', full_page=True)

        # ---------- question paper: free paper, premium solution
        nav('Question papers'); page.click('text=+ New question paper')
        page.select_option('#f-subject_id', 's-science'); page.fill('#f-exam_year', '2025'); page.fill('#f-paper_code', '83-E')
        page.fill('#f-title_en', 'SSLC 2025 Exam 1 Science'); page.check('#f-solution_is_premium')
        page.set_input_files('#f-paper_path', pdf); page.set_input_files('#f-solution_path', pdf)
        page.click('button:text("Create question paper")'); page.wait_for_selector('table.grid')
        q0 = mock.t['question_papers'][0]
        check('paper free + solution premium buckets', q0['paper_bucket'] == 'content-free' and q0['solution_bucket'] == 'content-premium')

        # ---------- video
        nav('Videos'); page.click('text=+ New video')
        page.select_option('#f-subject_id', 's-science'); page.fill('#f-title_en', 'First Short')
        page.fill('#f-video_url', 'https://youtube.com/shorts/6GDB9EQFy5k'); page.fill('#f-duration_seconds', '1:05')
        page.click('button:text("Create video")'); page.wait_for_selector('table.grid')
        v0 = mock.t['video_lessons'][0]
        check('YouTube id + length parsed', v0['youtube_id'] == '6GDB9EQFy5k' and v0['source'] == 'youtube' and v0['duration_seconds'] == 65)

        # ---------- doubts
        nav('Doubts'); page.wait_for_selector('table.grid')
        check('doubt text shown as text, not code', '<script>' in page.inner_text('table.grid'))
        page.click('table.grid >> text=Open'); page.wait_for_selector('#ans')
        page.fill('#ans', 'Air scatters blue light more than red light.'); page.click('text=Send answer'); page.wait_for_timeout(400)
        check('answer saved + status answered', len(mock.answers) == 1 and mock.doubts[0]['status'] == 'answered')
        page.click('text=Mark resolved'); page.wait_for_timeout(300)
        check('doubt resolved', mock.doubts[0]['status'] == 'resolved')

        # ---------- students
        nav('Students'); page.wait_for_selector('table.grid')
        check('students listed (admins excluded)', page.locator('table.grid tbody tr').count() == 2)
        page.locator('tr:has-text("Kiran") >> text=View').click(); page.wait_for_selector('dl.facts')
        check('student detail + log', 'kid@ev.test' in page.inner_text('dl.facts') and any(l['action'] == 'view_student_detail' for l in mock.t['admin_activity_logs']))

        # ---------- admins
        nav('Admins & roles'); page.wait_for_selector('table.grid')
        page.fill('#new-admin-email', 'helper@ev.test'); page.select_option('#new-admin-role', 'editor'); page.fill('#new-admin-note', 'Helper (editor)')
        page.click('text=Find account and add'); page.click('.modal .btn.primary'); page.wait_for_timeout(400)
        check('editor added', any(r['user_id'] == 'u-helper' and r['role'] == 'editor' for r in mock.t['admin_roles']))
        page.locator('tr:has-text("First owner") select').select_option('viewer'); page.click('.modal .btn.primary')
        check('last owner protected', 'last active owner' in toast('last active owner'))

        # ---------- activity log
        nav('Activity log'); page.wait_for_selector('table.grid')
        check('activity log shows changes', page.locator('table.grid tbody tr').count() >= 10)
        page.locator('details summary').first.click()
        page.screenshot(path=f'{OUT}/04-activity.png', full_page=True)

        # ---------- planned sections (not connected yet)
        for lab in ['Chat safety', 'Reports', 'Announcements', 'Payments', 'Settings']:
            nav(lab); page.wait_for_selector('.planned')
        check('planned sections open and say they are not connected', page.is_visible('text=Nothing here is connected yet'))
        page.screenshot(path=f'{OUT}/06-planned.png', full_page=True)

        # ---------- phone layout
        page.set_viewport_size({'width': 390, 'height': 844}); nav('Chapters'); page.wait_for_selector('table.grid')
        page.screenshot(path=f'{OUT}/05-phone.png', full_page=True)
        check('phone: no page-wide horizontal scroll', page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1'))
        page.set_viewport_size({'width': 1280, 'height': 860})

        # ---------- sign out
        page.click('header >> text=Sign out'); page.wait_for_selector('#email')
        check('sign-out logged + session cleared', any(l['action'] == 'dashboard_logout' for l in mock.t['admin_activity_logs'])
              and page.evaluate("sessionStorage.getItem('ev-admin-session')") is None)

        # ---------- support role sees only its pages
        page.fill('#email', 'support@ev.test'); page.fill('#password', 'Support-pass-1'); page.click('button[type=submit]')
        page.wait_for_selector('#code'); check('existing authenticator asks for code (no new QR)', not page.is_visible('.qr'))
        page.fill('#code', '123456'); page.click('button[type=submit]'); page.wait_for_selector('.side a')
        links = page.locator('.side a').all_inner_texts()
        check('support nav = Overview, Doubts, Activity log', links == ['Overview', 'Doubts', 'Activity log'])
        page.goto(URL.replace('index.html', 'index.html#students')); page.wait_for_selector('.side a.on')
        check('support cannot open Students page', page.inner_text('.side a.on') == 'Overview')

        check('no JavaScript errors', not [e for e in errors if 'Failed to load resource' not in e])
        check('no Content-Security-Policy violations', not csp)
        if errors: print('\n'.join(errors[:10]))
        b.close()
    srv.shutdown()
    failed = [n for n, ok in RESULTS if not ok]
    print(f'\n{len(RESULTS) - len(failed)}/{len(RESULTS)} passed')
    sys.exit(1 if failed else 0)

if __name__ == '__main__':
    main()
