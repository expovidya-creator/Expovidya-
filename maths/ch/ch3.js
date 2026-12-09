window.CH={
title:'Pair of Linear Equations in Two Variables',
intro:'Two equations, two unknowns: see them as two lines, find where they meet, and solve them fast by substitution or elimination.',
lab:{nav:'Two-lines lab',title:'Two-lines lab: meet, never meet, or lie on top?',text:'Each equation <b>ax + by = c</b> is a straight line. Change the numbers for <span class="a">line 1</span> and <span class="o">line 2</span> and watch the ratios <b>a₁/a₂, b₁/b₂, c₁/c₂</b> decide whether the lines cross, run parallel or coincide.'},
notes:[
 {h:'1. What is a pair of linear equations?',b:'<p>Two equations of the form a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0. Each one is a <b>straight line</b> on a graph.</p><p>A <b>solution</b> is a pair (x, y) that makes <b>both</b> equations true. On the graph it is where the two lines meet.</p>'},
 {h:'2. Three possible pictures',b:'<table><thead><tr><th>Ratios</th><th>Lines</th><th>Solutions</th></tr></thead><tbody><tr><td>a₁/a₂ ≠ b₁/b₂</td><td>intersect</td><td>exactly one (consistent)</td></tr><tr><td>a₁/a₂ = b₁/b₂ ≠ c₁/c₂</td><td>parallel</td><td>none (inconsistent)</td></tr><tr><td>a₁/a₂ = b₁/b₂ = c₁/c₂</td><td>coincident</td><td>infinitely many (consistent)</td></tr></tbody></table>'},
 {h:'3. Substitution method',b:'<ol><li>From one equation, write y in terms of x (or x in terms of y).</li><li>Put this into the other equation. Now it has only one variable.</li><li>Solve it, then put the value back to get the other variable.</li></ol><div class="key">x + y = 14, x − y = 4 → x = y + 4 → 2y + 4 = 14 → y = 5, x = 9</div>'},
 {h:'4. Elimination method',b:'<ol><li>Multiply the equations so that one variable has the <b>same</b> (or opposite) coefficient in both.</li><li>Subtract (or add) to remove that variable.</li><li>Solve, then substitute back.</li></ol><div class="key">3x + 4y = 10, 2x − 2y = 2. Double the second: 4x − 4y = 4. Add: 7x = 14, x = 2, y = 1</div><p class="note">If both variables vanish: a true statement (like 0 = 0) means infinitely many solutions; a false one (like 0 = 5) means no solution.</p>'}],
tricks:[
 {h:'I-P-C: Intersect, Parallel, Coincident',b:'<p>Compare the ratios from left to right:</p><ul><li>first two different → <b>I</b>ntersect</li><li>first two same, last different → <b>P</b>arallel</li><li>all three same → <b>C</b>oincident</li></ul>'},
 {h:'Consistent = has at least one answer',b:'<p>Intersecting and coincident lines are <b>consistent</b>. Only parallel lines are <b>inconsistent</b>.</p>'},
 {h:'Word problems in 3 lines',b:'<p>1. "Let x = …, y = …" (say what each letter means). 2. Turn each sentence into one equation. 3. Solve and answer in words with units.</p>'}],
solve:[
 {t:'Check the type',q:'Without drawing, find whether 2x + 3y = 7 and 4x + 6y = 9 intersect, are parallel or coincident.',s:[
  ['a₁/a₂ = 2/4 = 1/2, b₁/b₂ = 3/6 = 1/2, c₁/c₂ = 7/9',''],
  ['a₁/a₂ = b₁/b₂ but ≠ c₁/c₂','This is the parallel case.']],a:'The lines are parallel, so there is no solution (inconsistent).'},
 {t:'Elimination',q:'Solve 3x + 2y = 11 and 2x + 3y = 4.',s:[
  ['Multiply the first by 3 and the second by 2: 9x + 6y = 33 and 4x + 6y = 8.','Now y has the same coefficient 6 in both.'],
  ['Subtract: 5x = 25, so x = 5.',''],
  ['Put x = 5 in 3x + 2y = 11: 15 + 2y = 11, so y = −2.',''],
  ['Check in the second: 2(5) + 3(−2) = 10 − 6 = 4 ✓','Always check in the equation you did not use.']],a:'x = 5, y = −2'},
 {t:'Word problem',q:'The sum of two numbers is 50 and their difference is 14. Find the numbers.',s:[
  ['Let the numbers be x and y (x larger). Then x + y = 50 and x − y = 14.',''],
  ['Add the equations: 2x = 64, so x = 32.','Adding removes y.'],
  ['y = 50 − 32 = 18','']],a:'The numbers are 32 and 18.'}],
ex:{
'3.1':[
 {n:'Q1 (i)',q:'10 students took part in a quiz. The number of girls is 4 more than the number of boys. Form the equations and solve graphically.',s:[
  ['Let girls = x, boys = y. Then x + y = 10 and x − y = 4.',''],
  ['Points on x + y = 10: (10, 0), (5, 5), (0, 10). Points on x − y = 4: (4, 0), (5, 1), (7, 3).','Make a small table of 2–3 points for each line and draw both lines.'],
  ['The lines meet at (7, 3).','Check: 7 + 3 = 10 ✓ and 7 − 3 = 4 ✓']],a:'7 girls and 3 boys'},
 {n:'Q1 (ii)',q:'5 pencils and 7 pens cost ₹50; 7 pencils and 5 pens cost ₹46. Form the equations and solve graphically.',s:[
  ['Let one pencil = ₹x, one pen = ₹y. Then 5x + 7y = 50 and 7x + 5y = 46.',''],
  ['Points on 5x + 7y = 50: (3, 5), (10, 0). Points on 7x + 5y = 46: (3, 5), (8, −2).','Choose x-values that give whole-number y-values.'],
  ['The lines meet at (3, 5).','Check: 15 + 35 = 50 ✓, 21 + 25 = 46 ✓']],a:'Pencil ₹3, pen ₹5'},
 {n:'Q2',q:'Compare the ratios and find whether the lines intersect, are parallel or coincident:\n(i) 5x − 4y + 8 = 0, 7x + 6y − 9 = 0\n(ii) 9x + 3y + 12 = 0, 18x + 6y + 24 = 0\n(iii) 6x − 3y + 10 = 0, 2x − y + 9 = 0',s:[
  ['(i) a₁/a₂ = 5/7, b₁/b₂ = −4/6 = −2/3. They are not equal, so the lines intersect at one point.',''],
  ['(ii) 9/18 = 1/2, 3/6 = 1/2, 12/24 = 1/2. All equal, so the lines are coincident.',''],
  ['(iii) 6/2 = 3, −3/−1 = 3, 10/9. First two equal, third different, so the lines are parallel.','']],a:'(i) intersecting (ii) coincident (iii) parallel'},
 {n:'Q3',q:'Find whether these pairs are consistent or inconsistent:\n(i) 3x + 2y = 5; 2x − 3y = 7\n(ii) 2x − 3y = 8; 4x − 6y = 9\n(iii) (3/2)x + (5/3)y = 7; 9x − 10y = 14\n(iv) 5x − 3y = 11; −10x + 6y = −22\n(v) (4/3)x + 2y = 8; 2x + 3y = 12',s:[
  ['(i) 3/2 ≠ 2/(−3): intersecting, so consistent.',''],
  ['(ii) 2/4 = −3/−6 = 1/2 but c₁/c₂ = 8/9: parallel, so inconsistent.',''],
  ['(iii) a₁/a₂ = (3/2)/9 = 1/6, b₁/b₂ = (5/3)/(−10) = −1/6. Not equal: consistent.',''],
  ['(iv) 5/−10 = −3/6 = 11/−22 = −1/2: coincident, so consistent (infinitely many solutions).',''],
  ['(v) (4/3)/2 = 2/3, 2/3, 8/12 = 2/3: coincident, so consistent.','']],a:'(i) consistent (ii) inconsistent (iii) consistent (iv) consistent (v) consistent'},
 {n:'Q4',q:'Which pairs are consistent or inconsistent? If consistent, obtain the solution graphically:\n(i) x + y = 5, 2x + 2y = 10\n(ii) x − y = 8, 3x − 3y = 16\n(iii) 2x + y − 6 = 0, 4x − 2y − 4 = 0\n(iv) 2x − 2y − 2 = 0, 4x − 4y − 5 = 0',s:[
  ['(i) 1/2 = 1/2 = 5/10: coincident, consistent. Every point on x + y = 5 is a solution, e.g. (0, 5), (2, 3), (5, 0).',''],
  ['(ii) 1/3 = −1/−3 but 8/16 = 1/2 ≠ 1/3: parallel, inconsistent.',''],
  ['(iii) 2/4 ≠ 1/(−2): consistent. Points on 2x + y = 6: (0, 6), (3, 0), (2, 2). On 4x − 2y = 4: (0, −2), (1, 0), (2, 2). The lines meet at (2, 2).',''],
  ['(iv) 2/4 = −2/−4 = 1/2 but c₁/c₂ = −2/−5 = 2/5: parallel, inconsistent.','']],a:'(i) consistent, infinitely many (ii) inconsistent (iii) consistent, x = 2, y = 2 (iv) inconsistent'},
 {n:'Q5',q:'Half the perimeter of a rectangular garden is 36 m and its length is 4 m more than its width. Find the dimensions.',s:[
  ['Let length = x m, width = y m. Then x + y = 36 and x − y = 4.','Half the perimeter = length + width.'],
  ['Adding: 2x = 40, so x = 20; then y = 16.','Graphically, the lines meet at (20, 16).']],a:'Length 20 m, width 16 m'},
 {n:'Q6',q:'For 2x + 3y − 8 = 0, write another linear equation so that the pair gives (i) intersecting lines (ii) parallel lines (iii) coincident lines.',s:[
  ['(i) Intersecting needs a₁/a₂ ≠ b₁/b₂. Example: 3x + 2y − 7 = 0 (2/3 ≠ 3/2).','Many answers are possible.'],
  ['(ii) Parallel needs a₁/a₂ = b₁/b₂ ≠ c₁/c₂. Example: 4x + 6y − 7 = 0 (2/4 = 3/6 ≠ −8/−7).','Double a and b but not c.'],
  ['(iii) Coincident needs all three equal. Example: 4x + 6y − 16 = 0.','Multiply the whole equation by 2.']],a:'e.g. (i) 3x + 2y − 7 = 0 (ii) 4x + 6y − 7 = 0 (iii) 4x + 6y − 16 = 0'},
 {n:'Q7',q:'Draw x − y + 1 = 0 and 3x + 2y − 12 = 0. Find the vertices of the triangle formed by these lines and the x-axis.',s:[
  ['x − y + 1 = 0 meets the x-axis (y = 0) at x = −1: point (−1, 0).',''],
  ['3x + 2y − 12 = 0 meets the x-axis at x = 4: point (4, 0).',''],
  ['The two lines meet where y = x + 1 and 3x + 2(x + 1) = 12, so 5x = 10, x = 2, y = 3: point (2, 3).','On the graph, shade the triangle with these three corners.']],a:'Vertices (−1, 0), (4, 0) and (2, 3)'}],
'3.2':[
 {n:'Q1 (i)',q:'Solve by substitution: x + y = 14, x − y = 4',s:[
  ['From x − y = 4: x = y + 4',''],['Substitute: (y + 4) + y = 14, so 2y = 10, y = 5',''],['x = 5 + 4 = 9','']],a:'x = 9, y = 5'},
 {n:'Q1 (ii)',q:'Solve by substitution: s − t = 3, s/3 + t/2 = 6',s:[
  ['From s − t = 3: s = t + 3',''],['Substitute: (t + 3)/3 + t/2 = 6. Multiply by 6: 2t + 6 + 3t = 36','Multiply by the LCM of 3 and 2 to clear fractions.'],
  ['5t = 30, so t = 6 and s = 9','']],a:'s = 9, t = 6'},
 {n:'Q1 (iii)',q:'Solve by substitution: 3x − y = 3, 9x − 3y = 9',s:[
  ['From 3x − y = 3: y = 3x − 3',''],['Substitute: 9x − 3(3x − 3) = 9, so 9x − 9x + 9 = 9, i.e. 9 = 9','x disappears and we get a true statement.'],
  ['This is always true, so the equations have infinitely many solutions: any (x, 3x − 3), e.g. (1, 0), (2, 3).','The lines are coincident.']],a:'Infinitely many solutions: y = 3x − 3'},
 {n:'Q1 (iv)',q:'Solve by substitution: 0.2x + 0.3y = 1.3, 0.4x + 0.5y = 2.3',s:[
  ['Multiply both by 10: 2x + 3y = 13 and 4x + 5y = 23','Removes decimals.'],
  ['From the first: x = (13 − 3y)/2',''],
  ['Substitute: 4(13 − 3y)/2 + 5y = 23, so 26 − 6y + 5y = 23 and y = 3',''],
  ['x = (13 − 9)/2 = 2','']],a:'x = 2, y = 3'},
 {n:'Q1 (v)',q:'Solve by substitution: √2x + √3y = 0, √3x − √8y = 0',s:[
  ['From the first: x = −(√3/√2)y',''],
  ['Substitute: √3 × (−√3/√2)y − √8y = 0, so −(3/√2)y − 2√2y = 0','√8 = 2√2'],
  ['y(−3/√2 − 2√2) = 0. The bracket is not 0, so y = 0.',''],
  ['x = −(√3/√2) × 0 = 0','']],a:'x = 0, y = 0'},
 {n:'Q1 (vi)',q:'Solve by substitution: 3x/2 − 5y/3 = −2, x/3 + y/2 = 13/6',s:[
  ['Multiply the first by 6: 9x − 10y = −12. Multiply the second by 6: 2x + 3y = 13','Clear fractions first.'],
  ['From 2x + 3y = 13: x = (13 − 3y)/2',''],
  ['Substitute: 9(13 − 3y)/2 − 10y = −12. Multiply by 2: 117 − 27y − 20y = −24','' ],
  ['47y = 141, so y = 3, and x = (13 − 9)/2 = 2','']],a:'x = 2, y = 3'},
 {n:'Q2',q:'Solve 2x + 3y = 11 and 2x − 4y = −24 and hence find m for which y = mx + 3.',s:[
  ['From 2x + 3y = 11: 2x = 11 − 3y. Put in the second: 11 − 3y − 4y = −24','Here substituting 2x as a block is quickest.'],
  ['7y = 35, so y = 5, and 2x = 11 − 15 = −4, so x = −2',''],
  ['y = mx + 3 → 5 = −2m + 3 → m = −1','']],a:'x = −2, y = 5, m = −1'},
 {n:'Q3 (i)',q:'The difference between two numbers is 26 and one number is three times the other. Find them.',s:[
  ['Let the numbers be x and y (x larger): x − y = 26 and x = 3y',''],
  ['Substitute: 3y − y = 26, so y = 13 and x = 39','']],a:'39 and 13'},
 {n:'Q3 (ii)',q:'The larger of two supplementary angles exceeds the smaller by 18°. Find them.',s:[
  ['Let the angles be x (larger) and y. Then x + y = 180 and x − y = 18.','Supplementary angles add up to 180°.'],
  ['From the second: x = y + 18. Substitute: 2y + 18 = 180, so y = 81 and x = 99','']],a:'99° and 81°'},
 {n:'Q3 (iii)',q:'7 bats and 6 balls cost ₹3800; 3 bats and 5 balls cost ₹1750. Find the cost of each.',s:[
  ['Let bat = ₹x, ball = ₹y: 7x + 6y = 3800 and 3x + 5y = 1750',''],
  ['From the second: x = (1750 − 5y)/3',''],
  ['Substitute: 7(1750 − 5y)/3 + 6y = 3800. Multiply by 3: 12250 − 35y + 18y = 11400',''],
  ['17y = 850, so y = 50 and x = (1750 − 250)/3 = 500','']],a:'Bat ₹500, ball ₹50'},
 {n:'Q3 (iv)',q:'A taxi charges a fixed amount plus a charge per km. 10 km costs ₹105 and 15 km costs ₹155. Find the fixed charge, the charge per km, and the fare for 25 km.',s:[
  ['Let fixed charge = ₹x, charge per km = ₹y: x + 10y = 105 and x + 15y = 155',''],
  ['From the first: x = 105 − 10y. Substitute: 105 − 10y + 15y = 155, so y = 10',''],
  ['x = 105 − 100 = 5',''],
  ['Fare for 25 km = 5 + 25 × 10 = ₹255','']],a:'Fixed charge ₹5, ₹10 per km, 25 km costs ₹255'},
 {n:'Q3 (v)',q:'A fraction becomes 9/11 if 2 is added to both numerator and denominator, and 5/6 if 3 is added to both. Find the fraction.',s:[
  ['Let the fraction be x/y. (x + 2)/(y + 2) = 9/11 → 11x + 22 = 9y + 18 → 11x − 9y = −4',''],
  ['(x + 3)/(y + 3) = 5/6 → 6x + 18 = 5y + 15 → 6x − 5y = −3','Cross-multiply.'],
  ['From the second: x = (5y − 3)/6. Substitute: 11(5y − 3)/6 − 9y = −4 → 55y − 33 − 54y = −24 → y = 9',''],
  ['x = (45 − 3)/6 = 7','Check: 9/11 ✓ and 10/12 = 5/6 ✓']],a:'The fraction is 7/9'},
 {n:'Q3 (vi)',q:'Five years hence, Jacob will be three times as old as his son. Five years ago, Jacob was seven times as old as his son. Find their present ages.',s:[
  ['Let Jacob = x years, son = y years.',''],
  ['x + 5 = 3(y + 5) → x − 3y = 10',''],
  ['x − 5 = 7(y − 5) → x − 7y = −30',''],
  ['From the first: x = 3y + 10. Substitute: 3y + 10 − 7y = −30 → y = 10, x = 40','']],a:'Jacob is 40 years, his son is 10 years'}],
'3.3':[
 {n:'Q1 (i)',q:'Solve by elimination and by substitution: x + y = 5, 2x − 3y = 4',s:[
  ['Elimination: multiply the first by 3: 3x + 3y = 15. Add to 2x − 3y = 4: 5x = 19, x = 19/5',''],
  ['y = 5 − 19/5 = 6/5',''],
  ['Substitution check: y = 5 − x → 2x − 3(5 − x) = 4 → 5x = 19 → x = 19/5, y = 6/5 ✓','Both methods give the same answer.']],a:'x = 19/5, y = 6/5'},
 {n:'Q1 (ii)',q:'Solve by elimination and by substitution: 3x + 4y = 10, 2x − 2y = 2',s:[
  ['Elimination: multiply the second by 2: 4x − 4y = 4. Add to 3x + 4y = 10: 7x = 14, x = 2',''],
  ['From 2x − 2y = 2: y = x − 1 = 1',''],
  ['Substitution check: y = x − 1 → 3x + 4x − 4 = 10 → x = 2, y = 1 ✓','']],a:'x = 2, y = 1'},
 {n:'Q1 (iii)',q:'Solve by elimination and by substitution: 3x − 5y − 4 = 0, 9x = 2y + 7',s:[
  ['Write as 3x − 5y = 4 and 9x − 2y = 7.',''],
  ['Elimination: multiply the first by 3: 9x − 15y = 12. Subtract it from 9x − 2y = 7: 13y = −5, y = −5/13',''],
  ['3x = 4 + 5y = 4 − 25/13 = 27/13, so x = 9/13',''],
  ['Substitution check: x = (4 + 5y)/3 → 9(4 + 5y)/3 − 2y = 7 → 12 + 13y = 7 → y = −5/13 ✓','']],a:'x = 9/13, y = −5/13'},
 {n:'Q1 (iv)',q:'Solve by elimination and by substitution: x/2 + 2y/3 = −1, x − y/3 = 3',s:[
  ['Multiply the first by 6: 3x + 4y = −6. Multiply the second by 3: 3x − y = 9',''],
  ['Elimination: subtract: 5y = −15, y = −3',''],
  ['3x = 9 + y = 6, so x = 2',''],
  ['Substitution check: y = 3x − 9 → 3x + 12x − 36 = −6 → x = 2, y = −3 ✓','']],a:'x = 2, y = −3'},
 {n:'Q2 (i)',q:'If we add 1 to the numerator and subtract 1 from the denominator, a fraction becomes 1. It becomes 1/2 if we only add 1 to the denominator. Find the fraction.',s:[
  ['Let the fraction be x/y. (x + 1)/(y − 1) = 1 → x − y = −2',''],
  ['x/(y + 1) = 1/2 → 2x − y = 1',''],
  ['Subtract the first from the second: x = 3. Then y = 5.','y is eliminated.']],a:'The fraction is 3/5'},
 {n:'Q2 (ii)',q:'Five years ago, Nuri was thrice as old as Sonu. Ten years later, Nuri will be twice as old as Sonu. Find their ages.',s:[
  ['Let Nuri = x, Sonu = y years.',''],
  ['x − 5 = 3(y − 5) → x − 3y = −10',''],
  ['x + 10 = 2(y + 10) → x − 2y = 10',''],
  ['Subtract: y = 20, so x = 10 + 2(20) = 50','']],a:'Nuri is 50 years, Sonu is 20 years'},
 {n:'Q2 (iii)',q:'The sum of the digits of a two-digit number is 9. Nine times the number is twice the number with its digits reversed. Find the number.',s:[
  ['Let the tens digit be x and units digit y. The number is 10x + y; reversed, 10y + x.',''],
  ['x + y = 9 and 9(10x + y) = 2(10y + x) → 88x − 11y = 0 → y = 8x',''],
  ['x + 8x = 9 → x = 1, y = 8','']],a:'The number is 18'},
 {n:'Q2 (iv)',q:'Meena withdrew ₹2000 in ₹50 and ₹100 notes, 25 notes in all. How many of each?',s:[
  ['Let ₹50 notes = x, ₹100 notes = y: x + y = 25 and 50x + 100y = 2000 (i.e. x + 2y = 40)','Divide the money equation by 50.'],
  ['Subtract: y = 15, so x = 10','']],a:'10 notes of ₹50 and 15 notes of ₹100'},
 {n:'Q2 (v)',q:'A library has a fixed charge for the first three days and an extra charge for each day after. Saritha paid ₹27 for 7 days, Susy ₹21 for 5 days. Find the fixed charge and the extra charge per day.',s:[
  ['Let fixed charge = ₹x, extra per day = ₹y.',''],
  ['7 days = 3 + 4 extra days: x + 4y = 27. 5 days = 3 + 2 extra: x + 2y = 21','The first three days are covered by the fixed charge.'],
  ['Subtract: 2y = 6, y = 3, so x = 15','']],a:'Fixed charge ₹15, ₹3 for each extra day'}]},
mistakes:[
 {q:'Solve x + y = 7, x − y = 3 by elimination.',s:['Add the equations: 2x = 10','x = 5','y = 5 + 7 = 12'],w:2,e:'Put x = 5 back into x + y = 7: y = 7 − 5 = 2. Check: 5 − 2 = 3 ✓.'},
 {q:'Is the pair 2x + 4y = 8, x + 2y = 5 consistent?',s:['a₁/a₂ = 2, b₁/b₂ = 2, c₁/c₂ = 8/5','a₁/a₂ = b₁/b₂, so the lines are coincident','So the pair is consistent'],w:1,e:'c₁/c₂ = 8/5 is different from 2, so the lines are parallel, not coincident. The pair is inconsistent.'},
 {q:'Ages: "5 years ago, the father was 3 times as old as the son." (father x, son y)',s:['x − 5 = 3y','…'],w:0,e:'Five years ago both were 5 years younger: x − 5 = 3(y − 5).'}],
cards:[['Lines intersect when…','a₁/a₂ ≠ b₁/b₂'],['Lines are parallel when…','a₁/a₂ = b₁/b₂ ≠ c₁/c₂'],['Lines coincide when…','a₁/a₂ = b₁/b₂ = c₁/c₂'],['Consistent means…','at least one solution'],['Parallel lines have how many solutions?','None'],['Coincident lines have how many solutions?','Infinitely many'],['Two-digit number with tens x, units y?','10x + y'],['0 = 5 after elimination means…','no solution']],
mcq:[
 ['Lines 5x − 4y + 8 = 0 and 7x + 6y − 9 = 0 are…',['intersecting','parallel','coincident','perpendicular only'],'5/7 ≠ −4/6.'],
 ['Lines 9x + 3y + 12 = 0 and 18x + 6y + 24 = 0 are…',['coincident','parallel','intersecting','none of these'],'All ratios are 1/2.'],
 ['The pair 2x − 3y = 8 and 4x − 6y = 9 is…',['inconsistent','consistent with one solution','consistent with many solutions','not linear'],'Parallel lines.'],
 ['A pair of parallel lines has…',['no solution','one solution','two solutions','infinitely many solutions'],'Parallel lines never meet.'],
 ['Solve x + y = 14, x − y = 4.',['x = 9, y = 5','x = 5, y = 9','x = 10, y = 4','x = 7, y = 7'],'Add: 2x = 18.'],
 ['If 2x + 3y = 11 and 2x − 4y = −24, then y = …',['5','−5','2','−2'],'Subtract: 7y = 35.'],
 ['The pair x + y = 5, 2x + 2y = 10 has…',['infinitely many solutions','no solution','exactly one solution','two solutions'],'Coincident lines.'],
 ['For parallel lines, which is true?',['a₁/a₂ = b₁/b₂ ≠ c₁/c₂','a₁/a₂ ≠ b₁/b₂','a₁/a₂ = b₁/b₂ = c₁/c₂','b₁/b₂ ≠ c₁/c₂ only'],'Same slope, different line.'],
 ['A fraction x/y becomes 1 when 1 is added to the top and 1 taken from the bottom. The equation is…',['x − y = −2','x + y = 2','x − y = 2','x + 1 = y + 1'],'(x + 1) = (y − 1).'],
 ['The value of k for which kx + 2y = 5 and 3x + y = 1 have a unique solution is any k except…',['6','3','2','5'],'Unique needs k/3 ≠ 2/1, so k ≠ 6.'],
 ['Taxi: ₹105 for 10 km and ₹155 for 15 km. The charge per km is…',['₹10','₹5','₹15','₹50'],'Difference ₹50 for 5 km.'],
 ['Consistent pairs of linear equations represent lines that are…',['intersecting or coincident','only parallel','only intersecting','only coincident'],'Both have at least one solution.'],
 ['Solve 3x + 4y = 10, 2x − 2y = 2.',['x = 2, y = 1','x = 1, y = 2','x = 3, y = 0','x = 2, y = 2'],'Double the second and add: 7x = 14.'],
 ['Ages problem: "after 10 years, A will be twice B". The equation is…',['A + 10 = 2(B + 10)','A + 10 = 2B','A = 2(B + 10)','A + 10 = 2B + 10'],'Both ages increase by 10.'],
 ['The lines x − y + 1 = 0 and 3x + 2y − 12 = 0 meet at…',['(2, 3)','(3, 2)','(−1, 0)','(4, 0)'],'y = x + 1 and 5x = 10.']],
tips:['Before solving, quickly check the ratios. If the lines are parallel you can stop and say "no solution".','In word problems, always write "Let … = x and … = y" first. It earns a mark.','When there are fractions or decimals, multiply to clear them before solving.','Check your answer in the original equations, especially in word problems (ages, fractions, digits).','In graph questions, plot at least two (better three) points for each line and label the meeting point.']
};
