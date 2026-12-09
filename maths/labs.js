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
