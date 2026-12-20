"""Checks for the SSLC refresh (colours, More tab, phone home, phone tables).
Run from the repo root:  python3 tools/check_sslc.py [colours|more|home|tables|all]
Serves the repo on localhost (local mode, no Supabase) and drives Chrome headless."""
import http.server, socketserver, threading, sys, functools, os
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = 8765
SEED = """localStorage.setItem('ev-user', JSON.stringify({name:'Aditi',email:'a@x.in'}));
localStorage.setItem('ev-track', JSON.stringify('%s'));
localStorage.setItem('ev-exam', JSON.stringify('2027-03-16'));
localStorage.setItem('ev-theme', JSON.stringify('light'));"""
fails, errors = [], []

def ok(cond, msg):
    print(('PASS ' if cond else 'FAIL ') + msg)
    if not cond: fails.append(msg)

def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    h = functools.partial(Q, directory=ROOT)
    socketserver.ThreadingTCPServer.allow_reuse_address = True; socketserver.ThreadingTCPServer.daemon_threads = True
    s = socketserver.ThreadingTCPServer(('127.0.0.1', PORT), h)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s

def page(b, w, track='sslc', h='home'):
    ctx = b.new_context(viewport={'width': w, 'height': 844}, service_workers='block')
    ctx.add_init_script("try{if(!sessionStorage.getItem('seeded')){" + SEED % track + "sessionStorage.setItem('seeded','1')}}catch(e){}")
    p = ctx.new_page(); p.set_default_timeout(4000)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(f'http://127.0.0.1:{PORT}/index.html#{h}', wait_until='domcontentloaded', timeout=20000)
    p.wait_for_timeout(2600)
    return p

def go(p, h):
    p.evaluate(f"location.hash='{h}'"); p.wait_for_timeout(700)

def colours(b):
    p = page(b, 390)
    v = p.evaluate("getComputedStyle(document.querySelector('.subj .hd')||document.body).backgroundColor")
    ok(v == 'rgb(19, 122, 95)', f'Science card colour is deep green (got {v})')
    c = p.evaluate("getComputedStyle(document.querySelector('.card')).backgroundColor")
    ok(c == 'rgb(253, 248, 239)', f'card colour is warm cream (got {c})')

def more(b):
    p = page(b, 390)
    labels = p.eval_on_selector_all('.bnav a', 'a=>a.map(x=>x.textContent.trim())')
    ok(labels == ['Home', 'Subjects', 'Mini', 'Papers', 'More'], f'bottom bar {labels}')
    go(p, 'more')
    hrefs = p.eval_on_selector_all('main a', 'a=>a.map(x=>x.getAttribute("href"))')
    for h in ['#help', '#stream', '#science-games', '#friends', '#profile-saved', '#profile-goals', '#profile-account', '#logout', '#profile']:
        ok(h in hrefs, f'More page links {h}')
    ok(p.locator('main [data-tt]').count() == 1, 'More page has a dark mode switch')
    ok(p.evaluate("document.querySelector('.bnav a.on')?.textContent.trim()") == 'More', 'More is highlighted on #more')
    go(p, 'stream')
    ok(p.evaluate("document.querySelector('.bnav a.on')?.textContent.trim()") == 'More', 'More is highlighted on #stream')
    go(p, 'more'); p.locator('main [data-tt]').first.click(timeout=3000) if p.locator('main [data-tt]').count() else None; p.wait_for_timeout(300)
    ok(p.evaluate("document.documentElement.dataset.theme") == 'dark', 'switch turns dark mode on')
    d = page(b, 390, track='degree')
    dl = d.eval_on_selector_all('.bnav a', 'a=>a.map(x=>x.textContent.trim())')
    ok(dl == ['Home', 'Mini', 'Profile'], f'Degree bottom bar unchanged {dl}')
    go(d, 'more')
    ok(d.evaluate('location.hash') == '#home', 'Degree #more goes to home')
    w = page(b, 1280)
    ok(not w.is_visible('.bnav'), 'no bottom bar on laptop')

def home(b):
    p = page(b, 390)
    ok(p.is_visible('main a.mob[href="#help"]'), 'phone home has Ask a doubt')
    ok(p.is_visible('main a.mob[href="#stream"]'), 'phone home has Stream guide card')
    ok(p.is_visible('main .mob .hcount'), 'phone home has exam countdown')
    w = page(b, 1280)
    ok(w.evaluate("[...document.querySelectorAll('main .mob')].every(e=>!e.offsetParent)") and w.locator('main .mob').count()==3, 'phone-only blocks hidden on laptop')

def tables(b):
    for w, phone in ((390, True), (1280, False)):
        p = page(b, w, h='science-notes')
        p.evaluate("""(()=>{const el=document.createElement('div');el.className='evn';el.dataset.evn='ch3-chapter';document.querySelector('main').prepend(el);loadEvn()})()""")
        p.wait_for_timeout(1500)
        t = p.locator('main .evn table').first
        cls = t.get_attribute('class') or ''
        ok('cmp' in cls and 'cmp3' in cls, f'{w}px: Metals table marked cmp cmp3 ({cls})')
        ok(p.locator('main .evn td[data-th="Metals"]').count() >= 3, f'{w}px: cells labelled Metals')
        ok(p.locator('main .evn table b', has_text='mercury').count() >= 1, f'{w}px: bold kept')
        disp = p.evaluate("getComputedStyle(document.querySelector('main .evn table.cmp tr:nth-child(2)')).display")
        ok((disp in ('grid', 'block')) == phone, f'{w}px: row display {disp}')
        n = p.evaluate("document.querySelectorAll('main .hdfig table.cmp').length")
        ok(n == 0, f'{w}px: figure part tables untouched')

if __name__ == '__main__':
    which = sys.argv[1] if len(sys.argv) > 1 else 'all'
    s = serve()
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for name, fn in (('colours', colours), ('more', more), ('home', home), ('tables', tables)):
            if which in (name, 'all'):
                print('==', name); fn(b)
        b.close()
    s.shutdown()
    ok(not errors, f'no script errors {errors[:3]}')
    print(f'{len(fails)} failed')
    sys.exit(1 if fails else 0)
