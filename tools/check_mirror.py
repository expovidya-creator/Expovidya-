"""Checks for Mirror World. Run from the repo root: python3 tools/check_mirror.py
1) every wrong idea can be caught, 2) every topic plays to the end on a phone, 3) every planted bug can be found,
4) the page works inside the app, grows to fit, and saves."""
from playwright.sync_api import sync_playwright
import check_sslc as C
C.serve()
U = f'http://127.0.0.1:{C.PORT}/mirror-world.html'
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    p = b.new_context(viewport={'width': 360, 'height': 780}, service_workers='block').new_page()
    p.set_default_timeout(6000); p.on('pageerror', lambda e: C.errors.append(str(e)))
    p.goto(U); C.ok(p.evaluate('worldCheck()') == [], 'every wrong idea can be caught by an experiment')
    for i, (a, n, m, k) in p.evaluate('Object.fromEntries(WORLDS.map(w=>[w.id,[w.rules.map(r=>r.a),w.tests.length,w.exam.model,w.exam.pts.length]]))').items():
        p.goto(U + '#c-' + i); p.reload()
        for x in a: p.click(f'[data-b="{0 if x else 1}"]'); p.click('[data-c="2"]')
        def tests():
            for t in range(n): p.click(f'[data-t="{t}"]')
        tests()
        for j, x in enumerate(a): p.click(f'[data-r="{j}-{x}"]'); (tests() if j < len(a) - 1 or p.locator('[data-next]').count() == 0 else None)
        wide = p.evaluate('document.documentElement.scrollWidth-innerWidth')
        p.click('[data-next]'); p.click('[data-next]'); p.fill('#ans', m); p.click('#chk')
        got = p.inner_text('.pn b'); p.click('[data-fin]')
        C.ok(got == f'{k} of {k} key points found' and wide <= 0 and p.inner_text('.pn h2') == 'World complete', f'{i} plays to the end')
        p.goto(U + '#w-' + i); p.reload()  # easy level: try every wrong answer, then the right one
        for x, c in zip(a, p.evaluate('i=>WORLDS.find(w=>w.id===i).rules.map(r=>r.o.length)', i)):
            for z in [z for z in range(c) if z != x] + [x]:
                p.click(f'[data-q="{z}"]'); wide = max(wide, p.evaluate('document.documentElement.scrollWidth-innerWidth'))
                C.ok(p.locator('.ws .w').count() == (1 if z == x else 2) and p.locator('.ws .w').first.locator('dd').count() > 0, f'{i}: easy answer {z} shows the picture'); p.click('[data-qn]')
        C.ok(wide <= 0 and 'Well done' in p.inner_text('.pn h2'), f'{i} easy level finishes')
    bugs = p.evaluate('WORLDS.flatMap((w,t)=>w.rules.flatMap((x,j)=>x.o.map((_,k)=>[t,j,k]).filter(z=>z[2]!==x.a)))'); won = 0
    for t, j, k in bugs:
        p.goto(U + '#hunt'); p.reload(); p.fill('#code', p.evaluate('a=>mirror.enc(...a)', [t, j, k])); p.click('[data-hc]'); p.click('[data-ht="1"]'); p.click(f'[data-hg="{j}-{k}"]'); won += p.locator('.st').count()
    C.ok(won == len(bugs), f'{won} of {len(bugs)} planted bugs found by friend code')
    for w in (390, 1280):
        q = C.page(b, w); C.ok(q.locator('main a[href="#mirror"]').first.is_visible(), f'home links to Mirror World at {w}px')
        C.go(q, 'mirror'); f = q.frame_locator('#mwf'); f.locator('a[href="#w-plant"]').first.click(); f.locator('[data-q="0"]').click(); q.wait_for_timeout(1700)
        fr = [x for x in q.frames if 'mirror-world' in x.url][0]
        d = fr.evaluate('document.documentElement.scrollHeight-innerHeight'); C.ok(d <= 4, f'frame fits its content at {w}px ({d})')
        C.ok(q.evaluate("document.documentElement.scrollWidth-innerWidth") <= 0, f'no sideways scroll at {w}px')
        C.ok(q.evaluate("JSON.parse(localStorage['ev-mirror']).log.length") == 1, 'progress is saved')
        q.screenshot(path=f'/tmp/mirror_app_{w}.png')
        C.go(q, 'home'); q.screenshot(path=f'/tmp/mirror_home_{w}.png', full_page=True)
    b.close()
print('Errors:', C.errors, '\nFailed:', C.fails)
