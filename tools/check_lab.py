"""Checks the Science games virtual lab (pouring) and that the games frame leaves no empty gap. Run from the repo root: python3 tools/check_lab.py"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check_sslc as C
from playwright.sync_api import sync_playwright
ok = C.ok
FAST = """(()=>{const T=window.setTimeout;window.setTimeout=(f,m,...a)=>T(f,(m||0)/25,...a);const A=Element.prototype.animate;Element.prototype.animate=function(k,o){return A.call(this,k,typeof o==='object'?{...o,duration:(o.duration||0)/25}:o)}})();"""
STATE = """([a,z])=>{const q=i=>document.querySelector(`#lab [data-tube="${i}"]`),e=q(a),l=[];
 if(MX.busy)l.push('stuck');if(MX.c[a].ids.length||MX.c[a].c||MX.c[a].s.length)l.push('source not emptied');
 if(e.querySelector('.liq').offsetHeight>0||e.querySelector('.sol'))l.push('left-over in empty tube');if(e.querySelector('.tube').style.visibility==='hidden')l.push('tube hidden');
 if(!/Empty/.test(q(a).innerText))l.push('label');if(/Empty/.test(q(z).innerText))l.push('target label');if(document.querySelector('.pghost,.stream,.fall'))l.push('left-over pieces');
 if(q(z).querySelectorAll('.sol').length!==MX.c[z].s.length)l.push('solids');if(!!MX.c[z].c!==(q(z).querySelector('.liq').style.height!=='0%'&&q(z).querySelector('.liq').style.height!==''))l.push('liquid');return l}"""
def main():
    s = C.serve(); base = f'http://127.0.0.1:{C.PORT}/'
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        err = []
        c = b.new_context(viewport={'width': 360, 'height': 740}, has_touch=True, is_mobile=True, service_workers='block'); c.add_init_script(FAST)
        p = c.new_page(); p.set_default_timeout(6000); p.on('pageerror', lambda e: err.append(str(e)))
        for bench in ('ppt', 'metal', 'acid', 'water', 'carbon'):
            p.goto(base + 'science-games.html'); p.evaluate(f"location.hash='mix/{bench}'"); p.wait_for_selector('#lab'); n = p.evaluate('MX.c.length'); bad = []; done = 0
            def pour(a, z):
                p.evaluate('([a,z])=>mixPour(a,z)', [a, z]); p.wait_for_timeout(25); r = p.evaluate(STATE, [a, z]); return [f'{a}>{z} {x}' for x in r]
            for a in range(n):
                for z in range(n):
                    if a == z: continue
                    p.evaluate(f"mixStart('{bench}')"); bad += pour(a, z); bad += pour(z, a); done += 2  # the second pour goes back into the empty tube
            p.evaluate(f"mixStart('{bench}')")
            for k in range(40):  # a long free play with refills
                f = p.evaluate("(()=>{const c=MX.c,a=c.map((m,i)=>i).filter(i=>c[i].ids.length);const o=[];a.forEach(x=>c.forEach((m,z)=>{if(z!==x&&!(m.lvl>=88&&c[x].c))o.push([x,z])}));return o.length?o[Math.floor(Math.random()*o.length)]:null})()")
                if f: bad += pour(*f); done += 1
                if k % 4 == 3: p.evaluate('mixRefill()')
                if not f: p.evaluate(f"mixStart('{bench}')")
            ok(not bad, f'{bench}: {done} pours {bad[:4]}')
        c.close()
        c = b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True, service_workers='block'); c.add_init_script(C.SEED % 'sslc')
        p = c.new_page(); p.set_default_timeout(6000); p.on('pageerror', lambda e: err.append(str(e)))
        p.goto(base + 'index.html#science-games'); p.wait_for_timeout(2500); f = p.frames[1]
        for h in ('mix', 'balance', 'balance/0', 'lab', 'label/eye', 'quiz', 'sort', 'home'):
            f.evaluate(f"location.hash='{h}'"); p.wait_for_timeout(350)
            g = p.evaluate("(()=>{const f=document.getElementById('sgf');return f.clientHeight-f.contentDocument.getElementById('app').getBoundingClientRect().bottom})()"); ok(0 <= g <= 40, f'#{h}: no empty gap ({g:.0f}px)')
        f.evaluate("location.hash='balance'"); p.wait_for_timeout(350); p.evaluate('scrollTo(0,2500)'); f.evaluate("location.hash='mix/acid'"); p.wait_for_timeout(500)
        ok(p.evaluate("document.getElementById('sgf').getBoundingClientRect().top>=0"), 'a new game opens at its top')
        t = [f.locator(f'[data-tube="{i}"] .tube').bounding_box() for i in (0, 1)]; m = [(x['x'] + x['width'] / 2, x['y'] + 60) for x in t]
        p.mouse.move(*m[0]); p.mouse.down(); p.mouse.move(m[0][0] + 20, m[0][1] - 20, steps=4); p.mouse.move(*m[1], steps=6); p.mouse.up(); p.wait_for_timeout(3000)
        ok(f.evaluate("!MX.busy&&MX.c[0].ids.length===0&&MX.c[1].ids.length===2"), 'drag and drop pours')
        f.locator('[data-tube="3"]').tap(); f.locator('[data-tube="0"]').tap(); p.wait_for_timeout(3000); ok(f.evaluate("!MX.busy&&MX.c[0].ids[0]==='naco'&&/Sodium carbonate/.test(document.querySelector('[data-tube=\"0\"]').innerText)"), 'tap and tap pours into an empty tube')
        b.close()
    s.shutdown(); ok(not err, f'no script errors {err[:3]}'); print(len(C.fails), 'failed'); sys.exit(1 if C.fails else 0)
main()
