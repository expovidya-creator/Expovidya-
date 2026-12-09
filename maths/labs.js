/* ExpoVidya Maths: one interactive lab per chapter. Each LABS[n](box) fills box and wires its controls. */
window.LABS={};
const LB={
 sl:(id,label,min,max,val,step=1)=>`<label for="${id}"><span>${label}</span><span id="${id}v"></span></label><input id="${id}" type="range" min="${min}" max="${max}" value="${val}" step="${step}">`,
 seg:(id,opts,on=0)=>`<div class="row seg" id="${id}" role="group">${opts.map((o,i)=>`<button data-i="${i}" aria-pressed="${i===on}">${o}</button>`).join('')}</div>`,
 shell:(svg,ctl,read)=>`<div class="lab"><div class="card">${svg}<div class="ctl">${ctl}</div></div><div class="read">${read}</div></div>`,
 r:(n,mid,v)=>`<div class="r"><span class="n">${n}</span><span>${mid}</span><span class="v">${v}</span></div>`,
 g:id=>document.getElementById(id),
 f:(x,d=2)=>{const r=+x.toFixed(d);return String(r).replace('-','−')},
 wire(ids,fn){ids.forEach(i=>LB.g(i).addEventListener('input',fn));fn()},
 segw(id,fn){const s=LB.g(id);s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;[...s.children].forEach(x=>x.setAttribute('aria-pressed',x===b));fn(+b.dataset.i)})},
 gcd:(a,b)=>{while(b){[a,b]=[b,a%b]}return a},
 grid(W,H,x0,y0,u,xmin,xmax,ymin,ymax){let s='';for(let i=xmin;i<=xmax;i++)s+=`<line x1="${x0+i*u}" y1="${y0-ymin*u}" x2="${x0+i*u}" y2="${y0-ymax*u}" stroke="var(--line)" stroke-width="${i?1:2}"/>`;for(let j=ymin;j<=ymax;j++)s+=`<line x1="${x0+xmin*u}" y1="${y0-j*u}" x2="${x0+xmax*u}" y2="${y0-j*u}" stroke="var(--line)" stroke-width="${j?1:2}"/>`;
  s+=`<line x1="${x0+xmin*u}" y1="${y0}" x2="${x0+xmax*u}" y2="${y0}" stroke="var(--mute)" stroke-width="1.5"/><line x1="${x0}" y1="${y0-ymin*u}" x2="${x0}" y2="${y0-ymax*u}" stroke="var(--mute)" stroke-width="1.5"/>`;return s}
};

/* Ch 8: right triangle with angle and size sliders */
LABS[8]=box=>{let view='A';
 box.innerHTML=LB.shell('<svg id="tri" viewBox="0 0 380 270" role="img" aria-label="Right triangle ABC with the right angle at B"></svg>',
  LB.sl('ang','Angle A',5,85,30)+'<div class="row" id="pre"><button data-a="30">30°</button><button data-a="45">45°</button><button data-a="60">60°</button></div>'+LB.sl('size','Triangle size',120,210,190)+LB.seg('vw',['Look from angle A','Look from angle C']),
  '<div><div class="note" id="angName"></div><div class="big" id="angBig"></div></div><div id="ratios" class="read"></div><div class="card" style="padding:14px"><b>Notice:</b> <span id="obs"></span></div>');
 const g=LB.g,svg=g('tri'),RAD=Math.PI/180,f3=x=>x.toFixed(3);
 const draw=()=>{const t=+g('ang').value,L=+g('size').value,s=Math.sin(t*RAD),c=Math.cos(t*RAD);
  const Ax=40,Ay=240,Bx=Ax+L*c,By=Ay,Cx=Bx,Cy=Ay-L*s,opp=view==='A'?'BC':'AB';
  const cBC=opp==='BC'?'var(--opp)':'var(--adj)',cAB=opp==='AB'?'var(--opp)':'var(--adj)',nBC=opp==='BC'?'opposite':'adjacent',nAB=opp==='AB'?'opposite':'adjacent';
  const len=v=>(v/20).toFixed(1)+' cm',hx=(Ax+Cx)/2-s*20,hy=(Ay+Cy)/2-c*20,anc=t>50?'end':'middle';
  const arc=view==='A'?`M${Ax+34} ${Ay} A34 34 0 0 0 ${Ax+34*c} ${Ay-34*s}`:`M${Cx} ${Cy+26} A26 26 0 0 1 ${Cx-26*c} ${Cy+26*s}`;
  svg.innerHTML=`<polygon points="${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}" fill="var(--paper)"/>
  <line x1="${Ax}" y1="${Ay}" x2="${Bx}" y2="${By}" stroke="${cAB}" stroke-width="5" stroke-linecap="round"/>
  <line x1="${Bx}" y1="${By}" x2="${Cx}" y2="${Cy}" stroke="${cBC}" stroke-width="5" stroke-linecap="round"/>
  <line x1="${Ax}" y1="${Ay}" x2="${Cx}" y2="${Cy}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>
  <path d="M${Bx-14} ${By} V${By-14} H${Bx}" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="${arc}" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <g font-family="Poppins" font-weight="600" font-size="16" fill="var(--ink)"><text x="${Ax-8}" y="${Ay+20}" text-anchor="end">A</text><text x="${Bx+6}" y="${By+20}">B</text><text x="${Cx+8}" y="${Cy-4}">C</text></g>
  <g font-family="Inter" font-size="13" font-weight="600"><text x="${(Ax+Bx)/2}" y="${Ay+22}" text-anchor="middle" fill="${cAB}">AB, ${nAB} · ${len(L*c)}</text>
  <text fill="${cBC}" font-size="12.5"><tspan x="${Bx+12}" y="${(By+Cy)/2+4}">BC</tspan><tspan x="${Bx+12}" dy="15">${nBC}</tspan><tspan x="${Bx+12}" dy="15">${len(L*s)}</tspan></text>
  <text x="${hx}" y="${hy}" text-anchor="${anc}" fill="var(--ink)">AC, hypotenuse · ${len(L)}</text></g>`;
  const th=view==='A'?t:90-t,sn=view==='A'?s:c,cs=view==='A'?c:s,tn=sn/cs,o=view==='A'?'BC':'AB',a=view==='A'?'AB':'BC',X=view;
  g('angv').textContent=t+'°';g('sizev').textContent=len(L);g('angName').textContent='For angle '+X+(view==='C'?' (C = 90° − A)':'');g('angBig').textContent=X+' = '+th+'°';
  g('ratios').innerHTML=LB.r('sin '+X,`<span class="fr"><b class="o">${o}</b><i>AC</i></span>`,f3(sn))+LB.r('cos '+X,`<span class="fr"><b class="a">${a}</b><i>AC</i></span>`,f3(cs))+LB.r('tan '+X,`<span class="fr"><b class="o">${o}</b><i class="a">${a}</i></span>`,f3(tn))+`<div class="note">cosec ${X} = ${f3(1/sn)} · sec ${X} = ${f3(1/cs)} · cot ${X} = ${f3(1/tn)}</div>`;
  g('obs').textContent=th===45?'At 45° the opposite and adjacent sides are equal, so tan = 1 and sin = cos.':th===30?'At 30° the opposite side is exactly half the hypotenuse, so sin 30° = 1/2.':th===60?'At 60°, cos = 0.5, the same as sin 30°. The values swap between 30° and 60°.':tn>1?'tan is bigger than 1 here because the opposite side is longer than the adjacent side.':'sin and cos never go above 1, because the hypotenuse is always the longest side. Change the size: the ratios stay the same.'};
 LB.wire(['ang','size'],draw);
 g('pre').addEventListener('click',e=>{const b=e.target.closest('button');if(b){g('ang').value=b.dataset.a;draw()}});
 LB.segw('vw',i=>{view=i?'C':'A';draw()});
};

