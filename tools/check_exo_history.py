"""Checks for EXO history. Run from the repo root: python3 tools/check_exo_history.py [folder for screenshots]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check_sslc as C
from playwright.sync_api import sync_playwright
ok, go = C.ok, C.go
SHOT = sys.argv[1] if len(sys.argv) > 1 else None
LOG = "JSON.parse(localStorage.getItem('ev-exoh')||'[]')"
def ask(p, q):
    n = p.locator('#xthread .hmsg.me').count(); p.fill('#xq', q); p.press('#xq', 'Enter')
    p.wait_for_function("n=>{const a=[...document.querySelectorAll('#xthread .hmsg.bot')].pop();return document.querySelectorAll('#xthread .hmsg.me').length>n&&a.textContent!=='Looking…'}", arg=n, timeout=15000)
SEED = """()=>{const D=864e5,n=Date.now(),c=(id,d,items)=>({id,at:n-d*D,items:items.map(([q,tag])=>({q,tag,at:n-d*D}))});
localStorage.setItem('ev-exoh',JSON.stringify([c('a',.02,[['How am I studying?','My score'],['Why is the small intestine long?','science']]),c('b',1,[['Important questions on electricity','science'],['Explain fascism','social'],['Who is Don Anselmo?','english'],['Prove that root 2 is irrational','maths']]),c('c',3,[['What is refraction of light?','science']]),c('d',12,[['Study tips','Study tips']]),c('e',20,[['What is black soil?','social']])]))}"""
def main():
    s = C.serve()
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        p = C.page(b, 390); go(p, 'exo')
        p.click('.xhist'); p.wait_for_timeout(400)
        ok(p.evaluate('location.hash') == '#exo-history' and 'No history yet' in p.inner_text('main'), 'button opens an empty history')
        p.click('main [data-exonew]'); p.wait_for_timeout(300)
        for q in ('hello', 'I want to die', 'my uncle hits me', 'I am very stressed about exams', 'SCI-CH1'): ask(p, q)
        ok(p.evaluate(LOG) == [], 'greetings, private messages and codes are not saved')
        ask(p, 'How am I studying?'); ask(p, 'Why is the small intestine long?'); ask(p, '<img src=x onerror=alert(1)> acids')
        L = p.evaluate(LOG); ok(len(L) == 1 and len(L[0]['items']) == 3, 'three questions saved as one chat')
        ok(L[0]['items'][1]['tag'] == 'science', 'question labelled with its subject')
        go(p, 'exo-history'); ok(p.locator('.xqr').count() == 3 and p.locator('.xtl img').count() == 0, 'history lists them, typed HTML is text')
        p.click('main [data-exonew]'); p.wait_for_timeout(300); ask(p, 'Explain fascism')
        ok(len(p.evaluate(LOG)) == 2, 'New chat starts a second one')
        p.reload(); p.wait_for_timeout(2500); go(p, 'exo-history'); ok(p.locator('.xc [data-exodel]').count() == 2, 'history survives a refresh')
        acts = "JSON.parse(localStorage.getItem('ev-log')||'[]').length"; n = p.evaluate(acts)
        p.locator('.xopen[data-exoopenc]').nth(1).click(); p.wait_for_timeout(1500); t = p.inner_text('#xthread')
        ok('small intestine' in t and 'Answer from Today' in t and 'Looking' not in t, 'old chat opens with its answers')
        ok(p.evaluate(acts) == n, 'opening history does not count as studying')
        ask(p, 'What is black soil'); L = p.evaluate(LOG); ok(len(L) == 2 and len(L[0]['items']) == 4, 'asking more continues the same chat')
        go(p, 'exo-history'); p.locator('[data-exodel]').first.click(); p.wait_for_timeout(200)
        p.click('[data-exodelno]'); ok(len(p.evaluate(LOG)) == 2, 'Keep deletes nothing')
        p.locator('[data-exodel]').first.click(); p.click('[data-exodelyes]'); p.wait_for_timeout(200)
        ok(len(p.evaluate(LOG)) == 1, 'Delete removes one chat'); go(p, 'exo'); ok(p.locator('#xthread .hmsg.me').count() == 0, 'deleted open chat is gone from the screen')
        go(p, 'exo-history'); p.click('.xall'); p.click('[data-exodelyes=all]'); p.wait_for_timeout(200)
        ok(p.evaluate(LOG) == [] and 'No history yet' in p.inner_text('main'), 'Delete all empties it')
        go(p, 'exo'); ask(p, 'Explain fascism'); go(p, 'logout'); p.wait_for_timeout(500); ok(p.evaluate("localStorage.getItem('ev-exoh')") is None, 'log out clears history')
        for w in (360, 390, 1280):
            for th in ('light', 'dark'):
                q = C.page(b, w); q.evaluate(f"localStorage.setItem('ev-theme',JSON.stringify('{th}'))"); q.evaluate(SEED); q.reload(); q.wait_for_timeout(2300)
                for h in ('exo', 'exo-history'):
                    go(q, h); ok(q.evaluate('document.documentElement.scrollWidth<=innerWidth'), f'{w} {th} #{h} no sideways scroll')
                    if SHOT and w != 360: q.screenshot(path=f'{SHOT}/{h}-{w}-{th}.png', full_page=h == 'exo-history')
                q.context.close()
        b.close()
    s.shutdown(); ok(not C.errors, f'no script errors {C.errors[:3]}'); print(len(C.fails), 'failed'); sys.exit(1 if C.fails else 0)
main()
