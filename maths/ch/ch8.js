window.CH={
title:'Introduction to Trigonometry',
intro:'Find heights and distances without measuring them: learn how the sides and angles of a right triangle are connected.',
lab:{nav:'Triangle lab',title:'Triangle lab: move the angle, watch the ratios',text:'Drag the slider. The <span class="o">opposite side</span> and <span class="a">adjacent side</span> change colour depending on which angle you stand at. Change the triangle\'s size and notice that the ratios do not move.'},
notes:[
 {h:'1. What is trigonometry?',b:'<p>It is the maths of how the <b>sides</b> and <b>angles</b> of a right triangle are connected. With it you can find a tower\'s height or a river\'s width without measuring them directly.</p><p class="note">The name comes from Greek: tri (three) + gon (sides) + metron (measure).</p>'},
 {h:'2. Name the sides first',b:'<ul><li><b>Hypotenuse</b>: the longest side, opposite the 90° angle. It never changes.</li><li><span class="o">Opposite</span>: the side facing the angle you are looking at.</li><li><span class="a">Adjacent</span>: the side touching that angle (not the hypotenuse).</li></ul><p class="note">Opposite and adjacent swap when you move from angle A to angle C.</p>'},
 {h:'3. The six ratios (right angle at B)',b:'<ul><li>sin A = <span class="fr"><b class="o">opposite</b><i>hypotenuse</i></span> = <span class="fr"><b>BC</b><i>AC</i></span></li><li>cos A = <span class="fr"><b class="a">adjacent</b><i>hypotenuse</i></span> = <span class="fr"><b>AB</b><i>AC</i></span></li><li>tan A = <span class="fr"><b class="o">opposite</b><i class="a">adjacent</i></span> = <span class="fr"><b>BC</b><i>AB</i></span></li><li>cosec A = <span class="fr"><b>1</b><i>sin A</i></span>, sec A = <span class="fr"><b>1</b><i>cos A</i></span>, cot A = <span class="fr"><b>1</b><i>tan A</i></span></li><li>tan A = <span class="fr"><b>sin A</b><i>cos A</i></span>, cot A = <span class="fr"><b>cos A</b><i>sin A</i></span></li></ul>'},
 {h:'4. Rules to remember',b:'<ul><li>The ratios depend only on the <b>angle</b>, not on how big the triangle is.</li><li>sin A and cos A are always between 0 and 1 for an acute angle.</li><li>sin A is one symbol. It does <b>not</b> mean sin × A.</li><li>sin²A means (sin A)², not sin(A²).</li><li>If you know one ratio, draw the triangle, use Pythagoras to get the third side, then find all the others.</li></ul>'}],
notesx:'<h3 style="margin-top:26px">5. Values of special angles</h3><div class="scroll card" style="padding:0"><table><thead><tr><th>Ratio</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr></thead><tbody><tr><td>sin A</td><td>0</td><td>1/2</td><td>1/√2</td><td>√3/2</td><td>1</td></tr><tr><td>cos A</td><td>1</td><td>√3/2</td><td>1/√2</td><td>1/2</td><td>0</td></tr><tr><td>tan A</td><td>0</td><td>1/√3</td><td>1</td><td>√3</td><td class="note">not defined</td></tr><tr><td>cosec A</td><td class="note">not defined</td><td>2</td><td>√2</td><td>2/√3</td><td>1</td></tr><tr><td>sec A</td><td>1</td><td>2/√3</td><td>√2</td><td>2</td><td class="note">not defined</td></tr><tr><td>cot A</td><td class="note">not defined</td><td>√3</td><td>1</td><td>1/√3</td><td>0</td></tr></tbody></table></div><h3 style="margin-top:26px">6. The three identities</h3><div class="grid2"><div class="card"><b style="font-family:Poppins;font-size:19px">sin²A + cos²A = 1</b><p class="note">Comes from Pythagoras: divide AB² + BC² = AC² by AC².</p></div><div class="card"><b style="font-family:Poppins;font-size:19px">1 + tan²A = sec²A</b><p class="note">Divide the same equation by AB².</p></div><div class="card"><b style="font-family:Poppins;font-size:19px">1 + cot²A = cosec²A</b><p class="note">Divide the same equation by BC².</p></div></div>',
tricks:[
 {h:'Some People Have Curly Brown Hair Through Proper Brushing',b:'<p>Take the first letters in pairs: <b>S</b>in = <b>P</b>/<b>H</b>, <b>C</b>os = <b>B</b>/<b>H</b>, <b>T</b>an = <b>P</b>/<b>B</b>.</p><p class="note">P = perpendicular (opposite), B = base (adjacent), H = hypotenuse.</p>'},
 {h:'Build the sin row in 3 moves',b:'<p>Write 0 1 2 3 4, divide each by 4, then take the square root: √(0/4) = 0, √(1/4) = 1/2, √(2/4) = 1/√2, √(3/4) = √3/2, √(4/4) = 1.</p><p class="note">The cos row is the same numbers written backwards. Then tan = sin ÷ cos.</p>'},
 {h:'Flip partners',b:'<p>sin ↔ cosec, cos ↔ sec, tan ↔ cot. Each pair multiplies to 1.</p><p class="note">Trick: every pair has exactly one "co" in it.</p>'}],
solve:[
 {t:'Find all ratios',q:'If sin A = 5/13, find the other five trigonometric ratios of A.',s:[
  ['Draw right △ABC with the right angle at B. sin A = BC/AC = 5/13, so take BC = 5k and AC = 13k.','sin A is opposite ÷ hypotenuse. Using k keeps it true for a triangle of any size.'],
  ['AB² = AC² − BC² = 169k² − 25k² = 144k², so AB = 12k.','Pythagoras. AC is the hypotenuse (the longest side), so we subtract to get the shorter side.'],
  ['cos A = AB/AC = 12k/13k = 12/13','cos is adjacent ÷ hypotenuse. The k cancels out.'],
  ['tan A = BC/AB = 5k/12k = 5/12','tan is opposite ÷ adjacent.'],
  ['cosec A = 13/5, sec A = 13/12, cot A = 12/5','These are the flips (reciprocals) of sin, cos and tan.']],
  a:'sin A = 5/13, cos A = 12/13, tan A = 5/12, cosec A = 13/5, sec A = 13/12, cot A = 12/5'},
 {t:'Evaluate',q:'Evaluate: 2 tan²45° + cos²30° − sin²60°',s:[
  ['Write the values: tan 45° = 1, cos 30° = √3/2, sin 60° = √3/2.','From the special-angle table. Learn the table and this step takes 5 seconds.'],
  ['Square them: tan²45° = 1, cos²30° = 3/4, sin²60° = 3/4.','tan²45° means (tan 45°)². Squaring √3/2 gives 3/4.'],
  ['Substitute: 2 × 1 + 3/4 − 3/4','Put each value back in the same place in the question.'],
  ['= 2 + 0 = 2','The 3/4 terms cancel each other.']],a:'Answer: 2'},
 {t:'Prove',q:'Prove that sin A/(1 + cos A) + (1 + cos A)/sin A = 2 cosec A',s:[
  ['LHS = [sin²A + (1 + cos A)²] / [sin A (1 + cos A)]','Add the two fractions by taking the LCM of the denominators.'],
  ['Numerator = sin²A + 1 + 2cos A + cos²A','Expand (1 + cos A)² using (a + b)² = a² + 2ab + b².'],
  ['= (sin²A + cos²A) + 1 + 2cos A = 1 + 1 + 2cos A = 2(1 + cos A)','Use the identity sin²A + cos²A = 1, then take 2 common.'],
  ['LHS = 2(1 + cos A) / [sin A (1 + cos A)] = 2/sin A','(1 + cos A) is on top and bottom, so it cancels.'],
  ['= 2 cosec A = RHS','1/sin A is cosec A. Both sides match, so it is proved.']],a:'Hence proved.'}],
ex:{
'8.1':[
 {n:'Q1',q:'In △ABC, right-angled at B, AB = 24 cm, BC = 7 cm. Find (i) sin A, cos A (ii) sin C, cos C.',s:[
  ['AC² = AB² + BC² = 24² + 7² = 576 + 49 = 625, so AC = 25 cm.','We need the hypotenuse first. AC is opposite the right angle at B.'],
  ['(i) sin A = BC/AC = 7/25, cos A = AB/AC = 24/25','For angle A, BC is opposite and AB is adjacent.'],
  ['(ii) sin C = AB/AC = 24/25, cos C = BC/AC = 7/25','For angle C the sides swap: AB is opposite and BC is adjacent.']],a:'sin A = 7/25, cos A = 24/25, sin C = 24/25, cos C = 7/25'},
 {n:'Q2',q:'In △PQR, right-angled at Q, PQ = 12 cm and PR = 13 cm. Find tan P − cot R.',s:[
  ['QR² = PR² − PQ² = 169 − 144 = 25, so QR = 5 cm.','PR is the hypotenuse, so subtract.'],
  ['tan P = opposite/adjacent = QR/PQ = 5/12','For angle P, QR is opposite and PQ is adjacent.'],
  ['cot R = adjacent/opposite = QR/PQ = 5/12','For angle R, QR is adjacent and PQ is opposite.'],
  ['tan P − cot R = 5/12 − 5/12 = 0','']],a:'tan P − cot R = 0'},
 {n:'Q3',q:'If sin A = 3/4, calculate cos A and tan A.',s:[
  ['sin A = BC/AC = 3/4, so take BC = 3k and AC = 4k.','sin is opposite ÷ hypotenuse.'],
  ['AB² = (4k)² − (3k)² = 16k² − 9k² = 7k², so AB = √7 k.','Pythagoras, subtracting from the hypotenuse.'],
  ['cos A = AB/AC = √7k/4k = √7/4','The k cancels.'],
  ['tan A = BC/AB = 3k/√7k = 3/√7','']],a:'cos A = √7/4, tan A = 3/√7'},
 {n:'Q4',q:'Given 15 cot A = 8, find sin A and sec A.',s:[
  ['cot A = 8/15 = AB/BC, so take AB = 8k and BC = 15k.','cot is adjacent ÷ opposite.'],
  ['AC² = 64k² + 225k² = 289k², so AC = 17k.',''],
  ['sin A = BC/AC = 15/17','opposite ÷ hypotenuse'],
  ['sec A = AC/AB = 17/8','sec is hypotenuse ÷ adjacent (the flip of cos).']],a:'sin A = 15/17, sec A = 17/8'},
 {n:'Q5',q:'Given sec θ = 13/12, calculate all other trigonometric ratios.',s:[
  ['sec θ = hypotenuse/adjacent = 13/12, so hypotenuse = 13k, adjacent = 12k.',''],
  ['Opposite² = 169k² − 144k² = 25k², so opposite = 5k.',''],
  ['sin θ = 5/13, cos θ = 12/13, tan θ = 5/12','Use opposite = 5k, adjacent = 12k, hypotenuse = 13k.'],
  ['cosec θ = 13/5, cot θ = 12/5','Flip sin and tan.']],a:'sin θ = 5/13, cos θ = 12/13, tan θ = 5/12, cosec θ = 13/5, cot θ = 12/5'},
 {n:'Q6',q:'If ∠A and ∠B are acute angles such that cos A = cos B, show that ∠A = ∠B.',s:[
  ['Take △ABC right-angled at C, so A and B are its two acute angles.','Putting both angles in one right triangle makes them easy to compare.'],
  ['cos A = AC/AB and cos B = BC/AB','For each angle: adjacent ÷ hypotenuse. AB is the hypotenuse for both.'],
  ['cos A = cos B gives AC/AB = BC/AB, so AC = BC.','Same denominator, so the numerators must be equal.'],
  ['Angles opposite equal sides are equal, so ∠B = ∠A.','AC is opposite ∠B and BC is opposite ∠A (isosceles triangle property).']],a:'Hence ∠A = ∠B.'},
 {n:'Q7',q:'If cot θ = 7/8, evaluate (i) (1 + sin θ)(1 − sin θ) / [(1 + cos θ)(1 − cos θ)]  (ii) cot²θ',s:[
  ['(i) Numerator: (1 + sin θ)(1 − sin θ) = 1 − sin²θ = cos²θ','(a + b)(a − b) = a² − b², then sin²θ + cos²θ = 1.'],
  ['Denominator: (1 + cos θ)(1 − cos θ) = 1 − cos²θ = sin²θ',''],
  ['So the expression = cos²θ/sin²θ = cot²θ = (7/8)² = 49/64','cos ÷ sin is cot.'],
  ['(ii) cot²θ = (7/8)² = 49/64','']],a:'(i) 49/64  (ii) 49/64'},
 {n:'Q8',q:'If 3 cot A = 4, check whether (1 − tan²A)/(1 + tan²A) = cos²A − sin²A or not.',s:[
  ['cot A = 4/3, so tan A = 3/4. Take adjacent = 4k, opposite = 3k, so hypotenuse = 5k.','√(16k² + 9k²) = 5k'],
  ['LHS = (1 − 9/16)/(1 + 9/16) = (7/16)/(25/16) = 7/25',''],
  ['cos A = 4/5 and sin A = 3/5, so RHS = 16/25 − 9/25 = 7/25',''],
  ['LHS = RHS = 7/25','']],a:'Yes, both sides equal 7/25.'},
 {n:'Q9',q:'In △ABC, right-angled at B, if tan A = 1/√3, find (i) sin A cos C + cos A sin C (ii) cos A cos C − sin A sin C',s:[
  ['tan A = BC/AB = 1/√3, so BC = k, AB = √3k, and AC = √(k² + 3k²) = 2k.',''],
  ['sin A = BC/AC = 1/2, cos A = AB/AC = √3/2','For angle A, BC is opposite.'],
  ['sin C = AB/AC = √3/2, cos C = BC/AC = 1/2','For angle C, AB is opposite.'],
  ['(i) (1/2)(1/2) + (√3/2)(√3/2) = 1/4 + 3/4 = 1',''],
  ['(ii) (√3/2)(1/2) − (1/2)(√3/2) = √3/4 − √3/4 = 0','']],a:'(i) 1  (ii) 0'},
 {n:'Q10',q:'In △PQR, right-angled at Q, PR + QR = 25 cm and PQ = 5 cm. Find sin P, cos P and tan P.',s:[
  ['Let QR = x. Then PR = 25 − x.','PR is the hypotenuse.'],
  ['PR² = PQ² + QR²: (25 − x)² = 25 + x²','Pythagoras.'],
  ['625 − 50x + x² = 25 + x², so 50x = 600 and x = 12.','The x² terms cancel.'],
  ['QR = 12 cm, PR = 13 cm',''],
  ['sin P = QR/PR = 12/13, cos P = PQ/PR = 5/13, tan P = QR/PQ = 12/5','For angle P, QR is opposite and PQ is adjacent.']],a:'sin P = 12/13, cos P = 5/13, tan P = 12/5'},
 {n:'Q11',q:'True or false? Justify.\n(i) tan A is always less than 1.\n(ii) sec A = 12/5 for some angle A.\n(iii) cos A is the abbreviation for the cosecant of angle A.\n(iv) cot A is the product of cot and A.\n(v) sin θ = 4/3 for some angle θ.',s:[
  ['(i) False. tan 60° = √3 ≈ 1.73, which is more than 1.','tan can be any positive value, because the opposite side can be longer than the adjacent side.'],
  ['(ii) True. sec A = hypotenuse/adjacent, and 12/5 > 1. A triangle with hypotenuse 12 and adjacent side 5 exists.','sec A is always 1 or more.'],
  ['(iii) False. cos A means cosine of A. Cosecant is written cosec A.',''],
  ['(iv) False. cot A is one symbol. "cot" alone has no meaning.',''],
  ['(v) False. sin θ can never be more than 1, and 4/3 > 1.','The hypotenuse is the longest side.']],a:'(i) F  (ii) T  (iii) F  (iv) F  (v) F'}],
'8.2':[
 {n:'Q1 (i)',q:'Evaluate: sin 60° cos 30° + sin 30° cos 60°',s:[
  ['= (√3/2)(√3/2) + (1/2)(1/2)','Put in values from the table.'],
  ['= 3/4 + 1/4 = 1','']],a:'1'},
 {n:'Q1 (ii)',q:'Evaluate: 2 tan²45° + cos²30° − sin²60°',s:[
  ['= 2(1)² + (√3/2)² − (√3/2)²',''],['= 2 + 3/4 − 3/4 = 2','']],a:'2'},
 {n:'Q1 (iii)',q:'Evaluate: cos 45° / (sec 30° + cosec 30°)',s:[
  ['= (1/√2) / (2/√3 + 2)','sec 30° = 2/√3, cosec 30° = 2.'],
  ['Denominator = (2 + 2√3)/√3, so the value = √3 / [√2(2 + 2√3)] = √3 / [2√2(√3 + 1)]','Dividing by a fraction means multiplying by its flip.'],
  ['Multiply top and bottom by (√3 − 1): √3(√3 − 1) / [2√2 × 2] = (3 − √3)/(4√2)','(√3 + 1)(√3 − 1) = 3 − 1 = 2'],
  ['= (3√2 − √6)/8','Multiply top and bottom by √2 to clear the root.']],a:'(3√2 − √6)/8'},
 {n:'Q1 (iv)',q:'Evaluate: (sin 30° + tan 45° − cosec 60°) / (sec 30° + cos 60° + cot 45°)',s:[
  ['Numerator = 1/2 + 1 − 2/√3 = 3/2 − 2/√3 = (3√3 − 4)/(2√3)',''],
  ['Denominator = 2/√3 + 1/2 + 1 = 3/2 + 2/√3 = (3√3 + 4)/(2√3)',''],
  ['Value = (3√3 − 4)/(3√3 + 4)','The 2√3 cancels.'],
  ['Multiply by (3√3 − 4)/(3√3 − 4): (27 − 24√3 + 16)/(27 − 16) = (43 − 24√3)/11','(3√3)² = 27, and (a − b)² = a² − 2ab + b².']],a:'(43 − 24√3)/11'},
 {n:'Q1 (v)',q:'Evaluate: (5 cos²60° + 4 sec²30° − tan²45°) / (sin²30° + cos²30°)',s:[
  ['Numerator = 5(1/4) + 4(4/3) − 1 = 5/4 + 16/3 − 1',''],
  ['= (15 + 64 − 12)/12 = 67/12','LCM of 4 and 3 is 12.'],
  ['Denominator = sin²30° + cos²30° = 1','Identity sin²A + cos²A = 1.']],a:'67/12'},
 {n:'Q2 (i)',q:'2 tan 30° / (1 + tan²30°) = ?  (A) sin 60° (B) cos 60° (C) tan 60° (D) sin 30°',s:[
  ['= (2/√3) / (1 + 1/3) = (2/√3) / (4/3)',''],['= 6/(4√3) = √3/2 = sin 60°','']],a:'(A) sin 60°'},
 {n:'Q2 (ii)',q:'(1 − tan²45°) / (1 + tan²45°) = ?  (A) tan 90° (B) 1 (C) sin 45° (D) 0',s:[
  ['= (1 − 1)/(1 + 1) = 0/2 = 0','tan 45° = 1']],a:'(D) 0'},
 {n:'Q2 (iii)',q:'sin 2A = 2 sin A is true when A = ?  (A) 0° (B) 30° (C) 45° (D) 60°',s:[
  ['A = 0°: sin 0° = 0 and 2 sin 0° = 0. Both are equal.',''],
  ['Check 30°: sin 60° = √3/2 but 2 sin 30° = 1. Not equal.','Testing one other option shows why only 0° works.']],a:'(A) 0°'},
 {n:'Q2 (iv)',q:'2 tan 30° / (1 − tan²30°) = ?  (A) cos 60° (B) sin 60° (C) tan 60° (D) sin 30°',s:[
  ['= (2/√3) / (1 − 1/3) = (2/√3) / (2/3)',''],['= 3/√3 = √3 = tan 60°','']],a:'(C) tan 60°'},
 {n:'Q3',q:'If tan (A + B) = √3 and tan (A − B) = 1/√3, 0° < A + B ≤ 90°, A > B, find A and B.',s:[
  ['tan (A + B) = √3 = tan 60°, so A + B = 60° … (1)',''],
  ['tan (A − B) = 1/√3 = tan 30°, so A − B = 30° … (2)',''],
  ['Add (1) and (2): 2A = 90°, so A = 45°.',''],
  ['From (1): B = 60° − 45° = 15°','']],a:'A = 45°, B = 15°'},
 {n:'Q4',q:'True or false? Justify.\n(i) sin (A + B) = sin A + sin B\n(ii) sin θ increases as θ increases.\n(iii) cos θ increases as θ increases.\n(iv) sin θ = cos θ for all values of θ.\n(v) cot A is not defined for A = 0°.',s:[
  ['(i) False. Take A = 60°, B = 30°: sin 90° = 1, but sin 60° + sin 30° = (√3 + 1)/2 ≈ 1.37.','One example that fails is enough to prove a statement false.'],
  ['(ii) True. From 0° to 90°, sin goes 0, 1/2, 1/√2, √3/2, 1.',''],
  ['(iii) False. cos goes 1, √3/2, 1/√2, 1/2, 0. It decreases.',''],
  ['(iv) False. They are equal only at 45°. For example, sin 0° = 0 but cos 0° = 1.',''],
  ['(v) True. cot 0° = cos 0°/sin 0° = 1/0, which is not defined.','You cannot divide by 0.']],a:'(i) F  (ii) T  (iii) F  (iv) F  (v) T'}],
'8.3':[
 {n:'Q1',q:'Express sin A, sec A and tan A in terms of cot A.',s:[
  ['cosec²A = 1 + cot²A, so sin A = 1/cosec A = 1/√(1 + cot²A)','sin is the flip of cosec.'],
  ['tan A = 1/cot A','tan and cot are flips.'],
  ['sec²A = 1 + tan²A = 1 + 1/cot²A = (cot²A + 1)/cot²A','Use the second identity.'],
  ['So sec A = √(1 + cot²A) / cot A','']],a:'sin A = 1/√(1 + cot²A), tan A = 1/cot A, sec A = √(1 + cot²A)/cot A'},
 {n:'Q2',q:'Write all the other trigonometric ratios of ∠A in terms of sec A.',s:[
  ['cos A = 1/sec A','Flip.'],
  ['tan²A = sec²A − 1, so tan A = √(sec²A − 1), and cot A = 1/√(sec²A − 1)','From 1 + tan²A = sec²A.'],
  ['sin A = tan A × cos A = √(sec²A − 1)/sec A','tan = sin/cos, so sin = tan × cos.'],
  ['cosec A = 1/sin A = sec A/√(sec²A − 1)','']],a:'cos A = 1/sec A, sin A = √(sec²A − 1)/sec A, tan A = √(sec²A − 1), cosec A = sec A/√(sec²A − 1), cot A = 1/√(sec²A − 1)'},
 {n:'Q3 (i)',q:'9 sec²A − 9 tan²A = ?  (A) 1 (B) 9 (C) 8 (D) 0',s:[
  ['= 9(sec²A − tan²A) = 9 × 1 = 9','sec²A − tan²A = 1']],a:'(B) 9'},
 {n:'Q3 (ii)',q:'(1 + tan θ + sec θ)(1 + cot θ − cosec θ) = ?  (A) 0 (B) 1 (C) 2 (D) −1',s:[
  ['Write in sin and cos: [(cos θ + sin θ + 1)/cos θ] × [(sin θ + cos θ − 1)/sin θ]','Changing everything to sin and cos is the safest first move.'],
  ['Numerator = (sin θ + cos θ)² − 1² = 1 + 2 sin θ cos θ − 1 = 2 sin θ cos θ','(a + b)(a − b) = a² − b², and sin² + cos² = 1.'],
  ['Value = 2 sin θ cos θ / (sin θ cos θ) = 2','']],a:'(C) 2'},
 {n:'Q3 (iii)',q:'(sec A + tan A)(1 − sin A) = ?  (A) sec A (B) sin A (C) cosec A (D) cos A',s:[
  ['= [(1 + sin A)/cos A] × (1 − sin A)',''],
  ['= (1 − sin²A)/cos A = cos²A/cos A = cos A','']],a:'(D) cos A'},
 {n:'Q3 (iv)',q:'(1 + tan²A)/(1 + cot²A) = ?  (A) sec²A (B) −1 (C) cot²A (D) tan²A',s:[
  ['= sec²A / cosec²A','Both identities at once.'],
  ['= (1/cos²A) × sin²A = tan²A','']],a:'(D) tan²A'},
 {n:'Q4 (i)',q:'Prove: (cosec θ − cot θ)² = (1 − cos θ)/(1 + cos θ)',s:[
  ['LHS = (1/sin θ − cos θ/sin θ)² = (1 − cos θ)²/sin²θ',''],
  ['= (1 − cos θ)² / (1 − cos²θ) = (1 − cos θ)² / [(1 − cos θ)(1 + cos θ)]','sin²θ = 1 − cos²θ, then a² − b² = (a − b)(a + b).'],
  ['= (1 − cos θ)/(1 + cos θ) = RHS','Cancel one (1 − cos θ).']],a:'Hence proved.'},
 {n:'Q4 (ii)',q:'Prove: cos A/(1 + sin A) + (1 + sin A)/cos A = 2 sec A',s:[
  ['LHS = [cos²A + (1 + sin A)²] / [cos A (1 + sin A)]','Take LCM.'],
  ['Numerator = cos²A + 1 + 2 sin A + sin²A = 2 + 2 sin A = 2(1 + sin A)','sin²A + cos²A = 1'],
  ['LHS = 2(1 + sin A)/[cos A (1 + sin A)] = 2/cos A = 2 sec A = RHS','']],a:'Hence proved.'},
 {n:'Q4 (iii)',q:'Prove: tan θ/(1 − cot θ) + cot θ/(1 − tan θ) = 1 + sec θ cosec θ',s:[
  ['Write s = sin θ, c = cos θ. First term = (s/c) ÷ [(s − c)/s] = s²/[c(s − c)]','The hint says use sin and cos.'],
  ['Second term = (c/s) ÷ [(c − s)/c] = c²/[s(c − s)] = −c²/[s(s − c)]','Turn (c − s) into −(s − c) so both terms have the same bracket.'],
  ['Sum = (s³ − c³)/[sc(s − c)]','LCM is sc(s − c).'],
  ['= (s − c)(s² + sc + c²)/[sc(s − c)] = (1 + sc)/(sc)','a³ − b³ = (a − b)(a² + ab + b²), and s² + c² = 1.'],
  ['= 1/(sc) + 1 = 1 + sec θ cosec θ = RHS','']],a:'Hence proved.'},
 {n:'Q4 (iv)',q:'Prove: (1 + sec A)/sec A = sin²A/(1 − cos A)',s:[
  ['LHS = (1 + 1/cos A) ÷ (1/cos A) = cos A + 1','Simplify each side separately, as the hint says.'],
  ['RHS = (1 − cos²A)/(1 − cos A) = (1 − cos A)(1 + cos A)/(1 − cos A) = 1 + cos A',''],
  ['LHS = RHS','']],a:'Hence proved.'},
 {n:'Q4 (v)',q:'Prove: (cos A − sin A + 1)/(cos A + sin A − 1) = cosec A + cot A, using cosec²A = 1 + cot²A',s:[
  ['Divide top and bottom by sin A: (cot A − 1 + cosec A)/(cot A + 1 − cosec A)','This brings in cot and cosec, which the identity uses.'],
  ['In the numerator, replace 1 by (cosec²A − cot²A): numerator = (cosec A + cot A) − (cosec A − cot A)(cosec A + cot A)','cosec²A − cot²A = 1, and a² − b² = (a − b)(a + b).'],
  ['= (cosec A + cot A)(1 − cosec A + cot A)','Take (cosec A + cot A) common.'],
  ['The bracket (1 − cosec A + cot A) is the same as the denominator, so it cancels.',''],
  ['LHS = cosec A + cot A = RHS','']],a:'Hence proved.'},
 {n:'Q4 (vi)',q:'Prove: √[(1 + sin A)/(1 − sin A)] = sec A + tan A',s:[
  ['Multiply inside the root by (1 + sin A)/(1 + sin A): √[(1 + sin A)²/(1 − sin²A)]','This makes the denominator a perfect square.'],
  ['= √[(1 + sin A)²/cos²A] = (1 + sin A)/cos A',''],
  ['= 1/cos A + sin A/cos A = sec A + tan A = RHS','']],a:'Hence proved.'},
 {n:'Q4 (vii)',q:'Prove: (sin θ − 2 sin³θ)/(2 cos³θ − cos θ) = tan θ',s:[
  ['LHS = sin θ(1 − 2 sin²θ) / [cos θ(2 cos²θ − 1)]','Take sin θ and cos θ common.'],
  ['1 − 2 sin²θ = 1 − 2(1 − cos²θ) = 2 cos²θ − 1','Replace sin²θ by 1 − cos²θ.'],
  ['Brackets cancel, so LHS = sin θ/cos θ = tan θ = RHS','']],a:'Hence proved.'},
 {n:'Q4 (viii)',q:'Prove: (sin A + cosec A)² + (cos A + sec A)² = 7 + tan²A + cot²A',s:[
  ['Expand: sin²A + 2 sin A cosec A + cosec²A + cos²A + 2 cos A sec A + sec²A','(a + b)² = a² + 2ab + b²'],
  ['sin A cosec A = 1 and cos A sec A = 1, so this is (sin²A + cos²A) + 2 + 2 + cosec²A + sec²A','A ratio times its flip is 1.'],
  ['= 1 + 4 + (1 + cot²A) + (1 + tan²A)','Use both identities.'],
  ['= 7 + tan²A + cot²A = RHS','']],a:'Hence proved.'},
 {n:'Q4 (ix)',q:'Prove: (cosec A − sin A)(sec A − cos A) = 1/(tan A + cot A)',s:[
  ['LHS = [(1 − sin²A)/sin A] × [(1 − cos²A)/cos A] = (cos²A/sin A)(sin²A/cos A)',''],
  ['= sin A cos A',''],
  ['RHS = 1 / (sin A/cos A + cos A/sin A) = 1 / [(sin²A + cos²A)/(sin A cos A)]','Simplify RHS separately.'],
  ['= sin A cos A. So LHS = RHS.','']],a:'Hence proved.'},
 {n:'Q4 (x)',q:'Prove: (1 + tan²A)/(1 + cot²A) = [(1 − tan A)/(1 − cot A)]² = tan²A',s:[
  ['First part: (1 + tan²A)/(1 + cot²A) = sec²A/cosec²A = sin²A/cos²A = tan²A',''],
  ['Second part: 1 − cot A = 1 − 1/tan A = (tan A − 1)/tan A',''],
  ['(1 − tan A) ÷ [(tan A − 1)/tan A] = −tan A','(1 − tan A) = −(tan A − 1)'],
  ['Squaring: (−tan A)² = tan²A. All three are equal.','']],a:'Hence proved.'}]},
mistakes:[
 {q:'If sin A = 3/5, find cos A.',s:['Take BC = 3k and AC = 5k.','AB² = AC² + BC² = 25k² + 9k² = 34k²','AB = √34 k','cos A = AB/AC = √34/5'],w:1,e:'AC is the hypotenuse, so we must subtract: AB² = AC² − BC² = 16k², AB = 4k, and cos A = 4/5. Clue: √34/5 is about 1.17, and cos can never be more than 1.'},
 {q:'Evaluate sin 30° + cos 60°.',s:['sin 30° = 1/2','cos 60° = √3/2','Sum = 1/2 + √3/2 = (1 + √3)/2'],w:1,e:'cos 60° = 1/2 (the cos row is the sin row written backwards). So the answer is 1/2 + 1/2 = 1.'},
 {q:'Find sin 2A when A = 30°.',s:['sin 2A = 2 × sin A, because sin multiplies A','= 2 × sin 30° = 2 × 1/2','= 1'],w:0,e:'sin is not a number, so it cannot multiply A. sin 2A here means sin 60° = √3/2, which is not 1.'}],
cards:[['sin A = ?','opposite / hypotenuse'],['cos A = ?','adjacent / hypotenuse'],['tan A = ?','opposite / adjacent, or sin A / cos A'],['sin²A + cos²A = ?','1'],['1 + tan²A = ?','sec²A'],['1 + cot²A = ?','cosec²A'],['tan 60° = ?','√3'],['cos 30° = ?','√3/2'],['sin 45° = ?','1/√2'],['cosec A = ?','1 / sin A']],
mcq:[
 ['In △ABC, right-angled at B, which side is opposite to angle A?',['BC','AB','AC','None of these'],'BC faces angle A. AC is the hypotenuse.'],
 ['What is the value of sin 45°?',['1/√2','1/2','√3/2','1'],'Middle of the sin row: √(2/4) = 1/√2.'],
 ['If tan A = 1, what is A?',['45°','30°','60°','90°'],'tan 45° = 1, because the opposite and adjacent sides are equal.'],
 ['sec²A − tan²A = ?',['1','0','2','sec A'],'Rearrange 1 + tan²A = sec²A.'],
 ['Which value can sin A never take?',['4/3','0.5','1/√2','√3/2'],'4/3 is bigger than 1, and sin can never be bigger than 1.'],
 ['cos 90° = ?',['0','1','1/2','not defined'],'The last value of the cos row is 0.'],
 ['tan 30° = ?',['1/√3','√3','1','1/2'],'tan 30° = sin 30° ÷ cos 30° = (1/2) ÷ (√3/2) = 1/√3.'],
 ['If sin A = 3/5, then cos A = ?',['4/5','3/4','5/4','5/3'],'Sides 3, 4, 5: cos A = adjacent/hypotenuse = 4/5.'],
 ['cosec 30° = ?',['2','1/2','√2','2/√3'],'cosec is the flip of sin: 1 ÷ (1/2) = 2.'],
 ['Which ratio is not defined at 90°?',['tan 90°','sin 90°','cos 90°','cot 90°'],'tan 90° = sin 90° ÷ cos 90° = 1 ÷ 0, which is not defined.'],
 ['(1 − tan²45°)/(1 + tan²45°) = ?',['0','1','2','1/2'],'tan 45° = 1, so the top is 0.'],
 ['9 sec²A − 9 tan²A = ?',['9','1','0','8'],'9(sec²A − tan²A) = 9 × 1.'],
 ['As A increases from 0° to 90°, cos A…',['decreases from 1 to 0','increases from 0 to 1','stays the same','first increases, then decreases'],'cos 0° = 1 and cos 90° = 0.'],
 ['sin 60° cos 30° + sin 30° cos 60° = ?',['1','0','1/2','√3/2'],'3/4 + 1/4 = 1.'],
 ['If 15 cot A = 8, then sin A = ?',['15/17','8/17','8/15','17/15'],'cot A = 8/15, so sides 8, 15, 17. sin A = 15/17.']],
tips:['Always draw the right triangle and mark the right angle before writing any ratio.','When you know one ratio, write the sides as k, 3k, 5k and so on, then use Pythagoras.','If your sin or cos comes out bigger than 1, you have made a mistake. Go back and check.','In "prove that" questions, work on one side only (usually the harder side) until it matches the other.','Learn the special-angle table by heart. It appears every year in 1-mark and 2-mark questions.','The next chapter, Some Applications of Trigonometry, uses tan the most, so be very quick with tan 30°, 45° and 60°.']
};
