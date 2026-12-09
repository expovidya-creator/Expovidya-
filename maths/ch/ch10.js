window.CH={
title:'Circles',
intro:'A tangent touches a circle at just one point. Learn its two key facts and use them to find lengths and prove results.',
lab:{nav:'Tangent lab',title:'Tangent lab: two tangents from one point',text:'Move the point <b>P</b> outside the circle. The two tangents <span class="a">PA</span> and <span class="o">PB</span> are always <b>equal</b>, each meets its radius at <b>90°</b>, and ∠APB + ∠AOB is always 180°.'},
notes:[
 {h:'1. Secant and tangent',b:'<ul><li>A line can meet a circle in 0, 1 or 2 points.</li><li><b>Secant</b>: a line that cuts the circle in two points.</li><li><b>Tangent</b>: a line that touches the circle at exactly <b>one</b> point, called the <b>point of contact</b>.</li></ul><p class="note">There is exactly one tangent at each point of a circle, so a circle has infinitely many tangents. At most two tangents can be parallel to a given line.</p>'},
 {h:'2. Theorem 10.1',b:'<div class="key">The tangent at any point of a circle is <b>perpendicular to the radius</b> through the point of contact.</div><p>So if OP is a radius and the tangent touches at P, then ∠OPT = 90°. This gives a right triangle: use Pythagoras.</p>'},
 {h:'3. Number of tangents from a point',b:'<ul><li>Point inside the circle: no tangent.</li><li>Point on the circle: exactly one tangent.</li><li>Point outside the circle: exactly <b>two</b> tangents.</li></ul><p>The <b>length of a tangent</b> is the distance from the outside point to the point of contact: PA = √(OP² − r²).</p>'},
 {h:'4. Theorem 10.2',b:'<div class="key">The lengths of the two tangents from an external point are <b>equal</b>: PA = PB.</div><p>Also, OP bisects ∠APB and ∠AOB, and ∠APB + ∠AOB = 180°.</p>'}],
tricks:[
 {h:'Radius ⊥ tangent = right triangle',b:'<p>Whenever a radius meets a tangent, draw the little square. Then Pythagoras gives tangent length, radius or distance: OP² = r² + PA².</p>'},
 {h:'Same point, same length',b:'<p>Tangents from the <b>same</b> outside point are equal. In a circle inside a triangle or quadrilateral, label each corner\'s two tangent pieces with the same letter.</p>'},
 {h:'180° rule',b:'<p>In the quadrilateral OAPB, ∠A = ∠B = 90°, so ∠P + ∠O = 180°. If ∠AOB = 110°, then ∠APB = 70°.</p>'}],
solve:[
 {t:'Tangent length',q:'A point P is 13 cm from the centre of a circle of radius 5 cm. Find the length of the tangent from P.',s:[
  ['The radius OA ⊥ tangent PA, so △OAP is right-angled at A.','Theorem 10.1.'],
  ['PA² = OP² − OA² = 169 − 25 = 144',''],
  ['PA = 12 cm','']],a:'12 cm'},
 {t:'Angle',q:'Tangents PA and PB make ∠APB = 60°. Find ∠AOB and ∠OAB.',s:[
  ['∠AOB = 180° − 60° = 120°','In quadrilateral OAPB, ∠A = ∠B = 90°.'],
  ['OA = OB (radii), so △OAB is isosceles: ∠OAB = (180° − 120°)/2 = 30°','']],a:'∠AOB = 120°, ∠OAB = 30°'},
 {t:'Circle in a triangle',q:'A circle touches the sides of △ABC at D (on BC), E (on CA), F (on AB). AF = 4, BD = 5, CE = 6 cm. Find the perimeter.',s:[
  ['Tangents from the same point are equal: AF = AE = 4, BD = BF = 5, CE = CD = 6',''],
  ['Perimeter = 2(4 + 5 + 6) = 30 cm','Each tangent length appears twice.']],a:'30 cm'}],
ex:{
'10.1':[
 {n:'Q1',q:'How many tangents can a circle have?',s:[['There is exactly one tangent at every point of the circle, and a circle has infinitely many points.','']],a:'Infinitely many'},
 {n:'Q2',q:'Fill in the blanks:\n(i) A tangent to a circle intersects it in ____ point(s).\n(ii) A line intersecting a circle in two points is called a ____.\n(iii) A circle can have ____ parallel tangents at the most.\n(iv) The common point of a tangent and the circle is called ____.',s:[
  ['(i) one',''],['(ii) secant',''],['(iii) two','They are the tangents at the two ends of a diameter.'],['(iv) the point of contact','']],a:'(i) one (ii) secant (iii) two (iv) point of contact'},
 {n:'Q3',q:'A tangent PQ at P of a circle of radius 5 cm meets a line through the centre O at Q, with OQ = 12 cm. PQ is (A) 12 cm (B) 13 cm (C) 8.5 cm (D) √119 cm',s:[
  ['OP ⊥ PQ (radius ⊥ tangent), so △OPQ is right-angled at P.',''],
  ['PQ² = OQ² − OP² = 144 − 25 = 119 → PQ = √119 cm','']],a:'(D) √119 cm'},
 {n:'Q4',q:'Draw a circle and two lines parallel to a given line such that one is a tangent and the other a secant.',s:[
  ['Draw a circle with centre O and a line l outside it.',''],
  ['Draw a diameter AB perpendicular to l (through O).','The tangent will be at an end of this diameter.'],
  ['Through A draw a line parallel to l: it touches the circle only at A, so it is a tangent.',''],
  ['Through a point between O and A (or through O) draw another line parallel to l: it cuts the circle in two points, so it is a secant.','']],a:'Construction as described.'}],
'10.2':[
 {n:'Q1',q:'From Q, the tangent length is 24 cm and Q is 25 cm from the centre. The radius is (A) 7 (B) 12 (C) 15 (D) 24.5 cm',s:[
  ['Radius ⊥ tangent: r² = 25² − 24² = 625 − 576 = 49',''],['r = 7 cm','']],a:'(A) 7 cm'},
 {n:'Q2',q:'In Fig. 10.11, TP and TQ are tangents with ∠POQ = 110°. ∠PTQ = (A) 60° (B) 70° (C) 80° (D) 90°',s:[
  ['In quadrilateral OPTQ, ∠OPT = ∠OQT = 90°.',''],['∠PTQ = 360° − 90° − 90° − 110° = 70°','']],a:'(B) 70°'},
 {n:'Q3',q:'Tangents PA and PB are inclined at 80°. ∠POA = (A) 50° (B) 60° (C) 70° (D) 80°',s:[
  ['∠AOB = 180° − 80° = 100°',''],['OP bisects ∠AOB, so ∠POA = 50°','△OAP ≅ △OBP.']],a:'(A) 50°'},
 {n:'Q4',q:'Prove that the tangents at the ends of a diameter of a circle are parallel.',s:[
  ['Let AB be a diameter, with tangents PQ at A and RS at B.',''],
  ['OA ⊥ PQ and OB ⊥ RS (radius ⊥ tangent), so ∠PAB = 90° and ∠ABS = 90°.',''],
  ['These are alternate angles and they are equal, so PQ ∥ RS.','']],a:'Hence proved.'},
 {n:'Q5',q:'Prove that the perpendicular at the point of contact to the tangent passes through the centre.',s:[
  ['Let the tangent touch the circle at P, and O be the centre.',''],
  ['By Theorem 10.1, OP ⊥ tangent.',''],
  ['There is only one line perpendicular to the tangent at P. So the perpendicular at P is the line OP, which passes through O.','']],a:'Hence proved.'},
 {n:'Q6',q:'A point A is 5 cm from the centre and its tangent length is 4 cm. Find the radius.',s:[
  ['r² = 5² − 4² = 9',''],['r = 3 cm','']],a:'3 cm'},
 {n:'Q7',q:'Two concentric circles have radii 5 cm and 3 cm. Find the length of the chord of the larger circle that touches the smaller one.',s:[
  ['Let chord AB touch the small circle at P. OP ⊥ AB (radius ⊥ tangent), OP = 3, OA = 5.',''],
  ['AP = √(25 − 9) = 4',''],
  ['The perpendicular from the centre bisects the chord: AB = 2 × 4 = 8 cm','']],a:'8 cm'},
 {n:'Q8',q:'Quadrilateral ABCD circumscribes a circle (Fig. 10.12). Prove AB + CD = AD + BC.',s:[
  ['Let the circle touch AB, BC, CD, DA at P, Q, R, S.',''],
  ['Tangents from the same point are equal: AP = AS, BP = BQ, CR = CQ, DR = DS.',''],
  ['AB + CD = (AP + PB) + (CR + RD) = AS + BQ + CQ + DS',''],
  ['= (AS + DS) + (BQ + CQ) = AD + BC','']],a:'Hence proved.'},
 {n:'Q9',q:'In Fig. 10.13, XY and X′Y′ are parallel tangents; another tangent AB touches at C, meeting XY at A and X′Y′ at B. Prove ∠AOB = 90°.',s:[
  ['Let XY touch at P and X′Y′ at Q. Join OC. Since XY ∥ X′Y′, PQ is a diameter through O.',''],
  ['△OPA ≅ △OCA (OP = OC, OA common, AP = AC), so ∠POA = ∠COA.',''],
  ['Similarly ∠QOB = ∠COB.',''],
  ['∠POA + ∠COA + ∠COB + ∠QOB = 180° (straight line POQ), so 2(∠COA + ∠COB) = 180°',''],
  ['∠AOB = ∠COA + ∠COB = 90°','']],a:'Hence proved.'},
 {n:'Q10',q:'Prove that the angle between two tangents from an external point is supplementary to the angle at the centre subtended by the segment joining the points of contact.',s:[
  ['Let PA and PB be tangents from P, touching at A and B, with centre O.',''],
  ['∠OAP = ∠OBP = 90° (radius ⊥ tangent).',''],
  ['In quadrilateral OAPB: ∠APB + ∠AOB = 360° − 90° − 90° = 180°','Angle sum of a quadrilateral is 360°.']],a:'So ∠APB and ∠AOB are supplementary.'},
 {n:'Q11',q:'Prove that a parallelogram circumscribing a circle is a rhombus.',s:[
  ['For a quadrilateral around a circle, AB + CD = AD + BC (Q8).',''],
  ['In a parallelogram, AB = CD and AD = BC, so 2AB = 2AD → AB = AD.',''],
  ['So all four sides are equal: ABCD is a rhombus.','']],a:'Hence proved.'},
 {n:'Q12',q:'△ABC circumscribes a circle of radius 4 cm. The contact point D divides BC into BD = 8 cm and DC = 6 cm. Find AB and AC.',s:[
  ['Let the circle touch AB at F and AC at E. BF = BD = 8, CE = CD = 6, AF = AE = x.','Equal tangents.'],
  ['AB = x + 8, AC = x + 6, BC = 14. Semi-perimeter s = x + 14.',''],
  ['Area = ½ × r × perimeter = 4(x + 14). By Heron: area = √[(x + 14)(x)(6)(8)] = √[48x(x + 14)]','Join O to A, B, C: the three triangles have height r = 4.'],
  ['16(x + 14)² = 48x(x + 14) → x + 14 = 3x → x = 7',''],
  ['AB = 15 cm, AC = 13 cm','']],a:'AB = 15 cm, AC = 13 cm'},
 {n:'Q13',q:'Prove that opposite sides of a quadrilateral circumscribing a circle subtend supplementary angles at the centre.',s:[
  ['Let ABCD touch the circle at P (AB), Q (BC), R (CD), S (DA). Join O to A, B, C, D, P, Q, R, S.',''],
  ['From equal tangents and congruent triangles: ∠AOP = ∠AOS, ∠BOP = ∠BOQ, ∠COQ = ∠COR, ∠DOR = ∠DOS.',''],
  ['All eight angles add to 360°, so ∠AOP + ∠BOP + ∠COR + ∠DOR = 180°.',''],
  ['That is ∠AOB + ∠COD = 180°. In the same way ∠BOC + ∠AOD = 180°.','']],a:'Hence proved.'}]},
mistakes:[
 {q:'A point is 10 cm from the centre of a circle of radius 6 cm. Find the tangent length.',s:['Tangent² = 10² + 6²','= 136','Tangent = √136 cm'],w:0,e:'The distance to the centre is the hypotenuse: tangent² = 10² − 6² = 64, so the tangent is 8 cm.'},
 {q:'∠AOB = 130° for tangents PA, PB. Find ∠APB.',s:['∠APB = ∠AOB/2','= 65°'],w:0,e:'∠APB = 180° − ∠AOB = 50°, because ∠OAP and ∠OBP are 90°.'},
 {q:'How many tangents from a point inside a circle?',s:['A line through an inside point can touch the circle','So there is one tangent'],w:0,e:'Every line through an inside point cuts the circle twice. There are no tangents.'}],
cards:[['Tangent touches a circle at…','exactly one point'],['Radius and tangent at contact?','Perpendicular (90°)'],['Tangents from an external point?','Two, and they are equal'],['Tangent length formula?','√(OP² − r²)'],['∠APB + ∠AOB = ?','180°'],['Tangents at ends of a diameter are…','parallel'],['Quadrilateral around a circle?','AB + CD = AD + BC'],['Parallelogram around a circle is a…','rhombus']],
mcq:[
 ['How many tangents can a circle have?',['Infinitely many','One','Two','None'],'One at every point.'],
 ['The tangent at a point is ___ to the radius there.',['perpendicular','parallel','equal','half'],'Theorem 10.1.'],
 ['From an external point, how many tangents can be drawn?',['2','1','0','infinitely many'],'Exactly two.'],
 ['Tangent length 24 cm, distance 25 cm. Radius = …',['7 cm','12 cm','15 cm','1 cm'],'√(625 − 576).'],
 ['If ∠POQ = 110° for tangents TP, TQ, then ∠PTQ = …',['70°','110°','55°','90°'],'Supplementary.'],
 ['Tangents PA, PB at 80°. ∠POA = …',['50°','40°','80°','100°'],'Half of 100°.'],
 ['Chord of the larger of circles with radii 5 and 3 touching the smaller has length…',['8 cm','4 cm','6 cm','10 cm'],'2√(25 − 9).'],
 ['A line meeting a circle at two points is a…',['secant','tangent','chord','radius'],'Definition.'],
 ['Maximum number of parallel tangents to a circle is…',['2','1','4','infinite'],'At the ends of a diameter.'],
 ['A point 5 cm from the centre has tangent 4 cm. Radius = …',['3 cm','1 cm','9 cm','√41 cm'],'√(25 − 16).'],
 ['A parallelogram circumscribing a circle is always a…',['rhombus','rectangle','trapezium','kite'],'AB = AD.'],
 ['For ABCD circumscribing a circle, which is true?',['AB + CD = AD + BC','AB = CD','AC = BD','AB + BC = CD + DA'],'Equal tangents.'],
 ['From a point inside a circle, the number of tangents is…',['0','1','2','infinitely many'],'Every line cuts the circle.'],
 ['The angle between a tangent and the radius at the point of contact is…',['90°','60°','45°','180°'],'Theorem 10.1.'],
 ['Tangents at the ends of a diameter are…',['parallel','perpendicular','equal to the diameter','intersecting'],'Both are ⊥ to the diameter.']],
tips:['Every time a radius meets a tangent, mark 90° and write "radius ⊥ tangent (Theorem 10.1)".','When a circle sits inside a polygon, label equal tangent lengths first; most of the answer follows.','For proofs, state the theorem number you use. It shows the examiner you know why.','Remember ∠APB + ∠AOB = 180° for the two-tangent figure; it gives quick 1-mark answers.','Draw neat figures for 4-mark proofs; mark the given equal sides and right angles.']
};
