"""Checks for Red Pen. Run from the repo root: python3 tools/check_red.py
Marks add up, every question plays to full marks on a small phone, saving works, wrong taps explain why."""
import os, sys
from playwright.sync_api import sync_playwright
import check_sslc as C
C.serve(); U = f'http://127.0.0.1:{C.PORT}/red-pen.html'; SHOT = os.environ.get('SHOT')
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    p = b.new_context(viewport={'width': 360, 'height': 740}, service_workers='block').new_page(); p.set_default_timeout(5000)
    p.on('pageerror', lambda e: C.errors.append(str(e))); k = [0]
    def shot():
        if SHOT: k[0] += 1; p.screenshot(path=f'{SHOT}{k[0]}.png', full_page=True)
    wide = lambda: p.evaluate('document.documentElement.scrollWidth-innerWidth')
    p.goto(U); C.ok(p.evaluate('redCheck()') == [], 'marks add up in every question'); C.ok(wide() <= 0, 'home fits the phone'); shot()
    for q in p.evaluate('RED'):
        s = q['id'] == 'forest'; p.goto(f"{U}#q-{q['id']}"); w = wide()
        for i, x in enumerate(q['ans']):
            if x[1] or i == 0: p.click(f'[data-l="{i}"]')
        if s: shot()
        p.click('[data-chk]'); w = max(w, wide()); marks = p.locator('.mk').count()
        if s: shot()
        p.click('[data-go="1"]')
        for i in sorted(range(len(q['add'])), key=lambda i: q['add'][i][1]):
            p.click(f'[data-a="{i}"]')
            if s and i == 3: shot()
        full = p.inner_text('.tot').startswith(('2 /', '3 /', '4 /')) and 'Full marks' in p.inner_text('.tot'); w = max(w, wide())
        p.click('[data-go="2"]')
        if s: shot()
        p.click('[data-chk]')
        for i in range(len(q['pts'])): 
            if not (s and i > 3): p.click(f'[data-p="{i}"]')
        if s: shot()
        w = max(w, wide()); p.click('[data-fin]')
        if s: shot()
        want = 2 if s else q['m']
        C.ok(marks == len(q['ans']) and full and w <= 0 and p.inner_text('h1') == f"You got {want} out of {q['m']}", f"{q['id']} plays to the end")
    p.goto(U); p.reload(); C.ok(p.locator('.z.d').count() == 20, 'marks are saved'); 
    p.click('[data-f="Social"]'); C.ok(p.locator('.li').count() == 9, 'subject filter works')
    p.evaluate("()=>{const s=JSON.parse(localStorage['ev-redpen']);s.done.goa.next=1;localStorage['ev-redpen']=JSON.stringify(s)}"); p.reload(); shot()
    p.click('.due .btn'); p.wait_for_selector('.st'); C.ok('Goa' in p.inner_text('h1'), 'write again opens the due answer')
    p.click('[data-chk]'); p.click('[data-p="0"]'); p.click('[data-p="1"]'); p.click('[data-fin]'); C.ok(p.evaluate("JSON.parse(localStorage['ev-redpen']).done.goa.lv") == 1, 'next check moves further away')
    for w in (390, 1280):
        q = C.page(b, w); C.ok(q.locator('main a[href^="red-pen.html"]').first.is_visible(), f'home links to Red Pen at {w}px'); C.go(q, 'papers')
        q.locator('main a[href^="red-pen.html"]').first.click(); q.wait_for_selector('.hero'); q.click('#bk'); q.wait_for_timeout(2500); C.ok(q.url.endswith('#papers'), 'back button returns to Previous papers')
    b.close()
print('Errors:', C.errors, '\nFailed:', C.fails)
