"""Checks for the turn-screen button. Run from the repo root: python3 tools/check_rotate.py [folder for screenshots]
Desktop Chrome cannot lock the screen, which is the iPhone path; the Android path is checked with a stand-in lock."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check_sslc as C
from playwright.sync_api import sync_playwright
ok, go = C.ok, C.go
SHOT = sys.argv[1] if len(sys.argv) > 1 else None
LOCK = """window.__l=[];Object.defineProperty(screen,'orientation',{value:{type:'portrait-primary',lock(o){if(window.__app===0&&!window.__fs)return Promise.reject();if(window.__bad==='hang')return new Promise(()=>{});__l.push(o);if(window.__bad!=='still')this.type=o+'-primary';return Promise.resolve()},unlock(){__l.push('unlock')},addEventListener(){}}});
Object.defineProperty(document,'fullscreenElement',{get:()=>window.__fs||null,configurable:true});Element.prototype.requestFullscreen=async function(){window.__fs=this};
Document.prototype.exitFullscreen=async function(){window.__fs=null;document.dispatchEvent(new Event('fullscreenchange'))};"""
def phone(b, h, w=390, hh=844, touch=True, init=''):
    c = b.new_context(viewport={'width': w, 'height': hh}, has_touch=touch, is_mobile=touch, service_workers='block')
    c.add_init_script("try{if(top===self&&!sessionStorage.getItem('s')){" + C.SEED % 'sslc' + "sessionStorage.setItem('s','1')}}catch(e){}" + init)
    p = c.new_page(); p.set_default_timeout(5000); p.on('pageerror', lambda e: C.errors.append(str(e)))
    p.goto(f'http://127.0.0.1:{C.PORT}/index.html#{h}', wait_until='domcontentloaded'); p.wait_for_timeout(2300); return p
def snap(p, n):
    if SHOT: p.screenshot(path=f'{SHOT}/{n}.png')
def main():
    s = C.serve()
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        p = phone(b, 'science'); B = p.locator('.rotb'); ok(B.is_visible() and p.locator('.rott').is_visible(), 'Science: button and hint show'); snap(p, 'rot-open')
        x, f = B.bounding_box(), p.locator('.xfab').bounding_box(); ok(x['y'] + x['height'] <= f['y'] and x['x'] > 300, 'button sits above Ask EXO, bottom right')
        for h, want in (('science-notes', 1), ('maths', 1), ('social-tests', 1), ('english-notes', 1), ('kannada', 1), ('home', 0), ('subjects', 0), ('mini', 0), ('papers', 0), ('exo', 0)):
            go(p, h); ok(B.is_visible() == bool(want), f'#{h} button: {want}')
        go(p, 'science-notes'); p.wait_for_timeout(600); p.evaluate("scrollTo(0,900)"); p.wait_for_timeout(200)
        t = p.evaluate("document.elementFromPoint(195,200).closest('p,li,h2,h3,summary,tr,details,section').textContent.slice(0,60)")
        B.tap(); p.wait_for_timeout(500); ok(p.evaluate("document.body.matches('.rot.turn.land')"), 'tap turns the page (iPhone way)'); snap(p, 'rot-notes')
        ok(p.evaluate("t=>[...document.querySelectorAll('#main p,#main li,#main h2,#main h3,#main summary,#main tr,#main details,#main section')].some(e=>{const r=e.getBoundingClientRect();return e.textContent.slice(0,60)===t&&r.right>0&&r.left<innerWidth})", t), 'same place stays in view')
        ok(p.evaluate("(()=>{const a=document.getElementById('app');return a.clientWidth>=840&&a.scrollWidth<=a.clientWidth&&document.documentElement.scrollWidth<=innerWidth})()"), 'page uses the long side and fits')
        # a sideways finger drag is scrolling here, so it must not start "swipe to go back" (real finger scrolling needs a real phone)
        p.evaluate('''()=>{const e=document.querySelector('#main p'),t=(n,x)=>e.dispatchEvent(new TouchEvent(n,{bubbles:true,cancelable:true,touches:n==='touchend'?[]:[new Touch({identifier:1,target:e,clientX:x,clientY:400})]}));t('touchstart',50);for(let x=60;x<=350;x+=30)t('touchmove',x);t('touchend',350)}''')
        p.wait_for_timeout(400); ok(p.evaluate("location.hash==='#science-notes'&&!document.querySelector('.swpage')"), 'dragging while sideways does not go back')
        for h in ('science-summary', 'science-tests', 'maths-notes', 'english-notes', 'social', 'kannada'):
            go(p, h); p.wait_for_timeout(500); ok(p.evaluate("document.body.matches('.rot')&&document.getElementById('app').scrollTop<5&&document.getElementById('app').scrollWidth<=document.getElementById('app').clientWidth"), f'#{h} stays sideways, starts at the top, fits'); snap(p, 'rot-' + h)
        go(p, 'science-tests'); q = p.locator('#main button, #main a').filter(visible=True).first; q.tap(); ok(True, 'buttons can be tapped while sideways')
        go(p, 'science-notes'); B.tap(); p.wait_for_timeout(400); ok(not p.evaluate("document.body.matches('.rot,.land')") and p.locator('.bnav').is_visible(), 'second tap goes back upright')
        p.evaluate('scrollTo(0,300)'); ok(p.evaluate('scrollY') == 300, 'normal scrolling is back')
        B.tap(); p.wait_for_timeout(300); go(p, 'home'); ok(not p.evaluate("document.body.matches('.rot,.land')") and not B.is_visible(), 'leaving the subject turns back by itself')
        go(p, 'maths'); ok(not p.locator('.rott').is_visible(), 'hint stops once the button was used'); p.context.close()
        p = phone(b, 'maths', init=LOCK + 'window.__app=0;'); p.locator('.rotb').tap(); p.wait_for_timeout(500)
        ok(p.evaluate("__l.join()==='landscape'&&!!__fs&&document.body.matches('.land:not(.rot)')"), 'Android: full screen and real landscape lock')
        p.evaluate("document.exitFullscreen()"); p.wait_for_timeout(200); ok(p.evaluate("__l.pop()==='unlock'&&!document.body.matches('.land')"), "Android: phone's Back button turns it back"); p.context.close()
        p = phone(b, 'science-notes', init=LOCK); p.locator('.rotb').tap(); p.wait_for_timeout(400); ok(p.evaluate("__l.join()==='landscape'&&!window.__fs&&document.body.matches('.land:not(.rot)')"), 'installed app: turns without full screen')
        p.locator('.rotb').tap(); p.wait_for_timeout(300); ok(p.evaluate("__l.join()==='landscape,portrait'&&!document.body.matches('.land')"), 'installed app: second tap turns back even if held sideways')
        go(p, 'home'); ok(p.evaluate("__l.pop()==='unlock'"), 'installed app: free to turn again after leaving the subject'); p.context.close()
        for bad in ('hang', 'still'):
            p = phone(b, 'science-notes', init=LOCK + f"window.__bad='{bad}';"); p.locator('.rotb').tap(); p.wait_for_timeout(5200 if bad == 'hang' else 1900)
            ok(p.evaluate("document.body.matches('.rot.turn.land')&&!window.__fs"), f'phone does not turn ({bad}): the page is turned instead'); p.locator('.rotb').tap(); p.wait_for_timeout(200); ok(not p.evaluate("document.body.matches('.rot,.land')"), f'({bad}) and back'); p.context.close()
        p = phone(b, 'science-notes'); p.locator('.rotb').tap(); p.wait_for_timeout(300)
        p.set_viewport_size({'width': 844, 'height': 390}); p.wait_for_timeout(500)
        ok(p.evaluate("(()=>{const r=document.getElementById('app').getBoundingClientRect();return document.body.matches('.rot.land:not(.turn)')&&r.width===844&&r.height===390&&!document.querySelector('.bnav').offsetHeight})()") and p.locator('.rotb').is_visible(), 'phone turned by hand: stays sideways and straight'); snap(p, 'rot-hand')
        p.set_viewport_size({'width': 390, 'height': 844}); p.wait_for_timeout(500); ok(not p.evaluate("document.body.matches('.rot,.land')") and p.locator('.bnav').is_visible(), 'phone held upright again: normal view')
        p.locator('.rotb').tap(); p.wait_for_timeout(300); p.evaluate("document.body.insertAdjacentHTML('beforeend','<div class=sheet-bg><div class=sheet><div style=height:900px>x</div></div></div>')")
        ok(p.evaluate("(()=>{const r=document.querySelector('.sheet').getBoundingClientRect();return r.left>=0&&r.right<=390})()"), 'a tall pop-up fits the sideways screen'); p.context.close()
        p = phone(b, 'science-notes', 1280, 800, False); ok(not p.locator('.rotb').is_visible(), 'laptop: no button'); p.context.close()
        p = phone(b, 'science', 360, 640); p.evaluate("document.documentElement.dataset.theme='dark'"); snap(p, 'rot-dark'); ok(p.locator('.rotb').is_visible(), 'small phone: button shows'); p.context.close()
        b.close()
    s.shutdown(); ok(not C.errors, f'no script errors {C.errors[:3]}'); print(len(C.fails), 'failed'); sys.exit(1 if C.fails else 0)
main()
