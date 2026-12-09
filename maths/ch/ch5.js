window.CH={
title:'Arithmetic Progressions',
intro:'Lists that grow by the same step every time: find any term without writing them all, and add up long lists in one line.',
lab:{nav:'Staircase lab',title:'Staircase lab: build an AP step by step',text:'Choose the <b>first term a</b>, the <b>common difference d</b> and the <b>number of terms n</b>. Each bar is one term. The <span class="o">last bar</span> is aₙ = a + (n − 1)d, and the total of all bars is Sₙ.'},
notes:[
 {h:'1. What is an AP?',b:'<p>A list of numbers where each term is got by <b>adding the same fixed number d</b> to the term before it.</p><div class="key">2, 5, 8, 11, … (d = 3) &nbsp;·&nbsp; 10, 7, 4, 1, … (d = −3)</div><p><b>d = a₂ − a₁ = a₃ − a₂ = …</b> must be the same all along. d can be positive, negative or zero.</p>'},
 {h:'2. The nth term',b:'<div class="key"><b>aₙ = a + (n − 1)d</b></div><p>a is the first term, n is the position. Use it to find a term, or to find which term a number is (solve for n). If n is not a whole number, that number is not in the AP.</p><p class="note">nth term from the end: l − (n − 1)d, where l is the last term.</p>'},
 {h:'3. Sum of n terms',b:'<div class="key"><b>Sₙ = <span class="fr"><b>n</b><i>2</i></span>[2a + (n − 1)d]</b> &nbsp; or &nbsp; <b>Sₙ = <span class="fr"><b>n</b><i>2</i></span>(a + l)</b></div><p>Use the second form when you know the last term l.</p><p>Sum of the first n natural numbers: 1 + 2 + … + n = n(n + 1)/2.</p>'},
 {h:'4. Useful links',b:'<ul><li>aₙ = Sₙ − Sₙ₋₁ (a term from the sums)</li><li>Three numbers in AP: take them as a − d, a, a + d.</li><li>If aₙ = pn + q (linear in n), the list is an AP with d = p.</li></ul>'}],
tricks:[
 {h:'"n minus one" steps',b:'<p>To reach the 10th term you take <b>9 steps</b> of d from the first term. That is why aₙ = a + <b>(n − 1)</b>d.</p>'},
 {h:'Gauss\'s pairing',b:'<p>1 + 2 + … + 100: pair the first and last (1 + 100), second and second-last (2 + 99)… Every pair makes 101, and there are 50 pairs: 5050. That is Sₙ = n/2 × (first + last).</p>'},
 {h:'Counting multiples',b:'<p>"How many 3-digit numbers are divisible by 7?" Find the first (105) and last (994), then solve 994 = 105 + (n − 1)7. Answer: n = 128.</p>'}],
solve:[
 {t:'nth term',q:'Find the 20th term of the AP 7, 11, 15, …',s:[
  ['a = 7, d = 11 − 7 = 4, n = 20',''],
  ['a₂₀ = a + 19d = 7 + 19 × 4 = 7 + 76 = 83','19 steps of 4 from the first term.']],a:'a₂₀ = 83'},
 {t:'Which term?',q:'Which term of the AP 21, 18, 15, … is −81?',s:[
  ['a = 21, d = −3, aₙ = −81',''],
  ['−81 = 21 + (n − 1)(−3) → −102 = −3(n − 1) → n − 1 = 34',''],
  ['n = 35','n is a whole number, so −81 is in the AP.']],a:'The 35th term'},
 {t:'Sum',q:'Find the sum of the first 25 terms of the AP 2, 6, 10, …',s:[
  ['a = 2, d = 4, n = 25',''],
  ['S₂₅ = 25/2 × [2 × 2 + 24 × 4] = 25/2 × [4 + 96]',''],
  ['= 25/2 × 100 = 1250','']],a:'S₂₅ = 1250'}],
ex:{
'5.1':[
 {n:'Q1',q:'Does the list form an AP? Why?\n(i) Taxi fare after each km: ₹15 for the first km, ₹8 for each extra km\n(ii) Air left in a cylinder when a pump removes 1/4 of the remaining air each time\n(iii) Cost of digging a well: ₹150 for the first metre, rising by ₹50 for each metre\n(iv) Money in an account each year when ₹10000 is deposited at 8% compound interest',s:[
  ['(i) 15, 23, 31, … Each term is 8 more than the previous: AP (d = 8).',''],
  ['(ii) V, 3V/4, 9V/16, … The differences are V/4, 3V/16 … not equal: not an AP.','Each term is multiplied by 3/4, not increased by a fixed amount.'],
  ['(iii) 150, 200, 250, … Each term is 50 more: AP (d = 50).',''],
  ['(iv) 10000(1.08), 10000(1.08)², 10000(1.08)³, … The differences grow: not an AP.','Compound interest multiplies, it does not add a fixed amount.']],a:'(i) Yes (ii) No (iii) Yes (iv) No'},
 {n:'Q2',q:'Write the first four terms of the AP when:\n(i) a = 10, d = 10 (ii) a = −2, d = 0 (iii) a = 4, d = −3 (iv) a = −1, d = 1/2 (v) a = −1.25, d = −0.25',s:[
  ['(i) 10, 20, 30, 40','Keep adding d.'],['(ii) −2, −2, −2, −2',''],['(iii) 4, 1, −2, −5',''],['(iv) −1, −1/2, 0, 1/2',''],['(v) −1.25, −1.50, −1.75, −2.00','']],a:'See each part above.'},
 {n:'Q3',q:'Write the first term and common difference:\n(i) 3, 1, −1, −3, … (ii) −5, −1, 3, 7, … (iii) 1/3, 5/3, 9/3, 13/3, … (iv) 0.6, 1.7, 2.8, 3.9, …',s:[
  ['(i) a = 3, d = 1 − 3 = −2','d = second term − first term.'],['(ii) a = −5, d = −1 − (−5) = 4',''],['(iii) a = 1/3, d = 5/3 − 1/3 = 4/3',''],['(iv) a = 0.6, d = 1.7 − 0.6 = 1.1','']],a:'(i) 3, −2 (ii) −5, 4 (iii) 1/3, 4/3 (iv) 0.6, 1.1'},
 {n:'Q4 (i)–(viii)',q:'Which are APs? If AP, find d and write three more terms.\n(i) 2, 4, 8, 16 (ii) 2, 5/2, 3, 7/2 (iii) −1.2, −3.2, −5.2, −7.2 (iv) −10, −6, −2, 2\n(v) 3, 3 + √2, 3 + 2√2, 3 + 3√2 (vi) 0.2, 0.22, 0.222, 0.2222 (vii) 0, −4, −8, −12 (viii) −1/2, −1/2, −1/2, −1/2',s:[
  ['(i) Differences 2, 4, 8: not AP.',''],
  ['(ii) d = 1/2: AP. Next: 4, 9/2, 5',''],
  ['(iii) d = −2: AP. Next: −9.2, −11.2, −13.2',''],
  ['(iv) d = 4: AP. Next: 6, 10, 14',''],
  ['(v) d = √2: AP. Next: 3 + 4√2, 3 + 5√2, 3 + 6√2',''],
  ['(vi) Differences 0.02, 0.002: not AP.',''],
  ['(vii) d = −4: AP. Next: −16, −20, −24',''],
  ['(viii) d = 0: AP. Next: −1/2, −1/2, −1/2','A constant list is an AP with d = 0.']],a:'APs: (ii), (iii), (iv), (v), (vii), (viii)'},
 {n:'Q4 (ix)–(xv)',q:'Which are APs? If AP, find d and write three more terms.\n(ix) 1, 3, 9, 27 (x) a, 2a, 3a, 4a (xi) a, a², a³, a⁴ (xii) √2, √8, √18, √32\n(xiii) √3, √6, √9, √12 (xiv) 1², 3², 5², 7² (xv) 1², 5², 7², 73',s:[
  ['(ix) Differences 2, 6, 18: not AP.',''],
  ['(x) d = a: AP. Next: 5a, 6a, 7a',''],
  ['(xi) Differences a² − a, a³ − a² are not equal (in general): not AP.',''],
  ['(xii) √2, 2√2, 3√2, 4√2: d = √2. Next: 5√2, 6√2, 7√2 = √50, √72, √98','Simplify each root first: √8 = 2√2, √18 = 3√2.'],
  ['(xiii) √6 − √3 ≠ √9 − √6: not AP.',''],
  ['(xiv) 1, 9, 25, 49: differences 8, 16, 24: not AP.',''],
  ['(xv) 1, 25, 49, 73: d = 24: AP. Next: 97, 121, 145','']],a:'APs: (x), (xii), (xv)'}],
'5.2':[
 {n:'Q1',q:'Fill in the blanks (a = first term, d = common difference, aₙ = nth term):\n(i) a = 7, d = 3, n = 8, aₙ = ?\n(ii) a = −18, d = ?, n = 10, aₙ = 0\n(iii) a = ?, d = −3, n = 18, aₙ = −5\n(iv) a = −18.9, d = 2.5, n = ?, aₙ = 3.6\n(v) a = 3.5, d = 0, n = 105, aₙ = ?',s:[
  ['(i) a₈ = 7 + 7 × 3 = 28',''],
  ['(ii) 0 = −18 + 9d → d = 2',''],
  ['(iii) −5 = a + 17(−3) → a = −5 + 51 = 46',''],
  ['(iv) 3.6 = −18.9 + (n − 1)2.5 → 22.5 = 2.5(n − 1) → n − 1 = 9 → n = 10',''],
  ['(v) a₁₀₅ = 3.5 + 104 × 0 = 3.5','']],a:'(i) 28 (ii) 2 (iii) 46 (iv) 10 (v) 3.5'},
 {n:'Q2',q:'Choose the correct option and justify:\n(i) 30th term of 10, 7, 4, … is (A) 97 (B) 77 (C) −77 (D) −87\n(ii) 11th term of −3, −1/2, 2, … is (A) 28 (B) 22 (C) −38 (D) −48½',s:[
  ['(i) a = 10, d = −3. a₃₀ = 10 + 29(−3) = 10 − 87 = −77',''],
  ['(ii) a = −3, d = −1/2 − (−3) = 5/2. a₁₁ = −3 + 10 × 5/2 = −3 + 25 = 22','']],a:'(i) (C) −77 (ii) (B) 22'},
 {n:'Q3',q:'Find the missing terms (□):\n(i) 2, □, 26 (ii) □, 13, □, 3 (iii) 5, □, □, 9½ (iv) −4, □, □, □, □, 6 (v) □, 38, □, □, □, −22',s:[
  ['(i) 2 + 2d = 26 → d = 12. Missing: 14','26 is the 3rd term.'],
  ['(ii) a + d = 13, a + 3d = 3 → 2d = −10, d = −5, a = 18. Terms: 18, 13, 8, 3',''],
  ['(iii) 5 + 3d = 9.5 → d = 1.5. Missing: 6.5, 8',''],
  ['(iv) −4 + 5d = 6 → d = 2. Missing: −2, 0, 2, 4',''],
  ['(v) a + d = 38, a + 5d = −22 → 4d = −60, d = −15, a = 53. Missing: 53, 23, 8, −7','']],a:'(i) 14 (ii) 18, 8 (iii) 6½, 8 (iv) −2, 0, 2, 4 (v) 53, 23, 8, −7'},
 {n:'Q4',q:'Which term of the AP 3, 8, 13, 18, … is 78?',s:[
  ['a = 3, d = 5. 78 = 3 + (n − 1)5',''],['75 = 5(n − 1) → n − 1 = 15 → n = 16','']],a:'The 16th term'},
 {n:'Q5',q:'Find the number of terms:\n(i) 7, 13, 19, …, 205 (ii) 18, 15½, 13, …, −47',s:[
  ['(i) a = 7, d = 6. 205 = 7 + (n − 1)6 → 198 = 6(n − 1) → n = 34',''],
  ['(ii) a = 18, d = −2.5. −47 = 18 + (n − 1)(−2.5) → −65 = −2.5(n − 1) → n − 1 = 26 → n = 27','']],a:'(i) 34 (ii) 27'},
 {n:'Q6',q:'Check whether −150 is a term of the AP 11, 8, 5, 2, …',s:[
  ['a = 11, d = −3. −150 = 11 + (n − 1)(−3)',''],
  ['−161 = −3(n − 1) → n − 1 = 161/3 = 53.67','n must be a whole number.']],a:'No, −150 is not a term.'},
 {n:'Q7',q:'Find the 31st term of an AP whose 11th term is 38 and 16th term is 73.',s:[
  ['a + 10d = 38 and a + 15d = 73',''],['Subtract: 5d = 35 → d = 7, a = 38 − 70 = −32',''],['a₃₁ = −32 + 30 × 7 = 178','']],a:'178'},
 {n:'Q8',q:'An AP has 50 terms. Its 3rd term is 12 and last term is 106. Find the 29th term.',s:[
  ['a + 2d = 12 and a + 49d = 106',''],['47d = 94 → d = 2, a = 8',''],['a₂₉ = 8 + 28 × 2 = 64','']],a:'64'},
 {n:'Q9',q:'The 3rd and 9th terms of an AP are 4 and −8. Which term is zero?',s:[
  ['a + 2d = 4, a + 8d = −8 → 6d = −12, d = −2, a = 8',''],['0 = 8 + (n − 1)(−2) → n − 1 = 4 → n = 5','']],a:'The 5th term'},
 {n:'Q10',q:'The 17th term of an AP exceeds its 10th term by 7. Find d.',s:[
  ['a₁₇ − a₁₀ = (a + 16d) − (a + 9d) = 7d',''],['7d = 7 → d = 1','']],a:'d = 1'},
 {n:'Q11',q:'Which term of the AP 3, 15, 27, 39, … will be 132 more than its 54th term?',s:[
  ['a = 3, d = 12. a₅₄ = 3 + 53 × 12 = 639',''],
  ['Required term = 639 + 132 = 771',''],
  ['771 = 3 + (n − 1)12 → n − 1 = 64 → n = 65','Shortcut: 132 ÷ 12 = 11 more steps, so 54 + 11 = 65.']],a:'The 65th term'},
 {n:'Q12',q:'Two APs have the same common difference. The difference between their 100th terms is 100. What is the difference between their 1000th terms?',s:[
  ['Let the first terms be a and b, common difference d.',''],
  ['100th terms: (a + 99d) − (b + 99d) = a − b = 100',''],
  ['1000th terms: (a + 999d) − (b + 999d) = a − b = 100','The d terms cancel every time.']],a:'100'},
 {n:'Q13',q:'How many three-digit numbers are divisible by 7?',s:[
  ['First: 105, last: 994, d = 7','98 is 2-digit and 1001 is 4-digit.'],['994 = 105 + (n − 1)7 → 889 = 7(n − 1) → n − 1 = 127 → n = 128','']],a:'128'},
 {n:'Q14',q:'How many multiples of 4 lie between 10 and 250?',s:[
  ['First: 12, last: 248, d = 4',''],['248 = 12 + (n − 1)4 → 236 = 4(n − 1) → n = 60','']],a:'60'},
 {n:'Q15',q:'For what value of n are the nth terms of 63, 65, 67, … and 3, 10, 17, … equal?',s:[
  ['63 + (n − 1)2 = 3 + (n − 1)7',''],['60 = 5(n − 1) → n − 1 = 12 → n = 13','']],a:'n = 13'},
 {n:'Q16',q:'Find the AP whose 3rd term is 16 and whose 7th term exceeds the 5th term by 12.',s:[
  ['a₇ − a₅ = 2d = 12 → d = 6',''],['a + 2d = 16 → a = 4','']],a:'4, 10, 16, 22, …'},
 {n:'Q17',q:'Find the 20th term from the last term of the AP 3, 8, 13, …, 253.',s:[
  ['Read the AP backwards: 253, 248, 243, … (first term 253, d = −5)',''],['20th term = 253 + 19(−5) = 158','']],a:'158'},
 {n:'Q18',q:'The sum of the 4th and 8th terms is 24 and the sum of the 6th and 10th terms is 44. Find the first three terms.',s:[
  ['(a + 3d) + (a + 7d) = 24 → a + 5d = 12',''],['(a + 5d) + (a + 9d) = 44 → a + 7d = 22',''],['2d = 10 → d = 5, a = −13','']],a:'−13, −8, −3'},
 {n:'Q19',q:'Subba Rao started work in 1995 at ₹5000 a year with an increment of ₹200 each year. In which year did his income reach ₹7000?',s:[
  ['5000, 5200, 5400, …: a = 5000, d = 200',''],['7000 = 5000 + (n − 1)200 → n − 1 = 10 → n = 11',''],['11th year counting 1995 as the 1st: 2005','']],a:'In the 11th year (2005)'},
 {n:'Q20',q:'Ramkali saved ₹5 in the first week and increased her weekly savings by ₹1.75. In which week do her savings become ₹20.75?',s:[
  ['a = 5, d = 1.75, aₙ = 20.75',''],['20.75 = 5 + (n − 1)1.75 → 15.75 = 1.75(n − 1) → n − 1 = 9 → n = 10','']],a:'n = 10'}],
'5.3':[
 {n:'Q1',q:'Find the sum:\n(i) 2, 7, 12, … to 10 terms (ii) −37, −33, −29, … to 12 terms (iii) 0.6, 1.7, 2.8, … to 100 terms (iv) 1/15, 1/12, 1/10, … to 11 terms',s:[
  ['(i) a = 2, d = 5: S₁₀ = 5[4 + 45] = 245',''],
  ['(ii) a = −37, d = 4: S₁₂ = 6[−74 + 44] = −180',''],
  ['(iii) a = 0.6, d = 1.1: S₁₀₀ = 50[1.2 + 108.9] = 5505',''],
  ['(iv) a = 1/15, d = 1/12 − 1/15 = 1/60: S₁₁ = 11/2[2/15 + 10/60] = 11/2 × 9/30 = 33/20','2/15 + 1/6 = 4/30 + 5/30 = 9/30']],a:'(i) 245 (ii) −180 (iii) 5505 (iv) 33/20'},
 {n:'Q2',q:'Find the sums:\n(i) 7 + 10½ + 14 + … + 84 (ii) 34 + 32 + 30 + … + 10 (iii) −5 + (−8) + (−11) + … + (−230)',s:[
  ['(i) d = 3.5. 84 = 7 + (n − 1)3.5 → n = 23. S = 23/2 × (7 + 84) = 1046½','First find n, then use n/2 × (first + last).'],
  ['(ii) d = −2. 10 = 34 − 2(n − 1) → n = 13. S = 13/2 × 44 = 286',''],
  ['(iii) d = −3. −230 = −5 − 3(n − 1) → n = 76. S = 38 × (−235) = −8930','']],a:'(i) 1046½ (ii) 286 (iii) −8930'},
 {n:'Q3 (i)–(v)',q:'In an AP:\n(i) a = 5, d = 3, aₙ = 50: find n and Sₙ\n(ii) a = 7, a₁₃ = 35: find d and S₁₃\n(iii) a₁₂ = 37, d = 3: find a and S₁₂\n(iv) a₃ = 15, S₁₀ = 125: find d and a₁₀\n(v) d = 5, S₉ = 75: find a and a₉',s:[
  ['(i) 50 = 5 + 3(n − 1) → n = 16. S₁₆ = 8(5 + 50) = 440',''],
  ['(ii) 35 = 7 + 12d → d = 7/3. S₁₃ = 13/2(7 + 35) = 273',''],
  ['(iii) 37 = a + 33 → a = 4. S₁₂ = 6(4 + 37) = 246',''],
  ['(iv) a + 2d = 15 and 5(2a + 9d) = 125 → 2a + 9d = 25. From 2a + 4d = 30: 5d = −5, d = −1, a = 17, a₁₀ = 17 − 9 = 8',''],
  ['(v) 9/2(2a + 40) = 75 → 2a + 40 = 50/3 → a = −35/3. a₉ = −35/3 + 40 = 85/3','']],a:'(i) n = 16, 440 (ii) 7/3, 273 (iii) 4, 246 (iv) −1, 8 (v) −35/3, 85/3'},
 {n:'Q3 (vi)–(x)',q:'In an AP:\n(vi) a = 2, d = 8, Sₙ = 90: find n and aₙ\n(vii) a = 8, aₙ = 62, Sₙ = 210: find n and d\n(viii) aₙ = 4, d = 2, Sₙ = −14: find n and a\n(ix) a = 3, n = 8, S = 192: find d\n(x) l = 28, S = 144, 9 terms: find a',s:[
  ['(vi) n/2[4 + 8(n − 1)] = 90 → 4n² − 2n − 90 = 0 → 2n² − n − 45 = 0 → (n − 5)(2n + 9) = 0 → n = 5. a₅ = 2 + 32 = 34',''],
  ['(vii) n/2(8 + 62) = 210 → 35n = 210 → n = 6. 62 = 8 + 5d → d = 54/5',''],
  ['(viii) a = 4 − 2(n − 1) = 6 − 2n. Sₙ = n/2(a + 4) = n(5 − n) = −14 → n² − 5n − 14 = 0 → n = 7. a = 6 − 14 = −8','Reject n = −2.'],
  ['(ix) 192 = 4[6 + 7d] → 48 = 6 + 7d → d = 6',''],
  ['(x) 144 = 9/2(a + 28) → a + 28 = 32 → a = 4','']],a:'(vi) 5, 34 (vii) 6, 54/5 (viii) 7, −8 (ix) 6 (x) 4'},
 {n:'Q4',q:'How many terms of 9, 17, 25, … must be taken to give a sum of 636?',s:[
  ['a = 9, d = 8: n/2[18 + 8(n − 1)] = 636 → n(4n + 5) = 636 → 4n² + 5n − 636 = 0',''],
  ['D = 25 + 10176 = 10201 = 101². n = (−5 ± 101)/8 = 12 or −53/4',''],['n must be a positive whole number: n = 12','']],a:'12 terms'},
 {n:'Q5',q:'First term 5, last term 45, sum 400. Find the number of terms and d.',s:[
  ['400 = n/2(5 + 45) = 25n → n = 16',''],['45 = 5 + 15d → d = 8/3','']],a:'n = 16, d = 8/3'},
 {n:'Q6',q:'First and last terms are 17 and 350, d = 9. How many terms are there and what is their sum?',s:[
  ['350 = 17 + (n − 1)9 → n − 1 = 37 → n = 38',''],['S = 19 × (17 + 350) = 6973','']],a:'38 terms, sum 6973'},
 {n:'Q7',q:'Find the sum of the first 22 terms of an AP with d = 7 and 22nd term 149.',s:[
  ['149 = a + 21 × 7 → a = 2',''],['S₂₂ = 11 × (2 + 149) = 1661','']],a:'1661'},
 {n:'Q8',q:'Find the sum of the first 51 terms of an AP whose 2nd and 3rd terms are 14 and 18.',s:[
  ['d = 18 − 14 = 4, a = 10',''],['S₅₁ = 51/2 × [20 + 50 × 4] = 51/2 × 220 = 5610','']],a:'5610'},
 {n:'Q9',q:'The sum of the first 7 terms is 49 and of 17 terms is 289. Find the sum of the first n terms.',s:[
  ['7/2(2a + 6d) = 49 → a + 3d = 7',''],['17/2(2a + 16d) = 289 → a + 8d = 17',''],['5d = 10 → d = 2, a = 1',''],['Sₙ = n/2[2 + 2(n − 1)] = n/2 × 2n = n²','']],a:'Sₙ = n²'},
 {n:'Q10',q:'Show that aₙ forms an AP and find S₁₅: (i) aₙ = 3 + 4n (ii) aₙ = 9 − 5n',s:[
  ['(i) aₙ₊₁ − aₙ = [3 + 4(n + 1)] − [3 + 4n] = 4, a constant: AP with a = 7, d = 4',''],
  ['S₁₅ = 15/2 (a₁ + a₁₅) = 15/2 (7 + 63) = 525',''],
  ['(ii) aₙ₊₁ − aₙ = −5, a constant: AP with a = 4, d = −5',''],
  ['S₁₅ = 15/2 (4 + (−66)) = −465','a₁₅ = 9 − 75 = −66']],a:'(i) 525 (ii) −465'},
 {n:'Q11',q:'If Sₙ = 4n − n², find the first term, S₂, the second term, the 3rd, 10th and nth terms.',s:[
  ['S₁ = 4 − 1 = 3 = first term. S₂ = 8 − 4 = 4',''],
  ['a₂ = S₂ − S₁ = 1. S₃ = 12 − 9 = 3, so a₃ = S₃ − S₂ = −1',''],
  ['a₁₀ = S₁₀ − S₉ = (40 − 100) − (36 − 81) = −60 + 45 = −15',''],
  ['aₙ = Sₙ − Sₙ₋₁ = (4n − n²) − [4(n − 1) − (n − 1)²] = 5 − 2n','']],a:'a₁ = 3, S₂ = 4, a₂ = 1, a₃ = −1, a₁₀ = −15, aₙ = 5 − 2n'},
 {n:'Q12',q:'Find the sum of the first 40 positive integers divisible by 6.',s:[
  ['6, 12, …, 240 (40th term = 6 × 40)',''],['S₄₀ = 20 × (6 + 240) = 4920','']],a:'4920'},
 {n:'Q13',q:'Find the sum of the first 15 multiples of 8.',s:[
  ['8, 16, …, 120',''],['S₁₅ = 15/2 × (8 + 120) = 960','']],a:'960'},
 {n:'Q14',q:'Find the sum of the odd numbers between 0 and 50.',s:[
  ['1, 3, 5, …, 49: 49 = 1 + 2(n − 1) → n = 25',''],['S = 25/2 × (1 + 49) = 625','']],a:'625'},
 {n:'Q15',q:'A penalty for delay is ₹200 for the first day, ₹250 for the second, ₹300 for the third, and so on. Find the penalty for a 30-day delay.',s:[
  ['a = 200, d = 50, n = 30',''],['S₃₀ = 15 × [400 + 29 × 50] = 15 × 1850 = 27750','']],a:'₹27750'},
 {n:'Q16',q:'₹700 is given as seven prizes, each ₹20 less than the one before. Find each prize.',s:[
  ['Let the first prize be ₹a; d = −20, n = 7',''],['7/2[2a − 120] = 700 → 2a − 120 = 200 → a = 160','']],a:'₹160, 140, 120, 100, 80, 60, 40'},
 {n:'Q17',q:'Each section of Class I plants 1 tree, Class II plants 2 trees, …, up to Class XII. Each class has 3 sections. How many trees are planted?',s:[
  ['Trees per set of sections: 1 + 2 + … + 12 = 12/2 × 13 = 78',''],['Three sections of each class: 3 × 78 = 234','']],a:'234 trees'},
 {n:'Q18',q:'A spiral is made of 13 semicircles with radii 0.5, 1.0, 1.5, … cm. Find its total length (π = 22/7).',s:[
  ['Length of a semicircle = πr. Lengths: π(0.5), π(1.0), π(1.5), … (13 terms)',''],
  ['Sum of radii = 13/2 × (0.5 + 6.5) = 45.5','The 13th radius is 0.5 × 13 = 6.5.'],
  ['Total length = 22/7 × 45.5 = 143 cm','']],a:'143 cm'},
 {n:'Q19',q:'200 logs are stacked: 20 in the bottom row, 19 in the next, 18 in the next, and so on. How many rows, and how many logs in the top row?',s:[
  ['a = 20, d = −1: n/2[40 − (n − 1)] = 200 → n(41 − n) = 400 → n² − 41n + 400 = 0',''],
  ['(n − 16)(n − 25) = 0 → n = 16 or 25',''],
  ['n = 25 gives a₂₅ = 20 − 24 = −4 logs: impossible. So n = 16, top row a₁₆ = 20 − 15 = 5','']],a:'16 rows, 5 logs in the top row'},
 {n:'Q20',q:'In a potato race, the bucket is 5 m from the first potato and the 10 potatoes are 3 m apart. The runner brings each potato back one at a time. Find the total distance.',s:[
  ['Distances to each potato: 5, 8, 11, … m. Each is run there and back.',''],
  ['Total = 2 × (5 + 8 + … to 10 terms) = 2 × 10/2 × [10 + 27] = 2 × 185','S₁₀ = 5 × (2 × 5 + 9 × 3) = 185'],
  ['= 370 m','']],a:'370 m'}],
'5.4':[
 {n:'Q1',q:'(Optional) Which term of 121, 117, 113, … is its first negative term?',s:[
  ['aₙ = 121 − 4(n − 1) = 125 − 4n < 0 → n > 31.25',''],['The first whole number above 31.25 is 32 (a₃₂ = −3).','']],a:'The 32nd term'},
 {n:'Q2',q:'(Optional) The sum of the 3rd and 7th terms is 6 and their product is 8. Find the sum of the first 16 terms.',s:[
  ['(a + 2d) + (a + 6d) = 6 → a + 4d = 3, so a + 2d = 3 − 2d and a + 6d = 3 + 2d',''],
  ['(3 − 2d)(3 + 2d) = 8 → 9 − 4d² = 8 → d = ±1/2',''],
  ['d = 1/2: a = 1, S₁₆ = 8[2 + 7.5] = 76. d = −1/2: a = 5, S₁₆ = 8[10 − 7.5] = 20','']],a:'76 or 20'},
 {n:'Q3',q:'(Optional) Ladder rungs are 25 cm apart, decreasing uniformly from 45 cm at the bottom to 25 cm at the top. Top and bottom rungs are 2½ m apart. Find the total length of wood.',s:[
  ['Number of rungs = 250/25 + 1 = 11',''],['Total = 11/2 × (45 + 25) = 385 cm','']],a:'385 cm'},
 {n:'Q4',q:'(Optional) Houses are numbered 1 to 49. Find x such that the sum of numbers before house x equals the sum after it.',s:[
  ['Sum before = (x − 1)x/2. Sum after = 49 × 50/2 − x(x + 1)/2',''],
  ['x² − x = 2450 − x² − x → 2x² = 2450 → x² = 1225 → x = 35','']],a:'x = 35'},
 {n:'Q5',q:'(Optional) A terrace has 15 steps, each 50 m long, with rise 1/4 m and tread 1/2 m. Find the total volume of concrete.',s:[
  ['Step k has height k/4 m: volume = (k/4) × (1/2) × 50 = 25k/4 m³',''],
  ['Total = 25/4 × (1 + 2 + … + 15) = 25/4 × 120 = 750 m³','']],a:'750 m³'}]},
mistakes:[
 {q:'Find the 10th term of 5, 9, 13, …',s:['a = 5, d = 4','a₁₀ = a + 10d = 5 + 40','= 45'],w:1,e:'aₙ = a + (n − 1)d, so a₁₀ = 5 + 9 × 4 = 41.'},
 {q:'Find d for the AP 10, 7, 4, …',s:['d = 10 − 7','d = 3','So the terms increase by 3'],w:0,e:'d = second − first = 7 − 10 = −3. The terms decrease.'},
 {q:'Is −150 a term of 11, 8, 5, …?',s:['−150 = 11 + (n − 1)(−3)','n − 1 = 53.67','So −150 is the 54th term'],w:2,e:'n must be a whole number. 53.67 is not, so −150 is not a term of this AP.'}],
cards:[['nth term?','aₙ = a + (n − 1)d'],['Sum of n terms?','n/2 [2a + (n − 1)d]'],['Sum using last term?','n/2 (a + l)'],['Common difference?','d = a₂ − a₁'],['nth term from sums?','aₙ = Sₙ − Sₙ₋₁'],['1 + 2 + … + n?','n(n + 1)/2'],['Three terms in AP?','a − d, a, a + d'],['nth term from the end?','l − (n − 1)d']],
mcq:[
 ['The common difference of 3, 1, −1, −3, … is…',['−2','2','1','−1'],'1 − 3 = −2.'],
 ['The 30th term of 10, 7, 4, … is…',['−77','77','−87','97'],'10 + 29(−3).'],
 ['Which term of 3, 8, 13, … is 78?',['16th','15th','17th','25th'],'78 = 3 + 5(n − 1).'],
 ['How many three-digit numbers are divisible by 7?',['128','129','127','140'],'105 to 994.'],
 ['The sum 1 + 2 + 3 + … + 100 is…',['5050','5000','10100','5100'],'100 × 101 / 2.'],
 ['Which is an AP?',['−10, −6, −2, 2','2, 4, 8, 16','1, 3, 9, 27','0.2, 0.22, 0.222'],'d = 4 throughout.'],
 ['The sum of the first 15 multiples of 8 is…',['960','840','1020','120'],'15/2 × (8 + 120).'],
 ['If aₙ = 3 + 4n, the common difference is…',['4','3','7','1'],'Coefficient of n.'],
 ['If Sₙ = n², then a₁₀ is…',['19','100','10','21'],'S₁₀ − S₉ = 100 − 81.'],
 ['The sum of odd numbers from 1 to 49 is…',['625','600','650','1225'],'25 terms: 25².'],
 ['The 11th term of −3, −1/2, 2, … is…',['22','28','−38','25'],'−3 + 10 × 5/2.'],
 ['The nth term of 7, 13, 19, … is…',['6n + 1','7n','6n + 7','n + 6'],'7 + (n − 1)6.'],
 ['In an AP, a = 5, d = 3, aₙ = 50. Then n = …',['16','15','17','45'],'50 = 5 + 3(n − 1).'],
 ['Two APs have the same d. Their 100th terms differ by 100. Their 1000th terms differ by…',['100','1000','900','10'],'The difference is always a − b.'],
 ['Sum of the first 40 multiples of 6 is…',['4920','4800','2460','240'],'20 × (6 + 240).']],
tips:['Write a, d and n clearly before using any formula. Most mistakes come from a wrong d.','For "which term is …" questions, if n comes out as a fraction or negative, say clearly that the number is not a term.','In sum questions, use Sₙ = n/2 (a + l) whenever the last term is given: it is quicker and safer.','In word problems (salary, savings, logs, seats), write the first few terms as an AP to see a and d.','When a quadratic in n appears, reject values that are negative, fractional or give impossible terms.']
};
