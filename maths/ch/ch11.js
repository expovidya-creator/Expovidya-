window.CH={
title:'Areas Related to Circles',
intro:'Find the area of a slice of a circle (sector), the length of its curved edge (arc), and the area of the piece cut off by a chord (segment).',
lab:{nav:'Sector lab',title:'Sector lab: slice the circle',text:'Change the <b>radius r</b> and the <b>angle θ</b>. The <span class="a">sector</span> is θ/360 of the whole circle. Switch to <span class="o">segment</span> to see what is left after cutting off the triangle.'},
notes:[
 {h:'1. Sector and arc',b:'<p>A <b>sector</b> is the region between two radii and the arc. The smaller one is the <b>minor sector</b>, the rest is the <b>major sector</b>.</p><div class="key">Area of sector = <span class="fr"><b>θ</b><i>360°</i></span> × πr² &nbsp;·&nbsp; Length of arc = <span class="fr"><b>θ</b><i>360°</i></span> × 2πr</div><p class="note">The fraction θ/360 tells you what part of the full circle the sector is.</p>'},
 {h:'2. Segment',b:'<p>A <b>segment</b> is the region between a chord and its arc.</p><div class="key">Area of minor segment = area of sector − area of △OAB</div><p>Area of major segment = πr² − area of minor segment. Area of major sector = πr² − area of minor sector.</p>'},
 {h:'3. Area of the triangle OAB',b:'<ul><li>θ = 90°: △OAB = ½ r²</li><li>θ = 60°: △OAB is equilateral, area = <span class="fr"><b>√3</b><i>4</i></span> r²</li><li>θ = 120°: area = <span class="fr"><b>√3</b><i>4</i></span> r² (draw the perpendicular from O: base r√3, height r/2)</li></ul><p class="note">Any angle: area = ½ r² sin θ (useful for checking).</p>'},
 {h:'4. Everyday shapes',b:'<ul><li>Clock hand in t minutes sweeps 6t degrees (360° in 60 min).</li><li>Grazing horse tied at a corner of a square field: a quarter circle (90°).</li><li>Umbrella with n ribs, wipers, lighthouse beams: each is a sector.</li></ul>'}],
tricks:[
 {h:'Pizza fraction',b:'<p>A 90° slice is 1/4 of the pizza, 60° is 1/6, 120° is 1/3, 30° is 1/12. Multiply that fraction by πr² (area) or 2πr (crust length).</p>'},
 {h:'Segment = slice minus triangle',b:'<p>Picture eating the triangle part of a pizza slice: what is left near the crust is the segment.</p>'},
 {h:'Choose π wisely',b:'<p>If r is a multiple of 7, use π = 22/7. If the question says π = 3.14, use exactly that and give decimals.</p>'}],
solve:[
 {t:'Sector and arc',q:'Find the arc length and sector area for r = 14 cm and θ = 45° (π = 22/7).',s:[
  ['Fraction = 45/360 = 1/8',''],
  ['Arc = 1/8 × 2 × 22/7 × 14 = 1/8 × 88 = 11 cm',''],
  ['Area = 1/8 × 22/7 × 196 = 1/8 × 616 = 77 cm²','']],a:'Arc 11 cm, area 77 cm²'},
 {t:'Segment',q:'A chord of a circle of radius 14 cm makes 90° at the centre. Find the area of the minor segment (π = 22/7).',s:[
  ['Sector area = 1/4 × 22/7 × 196 = 154 cm²',''],
  ['△OAB is right-angled at O: area = ½ × 14 × 14 = 98 cm²',''],
  ['Segment = 154 − 98 = 56 cm²','']],a:'56 cm²'},
 {t:'Clock hand',q:'The minute hand is 21 cm long. Find the area it sweeps in 20 minutes.',s:[
  ['In 60 min it turns 360°, so in 20 min it turns 120°.',''],
  ['Area = 120/360 × 22/7 × 441 = 1/3 × 1386 = 462 cm²','']],a:'462 cm²'}],
ex:{
'11.1':[
 {n:'Q1',q:'Find the area of a sector of radius 6 cm with angle 60°.',s:[
  ['Area = 60/360 × 22/7 × 6² = 1/6 × 22/7 × 36',''],['= 132/7 cm² ≈ 18.86 cm²','']],a:'132/7 cm²'},
 {n:'Q2',q:'Find the area of a quadrant of a circle whose circumference is 22 cm.',s:[
  ['2πr = 22 → r = 22 × 7/44 = 7/2 cm',''],['Quadrant = ¼ × 22/7 × 49/4 = 77/8 cm²','']],a:'77/8 cm²'},
 {n:'Q3',q:'The minute hand is 14 cm long. Find the area swept in 5 minutes.',s:[
  ['In 5 minutes the hand turns 5 × 6° = 30°.','360° ÷ 60 min = 6° per minute.'],
  ['Area = 30/360 × 22/7 × 196 = 1/12 × 616 = 154/3 cm²','']],a:'154/3 cm² ≈ 51.33 cm²'},
 {n:'Q4',q:'A chord of a circle of radius 10 cm makes a right angle at the centre. Find (i) the minor segment (ii) the major sector (π = 3.14).',s:[
  ['Minor sector = 90/360 × 3.14 × 100 = 78.5 cm²',''],
  ['△OAB = ½ × 10 × 10 = 50 cm²',''],
  ['(i) Minor segment = 78.5 − 50 = 28.5 cm²',''],
  ['(ii) Major sector = 314 − 78.5 = 235.5 cm²','Whole circle minus the minor sector.']],a:'(i) 28.5 cm² (ii) 235.5 cm²'},
 {n:'Q5',q:'In a circle of radius 21 cm an arc makes 60° at the centre. Find (i) the arc length (ii) the sector area (iii) the segment area.',s:[
  ['(i) Arc = 60/360 × 2 × 22/7 × 21 = 1/6 × 132 = 22 cm',''],
  ['(ii) Sector = 1/6 × 22/7 × 441 = 231 cm²',''],
  ['(iii) △OAB is equilateral (OA = OB, angle 60°): area = √3/4 × 441',''],
  ['Segment = 231 − 441√3/4 cm²','']],a:'(i) 22 cm (ii) 231 cm² (iii) (231 − 441√3/4) cm²'},
 {n:'Q6',q:'A chord of a circle of radius 15 cm makes 60° at the centre. Find the minor and major segment areas (π = 3.14, √3 = 1.73).',s:[
  ['Sector = 1/6 × 3.14 × 225 = 117.75 cm²',''],
  ['Equilateral △ = 1.73/4 × 225 = 97.3125 cm²',''],
  ['Minor segment = 117.75 − 97.3125 = 20.4375 cm²',''],
  ['Major segment = 3.14 × 225 − 20.4375 = 706.5 − 20.4375 = 686.0625 cm²','']],a:'20.4375 cm² and 686.0625 cm²'},
 {n:'Q7',q:'A chord of a circle of radius 12 cm makes 120° at the centre. Find the segment area (π = 3.14, √3 = 1.73).',s:[
  ['Sector = 120/360 × 3.14 × 144 = 150.72 cm²',''],
  ['△OAB: draw OM ⊥ AB. ∠AOM = 60°, so OM = 12 cos 60° = 6 and AM = 12 sin 60° = 6√3, AB = 12√3',''],
  ['Area of △OAB = ½ × 12√3 × 6 = 36√3 = 36 × 1.73 = 62.28 cm²',''],
  ['Segment = 150.72 − 62.28 = 88.44 cm²','']],a:'88.44 cm²'},
 {n:'Q8',q:'A horse is tied at a corner of a 15 m square field with a 5 m rope. Find (i) the grazing area (ii) the increase if the rope is 10 m (π = 3.14).',s:[
  ['The corner angle is 90°, so the horse grazes a quadrant.',''],
  ['(i) ¼ × 3.14 × 25 = 19.625 m²',''],
  ['With 10 m: ¼ × 3.14 × 100 = 78.5 m²',''],
  ['(ii) Increase = 78.5 − 19.625 = 58.875 m²','']],a:'(i) 19.625 m² (ii) 58.875 m²'},
 {n:'Q9',q:'A brooch is a circle of diameter 35 mm with 5 diameters making 10 equal sectors. Find (i) the total wire length (ii) the area of each sector.',s:[
  ['Circumference = πd = 22/7 × 35 = 110 mm',''],
  ['5 diameters = 5 × 35 = 175 mm',''],
  ['(i) Total = 110 + 175 = 285 mm',''],
  ['(ii) Each sector = 1/10 × 22/7 × (35/2)² = 1/10 × 22/7 × 1225/4 = 385/4 mm²','10 equal sectors, each 36°.']],a:'(i) 285 mm (ii) 385/4 mm²'},
 {n:'Q10',q:'An umbrella has 8 equally spaced ribs. Taking it as a flat circle of radius 45 cm, find the area between two consecutive ribs.',s:[
  ['Each part is 1/8 of the circle (45°).',''],
  ['Area = 1/8 × 22/7 × 2025 = 22275/28 cm²','≈ 795.5 cm²']],a:'22275/28 cm²'},
 {n:'Q11',q:'Two non-overlapping wipers each have a 25 cm blade sweeping 115°. Find the total area cleaned per sweep.',s:[
  ['One wiper = 115/360 × 22/7 × 625',''],
  ['Two wipers = 2 × 115/360 × 22/7 × 625 = 158125/126 cm²','≈ 1254.96 cm²']],a:'158125/126 cm²'},
 {n:'Q12',q:'A lighthouse spreads red light over a sector of 80° to 16.5 km. Find the area of sea covered (π = 3.14).',s:[
  ['Area = 80/360 × 3.14 × 16.5² = 2/9 × 3.14 × 272.25',''],['= 189.97 km² (approx.)','']],a:'189.97 km²'},
 {n:'Q13',q:'A round table cover of radius 28 cm has six equal designs (segments of 60° each). Find the cost of making them at ₹0.35 per cm² (√3 = 1.7).',s:[
  ['Each design = sector (60°) − equilateral triangle',''],
  ['Sector = 1/6 × 22/7 × 784 = 410.67 cm²; triangle = 1.7/4 × 784 = 333.2 cm²',''],
  ['One design = 77.47 cm²; six designs = 464.8 cm²','Six sectors = 2464 cm², six triangles = 1999.2 cm².'],
  ['Cost = 464.8 × 0.35 = ₹162.68','']],a:'₹162.68'},
 {n:'Q14',q:'Area of a sector of angle p° and radius R is (A) p/180 × 2πR (B) p/180 × πR² (C) p/360 × 2πR (D) p/720 × 2πR²',s:[
  ['Sector area = p/360 × πR²',''],['p/720 × 2πR² = p/360 × πR², which matches.','']],a:'(D)'}]},
mistakes:[
 {q:'Area of a 60° sector, r = 7 cm.',s:['Area = 60/360 × 2πr','= 1/6 × 44','= 22/3 cm²'],w:0,e:'2πr gives the arc length. Area uses πr²: 1/6 × 22/7 × 49 = 77/3 cm².'},
 {q:'Minute hand of 7 cm, area swept in 15 minutes.',s:['Angle = 15°','Area = 15/360 × πr²'],w:0,e:'The minute hand turns 6° per minute: 15 min = 90°. Area = ¼ × 22/7 × 49 = 77/2 cm².'},
 {q:'Minor segment for r = 10, θ = 90°.',s:['Sector = 78.5 cm²','Triangle = 10 × 10 = 100 cm²','Segment = 78.5 − 100 = −21.5'],w:1,e:'Triangle area = ½ × 10 × 10 = 50 cm². Segment = 28.5 cm². An area can never be negative.'}],
cards:[['Area of sector?','θ/360 × πr²'],['Length of arc?','θ/360 × 2πr'],['Minor segment?','Sector − △OAB'],['Major sector?','πr² − minor sector'],['Equilateral △ area (side r)?','√3/4 × r²'],['Minute hand per minute?','6°'],['Quadrant angle?','90°'],['Perimeter of a sector?','2r + arc length']],
mcq:[
 ['Area of a sector of radius 6 cm and angle 60° is…',['132/7 cm²','66/7 cm²','12π cm²','36 cm²'],'1/6 × 22/7 × 36.'],
 ['Length of an arc of radius 21 cm and angle 60° is…',['22 cm','44 cm','11 cm','66 cm'],'1/6 × 132.'],
 ['The minute hand turns how many degrees in 5 minutes?',['30°','5°','60°','15°'],'6° per minute.'],
 ['A horse tied at a corner of a square field grazes a…',['quadrant','semicircle','full circle','segment'],'The corner is 90°.'],
 ['Area of a sector of angle p and radius R is…',['p/360 × πR²','p/180 × πR²','p/360 × 2πR','p/720 × πR²'],'Fraction of the circle.'],
 ['Minor segment = …',['minor sector − triangle','minor sector + triangle','circle − triangle','major sector − triangle'],'Remove the triangle.'],
 ['For r = 10 and θ = 90°, the minor segment (π = 3.14) is…',['28.5 cm²','78.5 cm²','50 cm²','235.5 cm²'],'78.5 − 50.'],
 ['Area of a quadrant of a circle of circumference 22 cm is…',['77/8 cm²','77/2 cm²','154 cm²','11/2 cm²'],'r = 7/2.'],
 ['An umbrella with 8 ribs: each part is what fraction of the circle?',['1/8','1/4','1/16','1/6'],'Equal parts.'],
 ['The area of an equilateral triangle of side r is…',['√3/4 r²','√3/2 r²','r²/2','√3 r²'],'Standard formula.'],
 ['If the sector angle is 360°, the sector is…',['the whole circle','a semicircle','a quadrant','a segment'],'θ/360 = 1.'],
 ['A 120° sector is what part of the circle?',['1/3','1/4','1/6','2/3'],'120/360.'],
 ['Perimeter of a sector with r = 7, arc = 11 is…',['25 cm','18 cm','11 cm','14 cm'],'7 + 7 + 11.'],
 ['Total wire for a 35 mm circle with 5 diameters is…',['285 mm','110 mm','175 mm','220 mm'],'110 + 175.'],
 ['Increase in grazing area when a rope grows from 5 m to 10 m at a corner (π = 3.14) is…',['58.875 m²','78.5 m²','19.625 m²','39.25 m²'],'78.5 − 19.625.']],
tips:['Write the formula with θ/360 first, then substitute. Even with a wrong calculation, the formula earns a mark.','Use the value of π the question asks for. If none is given, use 22/7.','For a segment, always find the triangle area separately and show it.','Check that a minor segment is smaller than its sector, and a major sector is bigger than half the circle.','Units: areas in cm² or m², lengths in cm or m.']
};