/* Ch 1: factor trees, HCF and LCM */
LABS[1]=box=>{
 box.innerHTML=`<div class="lab"><div class="card"><div class="row" style="flex-wrap:nowrap"><label style="flex:1">First number<input id="na" type="number" min="2" max="9999" value="96"></label><label style="flex:1">Second number<input id="nb" type="number" min="2" max="9999" value="404"></label></div>
 <div class="row" id="pre1" style="margin-top:10px"><button data-p="12,18">12, 18</button><button data-p="26,91">26, 91</button><button data-p="336,54">336, 54</button><button data-p="17,23">17, 23</button></div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px;align-items:start"><svg id="ta"></svg><svg id="tb"></svg></div></div>
 <div class="read"><div class="scroll card" style="padding:0"><table id="pt"></table></div><div id="hl"></div><div class="card" style="padding:14px"><b>Notice:</b> <span id="obs1"></span></div></div></div>`;
 const g=LB.g,fac=n=>{const f=[];for(let p=2;p*p<=n;p++)while(n%p===0){f.push(p);n/=p}if(n>1)f.push(n);return f};
 const tree=(el,n,col)=>{const f=fac(n),k=f.length,W=150,H=Math.max(1,k)*44+30;el.setAttribute('viewBox',`0 0 ${W} ${H}`);let s='',cur=n,x=95,y=18;
  if(k===1){el.innerHTML=`<text x="75" y="30" text-anchor="middle" font-family="Poppins" font-weight="700" fill="${col}">${n}</text><text x="75" y="52" text-anchor="middle" font-size="11" fill="var(--mute)">prime</text>`;return f}
  for(let i=0;i<k-1;i++){const p=f[i],r=cur/p,nx=x+(i%2?-0:0),y2=y+44;
   s+=`<line x1="${x}" y1="${y+6}" x2="${x-34}" y2="${y2-12}" stroke="var(--line)" stroke-width="2"/><line x1="${x}" y1="${y+6}" x2="${x}" y2="${y2-12}" stroke="var(--line)" stroke-width="2"/>`;
   s+=`<text x="${x}" y="${y}" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="14" fill="var(--ink)">${cur}</text>`;
   s+=`<circle cx="${x-34}" cy="${y2-4}" r="13" fill="${col}"/><text x="${x-34}" y="${y2+1}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${p}</text>`;
   cur=r;y=y2}
  s+=`<circle cx="${x}" cy="${y-4}" r="13" fill="${col}"/><text x="${x}" y="${y+1}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${cur}</text>`;
  el.innerHTML=s;return f};
 const pw=(p,e)=>e?(e>1?p+'<sup>'+e+'</sup>':String(p)):'–';
 const run=()=>{let a=Math.round(+g('na').value),b=Math.round(+g('nb').value);if(!(a>=2&&a<=9999&&b>=2&&b<=9999)){g('hl').innerHTML='<p class="note">Type whole numbers from 2 to 9999.</p>';return}
  const fa=tree(g('ta'),a,'var(--adj)'),fb=tree(g('tb'),b,'var(--opp)'),ps=[...new Set(fa.concat(fb))].sort((x,y)=>x-y),cnt=(f,p)=>f.filter(x=>x===p).length;
  let H=1,L=1;const rows=ps.map(p=>{const ea=cnt(fa,p),eb=cnt(fb,p),mn=Math.min(ea,eb),mx=Math.max(ea,eb);H*=p**mn;L*=p**mx;return `<tr><td><b>${p}</b></td><td>${pw(p,ea)}</td><td>${pw(p,eb)}</td><td class="a">${pw(p,mn)}</td><td class="o">${pw(p,mx)}</td></tr>`}).join('');
  g('pt').innerHTML=`<thead><tr><th>Prime</th><th>${a}</th><th>${b}</th><th>HCF (smaller)</th><th>LCM (bigger)</th></tr></thead><tbody>${rows}</tbody>`;
  g('hl').innerHTML=LB.r('HCF','<span class="note">smallest powers of shared primes</span>','<span class="a">'+H+'</span>')+LB.r('LCM','<span class="note">greatest powers of all primes</span>','<span class="o">'+L+'</span>')+`<div class="note" style="padding:4px 2px">Check: HCF × LCM = ${H} × ${L} = ${H*L} and ${a} × ${b} = ${a*b} ✓</div>`;
  g('obs1').textContent=H===1?'These numbers share no prime, so the HCF is 1 (they are co-prime) and the LCM is just their product.':a%b===0||b%a===0?'One number divides the other, so the HCF is the smaller number and the LCM is the bigger one.':'A prime with "–" in one column is not shared, so it goes into the LCM but not the HCF.'};
 g('na').addEventListener('input',run);g('nb').addEventListener('input',run);
 g('pre1').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const [x,y]=b.dataset.p.split(',');g('na').value=x;g('nb').value=y;run()});run();
};

