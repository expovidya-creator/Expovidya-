/* Mirror World: the 8 topics.
   Each topic has rules (what a student may believe), tests (experiments) and run(b,i), which works out what
   happens in test i if the world really followed the chosen beliefs b (one option number per rule).
   `a` is the option that matches the textbook. Test 0 is always the "quick look" that many wrong ideas pass.
   To add a topic: copy one block, then open mirror-world.html?check to see that every wrong idea can be caught. */
{
const W=340,H=190,r=n=>Math.round(n*10)/10;
const tx=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const box=s=>`<svg viewBox="0 0 ${W} ${H}" role="img" aria-hidden="true">${s}</svg>`;

/* ---------- electricity ---------- */
const flow=(d,I)=>`<path d="${d}" class="wire"/>`+(I>0?`<path d="${d}" class="chg" style="animation-duration:${r(.75/I)}s"/>`:'');
const bulb=(x,y,I)=>{const b=Math.min(1,I*I);return `<circle cx="${x}" cy="${y}" r="29" class="glow" opacity="${r(b*.55)}"/><circle cx="${x}" cy="${y}" r="16" class="glass"/><circle cx="${x}" cy="${y}" r="16" class="lit" opacity="${b>0?Math.max(.14,b):0}"/><path d="M${x-9} ${y+5}l5-10 4 8 4-8 5 10" class="fil"/>`};
const cell=`<path d="M156 160h28" class="gap"/><path d="M162 146v28" class="plate"/><path d="M178 152v16" class="plate thick"/>`+tx(150,184,'+','sm')+tx(190,184,'−','sm');
const amm=(x,y,I)=>`<circle cx="${x}" cy="${y}" r="17" class="meter"/>`+tx(x,y+4,r(I*100)/100+' A','mt');
const bright=I=>I>=.95?'full brightness':I>=.45?'dim':I>0?'very dim':'dark';

/* ---------- plant ---------- */
const plant=s=>{const top=s.cut?74:44,ex=170+s.bend*62,ey=top+Math.abs(s.bend)*12,P=t=>[(1-t)*(1-t)*170+2*t*(1-t)*170+t*t*ex,(1-t)*(1-t)*150+2*t*(1-t)*92+t*t*ey];
 let o='';if(s.light)o+=`<path d="M40 44L150 34V120Z" class="beam"/><circle cx="34" cy="50" r="15" class="lamp"/><path d="M20 38l-8-8M34 30V18M50 38l6-6" class="ray"/>`;else o+=tx(38,30,'dark room','sm');
 o+=`<path d="M170 150Q170 92 ${r(ex)} ${r(ey)}" class="stem"/>`;
 const L=P(.42);o+=`<path d="M${r(L[0])} ${r(L[1])}q-26-20-40-4q18 14 40 4zM${r(L[0])} ${r(L[1])}q26-24 40-8q-18 16-40 8z" class="leaf"/>`;
 if(!s.cut)o+=`<path d="M${r(ex-8)} ${r(ey+3)}q8-24 16 0z" class="leaf"/>`;else o+=`<path d="M${r(ex-9)} ${r(ey)}h18" class="cutl"/>`;
 if(s.paste)o+=`<circle cx="${r(ex-9)}" cy="${r(ey-2)}" r="7" class="aux"/>`+tx(ex-20,ey-10,'auxin paste','sm','end');
 if(s.show)[[s.aL,-1],[s.aR,1]].forEach(([n,d])=>{for(let i=0;i<n;i++){const p=P(.5+.5*i/8);o+=`<circle cx="${r(p[0]+d*13)}" cy="${r(p[1])}" r="3.4" class="aux"/>`}});
 return box(o+`<path d="M128 150h84l-9 34h-66z" class="pot"/><path d="M124 144h92v11h-92z" class="pot2"/>`)};

/* ---------- lens ---------- */
const candle=(x,h,up,o=1)=>{const d=up?-1:1,b=95;return `<g opacity="${o}"><path d="M${x} ${b}v${d*h*.62}" class="wax" style="stroke-width:${Math.max(4,h*.36)}"/><path d="M${x} ${b+d*h}q${h*.16} ${-d*h*.24} 0 ${-d*h*.36}q${-h*.16} ${d*h*.12} 0 ${d*h*.36}z" class="flame"/></g>`};
const lens=s=>{const X=3.5,L=170,ox=L-s.u*X,h=30;let o=`<path d="M8 95H332" class="axis"/>`;
 [[-20,'2F'],[-10,'F'],[10,'F'],[20,'2F']].forEach(([d,n])=>{o+=`<circle cx="${L+d*X}" cy="95" r="2.5" class="dot"/>`+tx(L+d*X,d<0?110:88,n,'sm')});
 if(s.img){const ix=L+s.v*X,ih=h*s.m;o+=`<path d="M${ix} ${95-Math.max(38,ih*.3)}V${95+Math.max(40,ih+7)}" class="screen"/>`;
  if(!s.cov)o+=`<path d="M${ox} ${95-h}H${L}L${ix} ${95+ih}" class="lray"/>`;else o+=`<path d="M${ox} ${95-h}L${L} ${95+24}L${ix} ${95+ih}" class="lray"/>`;
  o+=`<path d="M${ox} ${95-h}L${ix} ${95+ih}" class="lray" ${s.cov?'opacity=".35"':''}/>`;
  o+=s.half?`<clipPath id="hc${s.k}"><path d="M0 95H340V${95+ih*.5}H0z"/></clipPath><g clip-path="url(#hc${s.k})">${candle(ix-7,ih,0)}</g>`:candle(ix-7,ih,0,s.dim?.5:1)}
 else o+=`<path d="M306 50V145" class="screen"/>`+tx(306,42,'blank screen','sm');
 o+=candle(ox,h,1)+`<path d="M${L} 40q13 55 0 110q-13-55 0-110z" class="lens"/>`;
 if(s.cov)o+=`<path d="M160 34h20v60h-20z" class="card"/>`+tx(170,28,'black paper','sm');
 return box(o)};

/* ---------- peas ---------- */
const pea=(x,y,k,s=1)=>{const h=(k==='T'?50:k==='M'?33:17)*s;let o=`<path d="M${x} ${y}v${-h}" class="pst" style="stroke-width:${2.6*s}"/>`;for(let i=1;i<=Math.round(h/s/9);i++)o+=`<ellipse cx="${x+(i%2?5:-5)*s}" cy="${r(y-i*9*s+3)}" rx="${5*s}" ry="${3*s}" class="leaf"/>`;return o+`<circle cx="${x}" cy="${y-h}" r="${3.4*s}" class="pfl"/>`};
const soil=y=>`<path d="M8 ${y}H332" class="soil"/>`;
const FAM=[1,0,2,1,1,0,1,3,0,1];

/* ---------- scales ---------- */
const scale=(x,g,lab,body)=>`<path d="M${x-52} 150h104v26a6 6 0 0 1-6 6h-92a6 6 0 0 1-6-6z" class="sbase"/><path d="M${x-60} 141h120v9h-120z" class="span"/><rect x="${x-32}" y="156" width="64" height="20" rx="4" class="slcd"/>`+tx(x,171,g+' g','lcd')+body+tx(x,18,lab,'md');
const dish=x=>`<path d="M${x-34} 124h68q-4 17-18 17h-32q-14 0-18-17z" class="dish"/>`;
const jar=x=>`<path d="M${x-40} 141V60q0-14 14-14h52q14 0 14 14v81z" class="jar"/><path d="M${x-30} 34h60v12h-60z" class="lid"/>`;
const ribbon=x=>`<path d="M${x-22} 122q8-12 15 0t15 0t14-2" class="rib"/>`,ash=x=>`<path d="M${x-26} 125q26-26 52 0z" class="ash"/>`,stone=x=>`<path d="M${x-24} 125l6-18 18-7 18 8 6 17z" class="stone"/>`;

/* ---------- forest ---------- */
const deer=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5-8q-3-9-11-11M-9-14l-1-8M5-8q3-9 11-11M9-14l1-8" class="ant"/><path d="M-6-4l-9-4 5 8zM6-4l9-4-5 8zM0-9q9 0 8 9l-4 13q-4 4-8 0l-4-13q-1-9 8-9z" class="deer"/><circle cx="-3.6" cy="1" r="1.3"/><circle cx="3.6" cy="1" r="1.3"/><ellipse cy="12" rx="2.6" ry="1.8"/></g>`;
const tiger=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-9" cy="-9" r="5" class="tig"/><circle cx="9" cy="-9" r="5" class="tig"/><circle r="13" class="tig"/><path d="M0-13v6M-5-12l1 5M5-12l-1 5M-13-1h5M-12 4h5M13-1h-5M12 4h-5" class="str"/><circle cx="-4.5" cy="-1.5" r="1.6"/><circle cx="4.5" cy="-1.5" r="1.6"/><path d="M-2.5 4h5l-2.5 3z"/></g>`;
const grass=(n,y,h=16)=>{let o='';for(let i=0;i<n;i++){const x=14+i*312/Math.max(1,n-1);o+=`M${r(x)} ${y}q-1-${h*.6} -4-${h}M${r(x)} ${y}q1-${h*.6} 4-${h*.8}`}return `<path d="${o}" class="gr"/>`+soil(y)};
const rep=(f,n,y,s)=>{let o='';for(let i=0;i<n;i++)o+=f(r(170+(i-(n-1)/2)*Math.min(44,290/n)),y,s);return o};
const lev=(y,w,c,t,v)=>`<rect x="86" y="${y}" width="${Math.max(3,r(w))}" height="26" rx="3" class="${c}"/>`+tx(78,y+18,t,'md','end')+(w>150?tx(80+w,y+18,v,'inb','end'):tx(94+w,y+18,v,'md','start'));

/* ---------- unit cubes ---------- */
const S3=.866,face=(x,y,s,f,c)=>{const a=r(s*S3),h=s/2;return `<path class="${c}" d="${f==='t'?`M${x} ${y}l${a} ${-h}l${a} ${h}l${-a} ${h}z`:f==='l'?`M${x} ${y}l${a} ${h}v${s}l${-a} ${-h}z`:`M${x} ${y}l${a} ${-h}v${s}l${-a} ${h}z`}"/>`};
const cube=(x,y,s,on)=>{const a=r(s*S3),k=on?'':' off';return face(x,y,s,'t','c1'+k)+face(x,y,s,'l','c2'+k)+face(x+a,y+s/2,s,'r','c3'+k)};
/* 2×2×2 block; the first n unit cubes are full. Drawn back to front. */
const block=(x,y,s,n)=>{const a=s*S3;let c=[];for(let z=0;z<2;z++)for(const [i,j] of [[1,0],[0,0],[1,1],[0,1]])c.push([r(x+(j+1-i)*a),r(y+(i+j)*s/2+(1-z)*s)]);
 const order=[5,7,4,6,1,3,0,2]; /* fill visible corners last so a gap can be seen */
 const full=new Set(order.slice().reverse().slice(0,n));return c.map((p,i)=>cube(p[0],p[1],s,full.has(i))).join('')};
const paint=(x,y,s,n)=>{const a=s*S3;let f=[];for(let i=0;i<2;i++)for(let j=0;j<2;j++){f.push([x+(1-i+j)*a,y+(i+j)*s/2,'t']);f.push([x+i*a,y+s+i*s/2+j*s,'l']);f.push([x+2*a+i*a,y+2*s-i*s/2+j*s,'r'])}
 return f.map((q,i)=>face(r(q[0]),r(q[1]),s,q[2],i<n?(q[2]==='t'?'p1':q[2]==='l'?'p2':'p3'):'c1 off')).join('')};

/* ---------- chance ---------- */
const bars=(a,max)=>{const w=300/a.length;return a.map(([n,v],i)=>{const h=v/max*112,x=20+i*w+w*.18;return `<rect x="${r(x)}" y="${r(150-h)}" width="${r(w*.64)}" height="${r(h)}" rx="4" class="bar${i%3}"/>`+tx(r(x+w*.32),r(143-h),'about '+v,'md')+tx(r(x+w*.32),168,n,'md')}).join('')+soil(150)};
const die=(x,y,six)=>`<rect x="${x}" y="${y}" width="15" height="15" rx="3.5" class="die${six?' six':''}"/>`+(six?[3.8,7.5,11.2].map(d=>`<circle cx="${x+4.6}" cy="${y+d}" r="1.4" class="pip"/><circle cx="${x+10.4}" cy="${y+d}" r="1.4" class="pip"/>`).join(''):'');
const SIX=[1,0,2,1,0,1,3,1,0,1];

window.WORLDS=[
{id:'plant',sub:'Science',ch:'Control and coordination',t:'Why plants bend to light',
 hook:'A shoot bends towards the light. Almost every student knows that. But do you know why?',
 first:"Plants make a growth hormone called auxin. It helps the shoot grow.",
 rules:[
  {s:"Where auxin goes",q:"Light comes from one side. Which side gets more auxin?",a:1,o:["The bright side", "The dark side", "Both sides get the same"]},
  {s:"What auxin does",q:"What does auxin do to the cells?",a:0,o:["Makes them long", "Keeps them short"]},
  {s:"Where auxin is made",q:"Where is auxin made?",a:1,o:["In the roots", "At the tip of the shoot"]}],
 tests:['Shine light from the left and look','Shine light from the left and measure auxin','Cut off the tip, then shine light','Cut off the tip and put auxin paste on the left, in the dark'],
 run(b,i){const g=b[1]?-1:1,src=b[2]===0;let aL=0,aR=0;
  if(i<2||(i===2&&src)){[aL,aR]=b[0]===0?[8,2]:b[0]===1?[2,8]:[5,5]}
  if(i===3){aL=8;aR=src?3:0}
  const bend=Math.sign(g*(aL-aR))*(i===3?.8:1),any=aL+aR>0;
  const st={bend:i===3?bend:(any?bend:0),aL,aR,cut:i>1,light:i<3,paste:i===3,show:i===1||i===3};
  const way=st.bend===0?(any?'Grows straight up':'Stays straight and hardly grows'):i===3?(st.bend>0?'Bends away from the paste':'Bends towards the paste'):(st.bend<0?'Bends towards the light':'Bends away from the light');
  const v=[['Shoot',way]];if(i===1)v.push(['Auxin on the bright side',aL>aR?'more':aL<aR?'less':'equal'],['Auxin on the shaded side',aR>aL?'more':aR<aL?'less':'equal']);if(i===3)v.push(['Auxin on the bare side',aR?'some, from below':'none']);
  return{v,st}},
 svg:plant,
 why:["Auxin moves to the dark side.", "Auxin makes cells long. The dark side grows longer, so the plant bends to the light.", "Auxin is made at the tip. No tip means no bending."],
 cancel:'You had two wrong ideas, and they cancelled each other out. “Auxin goes to the bright side” and “auxin keeps cells short” together still bend the plant towards the light. A one-mark question would have given you full marks.',
 exam:{m:3,q:'How does phototropism occur in a plant shoot?',pts:[['Auxin is made at the shoot tip',[/auxin/,/\btip|top of/]],['Auxin collects on the shaded side',[/auxin|hormone/,/shad|dark|away from (the )?(light|sun)|opposite/]],['Cells there grow longer, so the shoot bends towards light',[/long|elongat|grow(s|th)? (more|fast)|faster/,/bend|towards|turn/]]],
  model:'Auxin is made at the shoot tip. When light comes from one side, auxin moves to the shaded side of the shoot. The cells on the shaded side grow longer than the cells on the bright side, so the shoot bends towards the light.'}},

{id:'circuit',sub:'Science',ch:'Electricity',t:'What a bulb does to current',
 hook:'Switch on, and the bulb glows. It would glow in a world where bulbs “eat” current too.',
 first:"Current is the flow of charge in a wire. An ammeter measures it.",
 rules:[
  {s:"Current after a bulb",q:"1 A of current goes into a bulb. How much comes out?",a:2,o:["Less than 1 A", "Zero", "1 A, the same"]},
  {s:"Two bulbs, two paths",q:"Two bulbs, each on its own path (parallel). How bright are they?",a:0,o:["Both are fully bright", "Both are dim"]},
  {s:"Two bulbs, one path",q:"Two bulbs on one path (series). What happens to the current?",a:1,o:["It stays the same", "It becomes less"]}],
 tests:['Connect one bulb and look','One bulb, with an ammeter on each side','Two bulbs in series','Two bulbs in parallel'],
 run(b,i){const k=[.5,0,1][b[0]];
  if(i<2){const v=[['Bulb',bright(1)]];if(i)v.push(['Ammeter before the bulb','1 A'],['Ammeter after the bulb',k+' A']);return{v,st:{i,I:1,k}}}
  if(i===2){const I=b[2]?.5:1;return{v:[['Current from the battery',I+' A'],['First bulb',bright(I)],['Second bulb',bright(I*k)]],st:{i,I,k}}}
  const I=b[1]?.5:1;return{v:[['Current from the battery',I*2+' A'],['Each bulb',bright(I)]],st:{i,I,k}}},
 svg({i,I,k}){let o='';
  if(i<2){o=flow('M156 160H50V60H154',I)+flow('M186 60H290V160H184',I*k)+bulb(170,60,I);if(i)o+=amm(50,110,I)+amm(290,110,I*k)}
  else if(i===2)o=flow('M156 160H50V60H99',I)+flow('M131 60H209',I*k)+flow('M241 60H290V160H184',I*k*k)+bulb(115,60,I)+bulb(225,60,I*k)+amm(50,110,I);
  else o=flow('M156 160H50V104',2*I)+flow('M50 104H154',I)+flow('M50 104V40H154',I)+flow('M186 104H290',I*k)+flow('M186 40H290V104',I*k)+flow('M290 104V160H184',2*I*k)+bulb(170,40,I)+bulb(170,104,I)+amm(50,134,2*I);
  return box(o+cell)},
 why:["A bulb uses energy, not current. The same current comes out.", "In parallel, each bulb gets full voltage. So both are fully bright.", "In series, resistance adds up. More resistance means less current."],
 cancel:'Your bulb lit up just like the real one, so a “will it glow?” question could not catch your wrong idea.',
 exam:{m:3,q:'Why are the bulbs in a house connected in parallel and not in series?',pts:[['In parallel every bulb gets the same full voltage',[/parallel|each|every/,/voltage|potential|220|volt/]],['In parallel each has its own path, so if one fails the others work',[/fail|fuse|break|broke|off|damage|stop|switch/,/other|rest|whole|all|own|separate|independent/]],['In series resistance adds up, so current falls and bulbs are dim',[/series/,/resistance|current|dim/]]],
  model:'In parallel, every bulb gets the full supply voltage of 220 V. Each bulb has its own path, so if one fails or is switched off, the others keep working. In series the resistances add up, so the current is smaller, the bulbs are dim, and the whole circuit stops if one bulb fails.'}},

{id:'lens',sub:'Science',ch:'Light: reflection and refraction',t:'Half a lens, half a picture?',
 hook:'A candle, a convex lens and a sharp picture on a screen. Now cover half the lens.',
 first:"A convex lens can make a picture of a candle on a screen.",
 rules:[
  {s:"Half the lens covered",q:"You cover half the lens. What happens to the picture?",a:1,o:["Half the picture goes away", "Full picture, but less bright", "No change"]},
  {s:"Candle comes closer",q:"You move the candle from 2F towards F. What happens to the picture?",a:0,o:["It becomes bigger", "It becomes smaller"]},
  {s:"Candle very close",q:"You put the candle very close, inside F. What is on the screen?",a:1,o:["A picture of the candle", "No picture"]}],
 tests:['Candle at 2F','Candle between 2F and F','Candle between F and the lens','Candle at 2F, top half of the lens covered'],
 run(b,i){const st={u:[20,15,6,20][i],img:true,v:20,m:1,cov:i===3};
  if(i===1)Object.assign(st,b[1]?{v:15,m:.5}:{v:30,m:2});
  if(i===2){if(b[2])st.img=false;else Object.assign(st,b[1]?{v:13,m:.3}:{v:40,m:2.6})}
  if(i===3){st.half=b[0]===0;st.dim=b[0]===1}
  st.k=b.join('')+i;
  return{v:st.img?[['Picture size',i===2?(st.m>1?'very big':'very small'):st.m===1?'same as the candle':st.m>1?'twice the candle':'half the candle'],['Distance from the lens',st.v===20?'at 2F':st.v>20?'beyond 2F':'inside 2F'],...(i===3?[['How it looks',st.half?'only half is there':st.dim?'whole, but dimmer':'whole and just as bright']]:[])]:[['Screen','blank']],st}},
 svg:lens,
 why:["Every part of the lens makes the full picture. Half the lens gives less light, so it is less bright.", "When the candle comes closer to F, the picture becomes bigger and goes farther away.", "Inside F, the light rays spread out and do not meet. So the screen is blank."],
 cancel:'At 2F your world and the real world make the same picture, so that experiment could not catch your wrong idea.',
 exam:{m:3,q:'One half of a convex lens is covered with black paper. Will it produce a complete image of the object? Explain.',pts:[['Yes, a complete image is formed',[/yes|complete|whole|full/]],['Rays from every point pass through the uncovered half',[/ray|light/,/uncover|other half|remaining|part|every|open/]],['The image is less bright',[/dim|less bright|bright|intens|faint/]]],
  model:'Yes. A complete image is formed. Light rays from every point of the object still pass through the uncovered half of the lens and meet to form the whole image. The image is only less bright, because less light passes through the lens.'}},

{id:'peas',sub:'Science',ch:'Heredity',t:'The dwarf that came back',
 hook:'Cross a tall pea plant with a dwarf one. The dwarf plants vanish. Where did they go?',
 first:"Mendel crossed tall pea plants with short (dwarf) pea plants.",
 rules:[
  {s:"Tall × dwarf",q:"Pure tall × pure dwarf. What are the baby plants like?",a:2,o:["All medium", "Half tall, half dwarf", "All tall"]},
  {s:"The dwarf gene",q:"The baby plants are all tall. What happened to the dwarf gene?",a:0,o:["It is hiding inside", "It is gone forever"]},
  {s:"What 3 : 1 means",q:"The ratio is 3 tall : 1 dwarf. If you grow only 4 seeds, what do you get?",a:1,o:["Always 3 tall and 1 dwarf", "It can change each time"]}],
 tests:['Cross pure tall × pure dwarf','Self-pollinate the tall ones, grow 400 plants','Self-pollinate, grow 10 families of 4 seeds','Cross a first-generation plant with a dwarf'],
 run(b,i){const bl=b[0]===0,lost=b[1]===1;let v,st;
  if(i===0){const p=bl?'MMMMMMMM':b[0]===1?'TDTDTDTD':'TTTTTTTT';return{v:[['First generation',bl?'all medium':b[0]===1?'half tall, half dwarf':'all tall']],st:{i,p}}}
  if(i===1){const p=bl?(lost?'M'.repeat(16):'TTTTMMMMMMMMDDDD'):lost?'T'.repeat(16):'TTTTTTTTTTTTDDDD';return{v:[['Second generation',bl?(lost?'all medium':'about 1 tall : 2 medium : 1 dwarf'):lost?'all tall':'about 3 tall : 1 dwarf']],st:{i,p}}}
  if(i===2){const f=FAM.map(n=>{const d=lost?0:b[2]===0?1:n;if(bl)return lost?'MMMM':b[2]===0?'TMMD':['TMMM','TMMD','MMDD','MDDD'][n];return 'T'.repeat(4-d)+'D'.repeat(d)});
   return{v:[['Dwarf plants in each family',f.map(x=>[...x].filter(c=>c==='D').length).join(', ')],...(bl?[['Medium plants','yes']]:[])],st:{i,f}}}
  const p=lost?(bl?'MMMMMMMM':'TTTTTTTT'):bl?'MDMDMDMD':'TDTDTDTD';return{v:[['Young plants',lost?(bl?'all medium':'all tall'):bl?'half medium, half dwarf':'about half tall, half dwarf']],st:{i,p}}},
 svg({i,p,f}){let o='';
  if(i===2){o=f.map((x,j)=>[...x].map((c,n)=>pea(20+j*33.4+n*7-10,150,c,.72)).join('')+`<path d="M${r(7+j*33.4)} 157h26" class="soil"/>`+tx(r(20+j*33.4),174,j+1,'sm')).join('')+tx(170,30,'10 families, 4 plants each','md')}
  else{const n=p.length;if(i===0||i===3)o=tx(20,24,i?'First generation × dwarf':'Pure tall × pure dwarf','md','start');else o=tx(20,24,'Each plant here stands for 25','md','start');
   o+=[...p].map((c,j)=>pea(r(24+j*(292/(n-1))),150,c,n>8?1.1:1.5)).join('')+soil(151)}
  return box(o)},
 why:["Tall is dominant. One tall gene is enough to make the plant tall.", "The dwarf gene (t) hides inside. It can come back in the next generation.", "3 : 1 is for many plants. With only 4 seeds, the result can change."],
 cancel:'The first cross looked right in your world, so that experiment alone could not catch your wrong idea.',
 exam:{m:3,q:'How do Mendel’s experiments show that traits may be dominant or recessive?',pts:[['Pure tall crossed with pure dwarf gave all tall plants in F1',[/tall/,/all|only|f1|first/]],['Dwarf plants appeared again in F2, about 3 : 1',[/f2|second|self/,/3 ?: ?1|quarter|one.fourth|1\/4|dwarf|short/]],['So tall is dominant, and dwarf is recessive and was hidden in F1',[/dominant/,/recessive|hidden/]]],
  model:'Mendel crossed pure tall (TT) pea plants with pure dwarf (tt) plants. All the F1 plants were tall (Tt). When F1 plants were self-pollinated, the F2 plants were tall and dwarf in the ratio 3 : 1. The dwarf trait was hidden in F1 but not lost, so tallness is the dominant trait and dwarfness is the recessive trait.'}},

{id:'burn',sub:'Science',ch:'Chemical reactions and equations',t:'Is ash lighter?',
 hook:'Magnesium burns with a white flash and leaves white ash. Is the ash lighter or heavier?',
 first:"Magnesium burns in air and becomes white ash (magnesium oxide).",
 rules:[
  {s:"What joins the metal",q:"What happens when magnesium burns?",a:1,o:["Only the metal changes. Air does nothing", "Oxygen from air joins the metal"]},
  {s:"Gas and weight",q:"Does a gas have weight?",a:0,o:["Yes", "No"]},
  {s:"What happens to atoms",q:"What happens to atoms in a chemical reaction?",a:1,o:["Some atoms are lost", "No atoms are lost"]}],
 tests:['Burn magnesium and look','Weigh it: 24 g of magnesium, burnt in an open dish','Weigh it inside a sealed jar of oxygen','Weigh it: 100 g of limestone, heated in an open dish'],
 run(b,i){const j=b[0]===1,g=b[1]===0,l=b[2]===0?5:0;
  if(i===0)return{v:[['You see','bright white flame, white ash']],st:{i}};
  let x,y;if(i===1){x=24;y=24+(j&&g?16:0)-l}if(i===2){x=24+(g?40:0);y=x-l}if(i===3){x=100;y=100-(g?44:0)-l}
  return{v:[['Before',x+' g'],['After',y+' g']],st:{i,x,y}}},
 svg({i,x,y}){if(i===0)return box(`<circle cx="170" cy="76" r="62" class="flash"/><circle cx="170" cy="80" r="36" class="flash2"/><path d="M170 28l10 34 30-14-18 30 34 10-34 10 8 20h-60l8-20-34-10 34-10-18-30 30 14z" class="star"/>`+ash(170)+dish(170)+`<path d="M90 142h160" class="soil"/>`);
  const c=i===3?[stone(88),ash(252)]:[ribbon(88),ash(252)];
  return box(scale(88,x,'Before',c[0]+dish(88)+(i===2?jar(88):''))+`<path d="M158 100h22m-7-6 7 6-7 6" class="arr"/>`+scale(252,y,'After',c[1]+dish(252)+(i===2?jar(252):'')))},
 why:["Oxygen joins the metal: 2Mg + O₂ → 2MgO. So the ash is heavier than the metal.", "Yes. Oxygen is a gas, but it adds weight to the ash.", "Atoms only change partners. None are lost. This is why we balance equations."],
 cancel:'The flame and the ash look the same in both worlds. Only a weighing balance could catch your wrong idea.',
 exam:{m:2,q:'What is a balanced chemical equation? Why should chemical equations be balanced?',pts:[['The number of atoms of each element is the same on both sides',[/atom/,/same|equal/]],['Because mass is neither created nor destroyed (law of conservation of mass)',[/mass|atom|matter/,/conserv|created|destroy|lost/]]],
  model:'In a balanced chemical equation, the number of atoms of each element is the same on both sides. Equations must be balanced because of the law of conservation of mass: mass can neither be created nor destroyed in a chemical reaction.'}},

{id:'forest',sub:'Science',ch:'Our environment',t:'The forest without tigers',
 hook:'Tigers do not eat grass. So if all the tigers go, is the grass safe?',
 first:"Deer eat grass. Tigers eat deer. This is a food chain.",
 rules:[
  {s:"Energy passed on",q:"Grass has 10,000 units of energy. How much goes to the deer?",a:1,o:["Almost all", "Only about 10%", "About half"]},
  {s:"No tigers",q:"All the tigers are gone. What happens to the grass?",a:2,o:["No change", "More grass", "Very little grass is left"]},
  {s:"Poison in the chain",q:"Poison is sprayed on the grass. After some time, who has the most poison in the body?",a:0,o:["The tiger", "The grass", "All have the same"]}],
 tests:['Walk through the forest','Measure the energy at each level','Remove all the tigers and wait','Test for pesticide in each body'],
 run(b,i){if(i===0)return{v:[['You see','grass, deer and a tiger']],st:{i,d:4,g:40,t:1}};
  if(i===1){const f=[.9,.1,.5][b[0]],a=10000*f,c=a*f,n=x=>Math.round(x).toLocaleString('en-IN');return{v:[['Grass','10,000 units'],['Deer',n(a)+' units'],['Tiger',n(c)+' units']],st:{i,a:[c,a,10000],s:[n(c),n(a),'10,000']}}}
  if(i===2)return{v:[['Deer','many more'],['Grass',['no change','thicker than before','eaten bare'][b[1]]]],st:{i,d:9,g:[40,70,7][b[1]],h:[16,26,7][b[1]],t:0}};
  const m=[[100,10,1],[1,10,100],[1,1,1]][b[2]];return{v:[['Tiger',m[0]+(m[0]>1?' parts':' part')],['Deer',m[1]+(m[1]>1?' parts':' part')],['Grass',m[2]+(m[2]>1?' parts':' part')]],st:{i,p:m}}},
 svg({i,d,g,t,h,a,s,p}){if(i===1)return box(['Tiger','Deer','Grass'].map((n,j)=>lev(24+j*50,a[j]/10000*232,['bt','bd','bg'][j],n,s[j])).join(''));
  if(i===3)return box(['Tiger','Deer','Grass'].map((n,j)=>{let o=tx(78,44+j*52,n,'md','end');for(let k=0;k<p[j];k++)o+=`<circle cx="${96+(k%25)*9.4}" cy="${26+j*52+Math.floor(k/25)*9.4}" r="3.2" class="pois"/>`;return o}).join(''));
  return box((t?tiger(170,48,1.7):tx(170,46,'no tigers','md'))+rep(deer,d,112,d>6?1.15:1.35)+grass(g,176,h))},
 why:["Only about 10% goes to the next level. This is the 10% law.", "No tigers means too many deer. They eat up the grass.", "Poison collects at each level. The top animal gets the most."],
 cancel:'The forest looked perfectly normal in your world. Only a measurement or a long wait could catch your wrong idea.',
 note:'The numbers show the pattern. They are not measurements from one real forest.',
 exam:{m:3,q:'What will happen if we kill all the organisms in one trophic level?',pts:[['The level below it will increase',[/below|lower|deer|herbivore|prey|previous/,/increas|more|grow|many/]],['The level above it will have no food and will decrease',[/above|higher|next|carnivore|depend/,/die|starv|decreas|food|less/]],['The balance of the ecosystem is disturbed',[/balance|ecosystem|disturb|chain|collapse/]]],
  model:'The organisms in the level below will increase, because nothing eats them. The organisms in the level above will have no food, so they will starve and decrease. The whole food chain and the balance of the ecosystem will be disturbed.'}},

{id:'double',sub:'Maths',ch:'Surface areas and volumes',t:'Double the box',
 hook:'Every side of a box is made twice as long. So does it hold twice as much?',
 first:"We make a box bigger and see what changes.",
 rules:[
  {s:"Paint outside",q:"Every side of a box is made double. How much paint do you need?",a:1,o:["2 times", "4 times"]},
  {s:"Water inside",q:"Every side of a box is made double. How much water can it hold?",a:2,o:["2 times", "4 times", "8 times"]},
  {s:"Only the height",q:"Only the height is made double. How much can it hold?",a:0,o:["2 times", "4 times", "8 times"]}],
 tests:['Measure one side with a ruler','Paint the outside, count the squares','Fill it with small cubes','Double only the height, then fill it'],
 run(b,i){if(i===0)return{v:[['Side','1 unit → 2 units']],st:{i}};
  if(i===1){const n=[12,24][b[0]];return{v:[['Squares painted','6 → '+n],['Bare squares',24-n?String(24-n):'none']],st:{i,n}}}
  if(i===2){const n=[2,4,8][b[1]];return{v:[['Small cubes inside','1 → '+n],['Empty space',8-n?'room for '+(8-n)+' more':'none']],st:{i,n}}}
  const n=[2,4,8][b[2]];return{v:[['Small cubes inside','1 → '+n],['Do they fit?',n>2?(n-2)+' do not fit':'yes, exactly']],st:{i,n}}},
 svg({i,n}){const o=`<path d="M112 104h22m-7-6 7 6-7 6" class="arr"/>`;
  if(i===1)return box(paint1(30,84)+o+paint(168,22,36,n/2));
  if(i===3){let e='';for(let k=0;k<n-2;k++)e+=cube(236+(k%2)*48,136-Math.floor(k/2)*42,24,1);return box(cube(40,86,32,1)+o+cube(152,102,32,1)+cube(152,70,32,1)+e+(n>2?tx(280,24,'no room','sm'):''))}
  return box(cube(30,84,36,1)+o+block(168,22,36,i?n:8)+(i?'':tx(61,166,'1 unit','md')+tx(230,184,'2 units','md')))},
 why:["Area = side × side. So 2 × 2 = 4 times.", "Volume = side × side × side. So 2 × 2 × 2 = 8 times.", "Only one side is double. So the volume is 2 times."],
 cancel:'With a ruler, your box and the real box look the same. Only filling or painting it could catch your wrong idea.',
 exam:{m:2,q:'The radius of a sphere is doubled. How many times will its volume become? Show how.',pts:[['Uses volume = 4/3 πr³ with 2r',[/r\^?3|r³|cube|2r|\(2r\)/]],['The volume becomes 8 times',[/\b8\b|eight/]]],
  model:'Volume of a sphere = 4/3 πr³. With radius 2r, the volume = 4/3 π(2r)³ = 8 × 4/3 πr³. So the volume becomes 8 times.'}},

{id:'coin',sub:'Maths',ch:'Probability',t:'The coin with no memory',
 hook:'Five heads in a row. Your friend says, “Tails is due now.” Is it?',
 first:"Probability tells us how likely something is.",
 rules:[
  {s:"After 5 heads",q:"You got heads 5 times in a row. What is more likely next?",a:2,o:["Tails", "Heads", "Both are equal"]},
  {s:"Two coins",q:"You toss 2 coins. What is the chance of one head and one tail?",a:0,o:["1/2", "1/3"]},
  {s:"Six on a die",q:"The chance of a 6 is 1/6. You throw 6 times. What happens?",a:1,o:["6 comes exactly once", "It can change each time"]}],
 tests:['Toss one coin 1,000 times','Look only at the toss after 5 heads in a row','Toss two coins together 1,000 times','Throw a die 6 times, for 10 rounds'],
 run(b,i){if(i===0)return{v:[['Heads','about 500 of 1,000'],['Tails','about 500 of 1,000']],st:{i,a:[['Heads',500],['Tails',500]],m:600}};
  if(i===1){const h=[20,80,50][b[0]];return{v:[['Next toss is heads','about '+h+' of 100'],['Next toss is tails','about '+(100-h)+' of 100']],st:{i,a:[['Heads',h],['Tails',100-h]],m:100}}}
  if(i===2){const w=b[1]===1;return{v:[['Two heads',w?'about 333':'about 250'],['One of each',w?'about 333':'about 500'],['Two tails',w?'about 333':'about 250']],st:{i,a:w?[['2 heads',333],['1 of each',333],['2 tails',333]]:[['2 heads',250],['1 of each',500],['2 tails',250]],m:600}}}
  const s=b[2]===0?SIX.map(()=>1):SIX;return{v:[['Sixes in each round',s.join(' ')]],st:{i,s}}},
 svg({i,a,m,s}){if(i<3)return box(bars(a,m));
  return box(tx(170,18,'10 rounds of 6 throws (sixes are filled)','md')+s.map((n,j)=>{const at=new Set([[],[(j*2+1)%6],[(j+1)%6,(j+4)%6],[0,2,5]][n]);return Array.from({length:6},(_,k)=>die(14+j*32,34+k*20,at.has(k))).join('')+tx(21.5+j*32,172,n,'md')}).join(''))},
 why:["A coin does not remember. Every toss is 1/2 and 1/2.", "There are 4 results: HH, HT, TH, TT. Two of them have one head and one tail. 2/4 = 1/2.", "1/6 is for many throws. In 6 throws you may get a 6 once, twice or not at all."],
 cancel:'Over 1,000 tosses your coin also gave about half heads. You had to look at the right tosses to catch your wrong idea.',
 note:'These are typical results worked out from each rule, so your own coin will not give exactly these numbers.',
 exam:{m:2,q:'Two coins are tossed together. Find the probability of getting exactly one head.',pts:[['Lists all four outcomes: HH, HT, TH, TT',[/ht/,/th/]],['Gives 2/4 = 1/2',[/2 ?\/ ?4|1 ?\/ ?2|half|0\.5/]]],
  model:'The possible outcomes are HH, HT, TH and TT, which is 4 in all. Exactly one head comes in HT and TH, which is 2 outcomes. So the probability = 2/4 = 1/2.'}}
];
function paint1(x,y){return face(x,y,36,'t','p1')+face(x,y,36,'l','p2')+face(r(x+36*S3),y+18,36,'r','p3')}

/* self-check: every single wrong idea must show up in some test, and no two of them may look alike */
window.worldCheck=()=>{const out=[];for(const w of WORLDS){const R=w.rules.map(x=>x.a),sig=b=>w.tests.map((_,i)=>JSON.stringify(w.run(b,i).v)).join('|'),seen={[sig(R)]:'real'};
 w.rules.forEach((x,j)=>x.o.forEach((_,k)=>{if(k===x.a)return;const b=R.slice();b[j]=k;const s=sig(b);if(seen[s])out.push(`${w.id}: rule ${j} option ${k} looks like ${seen[s]}`);seen[s]=j+'/'+k}));
 const all=[[]];w.rules.forEach(x=>{const n=[];all.forEach(p=>x.o.forEach((_,k)=>n.push([...p,k])));all.length=0;all.push(...n)});
 all.forEach(b=>{w.tests.forEach((_,i)=>{const h=w.svg(w.run(b,i).st);if(/NaN|undefined/.test(h+JSON.stringify(w.run(b,i).v)))out.push(`${w.id}: bad drawing ${b} test ${i}`)});if(sig(b)===sig(R)&&b.join()!==R.join())out.push(`${w.id}: ${b} is wrong but passes every test`)})}
 return out};
}
