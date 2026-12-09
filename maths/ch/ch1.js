window.CH={
title:'Real Numbers',
intro:'Break any number into primes, use those primes to find HCF and LCM, and prove why numbers like √2 can never be fractions.',
lab:{nav:'Factor lab',title:'Factor lab: break two numbers into primes',text:'Type any two numbers. Watch each one split into a <b>factor tree</b>, then see how the primes they share make the <span class="a">HCF</span> and all the primes together make the <span class="o">LCM</span>.'},
notes:[
 {h:'1. Fundamental Theorem of Arithmetic',b:'<p>Every whole number bigger than 1 is either a prime or can be written as a <b>product of primes</b>, and there is only <b>one</b> way to do it (only the order can change).</p><div class="key">3825 = 3 × 3 × 5 × 5 × 17 = 3² × 5² × 17</div><p class="note">Primes are the "building blocks" of all numbers.</p>'},
 {h:'2. HCF and LCM using primes',b:'<ul><li><span class="a">HCF</span> = product of the <b>smallest</b> power of each <b>common</b> prime.</li><li><span class="o">LCM</span> = product of the <b>greatest</b> power of <b>every</b> prime that appears.</li></ul><div class="key">12 = 2² × 3, 18 = 2 × 3²<br>HCF = 2¹ × 3¹ = 6, LCM = 2² × 3² = 36</div>'},
 {h:'3. The product rule (two numbers only)',b:'<p>For any two positive numbers a and b:</p><div class="key"><b>HCF(a, b) × LCM(a, b) = a × b</b></div><p>So if you know three of these, you can find the fourth: LCM = (a × b) ÷ HCF.</p><p class="note">This does <b>not</b> work for three numbers.</p>'},
 {h:'4. Irrational numbers',b:'<p>A number is <b>irrational</b> if it cannot be written as p/q (p, q integers, q ≠ 0). Examples: √2, √3, √5, π.</p><ul><li>If a prime p divides a², then p divides a.</li><li>rational + irrational = irrational</li><li>non-zero rational × irrational = irrational</li></ul>'}],
notesx:'<h3 style="margin-top:26px">5. How to prove √p is irrational (the 6-line method)</h3><div class="card"><ol><li><b>Assume</b> √p = a/b, where a and b are co-prime (no common factor) and b ≠ 0.</li><li>Square both sides: p b² = a².</li><li>So p divides a², which means p divides a. Write a = pc.</li><li>Put it back: p b² = p² c², so b² = p c².</li><li>So p divides b² and therefore p divides b.</li><li>Now p divides both a and b. This <b>contradicts</b> "a and b are co-prime". So √p is irrational.</li></ol><p class="note">For numbers like 3 + 2√5 or 7√5: assume the number is rational, then rearrange to get √5 = (a rational number). That contradicts √5 being irrational.</p></div>',
tricks:[
 {h:'HCF is Humble, LCM is Large',b:'<p><span class="a">HCF</span> takes the <b>smallest</b> powers of only the <b>shared</b> primes. <span class="o">LCM</span> takes the <b>largest</b> powers of <b>all</b> primes.</p><p class="note">HCF ≤ both numbers ≤ LCM. If your HCF is bigger than a number, something is wrong.</p>'},
 {h:'Ends in 0? Needs 2 AND 5',b:'<p>A number ends in 0 only if its primes include both <b>2</b> and <b>5</b>. So 6ⁿ = 2ⁿ × 3ⁿ can never end in 0, because there is no 5.</p>'},
 {h:'Composite in one move',b:'<p>To show a big expression is composite, take out a <b>common factor</b>: 7 × 11 × 13 + 13 = 13 × (77 + 1). Two factors other than 1 means composite.</p>'}],
solve:[
 {t:'HCF and LCM',q:'Find the HCF and LCM of 96 and 404 by prime factorisation. Check HCF × LCM = product.',s:[
  ['96 = 2 × 2 × 2 × 2 × 2 × 3 = 2⁵ × 3','Keep dividing by the smallest prime until you reach 1.'],
  ['404 = 2 × 2 × 101 = 2² × 101','101 is a prime number.'],
  ['HCF = 2² = 4','2 is the only common prime; its smaller power is 2².'],
  ['LCM = 2⁵ × 3 × 101 = 9696','Take the greatest power of every prime: 2⁵, 3¹ and 101¹.'],
  ['Check: 4 × 9696 = 38784 and 96 × 404 = 38784','Both are equal, so the answer is right.']],a:'HCF = 4, LCM = 9696'},
 {t:'Prove irrational',q:'Prove that √3 is irrational.',s:[
  ['Assume √3 is rational: √3 = a/b, where a, b are co-prime integers and b ≠ 0.','This is proof by contradiction: assume the opposite and reach something impossible.'],
  ['Squaring: 3b² = a². So 3 divides a², and therefore 3 divides a.','If a prime divides a², it divides a.'],
  ['Write a = 3c. Then 3b² = 9c², so b² = 3c².',''],
  ['So 3 divides b², and therefore 3 divides b.',''],
  ['3 divides both a and b, but a and b were co-prime. This is a contradiction.','The assumption led to something false, so the assumption itself is false.']],a:'So √3 is irrational.'},
 {t:'Word problem',q:'Two bells ring every 18 minutes and every 24 minutes. If they ring together at 9:00 a.m., when will they next ring together?',s:[
  ['We need the first time that is a multiple of both 18 and 24: the LCM.','"Together again" questions are always LCM questions.'],
  ['18 = 2 × 3², 24 = 2³ × 3',''],
  ['LCM = 2³ × 3² = 72 minutes',''],
  ['9:00 a.m. + 72 minutes = 10:12 a.m.','72 minutes = 1 hour 12 minutes.']],a:'They ring together again at 10:12 a.m.'}],
ex:{
'1.1':[
 {n:'Q1',q:'Express each number as a product of its prime factors:\n(i) 140 (ii) 156 (iii) 3825 (iv) 5005 (v) 7429',s:[
  ['(i) 140 = 2 × 70 = 2 × 2 × 35 = 2 × 2 × 5 × 7 = 2² × 5 × 7','Divide by the smallest prime each time.'],
  ['(ii) 156 = 2 × 78 = 2 × 2 × 39 = 2 × 2 × 3 × 13 = 2² × 3 × 13',''],
  ['(iii) 3825 = 3 × 1275 = 3 × 3 × 425 = 3 × 3 × 5 × 85 = 3 × 3 × 5 × 5 × 17 = 3² × 5² × 17','3825 is odd, so start with 3 (digit sum 18 is divisible by 3).'],
  ['(iv) 5005 = 5 × 1001 = 5 × 7 × 143 = 5 × 7 × 11 × 13',''],
  ['(v) 7429 = 17 × 437 = 17 × 19 × 23','Try primes in order: 2, 3, 5, 7, 11, 13 do not divide 7429; 17 does.']],a:'2² × 5 × 7, 2² × 3 × 13, 3² × 5² × 17, 5 × 7 × 11 × 13, 17 × 19 × 23'},
 {n:'Q2 (i)',q:'Find the LCM and HCF of 26 and 91, and verify LCM × HCF = product of the numbers.',s:[
  ['26 = 2 × 13, 91 = 7 × 13',''],
  ['HCF = 13 (the only common prime)',''],
  ['LCM = 2 × 7 × 13 = 182',''],
  ['Check: 182 × 13 = 2366 and 26 × 91 = 2366','']],a:'HCF = 13, LCM = 182; verified.'},
 {n:'Q2 (ii)',q:'Find the LCM and HCF of 510 and 92, and verify LCM × HCF = product of the numbers.',s:[
  ['510 = 2 × 3 × 5 × 17, 92 = 2² × 23',''],
  ['HCF = 2',''],
  ['LCM = 2² × 3 × 5 × 17 × 23 = 23460','Greatest power of every prime.'],
  ['Check: 23460 × 2 = 46920 and 510 × 92 = 46920','']],a:'HCF = 2, LCM = 23460; verified.'},
 {n:'Q2 (iii)',q:'Find the LCM and HCF of 336 and 54, and verify LCM × HCF = product of the numbers.',s:[
  ['336 = 2⁴ × 3 × 7, 54 = 2 × 3³',''],
  ['HCF = 2¹ × 3¹ = 6','Smallest powers of the common primes 2 and 3.'],
  ['LCM = 2⁴ × 3³ × 7 = 16 × 27 × 7 = 3024',''],
  ['Check: 3024 × 6 = 18144 and 336 × 54 = 18144','']],a:'HCF = 6, LCM = 3024; verified.'},
 {n:'Q3',q:'Find the LCM and HCF by prime factorisation:\n(i) 12, 15 and 21 (ii) 17, 23 and 29 (iii) 8, 9 and 25',s:[
  ['(i) 12 = 2² × 3, 15 = 3 × 5, 21 = 3 × 7. HCF = 3, LCM = 2² × 3 × 5 × 7 = 420',''],
  ['(ii) 17, 23 and 29 are all primes. HCF = 1, LCM = 17 × 23 × 29 = 11339','Different primes share no factor except 1.'],
  ['(iii) 8 = 2³, 9 = 3², 25 = 5². HCF = 1, LCM = 2³ × 3² × 5² = 1800','No prime is common to all three.']],a:'(i) HCF 3, LCM 420 (ii) HCF 1, LCM 11339 (iii) HCF 1, LCM 1800'},
 {n:'Q4',q:'Given that HCF (306, 657) = 9, find LCM (306, 657).',s:[
  ['HCF × LCM = product of the two numbers','This rule works for two numbers.'],
  ['LCM = (306 × 657) ÷ 9',''],
  ['= 306 × 73 = 22338','657 ÷ 9 = 73, which makes the arithmetic easy.']],a:'LCM = 22338'},
 {n:'Q5',q:'Check whether 6ⁿ can end with the digit 0 for any natural number n.',s:[
  ['A number ending in 0 is divisible by 10 = 2 × 5, so its prime factors must include 5.',''],
  ['6ⁿ = (2 × 3)ⁿ = 2ⁿ × 3ⁿ','The only primes in 6ⁿ are 2 and 3.'],
  ['By the Fundamental Theorem of Arithmetic, this factorisation is unique, so 5 can never appear.','There is no other way to write 6ⁿ as a product of primes.']],a:'No, 6ⁿ can never end with 0.'},
 {n:'Q6',q:'Explain why 7 × 11 × 13 + 13 and 7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 are composite numbers.',s:[
  ['7 × 11 × 13 + 13 = 13 × (7 × 11 + 1) = 13 × 78','Take 13 out as a common factor.'],
  ['It has factors other than 1 and itself (like 13), so it is composite.',''],
  ['7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 = 5 × (7 × 6 × 4 × 3 × 2 × 1 + 1) = 5 × 1009','Take 5 out as a common factor.'],
  ['It has 5 as a factor, so it is composite.','']],a:'Both can be written as a product of two numbers bigger than 1, so both are composite.'},
 {n:'Q7',q:'Sonia takes 18 minutes and Ravi takes 12 minutes to go once round a circular path. They start together from the same point in the same direction. After how many minutes will they meet again at the starting point?',s:[
  ['They meet at the start at a time that is a multiple of both 18 and 12: the LCM.',''],
  ['18 = 2 × 3², 12 = 2² × 3',''],
  ['LCM = 2² × 3² = 36','']],a:'They meet again after 36 minutes.'}],
'1.2':[
 {n:'Q1',q:'Prove that √5 is irrational.',s:[
  ['Assume √5 is rational: √5 = a/b, where a and b are co-prime integers and b ≠ 0.','Proof by contradiction.'],
  ['Squaring: 5b² = a². So 5 divides a², and therefore 5 divides a.','If a prime divides a², it divides a.'],
  ['Write a = 5c. Then 5b² = 25c², so b² = 5c².',''],
  ['So 5 divides b², and therefore 5 divides b.',''],
  ['5 divides both a and b, which contradicts "a and b are co-prime".','']],a:'Hence √5 is irrational.'},
 {n:'Q2',q:'Prove that 3 + 2√5 is irrational.',s:[
  ['Assume 3 + 2√5 is rational: 3 + 2√5 = a/b, where a, b are co-prime integers, b ≠ 0.',''],
  ['Then 2√5 = a/b − 3, so √5 = (a − 3b)/(2b).','Get √5 alone on one side.'],
  ['a and b are integers, so (a − 3b)/(2b) is rational. That would make √5 rational.',''],
  ['But √5 is irrational (Exercise 1.2, Q1). This is a contradiction.','']],a:'Hence 3 + 2√5 is irrational.'},
 {n:'Q3 (i)',q:'Prove that 1/√2 is irrational.',s:[
  ['Assume 1/√2 is rational: 1/√2 = a/b, where a, b are co-prime integers, a, b ≠ 0.',''],
  ['Then √2 = b/a, which is rational.','Flip both sides.'],
  ['But √2 is irrational. This is a contradiction.','']],a:'Hence 1/√2 is irrational.'},
 {n:'Q3 (ii)',q:'Prove that 7√5 is irrational.',s:[
  ['Assume 7√5 is rational: 7√5 = a/b, where a, b are co-prime integers, b ≠ 0.',''],
  ['Then √5 = a/(7b), which is rational.','Divide both sides by 7.'],
  ['But √5 is irrational. This is a contradiction.','']],a:'Hence 7√5 is irrational.'},
 {n:'Q3 (iii)',q:'Prove that 6 + √2 is irrational.',s:[
  ['Assume 6 + √2 is rational: 6 + √2 = a/b, where a, b are co-prime integers, b ≠ 0.',''],
  ['Then √2 = a/b − 6 = (a − 6b)/b, which is rational.',''],
  ['But √2 is irrational. This is a contradiction.','']],a:'Hence 6 + √2 is irrational.'}]},
mistakes:[
 {q:'Find the HCF of 24 and 36.',s:['24 = 2³ × 3','36 = 2² × 3²','HCF = 2³ × 3² = 72'],w:2,e:'HCF uses the smallest powers: 2² × 3 = 12. 72 is the LCM. Clue: an HCF can never be bigger than the numbers.'},
 {q:'Find LCM (12, 15, 21) given HCF (12, 15, 21) = 3.',s:['Product rule: HCF × LCM = 12 × 15 × 21','LCM = 3780 ÷ 3 = 1260','So LCM = 1260'],w:0,e:'HCF × LCM = product works only for two numbers. Use primes: LCM = 2² × 3 × 5 × 7 = 420.'},
 {q:'Prove √7 is irrational. (start of a proof)',s:['Assume √7 = a/b, a and b any integers','Then 7b² = a², so 7 divides a','Write a = 7c …'],w:0,e:'You must say a and b are co-prime (and b ≠ 0). The whole contradiction at the end depends on it.'}],
cards:[['Fundamental Theorem of Arithmetic?','Every number > 1 has exactly one prime factorisation'],['HCF uses which powers?','Smallest powers of the common primes'],['LCM uses which powers?','Greatest powers of all the primes'],['HCF × LCM = ?','Product of the two numbers'],['140 in primes?','2² × 5 × 7'],['A number ends in 0 if…','its primes include both 2 and 5'],['rational + irrational = ?','irrational'],['If p (prime) divides a², then…','p divides a']],
mcq:[
 ['The prime factorisation of 140 is…',['2² × 5 × 7','2 × 5 × 7','2² × 35','4 × 5 × 7'],'140 = 2 × 2 × 5 × 7. 35 and 4 are not primes.'],
 ['HCF of 26 and 91 is…',['13','7','26','182'],'26 = 2 × 13 and 91 = 7 × 13; the common prime is 13.'],
 ['If HCF(306, 657) = 9, then LCM(306, 657) is…',['22338','2233','201042','657'],'LCM = 306 × 657 ÷ 9 = 22338.'],
 ['Which of these is irrational?',['√5','√9','0.25','7/3'],'√9 = 3 is rational; √5 cannot be written as p/q.'],
 ['6ⁿ can end with the digit 0 for…',['no natural number n','n = 5','every even n','n = 10'],'6ⁿ = 2ⁿ × 3ⁿ has no factor 5.'],
 ['LCM of 8, 9 and 25 is…',['1800','200','600','1'],'2³ × 3² × 5² = 1800.'],
 ['HCF of 17, 23 and 29 is…',['1','17','29','11339'],'They are different primes, so the only common factor is 1.'],
 ['For any two positive integers a and b, HCF × LCM = …',['a × b','a + b','a ÷ b','a − b'],'This is the product rule for two numbers.'],
 ['7 × 11 × 13 + 13 is…',['composite','prime','irrational','neither prime nor composite'],'It equals 13 × 78.'],
 ['If a prime p divides a², then p also divides…',['a','a + 1','2a only','nothing else'],'This theorem is used in every irrationality proof.'],
 ['3 + 2√5 is…',['irrational','rational','an integer','a prime'],'rational + (non-zero rational × irrational) is irrational.'],
 ['Two runners take 18 min and 12 min per round. They meet again at the start after…',['36 min','6 min','30 min','216 min'],'LCM(18, 12) = 36.'],
 ['The HCF of two numbers is always…',['less than or equal to both numbers','greater than both numbers','equal to their product','an irrational number'],'HCF is a factor of both numbers.'],
 ['HCF of 96 and 404 is…',['4','2','8','12'],'96 = 2⁵ × 3 and 404 = 2² × 101; HCF = 2² = 4.'],
 ['In a proof that √2 is irrational, we assume √2 = a/b where a and b are…',['co-prime integers, b ≠ 0','both even','both prime','any real numbers'],'Co-prime is what leads to the contradiction.']],
tips:['Show the prime factorisation in full (with powers) before writing HCF or LCM. Examiners give marks for it.','Always verify HCF × LCM = product in 2-number questions; it catches mistakes.','For "meet again", "ring together" or "same time" questions, use LCM. For "largest size that fits exactly", use HCF.','In irrationality proofs, write the words "co-prime" and "contradiction". They carry the marks.','For numbers like 5 + 3√2, isolate the root: √2 = (a − 5b)/(3b), then say it contradicts √2 being irrational.']
};
