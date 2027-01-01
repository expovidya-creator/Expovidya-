"""Checks for the EXO weekly report and study timer. Run from the repo root: python3 tools/check_report.py [folder for screenshots]
Uses the local server from check_sslc.py (local mode, no Supabase) and a fake clock for the timer."""
import sys, os, datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check_sslc as C
from playwright.sync_api import sync_playwright
ok, go = C.ok, C.go
SHOT = sys.argv[1] if len(sys.argv) > 1 else None

# Two devices. Hand-worked: Science 60+30 = 90 min this week, 50 last week; Maths 5 against 40; Mini 20 is not study.
SEED = """()=>{const S=(k,v)=>localStorage.setItem('ev-'+k,JSON.stringify(v)),n=new Date(),day=i=>new Date(n.getFullYear(),n.getMonth(),n.getDate()-i,0,0,1),k=i=>{const d=day(i);return String(d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate())},at=i=>+day(i);
 S('time-phoneone',{d:{[k(0)]:{'science|notes':3600,'|mini':1200},[k(6)]:{'maths|tests':300},[k(7)]:{'science|notes':3000},[k(13)]:{'maths|notes':2400}},h:{[k(0)]:[0,0,3600,0]}});
 S('time-tabletwo',{d:{[k(0)]:{'science|notes':1800,'bad|x':'oops'}},h:{}});
 const t=(c,ci,s,i)=>({k:'science',c,ci,s,n:15,t:300,at:at(i)});
 S('done',{'science-0':1,'science-1':1,'maths-0':1});
 S('sciq',{h:[t('ch1',0,12,8),t('ch1',0,12,6),t('ch2',1,6,0)],seen:{}});
 S('tests',{science:{taken:3,best:4,last:2},english:{taken:1,best:4,last:4}});
 S('log',[{type:'game',text:'<img src=x onerror=alert(1)>',at:at(0)},{type:'test',text:'English test · A Hero: 8/10',at:at(1)},{type:'test',text:'Science test · Ch 2: 6/15',at:at(0)},{type:'share',text:'x',at:at(2)}])}"""
YES = ["give me the report of this week", "How am I studying?", "what is my subject marks", "my marks", "My weekly report", "how much time did I spend on maths",
       "how many hours have I studied this week", "show my study timings", "analyze my study", "what did I study this week", "give me my report", "how is my progress", "how much time i spent in each page", "report"]
NO = ["My EXO score", "How much time do I have to study?", "how to write a report", "give me report writing format", "What should I study today?", "what is the time period of a pendulum",
      "Important questions on electricity", "how long is the small intestine", "how many marks for electricity", "how did Oersted do the experiment", "how to improve my marks", "my weak chapters", "how many hours should I study"]

def ask(p, q):
    p.fill('#xq', q); p.press('#xq', 'Enter')
    p.wait_for_function("[...document.querySelectorAll('#xthread .hmsg.bot')].pop()?.querySelector('.xrep')", timeout=8000)
    return p.evaluate("[...document.querySelectorAll('#xthread .hmsg.bot')].pop().innerText")

def is_rep(p, q):
    p.evaluate("exoNew()"); p.fill('#xq', q); p.press('#xq', 'Enter')
    p.wait_for_function("(()=>{const a=document.querySelectorAll('#xthread .hmsg');return a.length>1&&document.querySelector('#xthread .hmsg.bot')?.textContent!=='Looking…'})()", timeout=8000)
    return p.locator('#xthread .xrep').count() > 0

