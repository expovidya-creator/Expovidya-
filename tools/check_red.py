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
        p.click('[data-hide]')
        if s: p.click('[data-clue]'); shot()
        p.click('[data-chk]')
        for i in range(len(q['pts'])): 
            if not (s and i > 3): p.click(f'[data-p="{i}"]')
        if s: shot()
        w = max(w, wide()); p.click('[data-fin]')
        if s: shot()
        want = 2 if s else q['m']
        C.ok(marks == len(q['ans']) and full and w <= 0 and p.inner_text('h1') == f"You got {want} out of {q['m']}", f"{q['id']} plays to the end")
    p.goto(U); p.reload(); C.ok(p.locator('.z.d').count() == 8, 'marks are saved'); 
    p.click('[data-all]'); C.ok(p.locator('.z.d').count() == 30, 'all 30 questions show')
    p.click('[data-f="Social"]'); C.ok(p.locator('.li').count() == 9, 'subject filter works')
    p.evaluate("()=>{const s=JSON.parse(localStorage['ev-redpen']);s.done.goa.next=1;localStorage['ev-redpen']=JSON.stringify(s)}"); p.reload(); shot()
    p.click('.due .btn'); p.wait_for_selector('.st'); C.ok('Goa' in p.inner_text('h1'), 'write again opens the due answer')
    p.click('[data-hide]'); p.click('[data-chk]'); p.click('[data-p="0"]'); p.click('[data-p="1"]'); p.click('[data-fin]'); C.ok(p.evaluate("JSON.parse(localStorage['ev-redpen']).done.goa.lv") == 1, 'next check moves further away')
    p.goto(U + '#test'); p.reload(); p.click('[data-tgo]'); p.wait_for_timeout(2600); C.ok(p.inner_text('#ck').startswith('9:5') and wide() <= 0, 'test clock runs'); shot()
    p.click('[data-tend]')
    for z in range(4):
        for i in range(p.locator('[data-tp]').count()): p.click(f'[data-tp="{i}"]')
        p.click('[data-tnext]')
    h = p.inner_text('h1').split(); C.ok(h[2] == h[5], 'test gives full marks when every point is written'); shot()
    # account saving: run the site's own cloudLoad with a pretend server
    src = open(os.path.join(C.ROOT, 'index.html')).read(); f = src[src.index('async function cloudLoad(u){'):]; f = f[:f.index('\n}\n') + 2]
    run = lambda local, cloud: p.evaluate('''async([f,local,cloud])=>{const box={'ev-owner':'"u1"'};if(local)box['ev-redpen']=JSON.stringify(local);const localStorage={getItem:k=>box[k]??null,setItem:(k,v)=>{box[k]=v},removeItem:k=>{delete box[k]}};const wipeLocal=()=>Object.keys(box).forEach(k=>delete box[k]);let pushed=null;const cloudPush=(k,v)=>{pushed=v},cloudFlush=async()=>{},pend={},LOCAL_ONLY=[];let sbUid=null;const setTimeout=g=>g();const sb={from:()=>({select:async()=>({data:cloud?[{key:'redpen',value:cloud}]:[{key:'x',value:1}]})})};eval('var fn='+f);await fn({id:'u1'});return [JSON.parse(box['ev-redpen']||'null'),pushed]}''', [f, local, cloud])
    C.ok(run({'t': 5}, {'t': 2}) == [{'t': 5}, {'t': 5}], 'newer marks on the phone are kept and sent to the account')
    C.ok(run({'t': 1}, {'t': 9}) == [{'t': 9}, None], 'newer marks in the account are used')
    C.ok(run({'t': 3}, None) == [{'t': 3}, {'t': 3}], 'first marks are not wiped')
    for w in (390, 1280):
        q = C.page(b, w); C.ok(q.locator('main a[href^="red-pen.html"]').first.is_visible(), f'home links to Red Pen at {w}px'); C.go(q, 'papers')
        q.locator('main a[href^="red-pen.html"]').first.click(); q.wait_for_selector('.hero'); q.click('#bk'); q.wait_for_timeout(2500); C.ok(q.url.endswith('#papers'), 'back button returns to Previous papers')
    b.close()
print('Errors:', C.errors, '\nFailed:', C.fails)
