"""Checks for EXO, the study helper. Run from the repo root: python3 tools/check_exo.py [folder for screenshots]
Uses the local server and login from check_sslc.py (local mode, no Supabase)."""
import sys, json, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check_sslc as C
from playwright.sync_api import sync_playwright
ok, go = C.ok, C.go
SHOT = sys.argv[1] if len(sys.argv) > 1 else None

SEED = """()=>{const D=864e5,n=Date.now(),t=(c,ci,s,d)=>({k:'science',c,ci,s,n:15,t:300,at:n-d*D});
 const S=(k,v)=>localStorage.setItem('ev-'+k,JSON.stringify(v));
 S('done',{'science-0':1,'science-1':1,'science-4':1,'maths-0':1});
 S('sciq',{h:[t('ch1',0,15,9),t('ch1',0,12,5),t('ch2',1,6,3),t('ch2',1,9,1)],seen:{}});
 S('tests',{science:{taken:4,best:5,last:3}});
 S('log',[0,1,3,5,9,20].map(d=>({type:'test',text:'x',at:n-d*D})).concat([{type:'share',text:'x',at:n-2*D}]));}"""

def ask(p, q):
    before = p.locator('#xthread .hmsg.me').count() if p.locator('#xthread .hmsg.me').count() < 30 else 29
    p.fill('#xq', q); p.press('#xq', 'Enter')
    p.wait_for_function("(()=>{const a=[...document.querySelectorAll('#xthread .hmsg.bot')].pop(),n=document.querySelectorAll('#xthread .hmsg.me').length;return n>%d&&a.textContent!=='Looking…'})()" % before, timeout=15000)
    return p.evaluate("[...document.querySelectorAll('#xthread .hmsg.bot')].pop().innerText")

def main():
    s = C.serve()
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        p = C.page(b, 390)
        # formula, worked by hand: 60, 40, 50, 80 → 27+10+10+8 = 55
        v = p.evaluate("""()=>{const R=(a)=>a;const done=[...Array(40).keys()];
          return exoCalc([{k:'a',total:100,done,tests:[10,60,60,60],tested:done.slice(0,32),perCh:true}],7)}""")
        ok(v['score'] == 55 and v['parts'] == {'tests': 60, 'chapters': 40, 'regular': 50, 'practice': 80}, f'formula gives 55 {v["score"]} {v["parts"]}')
        ok(p.evaluate("exoCalc([{k:'a',total:1,done:[0],tests:[100],tested:[0],perCh:true}],14).score") == 100, 'a perfect record gives 100')
        for h, want in (('home', 1), ('subjects', 1), ('science', 1), ('profile', 1), ('papers', 1), ('mini', 0), ('science-notes', 0), ('exo', 0)):
            go(p, h); ok(p.locator('.xfab').count() == want, f'Ask EXO button on #{h}: {want}')
        go(p, 'papers'); p.click('.xfab'); p.wait_for_timeout(400)
        ok(p.evaluate('location.hash') == '#exo' and p.get_attribute('main [data-swback]', 'href') == '#papers', 'opens EXO, Back returns to papers')
        ok("can't give you a fair score" in ask(p, 'How am I studying?'), 'new student: no score without a test')
        p.evaluate(SEED); p.reload(); p.wait_for_timeout(2500)
        # by hand: tests avg(80,40,60)=60; chapters 4/80=5; days 0,1,3,5,9 = 5/14; practice 2 of 4 = 50 → 27+1.25+7.14+5 = 40.4
        t = ask(p, 'How am I studying?')
        ok(t.startswith('40\n'), 'seeded student scores 40'); ok('Science Ch 2' in t and '50%' in t, 'weak chapter named')
        if SHOT: p.screenshot(path=f'{SHOT}/score.png', full_page=True)
        ok(p.locator('.xsteps li').count() == 3, 'three next steps')
        for q, must in json.load(open(os.path.join(C.ROOT, 'tools/exo_questions.json'), encoding='utf-8')):
            a = ask(p, q); ok(must.lower() in a.lower(), f'{q!r} → {must!r}' + ('' if must.lower() in a.lower() else f'  GOT: {a[:230]!r}'))
        a = ask(p, '<img src=x onerror=alert(1)>'); ok(p.locator('#xthread img').count() == 0, 'typed HTML is shown as text')
        for w in (360, 390, 1280):
            for th in ('light', 'dark'):
                q = C.page(b, w); q.evaluate(f"localStorage.setItem('ev-theme',JSON.stringify('{th}'))"); q.evaluate(SEED); q.reload(); q.wait_for_timeout(2300)
                for h in ('home', 'profile', 'papers', 'subjects', 'exo'):
                    go(q, h)
                    if h == 'exo':
                        ask(q, 'Important questions on life processes'); q.wait_for_timeout(500)
                    ok(q.evaluate('document.documentElement.scrollWidth<=innerWidth'), f'{w} {th} #{h} no sideways scroll')
                    if SHOT and (w != 360): q.screenshot(path=f'{SHOT}/{h}-{w}-{th}.png')
                q.context.close()
        b.close()
    s.shutdown(); ok(not C.errors, f'no script errors {C.errors[:3]}')
    print(len(C.fails), 'failed'); sys.exit(1 if C.fails else 0)
main()
