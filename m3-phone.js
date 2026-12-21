/* Phone layout for the 3D model pages: see m3-phone.css. Desktop pages are left as they are. */
(function(){
  var mq=matchMedia('(max-width:700px)');
  if(!mq.matches)return;
  var d=document,b=d.body,wrap=d.querySelector('.wrap'),stage=d.querySelector('.stage');
  if(!wrap||!stage)return;
  b.classList.add('m3p');

  // top bar: back + title
  var h1=d.querySelector('h1'),tag=d.querySelector('header .tag');
  var bar=d.createElement('div');bar.className='m3bar';
  var back=d.createElement('a');back.href='index.html#science-videos';back.setAttribute('aria-label','Back to Science');back.textContent='‹';
  back.addEventListener('click',function(e){
    if(window.top!==window.self)return;
    try{if(d.referrer&&new URL(d.referrer).origin===location.origin&&history.length>1){e.preventDefault();history.back()}}catch(_){}
  });
  var t=d.createElement('strong');t.textContent=h1?h1.textContent:'3D model';
  if(tag){var sm=d.createElement('small');sm.textContent=tag.textContent;t.appendChild(sm)}
  if(window.top!==window.self)back.style.visibility='hidden';
  bar.appendChild(back);bar.appendChild(t);
  wrap.insertBefore(bar,wrap.firstChild);

  // pull-up panel
  var sh=d.createElement('section');sh.className='m3s';sh.setAttribute('aria-label','Equation and notes');
  var peek=d.createElement('div');peek.className='m3peek';peek.setAttribute('role','button');peek.tabIndex=0;peek.setAttribute('aria-expanded','false');
  peek.innerHTML='<span class="m3grab" aria-hidden="true"></span>';
  ['now','eq','type'].forEach(function(id){var el=d.getElementById(id);if(el)peek.appendChild(el)});
  var more=d.createElement('span');more.className='m3more';more.textContent='▲ Pull up for notes';peek.appendChild(more);
  var tabs=d.createElement('div');tabs.className='m3tabs';tabs.setAttribute('role','tablist');
  var body=d.createElement('div');body.className='m3body';
  var parts=[].slice.call(d.querySelectorAll('.grid > .card'));
  var lg=d.querySelector('.legend');if(lg)parts.push(lg);
  var grid=d.querySelector('.grid');if(grid)body.appendChild(grid);if(lg)body.appendChild(lg);
  var name=function(el){var h=el.querySelector('h2'),s=h?h.textContent:'Atom colours';
    if(/step/i.test(s))return 'Steps';if(/know/i.test(s))return 'Know this';if(/count/i.test(s))return 'Count atoms';return s};
  var sel=function(i){parts.forEach(function(p,j){p.hidden=j!==i;tabs.children[j].setAttribute('aria-selected',j===i)});body.scrollTop=0};
  parts.forEach(function(p,i){var x=d.createElement('button');x.type='button';x.setAttribute('role','tab');x.textContent=name(p);
    x.addEventListener('click',function(){sel(i);open(true)});tabs.appendChild(x)});
  sh.appendChild(peek);sh.appendChild(tabs);sh.appendChild(body);
  var dim=d.createElement('div');dim.className='m3dim';
  b.appendChild(dim);b.appendChild(sh);
  if(parts.length)sel(0);

  var isOpen=false;
  function open(v){isOpen=v;sh.classList.toggle('open',v);dim.classList.toggle('on',v);peek.setAttribute('aria-expanded',v);
    more.textContent=v?'▼ Back to the model':'▲ Pull up for notes';sh.style.transform=''}
  function setPeek(){d.documentElement.style.setProperty('--m3peek',peek.offsetHeight+'px')}
  new ResizeObserver(setPeek).observe(peek);setPeek();
  dim.addEventListener('click',function(){open(false)});
  peek.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(!isOpen)}});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen)open(false)});

  // tap or drag the top of the panel
  var y0=null,dy=0,moved=false,H=0;
  peek.addEventListener('pointerdown',function(e){y0=e.clientY;dy=0;moved=false;H=sh.offsetHeight-peek.offsetHeight;sh.classList.add('drag');peek.setPointerCapture(e.pointerId)});
  peek.addEventListener('pointermove',function(e){if(y0===null)return;dy=e.clientY-y0;if(Math.abs(dy)>6)moved=true;if(!moved)return;
    var base=isOpen?0:H,y=Math.max(0,Math.min(H,base+dy));sh.style.transform='translateY('+y+'px)'});
  var end=function(){if(y0===null)return;y0=null;sh.classList.remove('drag');
    if(!moved){open(!isOpen);return}
    open(isOpen?dy<60:dy<-60)};
  peek.addEventListener('pointerup',end);peek.addEventListener('pointercancel',end);
})();