/* Ch 2: parabola y = ax² + bx + c with its zeroes */
LABS[2]=box=>{
 box.innerHTML=LB.shell('<svg id="pg" viewBox="0 0 280 340" role="img" aria-label="Graph of a quadratic polynomial"></svg>',
  LB.sl('qa','a',-3,3,1,0.5)+LB.sl('qb','b',-8,8,-2)+LB.sl('qc','c',-10,10,-8)+'<div class="row" id="pre2"><button data-p="1,-2,-8">x² − 2x − 8</button><button data-p="1,-4,4">x² − 4x + 4</button><button data-p="1,0,4">x² + 4</button><button data-p="-1,2,3">−x² + 2x + 3</button></div>',
  '<div><div class="note">Your polynomial</div><div class="big" id="pe" style="font-size:clamp(26px,5vw,38px)"></div></div><div id="pr" class="read"></div><div class="card" style="padding:14px"><b>Notice:</b> <span id="obs2"></span></div>');
 const g=LB.g,f=LB.f,X0=140,Y0=170,U=16;
 const term=(k,s,first)=>{if(!k)return '';const sg=k<0?' − ':first?'':' + ',m=Math.abs(k);return (first&&k<0?'−':sg)+(m===1&&s?'':f(m))+s};
 const draw=()=>{let a=+g('qa').value;if(a===0){a=0.5;g('qa').value=0.5}const b=+g('qb').value,c=+g('qc').value;
  g('qav').textContent=f(a);g('qbv').textContent=b;g('qcv').textContent=c;
  g('pe').textContent='y = '+(term(a,'x²',true)+term(b,'x',false)+term(c,'',false));
  let d='';for(let px=0;px<=280;px+=2){const x=(px-X0)/U,y=a*x*x+b*x+c,py=Y0-y*U;d+=(px?'L':'M')+px+' '+Math.max(-50,Math.min(390,py)).toFixed(1)}
  const D=b*b-4*a*c,z=D<0?[]:D===0?[-b/(2*a)]:[(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)];
  g('pg').innerHTML=LB.grid(280,340,X0,Y0,U,-8,8,-10,10)+`<path d="${d}" fill="none" stroke="var(--adj)" stroke-width="3"/>`+z.map(x=>`<circle cx="${X0+x*U}" cy="${Y0}" r="6" fill="var(--opp)" stroke="var(--bg)" stroke-width="2"/><text x="${X0+x*U}" y="${Y0+20}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--opp)" paint-order="stroke" stroke="var(--bg)" stroke-width="4">${f(x)}</text>`).join('');
  const zs=z.length===1?[z[0],z[0]]:z;
  g('pr').innerHTML=LB.r('Zeroes',z.length?'<span class="note">where the curve meets the x-axis</span>':'<span class="note">the curve never meets the x-axis</span>','<span class="o">'+(z.length?z.map(x=>f(x)).join(', '):'none')+'</span>')+
   (zs.length?LB.r('α + β',`<span class="note">= −b/a = ${f(-b/a)}</span>`,f(zs[0]+zs[1]))+LB.r('αβ',`<span class="note">= c/a = ${f(c/a)}</span>`,f(zs[0]*zs[1])):'');
  g('obs2').textContent=!z.length?'b² − 4ac is negative here, so there are no real zeroes. The whole curve stays on one side of the x-axis.':z.length===1?'The curve just touches the x-axis: both zeroes are the same number.':a<0?'With a negative a the parabola opens downwards (∩), but the sum and product rules still work.':'Change b and c: the zeroes move, yet the sum is always −b/a and the product always c/a.'};
 LB.wire(['qa','qb','qc'],draw);
 g('pre2').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const [a,b,c]=t.dataset.p.split(',');g('qa').value=a;g('qb').value=b;g('qc').value=c;draw()});
};

/* Ch 3: two lines ax + by = c */
LABS[3]=box=>{const Ls=[[1,1,5],[1,-1,1]];let cur=0;
 box.innerHTML=LB.shell('<svg id="lg" viewBox="0 0 300 300" role="img" aria-label="Graph of two straight lines"></svg>',
  LB.seg('lsel',['Edit line 1','Edit line 2'])+LB.sl('la','a',-6,6,1)+LB.sl('lb','b',-6,6,1)+LB.sl('lc','c',-12,12,5)+'<div class="row" id="pre3"><button data-p="1,1,5,1,-1,1">Intersect</button><button data-p="1,1,5,2,2,4">Parallel</button><button data-p="1,1,5,2,2,10">Coincident</button></div>',
  '<div id="leq" class="read"></div><div id="lr" class="read"></div><div class="card" style="padding:14px"><b>Result:</b> <span id="obs3"></span></div>');
 const g=LB.g,f=LB.f,X0=150,Y0=150,U=17;
 const eq=([a,b,c])=>{let s='';if(a)s+=(a===1?'':a===-1?'−':f(a))+'x';if(b)s+=(s?(b<0?' − ':' + '):(b<0?'−':''))+(Math.abs(b)===1?'':Math.abs(b))+'y';return (s||'0')+' = '+f(c)};
 const seg=([a,b,c])=>{if(b){const y=x=>(c-a*x)/b;return [[-9,y(-9)],[9,y(9)]]}return [[c/a,-9],[c/a,9]]};
 const fr=(p,q)=>q===0?(p===0?'0/0':'∞'):f(p/q);
 const draw=()=>{Ls[cur]=[+g('la').value,+g('lb').value,+g('lc').value];if(!Ls[cur][0]&&!Ls[cur][1]){Ls[cur][1]=1;g('lb').value=1}
  ['la','lb','lc'].forEach((id,i)=>g(id+'v').textContent=Ls[cur][i]);
  const P=(x,y)=>`${X0+x*U},${Y0-y*U}`,col=['var(--adj)','var(--opp)'];
  let s=LB.grid(300,300,X0,Y0,U,-8,8,-8,8);
  Ls.forEach((L,i)=>{const [p,q]=seg(L);s+=`<polyline points="${P(...p)} ${P(...q)}" stroke="${col[i]}" stroke-width="${i?3:6}" stroke-opacity="${i?1:.55}" fill="none" stroke-linecap="round"/>`});
  const [a1,b1,c1]=Ls[0],[a2,b2,c2]=Ls[1],D=a1*b2-a2*b1;let res,kind;
  if(D!==0){const x=(c1*b2-c2*b1)/D,y=(a1*c2-a2*c1)/D;kind='Intersecting';res=`The lines cross at (${f(x)}, ${f(y)}). Exactly one solution: consistent.`;if(Math.abs(x)<9&&Math.abs(y)<9)s+=`<circle cx="${X0+x*U}" cy="${Y0-y*U}" r="7" fill="var(--ink)" stroke="var(--bg)" stroke-width="2"/>`}
  else if(a1*c2===a2*c1&&b1*c2===b2*c1){kind='Coincident';res='The lines lie on top of each other. Infinitely many solutions: consistent.'}
  else{kind='Parallel';res='The lines never meet. No solution: inconsistent.'}
  g('lg').innerHTML=s;
  g('leq').innerHTML=LB.r('<span class="a">Line 1</span>','',eq(Ls[0]))+LB.r('<span class="o">Line 2</span>','',eq(Ls[1]));
  g('lr').innerHTML=LB.r('a₁/a₂','',fr(a1,a2))+LB.r('b₁/b₂','',fr(b1,b2))+LB.r('c₁/c₂','',fr(c1,c2));
  g('obs3').innerHTML='<b>'+kind+'.</b> '+res};
 const load=()=>{['la','lb','lc'].forEach((id,i)=>g(id).value=Ls[cur][i]);draw()};
 LB.wire(['la','lb','lc'],draw);LB.segw('lsel',i=>{cur=i;load()});
 g('pre3').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const v=t.dataset.p.split(',').map(Number);Ls[0]=v.slice(0,3);Ls[1]=v.slice(3);load()});
};

