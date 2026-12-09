window.CH={
title:'Coordinate Geometry',
intro:'Use the coordinates of points to find distances, check shapes, and find the point that divides a line in a given ratio.',
lab:{nav:'Points lab',title:'Points lab: distance and section point',text:'Tap the grid to place <span class="a">A</span> and <span class="o">B</span>. The dotted right triangle shows where the distance formula comes from. Change the ratio <b>m : n</b> to move the point <b>P</b> that divides AB.'},
notes:[
 {h:'1. Distance formula',b:'<p>The distance between P(x₁, y₁) and Q(x₂, y₂) is</p><div class="key"><b>PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]</b></div><p>It is Pythagoras: the horizontal gap and the vertical gap are the two shorter sides. Distance from the origin: √(x² + y²).</p>'},
 {h:'2. Section formula',b:'<p>The point P that divides the line from A(x₁, y₁) to B(x₂, y₂) in the ratio <b>m : n</b> (inside) is</p><div class="key">P = ( <span class="fr"><b>mx₂ + nx₁</b><i>m + n</i></span> , <span class="fr"><b>my₂ + ny₁</b><i>m + n</i></span> )</div><p class="note">m goes with the far point B, n with the near point A: "cross-multiply".</p>'},
 {h:'3. Mid-point',b:'<p>The ratio is 1 : 1, so the mid-point is</p><div class="key"><b>( <span class="fr"><b>x₁ + x₂</b><i>2</i></span> , <span class="fr"><b>y₁ + y₂</b><i>2</i></span> )</b></div><p>Points of trisection divide a line in 1 : 2 and 2 : 1.</p>'},
 {h:'4. Checking shapes',b:'<ul><li><b>Collinear</b>: the two shorter distances add up to the longest.</li><li><b>Isosceles</b>: two sides equal.</li><li><b>Square</b>: 4 equal sides and equal diagonals. <b>Rhombus</b>: 4 equal sides, unequal diagonals.</li><li><b>Rectangle</b>: opposite sides equal and diagonals equal. <b>Parallelogram</b>: opposite sides equal (or diagonals bisect each other).</li></ul>'}],
tricks:[
 {h:'Unknown ratio? Use k : 1',b:'<p>If the ratio is unknown, call it <b>k : 1</b>. Then you have only one unknown. Solve for k from the x (or y) coordinate.</p>'},
 {h:'Divided by the x-axis? Set y = 0',b:'<p>A point on the x-axis has y = 0; a point on the y-axis has x = 0. Use this in the section formula to find k.</p>'},
 {h:'Parallelogram: same mid-point',b:'<p>The diagonals of a parallelogram bisect each other, so the mid-point of AC equals the mid-point of BD. Great for finding a missing vertex.</p>'}],
solve:[
 {t:'Distance',q:'Find the distance between A(−3, 2) and B(3, 10).',s:[
  ['x₂ − x₁ = 3 − (−3) = 6, y₂ − y₁ = 10 − 2 = 8',''],
  ['AB = √(6² + 8²) = √(36 + 64) = √100 = 10','']],a:'AB = 10 units'},
 {t:'Section point',q:'Find the point dividing the join of A(1, −2) and B(7, 4) in the ratio 1 : 2.',s:[
  ['m = 1, n = 2, (x₁, y₁) = (1, −2), (x₂, y₂) = (7, 4)',''],
  ['x = (1 × 7 + 2 × 1)/3 = 9/3 = 3','m with x₂, n with x₁.'],
  ['y = (1 × 4 + 2 × (−2))/3 = 0/3 = 0','']],a:'P(3, 0)'},
 {t:'Find the ratio',q:'In what ratio does the y-axis divide the join of A(−4, 3) and B(2, 6)?',s:[
  ['Let the ratio be k : 1. On the y-axis, x = 0.',''],
  ['x = (2k − 4)/(k + 1) = 0 → 2k = 4 → k = 2',''],
  ['Ratio 2 : 1. y = (6 × 2 + 3)/3 = 5, point (0, 5)','']],a:'2 : 1, at (0, 5)'}],
ex:{
'7.1':[
 {n:'Q1',q:'Find the distance between: (i) (2, 3), (4, 1) (ii) (−5, 7), (−1, 3) (iii) (a, b), (−a, −b)',s:[
  ['(i) √[(4 − 2)² + (1 − 3)²] = √(4 + 4) = 2√2',''],
  ['(ii) √[(−1 + 5)² + (3 − 7)²] = √(16 + 16) = 4√2',''],
  ['(iii) √[(−a − a)² + (−b − b)²] = √(4a² + 4b²) = 2√(a² + b²)','']],a:'(i) 2√2 (ii) 4√2 (iii) 2√(a² + b²)'},
 {n:'Q2',q:'Find the distance between (0, 0) and (36, 15). Find the distance between towns A and B of Section 7.2.',s:[
  ['√(36² + 15²) = √(1296 + 225) = √1521 = 39',''],
  ['Town B is 36 km east and 15 km north of town A, so the distance is 39 km.','Put A at the origin.']],a:'39 units; 39 km'},
 {n:'Q3',q:'Are the points (1, 5), (2, 3) and (−2, −11) collinear?',s:[
  ['AB = √(1 + 4) = √5 ≈ 2.24',''],
  ['BC = √(16 + 196) = √212 ≈ 14.56',''],
  ['AC = √(9 + 256) = √265 ≈ 16.28',''],
  ['AB + BC ≈ 16.80 ≠ AC, and no other pair adds up to the third.','For collinear points, the two shorter distances must add up to the longest.']],a:'No, they are not collinear.'},
 {n:'Q4',q:'Are (5, −2), (6, 4) and (7, −2) the vertices of an isosceles triangle?',s:[
  ['AB = √(1 + 36) = √37',''],['BC = √(1 + 36) = √37',''],['AC = √(4 + 0) = 2',''],['AB = BC, so two sides are equal.','']],a:'Yes, it is isosceles.'},
 {n:'Q5',q:'Friends sit at A(3, 4), B(6, 7), C(9, 4), D(6, 1) (Fig. 7.8). Champa says ABCD is a square; Chameli disagrees. Who is right?',s:[
  ['AB = √(9 + 9) = 3√2, BC = 3√2, CD = 3√2, DA = 3√2','All four sides equal.'],
  ['AC = √(36 + 0) = 6, BD = √(0 + 36) = 6','The diagonals are equal too.'],
  ['Four equal sides and equal diagonals: ABCD is a square.','A rhombus would have unequal diagonals.']],a:'Champa is correct.'},
 {n:'Q6',q:'Name the quadrilateral (if any):\n(i) (−1, −2), (1, 0), (−1, 2), (−3, 0)\n(ii) (−3, 5), (3, 1), (0, 3), (−1, −4)\n(iii) (4, 5), (7, 6), (4, 3), (1, 2)',s:[
  ['(i) All sides = √8 = 2√2; diagonals = 4 and 4. Equal sides and equal diagonals: square.',''],
  ['(ii) A(−3, 5), B(3, 1), C(0, 3): AC = √13, CB = √13, AB = √52 = 2√13. AC + CB = AB, so A, C, B are collinear: no quadrilateral.','Three points on one line cannot make a quadrilateral.'],
  ['(iii) AB = √10, BC = √18, CD = √10, DA = √18; diagonals AC = 2, BD = √52. Opposite sides equal, diagonals unequal: parallelogram.','']],a:'(i) Square (ii) No quadrilateral (iii) Parallelogram'},
 {n:'Q7',q:'Find the point on the x-axis equidistant from (2, −5) and (−2, 9).',s:[
  ['Let the point be (x, 0). (x − 2)² + 25 = (x + 2)² + 81',''],
  ['x² − 4x + 29 = x² + 4x + 85 → −8x = 56 → x = −7','']],a:'(−7, 0)'},
 {n:'Q8',q:'Find y so that the distance between P(2, −3) and Q(10, y) is 10.',s:[
  ['(10 − 2)² + (y + 3)² = 100 → 64 + (y + 3)² = 100',''],
  ['(y + 3)² = 36 → y + 3 = ±6 → y = 3 or −9','']],a:'y = 3 or −9'},
 {n:'Q9',q:'Q(0, 1) is equidistant from P(5, −3) and R(x, 6). Find x, QR and PR.',s:[
  ['QP² = 25 + 16 = 41. QR² = x² + 25',''],
  ['x² + 25 = 41 → x = ±4. QR = √41',''],
  ['R(4, 6): PR = √(1 + 81) = √82. R(−4, 6): PR = √(81 + 81) = 9√2','']],a:'x = ±4, QR = √41, PR = √82 or 9√2'},
 {n:'Q10',q:'Find a relation between x and y so that (x, y) is equidistant from (3, 6) and (−3, 4).',s:[
  ['(x − 3)² + (y − 6)² = (x + 3)² + (y − 4)²',''],
  ['−6x − 12y + 45 = 6x − 8y + 25','x² and y² cancel on both sides.'],
  ['−12x − 4y + 20 = 0 → 3x + y − 5 = 0','']],a:'3x + y − 5 = 0'}],
'7.2':[
 {n:'Q1',q:'Find the point dividing the join of (−1, 7) and (4, −3) in the ratio 2 : 3.',s:[
  ['x = (2 × 4 + 3 × (−1))/5 = 5/5 = 1',''],['y = (2 × (−3) + 3 × 7)/5 = 15/5 = 3','']],a:'(1, 3)'},
 {n:'Q2',q:'Find the points of trisection of the join of (4, −1) and (−2, −3).',s:[
  ['Ratio 1 : 2: x = (−2 + 8)/3 = 2, y = (−3 − 2)/3 = −5/3',''],
  ['Ratio 2 : 1: x = (−4 + 4)/3 = 0, y = (−6 − 1)/3 = −7/3','']],a:'(2, −5/3) and (0, −7/3)'},
 {n:'Q3',q:'Niharika runs 1/4 of AD (100 m) on the 2nd line and posts a green flag. Preet runs 1/5 of AD on the 8th line and posts a red flag. Find the distance between the flags, and where Rashmi should post a blue flag halfway between them.',s:[
  ['Green flag: (2, 25). Red flag: (8, 20)','1/4 of 100 = 25, 1/5 of 100 = 20. Use line number as x and distance along AD as y.'],
  ['Distance = √(6² + 5²) = √61 m',''],
  ['Mid-point = ((2 + 8)/2, (25 + 20)/2) = (5, 22.5)','']],a:'√61 m apart; blue flag on the 5th line at 22.5 m'},
 {n:'Q4',q:'In what ratio does (−1, 6) divide the join of (−3, 10) and (6, −8)?',s:[
  ['Let the ratio be k : 1. x: (6k − 3)/(k + 1) = −1',''],
  ['6k − 3 = −k − 1 → 7k = 2 → k = 2/7',''],
  ['Ratio 2 : 7. Check y: (−16/7 + 10)/(9/7) = 6 ✓','']],a:'2 : 7'},
 {n:'Q5',q:'In what ratio does the x-axis divide the join of A(1, −5) and B(−4, 5)? Find the point.',s:[
  ['Let the ratio be k : 1. On the x-axis y = 0: (5k − 5)/(k + 1) = 0 → k = 1',''],
  ['Ratio 1 : 1 (mid-point). Point = ((1 − 4)/2, 0) = (−3/2, 0)','']],a:'1 : 1, at (−3/2, 0)'},
 {n:'Q6',q:'(1, 2), (4, y), (x, 6), (3, 5) are vertices of a parallelogram in order. Find x and y.',s:[
  ['The diagonals AC and BD bisect each other, so they have the same mid-point.',''],
  ['Mid-point of AC = ((1 + x)/2, 4). Mid-point of BD = (7/2, (y + 5)/2)',''],
  ['(1 + x)/2 = 7/2 → x = 6. (y + 5)/2 = 4 → y = 3','']],a:'x = 6, y = 3'},
 {n:'Q7',q:'AB is a diameter of a circle with centre (2, −3), and B is (1, 4). Find A.',s:[
  ['The centre is the mid-point of AB: ((x + 1)/2, (y + 4)/2) = (2, −3)',''],
  ['x + 1 = 4 → x = 3; y + 4 = −6 → y = −10','']],a:'A(3, −10)'},
 {n:'Q8',q:'A(−2, −2), B(2, −4). Find P on AB with AP = (3/7)AB.',s:[
  ['AP : PB = 3 : 4','If AP is 3 parts of 7, PB is the other 4.'],
  ['x = (3 × 2 + 4 × (−2))/7 = −2/7',''],
  ['y = (3 × (−4) + 4 × (−2))/7 = −20/7','']],a:'P(−2/7, −20/7)'},
 {n:'Q9',q:'Find the points dividing the join of A(−2, 2) and B(2, 8) into four equal parts.',s:[
  ['The middle point Q (ratio 1 : 1): (0, 5)',''],
  ['First point P (1 : 3): ((2 − 6)/4, (8 + 6)/4) = (−1, 7/2)',''],
  ['Third point R (3 : 1): ((6 − 2)/4, (24 + 2)/4) = (1, 13/2)','']],a:'(−1, 7/2), (0, 5), (1, 13/2)'},
 {n:'Q10',q:'Find the area of the rhombus with vertices (3, 0), (4, 5), (−1, 4), (−2, −1).',s:[
  ['Diagonal 1: (3, 0) to (−1, 4): √(16 + 16) = 4√2',''],
  ['Diagonal 2: (4, 5) to (−2, −1): √(36 + 36) = 6√2',''],
  ['Area = ½ × 4√2 × 6√2 = ½ × 48 = 24','Area of a rhombus = half the product of its diagonals.']],a:'24 square units'}]},
mistakes:[
 {q:'Distance between (1, 2) and (4, 6).',s:['Δx = 3, Δy = 4','Distance = 3 + 4','= 7'],w:1,e:'Use Pythagoras: √(3² + 4²) = √25 = 5. Distances do not just add.'},
 {q:'Point dividing A(2, 1) and B(8, 7) in ratio 1 : 2.',s:['x = (1 × 2 + 2 × 8)/3','= 18/3 = 6','So P = (6, 5)'],w:0,e:'m goes with B and n with A: x = (1 × 8 + 2 × 2)/3 = 4, y = (1 × 7 + 2 × 1)/3 = 3. P = (4, 3), closer to A as it should be.'},
 {q:'Mid-point of (−4, 6) and (2, −2).',s:['x = (−4 − 2)/2 = −3','y = (6 + (−2))/2 = 2','Mid-point (−3, 2)'],w:0,e:'Add the coordinates: x = (−4 + 2)/2 = −1. Mid-point (−1, 2).'}],
cards:[['Distance formula?','√[(x₂ − x₁)² + (y₂ − y₁)²]'],['Distance from origin?','√(x² + y²)'],['Section formula (m : n)?','((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n))'],['Mid-point?','((x₁ + x₂)/2, (y₁ + y₂)/2)'],['Point on x-axis?','(x, 0)'],['Unknown ratio?','Take k : 1'],['Square test?','4 equal sides + equal diagonals'],['Collinear test?','Two smaller distances add to the largest']],
mcq:[
 ['The distance between (2, 3) and (4, 1) is…',['2√2','4','√2','8'],'√(4 + 4).'],
 ['The distance of (36, 15) from the origin is…',['39','51','21','√51'],'√1521.'],
 ['The mid-point of (−2, 2) and (2, 8) is…',['(0, 5)','(0, 3)','(2, 5)','(−1, 5)'],'Average the coordinates.'],
 ['The point dividing (−1, 7) and (4, −3) in 2 : 3 is…',['(1, 3)','(2, 1)','(3, 1)','(1.5, 2)'],'Section formula.'],
 ['The x-axis divides the join of (1, −5) and (−4, 5) in the ratio…',['1 : 1','1 : 2','2 : 1','5 : 4'],'Set y = 0.'],
 ['Point on the x-axis equidistant from (2, −5) and (−2, 9) is…',['(−7, 0)','(7, 0)','(0, −7)','(−5, 0)'],'Solve (x − 2)² + 25 = (x + 2)² + 81.'],
 ['(5, −2), (6, 4), (7, −2) form…',['an isosceles triangle','an equilateral triangle','a right isosceles triangle','a straight line'],'Two sides are √37.'],
 ['Four equal sides and equal diagonals make a…',['square','rhombus','parallelogram','trapezium'],'Rhombus diagonals are unequal.'],
 ['If (1, 2), (4, y), (x, 6), (3, 5) form a parallelogram, x = …',['6','3','4','2'],'Same mid-points of diagonals.'],
 ['Centre (2, −3) and one end of a diameter (1, 4). The other end is…',['(3, −10)','(3, 10)','(1.5, 0.5)','(−3, 10)'],'Centre is the mid-point.'],
 ['The distance between (a, b) and (−a, −b) is…',['2√(a² + b²)','√(a² + b²)','2(a + b)','0'],'√(4a² + 4b²).'],
 ['The points of trisection divide a segment in the ratios…',['1 : 2 and 2 : 1','1 : 3 and 3 : 1','1 : 1 and 2 : 1','1 : 2 only'],'Three equal parts.'],
 ['The relation for (x, y) equidistant from (3, 6) and (−3, 4) is…',['3x + y − 5 = 0','x + 3y − 5 = 0','3x − y + 5 = 0','x − y = 0'],'Expand and simplify.'],
 ['Area of the rhombus with diagonals 4√2 and 6√2 is…',['24','48','12','10√2'],'½ × product of diagonals.'],
 ['(−1, 6) divides (−3, 10) and (6, −8) in the ratio…',['2 : 7','7 : 2','1 : 3','3 : 1'],'k = 2/7.']],
tips:['Write the formula first, then substitute with brackets around negative numbers.','In section-formula questions, say which point is (x₁, y₁) and which is (x₂, y₂). m goes with x₂.','To name a quadrilateral, find all four sides AND both diagonals before deciding.','For unknown ratios, use k : 1 and check your k with the other coordinate.','Leave answers like √61 in surd form unless asked for a decimal.']
};