def timer(b):
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block')
    ctx.add_init_script("try{if(top===self&&!sessionStorage.getItem('seeded')){" + C.SEED % 'sslc' + "sessionStorage.setItem('seeded','1')}}catch(e){}")
    p = ctx.new_page(); p.on('pageerror', lambda e: C.errors.append(str(e)))
    p.clock.install(time=datetime.datetime(2027, 1, 6, 18, 0)); p.goto(f'http://127.0.0.1:{C.PORT}/index.html#science-notes', wait_until='domcontentloaded'); p.wait_for_timeout(1500)
    T = lambda k: p.evaluate("k=>Object.values(evTime.read().d).reduce((a,d)=>a+(d[k]||0),0)", k)
    def run(s):
        for _ in range(0, s, 30): p.clock.run_for(30000)
    a = T('science|notes'); run(120); v = T('science|notes') - a
    ok(110 <= v <= 130, f'2 minutes on Science notes counts as 2 minutes ({v:.0f}s)')
    run(600); v = T('science|notes') - a
    ok(175 <= v <= 195, f'10 more minutes without touching stops at 3 minutes ({v:.0f}s)')
    p.evaluate("location.hash='maths-tests'"); p.wait_for_timeout(300); m = T('maths|tests'); s0 = T('science|notes'); run(60)
    ok(55 <= T('maths|tests') - m <= 70 and T('science|notes') == s0, 'next page gets its own time')
    p.evaluate("location.hash='maths-notes'"); p.wait_for_timeout(1500); run(210); n = T('maths|notes'); run(60)
    ok(T('maths|notes') - n < 10, 'idle on the maths lesson')
    p.evaluate("document.getElementById('mlf').contentWindow.dispatchEvent(new Event('scroll'))"); run(60)
    ok(50 <= T('maths|notes') - n <= 75, 'scrolling inside the lesson frame counts as active')
    p.evaluate("Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))"); n = T('maths|notes'); run(120)
    ok(T('maths|notes') == n, 'hidden app does not count')
    ok(p.evaluate("Object.values(evTime.read().h)[0][2]") > 300, 'evening study is recorded')
    # Logged out: nothing recorded
    p.evaluate("Object.defineProperty(document,'hidden',{get:()=>false,configurable:true});location.hash='logout'"); p.wait_for_timeout(300)
    q = p.evaluate("JSON.stringify(evTime.read().d)"); run(60); ok(p.evaluate("JSON.stringify(evTime.read().d)") == q, 'nothing is timed after log out')
    p.evaluate(C.SEED % 'sslc')
    p.goto(f'http://127.0.0.1:{C.PORT}/red-pen.html'); p.wait_for_timeout(500); run(60); v = T('|redpen')
    ok(50 <= v <= 70, f'Red Pen is timed on its own page ({v:.0f}s)'); ctx.close()

def main():
    s = C.serve()
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        timer(b)
        p = C.page(b, 390, h='exo')
        for q in YES: ok(is_rep(p, q), f'report for {q!r}')
        for q in NO: ok(not is_rep(p, q), f'no report for {q!r}')
        t = ask(p, 'My weekly report'); ok('just started timing' in t and 'Take your first test' in t and 'NaN' not in t and 'undefined' not in t, 'new student gets an honest empty report')
        p.evaluate(SEED); p.reload(); p.wait_for_timeout(2000); t = ask(p, 'give me the report of this week')
        rows = p.evaluate("[...document.querySelectorAll('.xrep table')][0].innerText.replace(/\\s+/g,' ')")
        for must in ('Science Tests: 80% → 60% 15% 50 min → 1 h 30 min ▲ 40 min more 1 h 30 min', 'Maths No test yet 7% 40 min → 5 min ▼ 35 min less 5 min', 'English Tests: 80% 0%'):
            ok(must in rows, f'table: {must}' + ('' if must in rows else f' GOT {rows}'))
        ok('studied for 1 h 35 min on 3 days' in t and '3 tests, with an average of 67%' in t and '1 game' in t, 'summary adds both devices, leaves Mini out: ' + t[:330].replace('\n', ' '))
        ok('in the evening' in t and 'Science Ch 2' in t and '60% → ' not in t.split('What to improve')[1], 'evening and weak chapter named')
        ok('They went from 80% to 60%' in t, 'falling marks get advice'); ok('last week is not complete' not in t, 'full two weeks: no warning')
        ok(p.locator('.xrep img').count() == 0 and 'NaN' not in t, 'saved text is shown as text, bad numbers ignored'); ok(p.locator('.xdays>li').count() == 7, 'seven days in the timeline')
        p.locator('.xadv .xgo').first.click(); p.wait_for_timeout(500); ok(p.evaluate('location.hash') == '#science-summary', 'tip button opens the chapter')
        p.context.close()
        for w in (360, 390, 1280):
            for th in ('light', 'dark'):
                q = C.page(b, w, h='exo'); q.evaluate(SEED); q.evaluate(f"localStorage.setItem('ev-theme',JSON.stringify('{th}'))"); q.reload(); q.wait_for_timeout(1800); ask(q, 'My weekly report')
                ok(q.evaluate("document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.xrep table')].every(t=>t.scrollWidth<=t.parentElement.clientWidth+1)"), f'{w} {th} fits the screen')
                if SHOT: q.evaluate("document.querySelectorAll('.xfab,.bnav,.xask').forEach(e=>e.style.visibility='hidden')"); q.screenshot(path=f'{SHOT}/rep-{w}-{th}.png', full_page=True)
                q.context.close()
        b.close()
    s.shutdown(); ok(not C.errors, f'no script errors {C.errors[:3]}')
    print(len(C.fails), 'failed'); sys.exit(1 if C.fails else 0)
main()