/* Ch 4: discriminant and roots */
LABS[4]=box=>{
 box.innerHTML=LB.shell('<svg id="dg" viewBox="0 0 280 340" role="img" aria-label="Graph of a quadratic equation"></svg>',
  LB.sl('da','a',-3,3,1,0.5)+LB.sl('db','b',-8,8,-4)+LB.sl('dc','c',-10,10,3)+'<div class="row" id="pre4"><button data-p="1,-4,3">D &gt; 0</button><button data-p="1,-4,4">D = 0</button><button data-p="1,-2,5">D &lt; 0</button></div>',
  '<div><div class="note">Equation</div><div class="big" id="de" style="font-size:clamp(24px,5vw,34px)"></div></div><div id="dr" class="read"></div><div class="card" style="padding:14px"><b>Nature of roots:</b> <span id="obs4"></span></div>');
 const g=LB.g,f=LB.f,X0=140,Y0=170,U=16;
 const term=(k,s,first)=>{if(!k)return '';const m=Math.abs(k);return (k<0?(first?'−':' − '):(first?'':' + '))+(m===1&&s?'':f(m))+s};
 const draw=()=>{let a=+g('da').value;if(a===0){a=0.5;g('da').value=0.5}const b=+g('db').value,c=+g('dc').value;
  g('dav').textContent=f(a);g('dbv').textContent=b;g('dcv').textContent=c;
  g('de').textContent=term(a,'x²',true)+term(b,'x',false)+term(c,'',false)+' = 0';
  let d='';for(let px=0;px<=280;px+=2){const x=(px-X0)/U,y=a*x*x+b*x+c;d+=(px?'L':'M')+px+' '+Math.max(-50,Math.min(390,Y0-y*U)).toFixed(1)}
  const D=b*b-4*a*c,col=D>0?'var(--adj)':D===0?'var(--gold)':'var(--opp)',z=D<0?[]:D===0?[-b/(2*a)]:[(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)];
  g('dg').innerHTML=LB.grid(280,340,X0,Y0,U,-8,8,-10,10)+`<path d="${d}" fill="none" stroke="${col}" stroke-width="3"/>`+z.map(x=>`<circle cx="${X0+x*U}" cy="${Y0}" r="6" fill="var(--ink)" stroke="var(--bg)" stroke-width="2"/>`).join('');
  g('dr').innerHTML=LB.r('D',`<span class="note">b² − 4ac = ${f(b*b)} − ${f(4*a*c)}</span>`,`<span style="color:${col}">${f(D)}</span>`)+
   (z.length?LB.r('Roots',`<span class="note">(−b ± √D) / 2a</span>`,z.map(x=>f(x)).join(', ')):'');
  g('obs4').innerHTML=D>0?'<b class="a">D &gt; 0:</b> two distinct real roots. The curve crosses the x-axis twice.':D===0?'<b class="g">D = 0:</b> two equal real roots, each −b/2a = '+f(-b/(2*a))+'. The curve just touches the x-axis.':'<b class="o">D &lt; 0:</b> no real roots. The curve never reaches the x-axis.'};
 LB.wire(['da','db','dc'],draw);
 g('pre4').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const [a,b,c]=t.dataset.p.split(',');g('da').value=a;g('db').value=b;g('dc').value=c;draw()});
};

/* Ch 5: AP as a staircase of bars */
LABS[5]=box=>{
 box.innerHTML=LB.shell('<svg id="ag" viewBox="0 0 320 260" role="img" aria-label="Bars showing the terms of an arithmetic progression"></svg>',
  LB.sl('aa','First term a',-10,20,2)+LB.sl('ad','Common difference d',-5,5,3)+LB.sl('an','Number of terms n',2,15,8),
  '<div><div class="note">Your AP</div><div id="al" style="font-family:Poppins;font-weight:600;font-size:18px;overflow-wrap:anywhere"></div></div><div id="ar" class="read"></div><div class="card" style="padding:14px"><b>Notice:</b> <span id="obs5"></span></div>');
 const g=LB.g,f=LB.f;
 const draw=()=>{const a=+g('aa').value,d=+g('ad').value,n=+g('an').value;g('aav').textContent=a;g('adv').textContent=d;g('anv').textContent=n;
  const t=Array.from({length:n},(_,i)=>a+i*d),mx=Math.max(1,...t.map(Math.abs)),hasNeg=t.some(x=>x<0),hasPos=t.some(x=>x>0);
  const top=20,bot=240,zero=hasNeg&&hasPos?top+(bot-top)*Math.max(...t,0)/(Math.max(...t,0)-Math.min(...t,0)):hasNeg?top:bot,sc=(bot-top)/((hasNeg&&hasPos)?(Math.max(...t)-Math.min(...t)):mx);
  const W=300/n,bw=Math.max(6,W*.7);let s=`<line x1="10" y1="${zero}" x2="310" y2="${zero}" stroke="var(--mute)" stroke-width="1.5"/>`;
  t.forEach((v,i)=>{const h=Math.abs(v)*sc,x=10+i*W+(W-bw)/2,y=v>=0?zero-h:zero,last=i===n-1;
   s+=`<rect x="${x}" y="${y}" width="${bw}" height="${Math.max(1,h)}" rx="3" fill="${last?'var(--opp)':'var(--adj)'}" opacity="${last?1:.75}"/>`;
   if(n<=12)s+=`<text x="${x+bw/2}" y="${v>=0?y-5:y+h+13}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">${v}</text>`});
  g('ag').innerHTML=s;
  const an=a+(n-1)*d,S=n*(2*a+(n-1)*d)/2;
  g('al').textContent=t.slice(0,Math.min(n,8)).join(', ')+(n>8?', …, '+an:'');
  g('ar').innerHTML=LB.r('aₙ',`<span class="note">a + (n − 1)d = ${a} + ${n-1} × ${f(d)}</span>`,'<span class="o">'+an+'</span>')+LB.r('Sₙ',`<span class="note">n/2 (a + l) = ${n}/2 × (${a} + ${an})</span>`,f(S));
  g('obs5').textContent=d===0?'With d = 0 every bar is the same height: still an AP.':d<0?'A negative d makes the staircase go down. Terms can become negative.':'Each bar is exactly d taller than the one before it. The first and last bars together make the same total as the second and second-last: that is why Sₙ = n/2 (a + l).'};
 LB.wire(['aa','ad','an'],draw);
};

