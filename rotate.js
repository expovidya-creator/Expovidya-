/* Turn-screen button on opened subjects (phones and tablets held upright). Styles: exo.css. Checks: tools/check_rotate.py
   Android: full screen + the phone's own landscape lock. iPhone does not allow that, so the page itself is turned (body.rot.turn).
   The app calls evRot.start({redraw}) once and evRot.sync(page) after every render. */
(function(){
 var W=window,D=document,cfg={},mode=null,btn,tip,page='',busy=false,entered=false,tipT,held=false,wasPhys=false,sTo=W.scrollTo,sBy=W.scrollBy;
 var SUBJECT=/^((science|maths|social|english|kannada)(-|$)|read-(sci|soc)-)/;
 var app=function(){return D.getElementById('app')};
 var PHONE='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect class="rph" x="8" y="5.5" width="8" height="13" rx="2"/><path d="M15.5 1.8A10.3 10.3 0 0 1 22 9.5M22 9.5l1.3-2.6M22 9.5l-2.7-1.2M8.5 22.2A10.3 10.3 0 0 1 2 14.5M2 14.5l-1.3 2.6M2 14.5l2.7 1.2"/></svg>';
 function used(v){try{if(v)localStorage.setItem('ev-rot','1');return localStorage.getItem('ev-rot')}catch(_){return v}}
 function make(){if(btn)return;btn=D.createElement('button');btn.type='button';btn.className='rotb';btn.innerHTML=PHONE;btn.onclick=toggle;
  tip=D.createElement('span');tip.className='rott';tip.textContent='Tap to turn the screen';tip.setAttribute('aria-hidden','true');D.body.append(tip,btn)}
 function paint(){var show=SUBJECT.test(page);make();btn.hidden=!show;btn.classList.toggle('up',!!D.querySelector('.xfab'));tip.classList.toggle('up',btn.classList.contains('up'));
  var t=mode?'Turn back to upright':'Turn the screen sideways';btn.setAttribute('aria-label',t);btn.title=t;if(!show||mode)tip.classList.remove('on')}
 /* keep the same paragraph in view while the page changes shape */
 function anchor(){var e=D.elementFromPoint(innerWidth/2,Math.min(innerHeight/3,200)),m=D.getElementById('main');if(!m||!e||!m.contains(e)||e===m)return null;
  if(e.tagName==='IFRAME')return null;return e.closest('p,li,h2,h3,summary,tr,details,section')||e}
 function settle(e,ms){setTimeout(function(){if(cfg.redraw)cfg.redraw(page);if(e&&e.isConnected)e.scrollIntoView({block:mode?'center':'start'});if(!mode&&e&&e.isConnected)W.scrollBy(0,-90)},ms)}
 /* is the phone's own screen sideways right now? (not the page size: the keyboard changes that) */
 function phys(){var t=screen.orientation&&screen.orientation.type;return t?t.indexOf('landscape')===0:Math.abs(W.orientation||0)===90}
 /* some phones never answer; do not wait for ever */
 function soon(p){return Promise.race([p,new Promise(function(_,no){setTimeout(no,1500)})])}
 function lock(o){return screen.orientation&&screen.orientation.lock?soon(screen.orientation.lock(o)):Promise.reject()}
 function unlock(){try{screen.orientation.unlock()}catch(_){}}
 function leaveFull(){var f=entered&&D.fullscreenElement;entered=false;return f?soon(D.exitFullscreen()).catch(function(){}):Promise.resolve()}
 /* rot: #app scrolls. turn: the page is drawn sideways, only while the phone's own screen is upright */
 function cssOn(){mode='css';D.body.classList.add('rot');D.body.classList.toggle('turn',!(wasPhys=phys()));
  W.scrollTo=function(a,b){app().scrollTo.apply(app(),arguments)};W.scrollBy=function(a,b){app().scrollBy.apply(app(),arguments)}}
 function off(){if(!mode)return;var was=mode,e=anchor(),inApp=was==='native'&&!entered;mode=null;D.body.classList.remove('rot','turn','land');
  if(was==='css'){W.scrollTo=sTo;W.scrollBy=sBy}
  else if(inApp&&SUBJECT.test(page)){held=true;lock('portrait').catch(unlock)} // installed app: turn back even if the phone is still held sideways
  else{unlock();leaveFull()}
  paint();settle(e,was==='css'?30:600)}
 async function on(){var e=anchor();held=false;
  try{
   try{await lock('landscape')} // installed app
   catch(_){await soon(D.documentElement.requestFullscreen({navigationUI:'hide'}));entered=true;await lock('landscape')} // browser tab: only allowed in full screen
   mode='native'}
  catch(_){if(D.fullscreenElement===D.documentElement)entered=true;await leaveFull();cssOn()}
  D.body.classList.add('land');
  if(!SUBJECT.test(page)){off();return} // the student left while the phone was turning
  paint();settle(e,mode==='css'?30:600);
  if(mode==='native')setTimeout(function(){if(mode!=='native'||phys())return; // it said yes but did not turn
   mode=null;unlock();leaveFull().then(function(){if(mode)return;cssOn();paint();settle(e,30)})},1300)}
 async function toggle(){if(busy)return;busy=true;used(1);btn.classList.remove('hint');tip.classList.remove('on');try{if(mode)off();else await on()}finally{busy=false}}
 D.addEventListener('fullscreenchange',function(){if(mode==='native'&&entered&&!D.fullscreenElement)off()}); // Back button or swipe out of full screen
 /* page turned by us, then the phone turned by hand: stay sideways and draw straight. Phone back upright: back to normal. */
 function hand(){if(mode!=='css')return;var p=phys();if(p===wasPhys)return;if(!p){off();return}wasPhys=p;D.body.classList.remove('turn')}
 W.addEventListener('orientationchange',function(){hand();setTimeout(hand,300)});W.addEventListener('resize',hand);
 D.addEventListener('keydown',function(e){if(e.key==='Escape'&&mode==='css')off()});
 W.evRot={turned:function(){return mode==='css'&&!wasPhys},start:function(c){cfg=c||{}},
  sync:function(p){var s=function(x){return(x.match(SUBJECT)||[])[0]||''},fresh=SUBJECT.test(p)&&s(p).replace('-','')!==s(page).replace('-','');page=p||'';
   if(!SUBJECT.test(page)){if(mode)off();if(held){held=false;unlock()}if(btn)paint();return}
   paint();
   if(fresh&&!mode){btn.classList.remove('hint');void btn.offsetWidth;btn.classList.add('hint');clearTimeout(tipT);
    if(!used()){tip.classList.add('on');tipT=setTimeout(function(){tip.classList.remove('on')},6000)}}}};
})();
