window.CH={
title:'Polynomials',
intro:'See the zeroes of a polynomial on its graph, and learn the shortcut that links the zeroes to the coefficients.',
lab:{nav:'Graph lab',title:'Graph lab: where does the curve cut the x-axis?',text:'Move the sliders for a, b and c in <b>y = ax² + bx + c</b>. The points where the curve meets the x-axis are the <span class="o">zeroes</span>. Watch the sum and product of the zeroes always match <b>−b/a</b> and <b>c/a</b>.'},
notes:[
 {h:'1. Polynomial and its degree',b:'<p>The <b>degree</b> is the highest power of x.</p><ul><li>Linear: degree 1, e.g. 2x + 3</li><li>Quadratic: degree 2, e.g. x² − 3x + 2</li><li>Cubic: degree 3, e.g. x³ − 4x</li></ul><p class="note">A polynomial of degree n has <b>at most n</b> zeroes.</p>'},
 {h:'2. Zero of a polynomial',b:'<p>A number k is a <b>zero</b> of p(x) if p(k) = 0.</p><div class="key">p(x) = x² − 3x − 4: p(4) = 16 − 12 − 4 = 0, so 4 is a zero.</div><p><b>On a graph</b>, the zeroes are the x-coordinates of the points where the graph <b>meets the x-axis</b>. Count the meeting points to count the zeroes.</p>'},
 {h:'3. Zeroes and coefficients',b:'<p>For ax² + bx + c with zeroes α and β:</p><div class="key">α + β = <span class="fr"><b>−b</b><i>a</i></span> &nbsp; and &nbsp; αβ = <span class="fr"><b>c</b><i>a</i></span></div><p>For a cubic ax³ + bx² + cx + d with zeroes α, β, γ: α + β + γ = −b/a, αβ + βγ + γα = c/a, αβγ = −d/a.</p>'},
 {h:'4. Making a quadratic from its zeroes',b:'<p>If you know the sum S and product P of the zeroes:</p><div class="key"><b>p(x) = k(x² − Sx + P)</b>, k any non-zero number</div><p>Choose k to clear fractions. Sum 1/4, product −1: x² − x/4 − 1, times 4 gives 4x² − x − 4.</p>'}],
tricks:[
 {h:'Sum has a minus, product does not',b:'<p>Sum = <b>−</b>b/a, product = c/a. Say it as "<b>minus b by a, c by a</b>".</p>'},
 {h:'Count the touches',b:'<p>Number of zeroes = number of times the graph meets the x-axis. A curve that only touches the axis at one point still counts as meeting it there.</p><p class="note">A graph that never meets the x-axis has no zeroes.</p>'},
 {h:'Splitting the middle term',b:'<p>For ax² + bx + c, find two numbers that <b>multiply to a × c</b> and <b>add to b</b>. Example: 6x² − 7x − 3 → a × c = −18 → −9 and 2.</p>'}],
solve:[
 {t:'Find zeroes and verify',q:'Find the zeroes of p(x) = x² + 7x + 10 and verify the relationship with the coefficients.',s:[
  ['Two numbers with product 10 and sum 7: 5 and 2. So x² + 7x + 10 = (x + 2)(x + 5).','Splitting the middle term.'],
  ['p(x) = 0 when x + 2 = 0 or x + 5 = 0, so the zeroes are −2 and −5.',''],
  ['Sum of zeroes = −2 + (−5) = −7, and −b/a = −7/1 = −7 ✓','Here a = 1, b = 7, c = 10.'],
  ['Product of zeroes = (−2)(−5) = 10, and c/a = 10/1 = 10 ✓','']],a:'Zeroes −2 and −5; both relationships check out.'},
 {t:'Build a quadratic',q:'Find a quadratic polynomial whose zeroes have sum −3 and product 2.',s:[
  ['Use p(x) = k(x² − Sx + P) with S = −3, P = 2.',''],
  ['p(x) = k(x² − (−3)x + 2) = k(x² + 3x + 2)','Minus a minus becomes plus.'],
  ['Take k = 1: p(x) = x² + 3x + 2','Any non-zero k gives a correct answer.']],a:'x² + 3x + 2'},
 {t:'Read a graph',q:'A graph of y = p(x) crosses the x-axis at x = −2, touches it at x = 1 and crosses again at x = 3. How many zeroes does p(x) have?',s:[
  ['Zeroes are where the graph meets the x-axis.',''],
  ['It meets the axis at three points: −2, 1 and 3.','Touching counts as meeting.']],a:'3 zeroes'}],
ex:{
'2.1':[
 {n:'Q1',q:'The graphs of y = p(x) are given in Fig. 2.10 of the textbook. Find the number of zeroes of p(x) in each case (i) to (vi).',s:[
  ['Rule: the number of zeroes = the number of points where the graph meets the x-axis.',''],
  ['(i) The graph is a straight line parallel to the x-axis. It never meets it: 0 zeroes.',''],
  ['(ii) The graph meets the x-axis at one point: 1 zero.',''],
  ['(iii) The graph meets the x-axis at three points: 3 zeroes.',''],
  ['(iv) The graph meets the x-axis at two points: 2 zeroes.',''],
  ['(v) The graph meets the x-axis at four points: 4 zeroes.',''],
  ['(vi) The graph meets the x-axis at three points: 3 zeroes.','The middle point only touches the axis, but it still counts.']],a:'(i) 0 (ii) 1 (iii) 3 (iv) 2 (v) 4 (vi) 3'}],
'2.2':[
 {n:'Q1 (i)',q:'Find the zeroes of x² − 2x − 8 and verify the relationship between the zeroes and the coefficients.',s:[
  ['x² − 2x − 8 = x² − 4x + 2x − 8 = (x − 4)(x + 2)','Numbers with product −8 and sum −2: −4 and 2.'],
  ['Zeroes: 4 and −2',''],
  ['Sum = 4 + (−2) = 2 = −(−2)/1 = −b/a ✓',''],
  ['Product = 4 × (−2) = −8 = −8/1 = c/a ✓','']],a:'Zeroes 4, −2; verified.'},
 {n:'Q1 (ii)',q:'Find the zeroes of 4s² − 4s + 1 and verify the relationship between the zeroes and the coefficients.',s:[
  ['4s² − 4s + 1 = (2s − 1)²','It is a perfect square: (2s)² − 2(2s)(1) + 1².'],
  ['Zeroes: 1/2 and 1/2','A repeated zero is counted twice.'],
  ['Sum = 1/2 + 1/2 = 1 = −(−4)/4 ✓',''],
  ['Product = 1/2 × 1/2 = 1/4 = c/a ✓','']],a:'Zeroes 1/2, 1/2; verified.'},
 {n:'Q1 (iii)',q:'Find the zeroes of 6x² − 3 − 7x and verify the relationship between the zeroes and the coefficients.',s:[
  ['Rewrite in order: 6x² − 7x − 3','Always arrange in descending powers first.'],
  ['a × c = −18; numbers −9 and 2: 6x² − 9x + 2x − 3 = 3x(2x − 3) + 1(2x − 3) = (3x + 1)(2x − 3)',''],
  ['Zeroes: 3/2 and −1/3',''],
  ['Sum = 3/2 − 1/3 = 7/6 = −(−7)/6 ✓; Product = (3/2)(−1/3) = −1/2 = −3/6 ✓','']],a:'Zeroes 3/2, −1/3; verified.'},
 {n:'Q1 (iv)',q:'Find the zeroes of 4u² + 8u and verify the relationship between the zeroes and the coefficients.',s:[
  ['4u² + 8u = 4u(u + 2)','Take 4u common. Here c = 0.'],
  ['Zeroes: 0 and −2',''],
  ['Sum = 0 + (−2) = −2 = −8/4 ✓',''],
  ['Product = 0 × (−2) = 0 = 0/4 ✓','']],a:'Zeroes 0, −2; verified.'},
 {n:'Q1 (v)',q:'Find the zeroes of t² − 15 and verify the relationship between the zeroes and the coefficients.',s:[
  ['t² − 15 = (t − √15)(t + √15)','a² − b² = (a − b)(a + b). Here b = 0.'],
  ['Zeroes: √15 and −√15',''],
  ['Sum = √15 − √15 = 0 = −0/1 ✓',''],
  ['Product = (√15)(−√15) = −15 = −15/1 ✓','']],a:'Zeroes √15, −√15; verified.'},
 {n:'Q1 (vi)',q:'Find the zeroes of 3x² − x − 4 and verify the relationship between the zeroes and the coefficients.',s:[
  ['a × c = −12; numbers −4 and 3: 3x² − 4x + 3x − 4 = x(3x − 4) + 1(3x − 4) = (x + 1)(3x − 4)',''],
  ['Zeroes: −1 and 4/3',''],
  ['Sum = −1 + 4/3 = 1/3 = −(−1)/3 ✓',''],
  ['Product = (−1)(4/3) = −4/3 = c/a ✓','']],a:'Zeroes −1, 4/3; verified.'},
 {n:'Q2 (i)',q:'Find a quadratic polynomial whose zeroes have sum 1/4 and product −1.',s:[
  ['p(x) = k(x² − Sx + P) = k(x² − x/4 − 1)',''],
  ['Take k = 4 to clear the fraction: 4x² − x − 4','']],a:'4x² − x − 4'},
 {n:'Q2 (ii)',q:'Find a quadratic polynomial whose zeroes have sum √2 and product 1/3.',s:[
  ['p(x) = k(x² − √2x + 1/3)',''],
  ['Take k = 3: 3x² − 3√2x + 1','']],a:'3x² − 3√2x + 1'},
 {n:'Q2 (iii)',q:'Find a quadratic polynomial whose zeroes have sum 0 and product √5.',s:[
  ['p(x) = k(x² − 0·x + √5)',''],
  ['Take k = 1: x² + √5','']],a:'x² + √5'},
 {n:'Q2 (iv)',q:'Find a quadratic polynomial whose zeroes have sum 1 and product 1.',s:[
  ['p(x) = k(x² − 1·x + 1)',''],['Take k = 1: x² − x + 1','']],a:'x² − x + 1'},
 {n:'Q2 (v)',q:'Find a quadratic polynomial whose zeroes have sum −1/4 and product 1/4.',s:[
  ['p(x) = k(x² − (−1/4)x + 1/4) = k(x² + x/4 + 1/4)',''],
  ['Take k = 4: 4x² + x + 1','']],a:'4x² + x + 1'},
 {n:'Q2 (vi)',q:'Find a quadratic polynomial whose zeroes have sum 4 and product 1.',s:[
  ['p(x) = k(x² − 4x + 1)',''],['Take k = 1: x² − 4x + 1','']],a:'x² − 4x + 1'}]},
mistakes:[
 {q:'Zeroes of x² − 5x + 6: verify the sum.',s:['x² − 5x + 6 = (x − 2)(x − 3), zeroes 2 and 3','Sum of zeroes = 5','−b/a = −5/1 = −5, so it does not match'],w:2,e:'b = −5, so −b/a = −(−5)/1 = 5. It matches. Always include the sign of b.'},
 {q:'Find a quadratic with zeroes sum 3 and product −10.',s:['p(x) = x² + Sx + P','= x² + 3x − 10','Check: zeroes −5 and 2'],w:0,e:'The form is x² − Sx + P. So p(x) = x² − 3x − 10, with zeroes 5 and −2 (sum 3 ✓).'},
 {q:'Find the zeroes of 6x² − 3 − 7x.',s:['Take a = 6, b = −3, c = −7','a × c = −42 …'],w:0,e:'Arrange it first: 6x² − 7x − 3. Then a = 6, b = −7, c = −3.'}],
cards:[['Sum of zeroes of ax² + bx + c?','−b/a'],['Product of zeroes?','c/a'],['Quadratic from sum S and product P?','k(x² − Sx + P)'],['Zeroes on a graph?','x-values where the graph meets the x-axis'],['Max zeroes of a cubic?','3'],['Zeroes of x² − 2x − 8?','4 and −2'],['Shape of a quadratic graph?','A parabola (U or ∩)'],['If a > 0 the parabola opens…','upwards (U)']],
mcq:[
 ['A quadratic polynomial can have at most how many zeroes?',['2','1','3','4'],'Degree 2 means at most 2 zeroes.'],
 ['The zeroes of x² − 2x − 8 are…',['4 and −2','−4 and 2','8 and −1','2 and 4'],'(x − 4)(x + 2) = 0.'],
 ['The sum of the zeroes of ax² + bx + c is…',['−b/a','b/a','c/a','−c/a'],'Sum = −b/a.'],
 ['The product of the zeroes of 3x² − x − 4 is…',['−4/3','4/3','1/3','−1/3'],'c/a = −4/3.'],
 ['A quadratic with zeroes sum 4 and product 1 is…',['x² − 4x + 1','x² + 4x + 1','x² − x + 4','x² + 4x − 1'],'x² − Sx + P.'],
 ['If a graph meets the x-axis at 3 points, the polynomial has…',['3 zeroes','2 zeroes','no zeroes','1 zero'],'Each meeting point is a zero.'],
 ['A graph that is a horizontal line above the x-axis has…',['no zeroes','1 zero','2 zeroes','infinitely many zeroes'],'It never meets the x-axis.'],
 ['The zeroes of t² − 15 are…',['√15 and −√15','15 and −15','15 only','0 and 15'],'t² = 15.'],
 ['Zeroes of 4u² + 8u are…',['0 and −2','0 and 2','2 and −2','4 and 8'],'4u(u + 2) = 0.'],
 ['If one zero of x² − 5x + k is 2, then k = …',['6','−6','3','10'],'4 − 10 + k = 0.'],
 ['The degree of 5x³ − 2x + 7 is…',['3','1','5','7'],'Highest power of x is 3.'],
 ['4s² − 4s + 1 has zeroes…',['1/2, 1/2','1, 1','−1/2, −1/2','1/4, 1'],'(2s − 1)² = 0.'],
 ['For x² + 7x + 10, the product of zeroes is…',['10','−10','7','−7'],'c/a = 10.'],
 ['A quadratic with zeroes sum 0 and product √5 is…',['x² + √5','x² − √5','x² + √5x','√5x²'],'k(x² − 0x + √5).'],
 ['If α and β are zeroes of x² − 3x + 2, then α + β = …',['3','−3','2','−2'],'−b/a = 3.']],
tips:['Always write the polynomial in descending powers before reading a, b and c.','For "verify the relationship" questions, show both the sum and the product, each with −b/a or c/a written out.','When building a quadratic, multiply by a number k to remove fractions. Say "where k is any non-zero real number".','In graph questions, count every point where the curve meets or touches the x-axis.','Splitting the middle term: two numbers that multiply to a × c and add to b.']
};