/* Ch 6: Basic Proportionality Theorem */
LABS[6]=box=>{
 box.innerHTML=LB.shell('<svg id="bg" viewBox="0 0 320 260" role="img" aria-label="Triangle ABC with a line DE parallel to BC"></svg>',
  LB.sl('bt','Move DE (from A to BC)',10,90,40)+LB.sl('bx','Move corner A left or right',40,280,110)+LB.sl('by','Move corner A up or down',20,150,30),
  '<div id="br" class="read"></div><div class="card" style="padding:14px"><b>Notice:</b> <span id="obs6"></span></div>');
 const g=LB.g,f=LB.f;
 const draw=()=>{const t=+g('bt').value/100,A=[+g('bx').value,+g('by').value],B=[30,225],C=[290,225];
  const D=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],E=[A[0]+(C[0]-A[0])*t,A[1]+(C[1]-A[1])*t],dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])/20;
  g('btv').textContent=Math.round(t*100)+'%';g('bxv').textContent='';g('byv').textContent='';
  const L=(p,q,c,w)=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const lab=(p,s,dx,dy)=>`<text x="${p[0]+dx}" y="${p[1]+dy}" font-family="Poppins" font-weight="600" font-size="15" fill="var(--ink)" text-anchor="middle">${s}</text>`;
  g('bg').innerHTML=`<polygon points="${A} ${B} ${C}" fill="var(--paper)"/>`+L(A,D,'var(--adj)',5)+L(D,B,'var(--adj)',2.5)+L(A,E,'var(--opp)',5)+L(E,C,'var(--opp)',2.5)+L(B,C,'var(--ink)',3)+
   `<line x1="${D[0]-30}" y1="${D[1]}" x2="${E[0]+30}" y2="${E[1]}" stroke="var(--gold)" stroke-width="3" stroke-dasharray="6 4"/>`+
   [D,E].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="var(--gold)"/>`).join('')+lab(A,'A',0,-10)+lab(B,'B',-12,16)+lab(C,'C',12,16)+lab(D,'D',-16,-8)+lab(E,'E',16,-8)+
   `<text x="160" y="250" text-anchor="middle" font-size="12" fill="var(--mute)">DE ∥ BC</text>`;
  const AD=dist(A,D),DB=dist(D,B),AE=dist(A,E),EC=dist(E,C);
  g('br').innerHTML=LB.r('<span class="a">AD/DB</span>',`<span class="note">${f(AD,1)} ÷ ${f(DB,1)}</span>`,f(AD/DB))+LB.r('<span class="o">AE/EC</span>',`<span class="note">${f(AE,1)} ÷ ${f(EC,1)}</span>`,f(AE/EC))+LB.r('DE/BC',`<span class="note">= AD/AB</span>`,f(dist(D,E)/dist(B,C)));
  g('obs6').textContent=Math.abs(t-.5)<.03?'D and E are mid-points now, so both ratios are 1 and DE is exactly half of BC.':'The two ratios stay equal for every position and every triangle shape. Also, △ADE ~ △ABC, so DE/BC equals AD/AB.'};
 LB.wire(['bt','bx','by'],draw);
};

/* Ch 7: distance and section formula on a tappable grid */
LABS[7]=box=>{const P={A:[-3,-2],B:[5,4]};let pick='A';
 box.innerHTML=LB.shell('<svg id="cg" viewBox="0 0 300 300" role="img" aria-label="Coordinate grid with points A and B" style="touch-action:manipulation;cursor:crosshair"></svg>',
  LB.seg('csel',['Tap to place A','Tap to place B'])+LB.sl('cm','m',1,5,1)+LB.sl('cn','n',1,5,1),
  '<div id="cr" class="read"></div><div class="card" style="padding:14px"><b>Notice:</b> <span id="obs7"></span></div>');
 const g=LB.g,f=LB.f,X0=150,Y0=150,U=18,sx=x=>X0+x*U,sy=y=>Y0-y*U;
 const draw=()=>{const [x1,y1]=P.A,[x2,y2]=P.B,m=+g('cm').value,n=+g('cn').value;g('cmv').textContent=m;g('cnv').textContent=n;
  const px=(m*x2+n*x1)/(m+n),py=(m*y2+n*y1)/(m+n),d=Math.hypot(x2-x1,y2-y1);
  let s=LB.grid(300,300,X0,Y0,U,-8,8,-8,8);
  s+=`<path d="M${sx(x1)} ${sy(y1)} H${sx(x2)} V${sy(y2)}" fill="none" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  s+=`<line x1="${sx(x1)}" y1="${sy(y1)}" x2="${sx(x2)}" y2="${sy(y2)}" stroke="var(--ink)" stroke-width="3"/>`;
  s+=`<text x="${(sx(x1)+sx(x2))/2}" y="${sy(y1)+(y2>=y1?16:-6)}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--mute)" paint-order="stroke" stroke="var(--bg)" stroke-width="3">Δx = ${x2-x1}</text>`;
  s+=`<text x="${sx(x2)+(x2>=x1?6:-6)}" y="${(sy(y1)+sy(y2))/2}" text-anchor="${x2>=x1?'start':'end'}" font-size="12" font-weight="600" fill="var(--mute)" paint-order="stroke" stroke="var(--bg)" stroke-width="3">Δy = ${y2-y1}</text>`;
  const dot=(x,y,c,l)=>`<circle cx="${sx(x)}" cy="${sy(y)}" r="7" fill="${c}" stroke="var(--bg)" stroke-width="2"/><text x="${sx(x)+9}" y="${sy(y)-9}" font-family="Poppins" font-weight="700" font-size="14" fill="${c}" paint-order="stroke" stroke="var(--bg)" stroke-width="3">${l}</text>`;
  s+=dot(x1,y1,'var(--adj)','A')+dot(x2,y2,'var(--opp)','B')+`<circle cx="${sx(px)}" cy="${sy(py)}" r="6" fill="var(--gold)" stroke="var(--bg)" stroke-width="2"/><text x="${sx(px)-9}" y="${sy(py)+18}" font-family="Poppins" font-weight="700" font-size="14" fill="var(--gold)" text-anchor="end" paint-order="stroke" stroke="var(--bg)" stroke-width="3">P</text>`;
  g('cg').innerHTML=s;
  g('cr').innerHTML=LB.r('<span class="a">A</span>','',`(${x1}, ${y1})`)+LB.r('<span class="o">B</span>','',`(${x2}, ${y2})`)+
   LB.r('AB',`<span class="note">√(${x2-x1}² + ${y2-y1}²) = √${(x2-x1)**2+(y2-y1)**2}</span>`,f(d))+
   LB.r('<span class="g">P</span>',`<span class="note">divides AB in ${m} : ${n}</span>`,`(${f(px)}, ${f(py)})`);
  g('obs7').textContent=m===n?'With m = n, P is the mid-point: just the average of the coordinates.':m>n?'m is bigger than n, so P is closer to B.':'n is bigger than m, so P is closer to A.'};
 g('cg').addEventListener('click',e=>{const r=g('cg').getBoundingClientRect(),x=Math.round(((e.clientX-r.left)/r.width*300-X0)/U),y=Math.round((Y0-(e.clientY-r.top)/r.height*300)/U);
  P[pick]=[Math.max(-8,Math.min(8,x)),Math.max(-8,Math.min(8,y))];draw()});
 LB.segw('csel',i=>{pick=i?'B':'A'});LB.wire(['cm','cn'],draw);
};

