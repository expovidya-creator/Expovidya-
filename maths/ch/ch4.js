window.CH={
title:'Quadratic Equations',
intro:'Turn word problems into ax² + bx + c = 0, solve them by factorisation, and use the discriminant to know the roots before you find them.',
lab:{nav:'Roots lab',title:'Roots lab: let the discriminant decide',text:'Move a, b and c. The <b>discriminant D = b² − 4ac</b> tells you in advance how many real roots there are: <span class="a">two</span>, <span class="g">one repeated</span>, or <span class="o">none</span>. The graph shows why.'},
notes:[
 {h:'1. What is a quadratic equation?',b:'<p>An equation that can be written as <b>ax² + bx + c = 0</b> with <b>a ≠ 0</b>. The highest power of x is 2.</p><p class="note">Always expand and simplify both sides first. If the x² terms cancel, it is <b>not</b> quadratic.</p>'},
 {h:'2. Roots',b:'<p>A number α is a <b>root</b> if aα² + bα + c = 0. A quadratic equation has <b>at most two</b> roots. The roots of the equation are the same as the zeroes of the polynomial ax² + bx + c.</p>'},
 {h:'3. Solving by factorisation',b:'<ol><li>Write in the form ax² + bx + c = 0.</li><li>Split the middle term: two numbers whose product is <b>a × c</b> and sum is <b>b</b>.</li><li>Factorise into two brackets.</li><li>Set each bracket = 0.</li></ol><div class="key">2x² − 5x + 3 = 0 → 2x² − 2x − 3x + 3 = 0 → (2x − 3)(x − 1) = 0 → x = 3/2, 1</div>'},
 {h:'4. Discriminant and nature of roots',b:'<div class="key"><b>D = b² − 4ac</b>, and the roots are x = <span class="fr"><b>−b ± √D</b><i>2a</i></span></div><ul><li><b>D &gt; 0</b>: two distinct real roots</li><li><b>D = 0</b>: two equal real roots, each −b/2a</li><li><b>D &lt; 0</b>: no real roots</li></ul>'}],
tricks:[
 {h:'"Disc" decides',b:'<p>Positive D → <b>two</b> roots. Zero D → <b>twin</b> roots. Negative D → <b>none</b>. Think: you cannot take the square root of a negative number.</p>'},
 {h:'Equal roots? Set D = 0',b:'<p>When a question says "find k so that the roots are equal", write <b>b² − 4ac = 0</b> and solve for k.</p>'},
 {h:'Reject impossible answers',b:'<p>In word problems a length, an age or a number of items cannot be negative. Always write: "x cannot be negative, so x = …".</p>'}],
solve:[
 {t:'Factorise',q:'Solve 6x² − x − 2 = 0 by factorisation.',s:[
  ['a × c = 6 × (−2) = −12. Two numbers with product −12 and sum −1: −4 and 3.',''],
  ['6x² − 4x + 3x − 2 = 2x(3x − 2) + 1(3x − 2) = (3x − 2)(2x + 1)','Group in pairs and take out the common bracket.'],
  ['3x − 2 = 0 or 2x + 1 = 0, so x = 2/3 or x = −1/2','']],a:'x = 2/3, −1/2'},
 {t:'Nature of roots',q:'Find the nature of the roots of 3x² − 2x + 1/3 = 0. If real, find them.',s:[
  ['a = 3, b = −2, c = 1/3',''],
  ['D = (−2)² − 4 × 3 × 1/3 = 4 − 4 = 0','D = 0 means two equal real roots.'],
  ['Each root = −b/2a = 2/6 = 1/3','']],a:'Two equal real roots: 1/3 and 1/3'},
 {t:'Word problem',q:'The product of two consecutive positive integers is 132. Find them.',s:[
  ['Let the integers be x and x + 1. Then x(x + 1) = 132, so x² + x − 132 = 0.',''],
  ['Product −132, sum 1: 12 and −11. So (x + 12)(x − 11) = 0.',''],
  ['x = −12 or 11. The integers are positive, so x = 11.','Reject the negative value.']],a:'11 and 12'}],
ex:{
'4.1':[
 {n:'Q1 (i)–(iv)',q:'Check whether these are quadratic equations:\n(i) (x + 1)² = 2(x − 3)\n(ii) x² − 2x = (−2)(3 − x)\n(iii) (x − 2)(x + 1) = (x − 1)(x + 3)\n(iv) (x − 3)(2x + 1) = x(x + 5)',s:[
  ['(i) x² + 2x + 1 = 2x − 6 → x² + 7 = 0. Degree 2: quadratic.','Expand, bring everything to one side, then look at the highest power.'],
  ['(ii) x² − 2x = −6 + 2x → x² − 4x + 6 = 0. Quadratic.',''],
  ['(iii) x² − x − 2 = x² + 2x − 3 → −3x + 1 = 0. The x² cancels: not quadratic.',''],
  ['(iv) 2x² − 5x − 3 = x² + 5x → x² − 10x − 3 = 0. Quadratic.','']],a:'(i) Yes (ii) Yes (iii) No (iv) Yes'},
 {n:'Q1 (v)–(viii)',q:'Check whether these are quadratic equations:\n(v) (2x − 1)(x − 3) = (x + 5)(x − 1)\n(vi) x² + 3x + 1 = (x − 2)²\n(vii) (x + 2)³ = 2x(x² − 1)\n(viii) x³ − 4x² − x + 1 = (x − 2)³',s:[
  ['(v) 2x² − 7x + 3 = x² + 4x − 5 → x² − 11x + 8 = 0. Quadratic.',''],
  ['(vi) x² + 3x + 1 = x² − 4x + 4 → 7x − 3 = 0. Not quadratic.',''],
  ['(vii) x³ + 6x² + 12x + 8 = 2x³ − 2x → x³ − 6x² − 14x − 8 = 0. Degree 3: not quadratic.','(a + b)³ = a³ + 3a²b + 3ab² + b³'],
  ['(viii) x³ − 4x² − x + 1 = x³ − 6x² + 12x − 8 → 2x² − 13x + 9 = 0. The x³ cancels: quadratic.','']],a:'(v) Yes (vi) No (vii) No (viii) Yes'},
 {n:'Q2',q:'Represent as quadratic equations:\n(i) A rectangular plot has area 528 m²; its length is one more than twice its breadth.\n(ii) The product of two consecutive positive integers is 306.\n(iii) Rohan\'s mother is 26 years older than him. The product of their ages 3 years from now will be 360.\n(iv) A train travels 480 km at a uniform speed. If the speed were 8 km/h less, it would take 3 hours more.',s:[
  ['(i) Breadth = x m, length = 2x + 1. x(2x + 1) = 528 → 2x² + x − 528 = 0',''],
  ['(ii) Integers x and x + 1. x(x + 1) = 306 → x² + x − 306 = 0',''],
  ['(iii) Rohan = x years, mother = x + 26. (x + 3)(x + 29) = 360 → x² + 32x − 273 = 0','In 3 years both are 3 years older.'],
  ['(iv) Speed = u km/h. Time = 480/u. 480/(u − 8) − 480/u = 3 → 480 × 8 = 3u(u − 8) → u² − 8u − 1280 = 0','Time = distance ÷ speed; the slower time is 3 hours more.']],a:'(i) 2x² + x − 528 = 0 (ii) x² + x − 306 = 0 (iii) x² + 32x − 273 = 0 (iv) u² − 8u − 1280 = 0'}],
'4.2':[
 {n:'Q1 (i)',q:'Find the roots by factorisation: x² − 3x − 10 = 0',s:[
  ['Product −10, sum −3: −5 and 2. x² − 5x + 2x − 10 = (x − 5)(x + 2)',''],['x = 5 or x = −2','']],a:'5, −2'},
 {n:'Q1 (ii)',q:'Find the roots by factorisation: 2x² + x − 6 = 0',s:[
  ['a × c = −12; numbers 4 and −3: 2x² + 4x − 3x − 6 = 2x(x + 2) − 3(x + 2) = (2x − 3)(x + 2)',''],['x = 3/2 or x = −2','']],a:'3/2, −2'},
 {n:'Q1 (iii)',q:'Find the roots by factorisation: √2x² + 7x + 5√2 = 0',s:[
  ['a × c = √2 × 5√2 = 10; numbers 5 and 2 (sum 7).',''],
  ['√2x² + 5x + 2x + 5√2 = x(√2x + 5) + √2(√2x + 5) = (√2x + 5)(x + √2)','2x = √2 × √2x, so √2 comes out of the second pair.'],
  ['x = −5/√2 or x = −√2','']],a:'−5/√2, −√2'},
 {n:'Q1 (iv)',q:'Find the roots by factorisation: 2x² − x + 1/8 = 0',s:[
  ['Multiply by 8: 16x² − 8x + 1 = 0','Clear the fraction first.'],
  ['16x² − 4x − 4x + 1 = 4x(4x − 1) − 1(4x − 1) = (4x − 1)²',''],['x = 1/4, 1/4','']],a:'1/4, 1/4'},
 {n:'Q1 (v)',q:'Find the roots by factorisation: 100x² − 20x + 1 = 0',s:[
  ['100x² − 10x − 10x + 1 = 10x(10x − 1) − 1(10x − 1) = (10x − 1)²',''],['x = 1/10, 1/10','']],a:'1/10, 1/10'},
 {n:'Q2 (i)',q:'(Example 1) John and Jivanti together have 45 marbles. Both lost 5 marbles each, and the product of what they now have is 124. How many did each have at the start?',s:[
  ['Let John have x marbles; Jivanti has 45 − x.',''],
  ['After losing 5 each: (x − 5)(40 − x) = 124 → −x² + 45x − 200 = 124 → x² − 45x + 324 = 0',''],
  ['Product 324, sum −45: −36 and −9. (x − 36)(x − 9) = 0 → x = 36 or 9','']],a:'One had 36 marbles and the other 9.'},
 {n:'Q2 (ii)',q:'(Example 1) A cottage industry makes some toys each day. The cost of each toy (₹) is 55 minus the number of toys made that day. One day the total cost was ₹750. How many toys were made?',s:[
  ['Let the number of toys = x. Cost of each = 55 − x.',''],
  ['x(55 − x) = 750 → x² − 55x + 750 = 0',''],
  ['Product 750, sum −55: −25 and −30. (x − 25)(x − 30) = 0 → x = 25 or 30','Both answers make sense here.']],a:'25 toys or 30 toys'},
 {n:'Q3',q:'Find two numbers whose sum is 27 and product is 182.',s:[
  ['Let one number be x; the other is 27 − x. x(27 − x) = 182 → x² − 27x + 182 = 0',''],
  ['Product 182, sum −27: −13 and −14. (x − 13)(x − 14) = 0 → x = 13 or 14','']],a:'13 and 14'},
 {n:'Q4',q:'Find two consecutive positive integers the sum of whose squares is 365.',s:[
  ['Let them be x and x + 1. x² + (x + 1)² = 365 → 2x² + 2x − 364 = 0 → x² + x − 182 = 0',''],
  ['(x + 14)(x − 13) = 0 → x = −14 or 13',''],
  ['Positive, so x = 13','']],a:'13 and 14'},
 {n:'Q5',q:'The altitude of a right triangle is 7 cm less than its base. The hypotenuse is 13 cm. Find the other two sides.',s:[
  ['Let base = x cm, altitude = x − 7 cm. By Pythagoras: x² + (x − 7)² = 13²',''],
  ['2x² − 14x + 49 = 169 → x² − 7x − 60 = 0 → (x − 12)(x + 5) = 0',''],
  ['x = 12 (a length cannot be −5), altitude = 5','']],a:'Base 12 cm, altitude 5 cm'},
 {n:'Q6',q:'The cost of each pottery article (₹) was 3 more than twice the number of articles made that day. The total cost was ₹90. Find the number of articles and the cost of each.',s:[
  ['Let the number of articles = x. Cost of each = 2x + 3.',''],
  ['x(2x + 3) = 90 → 2x² + 3x − 90 = 0',''],
  ['a × c = −180; numbers 15 and −12: 2x² + 15x − 12x − 90 = x(2x + 15) − 6(2x + 15) = (x − 6)(2x + 15)',''],
  ['x = 6 (x = −15/2 is impossible). Cost of each = 2(6) + 3 = ₹15','']],a:'6 articles, ₹15 each'}],
'4.3':[
 {n:'Q1 (i)',q:'Find the nature of the roots of 2x² − 3x + 5 = 0. If real, find them.',s:[
  ['D = b² − 4ac = 9 − 40 = −31','D < 0'],['No real roots','']],a:'No real roots'},
 {n:'Q1 (ii)',q:'Find the nature of the roots of 3x² − 4√3x + 4 = 0. If real, find them.',s:[
  ['D = (4√3)² − 4 × 3 × 4 = 48 − 48 = 0','D = 0: two equal roots.'],
  ['Each root = −b/2a = 4√3/6 = 2/√3','']],a:'Two equal real roots: 2/√3, 2/√3'},
 {n:'Q1 (iii)',q:'Find the nature of the roots of 2x² − 6x + 3 = 0. If real, find them.',s:[
  ['D = 36 − 24 = 12 > 0: two distinct real roots.',''],
  ['x = (6 ± √12)/4 = (6 ± 2√3)/4 = (3 ± √3)/2','√12 = 2√3']],a:'Two distinct real roots: (3 + √3)/2 and (3 − √3)/2'},
 {n:'Q2 (i)',q:'Find k so that 2x² + kx + 3 = 0 has two equal roots.',s:[
  ['Equal roots: D = 0 → k² − 4 × 2 × 3 = 0',''],['k² = 24 → k = ±2√6','']],a:'k = 2√6 or −2√6'},
 {n:'Q2 (ii)',q:'Find k so that kx(x − 2) + 6 = 0 has two equal roots.',s:[
  ['Expand: kx² − 2kx + 6 = 0. a = k, b = −2k, c = 6',''],
  ['D = 4k² − 24k = 0 → 4k(k − 6) = 0',''],
  ['k = 0 would remove x², so it is not a quadratic. So k = 6.','']],a:'k = 6'},
 {n:'Q3',q:'Can a rectangular mango grove have length twice its breadth and area 800 m²? If so, find its length and breadth.',s:[
  ['Breadth = x, length = 2x. 2x² = 800 → x² − 400 = 0',''],
  ['D = 0 − 4(1)(−400) = 1600 > 0, so real roots exist.',''],
  ['x = ±20; breadth cannot be negative, so x = 20','']],a:'Yes. Breadth 20 m, length 40 m'},
 {n:'Q4',q:'Two friends\' ages add up to 20. Four years ago the product of their ages was 48. Is this possible? If so, find their ages.',s:[
  ['Ages x and 20 − x. Four years ago: (x − 4)(16 − x) = 48',''],
  ['−x² + 20x − 64 = 48 → x² − 20x + 112 = 0',''],
  ['D = 400 − 448 = −48 < 0. No real roots.','']],a:'Not possible.'},
 {n:'Q5',q:'Can a rectangular park have perimeter 80 m and area 400 m²? If so, find its length and breadth.',s:[
  ['Length + breadth = 40. Let length = x, breadth = 40 − x. x(40 − x) = 400 → x² − 40x + 400 = 0',''],
  ['D = 1600 − 1600 = 0: equal roots.',''],
  ['x = 40/2 = 20, breadth = 20','The park is a square.']],a:'Yes. Length 20 m, breadth 20 m'}]},
mistakes:[
 {q:'Solve x² − 5x = 0.',s:['x² = 5x','Divide by x: x = 5','So the only root is 5'],w:1,e:'Dividing by x loses the root x = 0. Factorise instead: x(x − 5) = 0, so x = 0 or 5.'},
 {q:'Find D for 2x² − 3x + 5 = 0.',s:['a = 2, b = −3, c = 5','D = b² − 4ac = −9 − 40 = −49','No real roots'],w:1,e:'(−3)² = 9, not −9. D = 9 − 40 = −31. The conclusion (no real roots) happens to be the same, but the working loses marks.'},
 {q:'Consecutive positive integers with product 306.',s:['x(x + 1) = 306 → x² + x − 306 = 0','(x + 18)(x − 17) = 0','x = −18 or 17, so the integers are −18 and 17'],w:2,e:'The integers must be positive and consecutive: x = 17 gives 17 and 18. Reject −18.'}],
cards:[['Standard form?','ax² + bx + c = 0, a ≠ 0'],['Discriminant?','D = b² − 4ac'],['D > 0 means…','two distinct real roots'],['D = 0 means…','two equal roots, each −b/2a'],['D < 0 means…','no real roots'],['Quadratic formula?','x = (−b ± √D) / 2a'],['Splitting the middle term: numbers with…','product a×c and sum b'],['Equal roots condition?','b² − 4ac = 0']],
mcq:[
 ['Which is a quadratic equation?',['(x − 3)(2x + 1) = x(x + 5)','(x − 2)(x + 1) = (x − 1)(x + 3)','x² + 3x + 1 = (x − 2)²','(x + 2)³ = 2x(x² − 1)'],'It simplifies to x² − 10x − 3 = 0.'],
 ['Roots of x² − 3x − 10 = 0 are…',['5 and −2','−5 and 2','10 and −1','3 and −10'],'(x − 5)(x + 2) = 0.'],
 ['The discriminant of 2x² − 6x + 3 = 0 is…',['12','−12','60','24'],'36 − 24 = 12.'],
 ['If D = 0, the quadratic has…',['two equal real roots','no real roots','two distinct real roots','three roots'],'Each root is −b/2a.'],
 ['2x² − 3x + 5 = 0 has…',['no real roots','two equal roots','two distinct real roots','one root 5'],'D = −31 < 0.'],
 ['For 2x² + kx + 3 = 0 to have equal roots, k = …',['±2√6','±6','±√6','24'],'k² = 24.'],
 ['Roots of 100x² − 20x + 1 = 0 are…',['1/10, 1/10','1/20, 1/20','10, 10','1/100, 1'],'(10x − 1)² = 0.'],
 ['Two numbers with sum 27 and product 182 are…',['13 and 14','12 and 15','11 and 16','7 and 26'],'x² − 27x + 182 = 0.'],
 ['Which value of k gives kx(x − 2) + 6 = 0 equal roots?',['6','0','3','−6'],'4k² − 24k = 0 and k ≠ 0.'],
 ['A quadratic equation has at most how many roots?',['2','1','3','infinitely many'],'Degree 2.'],
 ['The roots of x² − 4 = 0 are…',['2 and −2','4 and −4','2 only','16'],'x² = 4.'],
 ['The quadratic formula gives x = …',['(−b ± √(b² − 4ac)) / 2a','(b ± √(b² − 4ac)) / 2a','(−b ± √(b² + 4ac)) / 2a','−b / 2a only'],'This is the standard formula.'],
 ['A park with perimeter 80 m and area 400 m² has length…',['20 m','40 m','10 m','not possible'],'x² − 40x + 400 = 0, D = 0.'],
 ['Two friends\' ages sum to 20; 4 years ago their product was 48. This is…',['not possible','possible: 12 and 8','possible: 10 and 10','possible: 16 and 4'],'D = −48 < 0.'],
 ['If 1 is a root of x² + kx − 3 = 0, then k = …',['2','−2','3','4'],'1 + k − 3 = 0.']],
tips:['Always simplify to ax² + bx + c = 0 before you decide whether an equation is quadratic.','Write D = b² − 4ac with the numbers substituted, and then the conclusion. Each line carries marks.','In word problems, state what x stands for, and reject negative or impossible values with a reason.','Never divide both sides by x: you lose the root x = 0. Factorise instead.','Check your roots by putting one back into the equation.']
};
