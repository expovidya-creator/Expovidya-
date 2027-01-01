/* Study timer: seconds per subject and page, per day. Design: docs/superpowers/specs/2027-01-01-exo-weekly-report-design.md
   Saved as ev-time-<device>: {d:{yyyymmdd:{"science|notes":sec}},h:{yyyymmdd:[morning,afternoon,evening,night]}} - one record per device, added up by read().
   The app calls evTime.start(...), and evTime.stop() before log out so nothing is written for the next student. A page opened on its own uses <script src="study-time.js" data-key="maths|notes">. */
(function(){
 var TICK=5e3,IDLE=18e4,KEEP=60,PUSH=6e4,W=window,D=document,cfg=null,cur=null,on=false,media=false,last=0,touched=Date.now(),pushed=0,dirty=false,seen=new WeakSet();
 var get=function(k){try{return JSON.parse(localStorage.getItem('ev-'+k))}catch(_){return null}},put=function(k,v){try{localStorage.setItem('ev-'+k,JSON.stringify(v))}catch(_){}};
 var num=function(x){return typeof x==='number'&&isFinite(x)&&x>0?x:0};
 function dev(){var d=get('dev');if(typeof d!=='string'||!/^[a-z0-9]{6,12}$/.test(d)){d=Math.random().toString(36).slice(2,10).padEnd(8,'0');put('dev',d)}return d}
 function stamp(t){var d=new Date(t);return String(d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate())}
 function isStudy(k){return /^[a-z]+\|/.test(k)||/^\|(papers|redpen|exo|room|help)$/.test(k)}
 var touch=function(){touched=Date.now()};
 function listen(w){['pointerdown','pointermove','keydown','wheel','touchmove','scroll'].forEach(function(e){w.addEventListener(e,touch,{capture:true,passive:true})})}
 /* documents we may look into: this page and our own pages shown inside it */
 function docs(){var L=[D];D.querySelectorAll('iframe').forEach(function(f){try{var d=f.contentDocument;if(d&&d.body){L.push(d);if(!seen.has(d)){seen.add(d);listen(f.contentWindow)}}}catch(_){}});return L}
 function plays(sel){return docs().some(function(d){return [].some.call(d.querySelectorAll(sel),function(m){return !m.paused&&!m.ended&&!m.loop})})}
 function look(){
  cur=cfg.key();
  if(D.hidden){media=plays('audio');on=media;return}
  media=plays('audio,video')||!!(cfg.playing&&cfg.playing());
  on=media||Date.now()-touched<IDLE}
 function add(sec,at){
  var name='time-'+dev(),v=get(name)||{},k=stamp(at);if(!v.d)v.d={};if(!v.h)v.h={};
  if(!v.d[k]){v.d[k]={};var old=stamp(at-KEEP*864e5);[v.d,v.h].forEach(function(o){Object.keys(o).forEach(function(x){if(x<old)delete o[x]})})}
  v.d[k][cur]=Math.round((num(v.d[k][cur])+sec)*10)/10;
  if(isStudy(cur)){var hr=new Date(at).getHours(),i=hr<5||hr>=21?3:hr<12?0:hr<17?1:2;if(!v.h[k])v.h[k]=[0,0,0,0];v.h[k][i]=Math.round((num(v.h[k][i])+sec)*10)/10}
  put(name,v);dirty=true}
 function push(){if(dirty&&cfg.push){dirty=false;pushed=Date.now();var n='time-'+dev();cfg.push(n,get(n))}}
 function tick(){if(!cfg)return;var now=Date.now(),dt=now-last;last=now;
  if(on&&cur&&dt>0)add(Math.min(dt,media?65e3:15e3)/1e3,now); // a longer gap means the device slept
  look();if(now-pushed>PUSH)push()}
 function start(c){if(cfg)return;cfg=c;last=pushed=Date.now();listen(W);look();setInterval(tick,TICK);
  W.addEventListener('hashchange',function(){touch();tick()});
  D.addEventListener('visibilitychange',function(){if(!D.hidden)touch();tick();if(D.hidden)push()});
  W.addEventListener('pagehide',function(){tick();push()})}
 function read(){var R={d:{},h:{}};try{Object.keys(localStorage).forEach(function(n){if(n.indexOf('ev-time-')!==0)return;var v=get(n.slice(3));if(!v)return;
  Object.keys(v.d||{}).forEach(function(k){var o=R.d[k]=R.d[k]||{};Object.keys(v.d[k]||{}).forEach(function(x){o[x]=(o[x]||0)+num(v.d[k][x])})});
  Object.keys(v.h||{}).forEach(function(k){var o=R.h[k]=R.h[k]||[0,0,0,0];for(var i=0;i<4;i++)o[i]+=num((v.h[k]||[])[i])})})}catch(_){}return R}
 W.evTime={start:start,stop:function(){if(cfg){tick();push();cur=null;on=false}},read:read,stamp:stamp,isStudy:isStudy,own:function(){return 'time-'+dev()}};
 var me=D.currentScript,k=me&&me.getAttribute('data-key');
 if(k&&W.top===W.self)start({key:function(){return get('user')&&get('track')!=='degree'?k:null}});
})();