/* Ch 9: height of a tower from an angle of elevation */
LABS[9]=box=>{
 box.innerHTML=LB.shell('<svg id="tw" viewBox="0 0 340 260" role="img" aria-label="Observer looking up at a tower"></svg>',
  LB.sl('te','Angle of elevation θ',10,75,30)+'<div class="row" id="pre9"><button data-a="30">30°</button><button data-a="45">45°</button><button data-a="60">60°</button></div>'+LB.sl('td','Distance from tower d (m)',10,60,30)+LB.sl('th','Eye height (m)',0,2,0,0.1),
  '<div><div class="note">Height of the tower</div><div class="big" id="tH"></div></div><div id="tr" class="read"></div><div class="card" style="padding:14px"><b>Notice:</b> <span id="obs9"></span></div>');
 const g=LB.g,f=LB.f,RAD=Math.PI/180;
 const draw=()=>{const t=+g('te').value,d=+g('td').value,e=+g('th').value,tn=Math.tan(t*RAD),h=d*tn+e;
  g('tev').textContent=t+'°';g('tdv').textContent=d+' m';g('thv').textContent=f(e,1)+' m';
  const S=Math.min(250/d,200/h),gy=235,tx=300,ox=tx-d*S,ey=gy-e*S,ty=gy-h*S;
  g('tw').innerHTML=`<rect x="0" y="${gy}" width="340" height="25" fill="var(--paper)"/><line x1="0" y1="${gy}" x2="340" y2="${gy}" stroke="var(--mute)" stroke-width="2"/>
   <rect x="${tx}" y="${ty}" width="18" height="${gy-ty}" fill="var(--opp)" opacity=".85" rx="2"/>
   <line x1="${ox}" y1="${ey}" x2="${tx+9}" y2="${ey}" stroke="var(--adj)" stroke-width="3"/>
   <line x1="${ox}" y1="${ey}" x2="${tx+9}" y2="${ty}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 4"/>
   <path d="M${ox+30} ${ey} A30 30 0 0 0 ${ox+30*Math.cos(Math.atan2(ey-ty,tx+9-ox))} ${ey-30*Math.sin(Math.atan2(ey-ty,tx+9-ox))}" fill="none" stroke="var(--gold)" stroke-width="2.5"/>
   <text x="${ox+36}" y="${ey-8}" font-size="13" font-weight="700" fill="var(--gold)">θ</text>
   <circle cx="${ox}" cy="${ey-4}" r="5" fill="var(--ink)"/><line x1="${ox}" y1="${ey}" x2="${ox}" y2="${gy}" stroke="var(--ink)" stroke-width="3"/>
   <text x="${(ox+tx)/2}" y="${ey+16}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--adj)" paint-order="stroke" stroke="var(--bg)" stroke-width="3">d = ${d} m</text>
   <text x="${tx-6}" y="${(ty+gy)/2}" text-anchor="end" font-size="12" font-weight="600" fill="var(--opp)" paint-order="stroke" stroke="var(--bg)" stroke-width="3">h = ${f(h,1)} m</text>`;
  g('tH').textContent=f(h,2)+' m';
  g('tr').innerHTML=LB.r('tan θ',`<span class="note">tan ${t}°</span>`,f(tn,3))+LB.r('d × tan θ',`<span class="note">${d} × ${f(tn,3)}</span>`,f(d*tn,2)+' m')+(e?LB.r('+ eye height','',f(e,1)+' m'):'');
  g('obs9').textContent=t===45?'At 45° the tower is exactly as tall (above your eyes) as your distance from it, because tan 45° = 1.':t===60?'At 60°, h = d × √3, so the tower is about 1.73 times your distance.':t===30?'At 30°, h = d/√3: the tower is only about 0.58 times your distance.':'Walk closer (smaller d) and the angle you need gets bigger for the same tower.'};
 LB.wire(['te','td','th'],draw);
 g('pre9').addEventListener('click',e=>{const b=e.target.closest('button');if(b){g('te').value=b.dataset.a;draw()}});
};

/* Ch 10: two tangents from an external point */
LABS[10]=box=>{
 box.innerHTML=LB.shell('<svg id="tg" viewBox="0 0 320 280" role="img" aria-label="Circle with two tangents from an external point P"></svg>',
  LB.sl('tr0','Radius r',1.5,4,2.5,0.5)+LB.sl('td0','Distance OP',2.5,6.5,5,0.5)+LB.sl('ta0','Direction of P',0,360,20),
  '<div id="tgr" class="read"></div><div class="card" style="padding:14px"><b>Notice:</b> <span id="obs10"></span></div>');
 const g=LB.g,f=LB.f,RAD=Math.PI/180,U=20,O=[160,140];
 const draw=()=>{let r=+g('tr0').value,d=+g('td0').value;if(d<=r+0.2){d=r+0.5;g('td0').value=d}const a=+g('ta0').value*RAD;
  g('tr0v').textContent=f(r,1)+' cm';g('td0v').textContent=f(d,1)+' cm';g('ta0v').textContent='';
  const P=[O[0]+d*U*Math.cos(a),O[1]-d*U*Math.sin(a)],b=Math.acos(r/d),A=[O[0]+r*U*Math.cos(a+b),O[1]-r*U*Math.sin(a+b)],B=[O[0]+r*U*Math.cos(a-b),O[1]-r*U*Math.sin(a-b)];
  const t=Math.sqrt(d*d-r*r),aob=2*b/RAD,apb=180-aob;
  const L=(p,q,c,w,da='')=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${w}" ${da?`stroke-dasharray="${da}"`:''} stroke-linecap="round"/>`;
  const sq=(Q,toO,toP)=>{const u=[(toO[0]-Q[0]),(toO[1]-Q[1])],lu=Math.hypot(...u),v=[(toP[0]-Q[0]),(toP[1]-Q[1])],lv=Math.hypot(...v),k=9;const p1=[Q[0]+u[0]/lu*k,Q[1]+u[1]/lu*k],p2=[p1[0]+v[0]/lv*k,p1[1]+v[1]/lv*k],p3=[Q[0]+v[0]/lv*k,Q[1]+v[1]/lv*k];return `<path d="M${p1} L${p2} L${p3}" fill="none" stroke="var(--ink)" stroke-width="1.3"/>`};
  const lab=(p,s,c,dx=0,dy=0)=>`<text x="${p[0]+dx}" y="${p[1]+dy}" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="14" fill="${c}" paint-order="stroke" stroke="var(--bg)" stroke-width="3">${s}</text>`;
  const out=(p,k)=>[p[0]+(p[0]-O[0])/Math.hypot(p[0]-O[0],p[1]-O[1])*k,p[1]+(p[1]-O[1])/Math.hypot(p[0]-O[0],p[1]-O[1])*k+5];
  g('tg').innerHTML=`<circle cx="${O[0]}" cy="${O[1]}" r="${r*U}" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5"/>`+L(O,A,'var(--mute)',2,'4 3')+L(O,B,'var(--mute)',2,'4 3')+L(O,P,'var(--gold)',2,'6 4')+L(P,A,'var(--adj)',4)+L(P,B,'var(--opp)',4)+sq(A,O,P)+sq(B,O,P)+
   [O,A,B,P].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--ink)"/>`).join('')+lab(O,'O','var(--ink)',-10,-6)+lab(out(A,16),'A','var(--adj)')+lab(out(B,16),'B','var(--opp)')+lab(out(P,14),'P','var(--ink)');
  g('tgr').innerHTML=LB.r('<span class="a">PA</span>',`<span class="note">√(OP² − r²) = √(${f(d*d)} − ${f(r*r)})</span>`,f(t)+' cm')+LB.r('<span class="o">PB</span>','<span class="note">same length</span>',f(t)+' cm')+LB.r('∠APB + ∠AOB',`<span class="note">${f(apb,1)}° + ${f(aob,1)}°</span>`,'180°');
  g('obs10').textContent=d<r+1?'P is very close to the circle, so the tangents are short and the angle at P is wide.':'The small squares show radius ⊥ tangent. That right angle is why PA = √(OP² − r²), and why the two tangents always come out equal.'};
 LB.wire(['tr0','td0','ta0'],draw);
};

/* Ch 11: sector, arc and segment */
LABS[11]=box=>{let mode=0;
 box.innerHTML=LB.shell('<svg id="sg" viewBox="0 0 300 280" role="img" aria-label="Circle with a shaded sector"></svg>',
  LB.sl('sr','Radius r (cm)',3,21,14)+LB.sl('sa','Angle θ',10,350,90,5)+'<div class="row" id="pre11"><button data-a="60">60°</button><button data-a="90">90°</button><button data-a="120">120°</button></div>'+LB.seg('sm',['Show sector','Show segment']),
  '<div id="sgr" class="read"></div><div class="card" style="padding:14px"><b>Notice:</b> <span id="obs11"></span></div>');
 const g=LB.g,f=LB.f,RAD=Math.PI/180,C=[150,140],R=110;
 const draw=()=>{const r=+g('sr').value,t=+g('sa').value;g('srv').textContent=r+' cm';g('sav').textContent=t+'°';
  const a0=-90*RAD,a1=(t-90)*RAD,P=a=>[C[0]+R*Math.cos(a),C[1]+R*Math.sin(a)],A=P(a0),B=P(a1),big=t>180?1:0;
  const sector=`M${C} L${A} A${R} ${R} 0 ${big} 1 ${B} Z`,seg=`M${A} A${R} ${R} 0 ${big} 1 ${B} Z`;
  g('sg').innerHTML=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>`+
   (mode?`<path d="${sector}" fill="var(--adj)" opacity=".15"/><path d="${seg}" fill="var(--opp)" opacity=".75"/><line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="var(--ink)" stroke-width="2"/>`:`<path d="${sector}" fill="var(--adj)" opacity=".7"/>`)+
   `<path d="M${A} A${R} ${R} 0 ${big} 1 ${B}" fill="none" stroke="var(--gold)" stroke-width="5" stroke-linecap="round"/><line x1="${C[0]}" y1="${C[1]}" x2="${A[0]}" y2="${A[1]}" stroke="var(--ink)" stroke-width="2"/><line x1="${C[0]}" y1="${C[1]}" x2="${B[0]}" y2="${B[1]}" stroke="var(--ink)" stroke-width="2"/>
   <circle cx="${C[0]}" cy="${C[1]}" r="4" fill="var(--ink)"/><text x="${C[0]-12}" y="${C[1]+16}" font-family="Poppins" font-weight="700" font-size="13" fill="var(--ink)">O</text>`;
  const pi=22/7,sec=t/360*pi*r*r,arc=t/360*2*pi*r,tri=0.5*r*r*Math.sin(t*RAD),segA=sec-tri;
  g('sgr').innerHTML=LB.r('Arc length','<span class="note">θ/360 × 2πr</span>','<span class="g">'+f(arc)+' cm</span>')+LB.r('Sector','<span class="note">θ/360 × πr²</span>','<span class="a">'+f(sec)+' cm²</span>')+LB.r('△OAB','<span class="note">½ r² sin θ</span>',f(tri)+' cm²')+LB.r('Segment','<span class="note">sector − triangle</span>','<span class="o">'+f(segA)+' cm²</span>')+'<div class="note">Using π = 22/7.</div>';
  g('obs11').textContent=t===90?'90° is a quadrant: exactly 1/4 of the circle. The triangle is half of r × r.':t===60?'At 60° the triangle OAB is equilateral, so its area is √3/4 × r².':t>180?'This is a major sector: more than half the circle. For angles above 180°, ½ r² sin θ is negative, so the segment is the sector plus the triangle.':'The sector is θ/360 of the whole circle. Double θ and both the sector area and arc length double.'};
 LB.wire(['sr','sa'],draw);LB.segw('sm',i=>{mode=i;draw()});
 g('pre11').addEventListener('click',e=>{const b=e.target.closest('button');if(b){g('sa').value=b.dataset.a;draw()}});
};

/* Ch 12: combined solids (side view) */
LABS[12]=box=>{let m=0;
 box.innerHTML=LB.shell('<svg id="so" viewBox="0 0 300 300" role="img" aria-label="Side view of a combined solid"></svg>',
  LB.seg('sk',['Capsule','Toy (cone + hemisphere)','Tent (cylinder + cone)'])+LB.sl('soR','Radius r',1,7,3.5,0.5)+LB.sl('soH','Height h (cylinder or cone)',1,15,8,0.5),
  '<div id="sor" class="read"></div><div class="card" style="padding:14px"><b>Notice:</b> <span id="obs12"></span></div>');
 const g=LB.g,f=LB.f,pi=22/7;
 const draw=()=>{const r=+g('soR').value,h=+g('soH').value;g('soRv').textContent=f(r,1)+' cm';g('soHv').textContent=f(h,1)+' cm';
  const tot=m===0?h+2*r:m===1?h+r:h+r*1.2,S=Math.min(240/tot,110/r),cx=150,R=r*S,H=h*S;let s='',rows='',sa=0,vol=0,note='';
  const cyl=(y,hh)=>`<rect x="${cx-R}" y="${y}" width="${2*R}" height="${hh}" fill="var(--adj)" opacity=".55"/>`;
  const hemi=(y,down)=>`<path d="M${cx-R} ${y} A${R} ${R} 0 0 ${down?0:1} ${cx+R} ${y} Z" fill="var(--opp)" opacity=".6"/>`;
  const cone=(y,hh,up)=>`<path d="M${cx-R} ${y} L${cx} ${y+(up?-hh:hh)} L${cx+R} ${y} Z" fill="var(--gold)" opacity=".65"/>`;
  const join=y=>`<line x1="${cx-R}" y1="${y}" x2="${cx+R}" y2="${y}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 4"/>`;
  if(m===0){const y0=150-H/2;s=hemi(y0,false)+cyl(y0,H)+hemi(y0+H,true)+join(y0)+join(y0+H);
   const c=2*pi*r*h,sp=4*pi*r*r;sa=c+sp;vol=pi*r*r*h+4/3*pi*r**3;
   rows=LB.r('Cylinder CSA','<span class="note">2πrh</span>',f(c))+LB.r('2 hemispheres','<span class="note">4πr²</span>',f(sp));note='The two dashed circles are hidden inside, so they are not counted. The two hemisphere ends together make one sphere.'}
  else if(m===1){const l=Math.hypot(r,h),y0=150+(H-R)/2;s=cone(y0,H,true)+hemi(y0,true)+join(y0);
   const c=pi*r*l,hs=2*pi*r*r;sa=c+hs;vol=pi*r*r*h/3+2/3*pi*r**3;
   rows=LB.r('Cone CSA',`<span class="note">πrl, l = ${f(l)}</span>`,f(c))+LB.r('Hemisphere CSA','<span class="note">2πr²</span>',f(hs));note='The circle where the cone sits on the hemisphere (dashed) is hidden, so only the two curved surfaces count.'}
  else{const ch=r*1.2,C=ch*S,y0=150+(H-C)/2;s=cyl(y0-H+C,H)+cone(y0-H+C,C,true)+join(y0-H+C)+`<line x1="${cx-R}" y1="${y0+C}" x2="${cx+R}" y2="${y0+C}" stroke="var(--mute)" stroke-width="2"/>`;
   const l=Math.hypot(r,ch),c=2*pi*r*h,k=pi*r*l;sa=c+k;vol=pi*r*r*h+pi*r*r*ch/3;
   rows=LB.r('Cylinder CSA','<span class="note">2πrh</span>',f(c))+LB.r('Cone CSA',`<span class="note">πrl, cone height ${f(ch,1)}</span>`,f(k));note='A tent has no floor, so the base circle is not counted, and the joint between cylinder and cone is hidden.'}
  g('so').innerHTML=s;g('sor').innerHTML=rows+LB.r('Surface area','<span class="note">outside surfaces only</span>','<span class="a">'+f(sa)+' cm²</span>')+LB.r('Volume','<span class="note">parts added</span>','<span class="o">'+f(vol)+' cm³</span>')+'<div class="note">Using π = 22/7.</div>';
  g('obs12').textContent=note};
 LB.wire(['soR','soH'],draw);LB.segw('sk',i=>{m=i;draw()});
};

/* Ch 13: histogram with live mean, median and mode */
LABS[13]=box=>{const C=[[0,10],[10,20],[20,30],[30,40],[40,50]];
 box.innerHTML=LB.shell('<svg id="hg" viewBox="0 0 320 250" role="img" aria-label="Histogram with mean, median and mode marked"></svg>',
  C.map((c,i)=>LB.sl('hf'+i,`Frequency of ${c[0]}–${c[1]}`,0,20,[5,8,15,16,6][i])).join(''),
  '<div id="hr" class="read"></div><div class="card" style="padding:14px"><b>Notice:</b> <span id="obs13"></span></div>');
 const g=LB.g,f=LB.f;
 const draw=()=>{const F=C.map((_,i)=>+g('hf'+i).value);F.forEach((v,i)=>g('hf'+i+'v').textContent=v);const n=F.reduce((a,b)=>a+b,0);
  const X0=30,W=260,sx=x=>X0+x/50*W,mx=Math.max(1,...F),sy=v=>210-v/mx*170;let s='';
  C.forEach((c,i)=>{s+=`<rect x="${sx(c[0])+1}" y="${sy(F[i])}" width="${W/5-2}" height="${210-sy(F[i])}" fill="var(--paper)" stroke="var(--line)"/><text x="${sx(c[0]+5)}" y="${sy(F[i])-5}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink)">${F[i]}</text><text x="${sx(c[0])}" y="228" text-anchor="middle" font-size="11" fill="var(--mute)">${c[0]}</text>`});
  s+=`<text x="${sx(50)}" y="228" text-anchor="middle" font-size="11" fill="var(--mute)">50</text><line x1="${X0}" y1="210" x2="${X0+W}" y2="210" stroke="var(--mute)" stroke-width="1.5"/>`;
  if(!n){g('hg').innerHTML=s;g('hr').innerHTML='<p class="note">Give at least one class a frequency.</p>';return}
  const mean=C.reduce((a,c,i)=>a+F[i]*(c[0]+5),0)/n;
  let cf=0,mi=0;for(let i=0;i<5;i++){if(cf+F[i]>=n/2){mi=i;break}cf+=F[i]}const med=C[mi][0]+(n/2-cf)/(F[mi]||1)*10;
  const k=F.indexOf(Math.max(...F)),f1=F[k],f0=k?F[k-1]:0,f2=k<4?F[k+1]:0,den=2*f1-f0-f2,mode=C[k][0]+(den?(f1-f0)/den:0.5)*10;
  const mk=(x,c,l,y)=>`<line x1="${sx(x)}" y1="30" x2="${sx(x)}" y2="210" stroke="${c}" stroke-width="3"/><text x="${sx(x)}" y="${y}" text-anchor="middle" font-size="12" font-weight="700" fill="${c}" paint-order="stroke" stroke="var(--bg)" stroke-width="3">${l}</text>`;
  s+=mk(mean,'var(--adj)','mean',16)+mk(med,'var(--opp)','median',30)+mk(mode,'var(--gold)','mode',44);
  g('hg').innerHTML=s;
  g('hr').innerHTML=LB.r('<span class="a">Mean</span>','<span class="note">Σfx / Σf</span>',f(mean))+LB.r('<span class="o">Median</span>',`<span class="note">n/2 = ${f(n/2)}, class ${C[mi][0]}–${C[mi][1]}</span>`,f(med))+LB.r('<span class="g">Mode</span>',`<span class="note">modal class ${C[k][0]}–${C[k][1]}</span>`,f(mode));
  g('obs13').textContent=Math.abs(mean-mode)<1.5?'Mean, median and mode are close together: the data is fairly balanced.':mode>mean?'The tallest bars are on the right, so the mode is pulled right; the mean is dragged left by the small values.':'The tallest bars are on the left, so the mode sits left; a few large values pull the mean to the right.'};
 LB.wire(C.map((_,i)=>'hf'+i),draw);
};

/* Ch 14: simulate coins and dice, compare with theory */
LABS[14]=box=>{const EX=[{n:'One coin',k:['H','T'],p:[1/2,1/2],r:()=>Math.random()<.5?0:1},{n:'One die',k:['1','2','3','4','5','6'],p:Array(6).fill(1/6),r:()=>Math.floor(Math.random()*6)},
 {n:'Sum of two dice',k:['2','3','4','5','6','7','8','9','10','11','12'],p:[1,2,3,4,5,6,5,4,3,2,1].map(x=>x/36),r:()=>Math.floor(Math.random()*6)+Math.floor(Math.random()*6)}];let e=0,cnt=[0,0],N=0;
 box.innerHTML=LB.shell('<svg id="pb" viewBox="0 0 320 240" role="img" aria-label="Bar chart of results compared with probability"></svg>',
  LB.seg('pe',EX.map(x=>x.n))+'<div class="row"><button id="p1" class="dark">Roll 1</button><button id="p10">Roll 10</button><button id="p100">Roll 100</button><button id="p0">Reset</button></div>',
  '<div><div class="note">Number of trials</div><div class="big" id="pN">0</div></div><div id="pr" class="read"></div><div class="card" style="padding:14px"><b>Notice:</b> <span id="obs14"></span></div>');
 const g=LB.g,f=LB.f;
 const draw=()=>{const X=EX[e],k=X.k.length,W=280/k,bw=W*.7;let s='<line x1="20" y1="200" x2="300" y2="200" stroke="var(--mute)" stroke-width="1.5"/>';const mx=Math.max(...X.p)*1.6;
  X.k.forEach((lab,i)=>{const x=20+i*W+(W-bw)/2,ex=N?cnt[i]/N:0,h=Math.min(ex,mx)/mx*170,th=X.p[i]/mx*170;
   s+=`<rect x="${x}" y="${200-h}" width="${bw}" height="${h}" fill="var(--adj)" opacity=".75" rx="2"/><line x1="${x-2}" y1="${200-th}" x2="${x+bw+2}" y2="${200-th}" stroke="var(--opp)" stroke-width="3"/><text x="${x+bw/2}" y="218" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink)">${lab}</text>`});
  g('pb').innerHTML=s;g('pN').textContent=N;
  const show=e===2?[5]:[0];g('pr').innerHTML=show.map(i=>LB.r(`P(${X.k[i]})`,`<span class="note">result so far ${N?cnt[i]+'/'+N:'–'}</span>`,`${N?f(cnt[i]/N,3):'–'} <span class="note">vs ${f(X.p[i],3)}</span>`)).join('');
  g('obs14').textContent=N<30?'Roll more. With only a few trials, the results can be far from the theory.':N<300?'Getting closer. Keep rolling and the blue bars line up with the red marks.':e===2?'7 is the most likely sum (6 ways out of 36); 2 and 12 are the rarest (1 way each). The sums are not equally likely.':'With many trials, the experimental probability settles near the theoretical one.'};
 const roll=n=>{for(let i=0;i<n;i++)cnt[EX[e].r()]++;N+=n;draw()};
 g('p1').onclick=()=>roll(1);g('p10').onclick=()=>roll(10);g('p100').onclick=()=>roll(100);g('p0').onclick=()=>{cnt=Array(EX[e].k.length).fill(0);N=0;draw()};
 LB.segw('pe',i=>{e=i;cnt=Array(EX[e].k.length).fill(0);N=0;draw()});draw();
};
