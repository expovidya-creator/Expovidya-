window.CH={
title:'Probability',
intro:'Measure how likely something is with a number from 0 to 1: count the favourable outcomes and divide by all possible outcomes.',
lab:{nav:'Chance lab',title:'Chance lab: toss, roll and compare',text:'Pick an experiment and press <b>Roll</b> many times. The <span class="a">blue bars</span> show what actually happened; the <span class="o">red marks</span> show the theoretical probability. The more you roll, the closer they get.'},
notes:[
 {h:'1. The formula',b:'<div class="key">P(E) = <span class="fr"><b>number of outcomes favourable to E</b><i>total number of possible outcomes</i></span></div><p>This works when all outcomes are <b>equally likely</b> (fair coin, fair die, well-shuffled cards, drawing "at random").</p>'},
 {h:'2. Key facts',b:'<ul><li>0 ≤ P(E) ≤ 1. A probability can never be negative or more than 1.</li><li>P(sure event) = 1; P(impossible event) = 0.</li><li><b>P(not E) = 1 − P(E)</b> (complementary events).</li><li>The probabilities of all elementary events add up to 1.</li></ul>'},
 {h:'3. Standard sample spaces',b:'<ul><li>One coin: {H, T} — 2 outcomes</li><li>Two coins: {HH, HT, TH, TT} — 4. Three coins: 8</li><li>One die: {1, 2, 3, 4, 5, 6} — 6</li><li>Two dice: 6 × 6 = 36 pairs (1,1), (1,2), … (6,6)</li></ul>'},
 {h:'4. A deck of 52 cards',b:'<ul><li>4 suits of 13: ♠ spades, ♣ clubs (black); ♥ hearts, ♦ diamonds (red)</li><li>26 red, 26 black</li><li>Each suit: A, 2–10, J, Q, K</li><li><b>Face cards</b>: J, Q, K → 12 in all (6 red)</li><li>4 aces, 4 kings, 4 queens, 4 jacks</li></ul>'}],
tricks:[
 {h:'"Not" → 1 minus',b:'<p>Whenever you see "not", "at least once" or "will lose", find the easier opposite event and subtract from 1.</p><div class="key">P(5 at least once in two throws) = 1 − P(no 5) = 1 − 25/36 = 11/36</div>'},
 {h:'List before you count',b:'<p>Write the outcomes out (HHH, HHT, …) or draw a 6 × 6 grid for two dice. Counting from a list avoids most mistakes.</p>'},
 {h:'Equally likely?',b:'<p>"Two heads, two tails, one of each" are <b>not</b> equally likely: one of each happens in 2 ways (HT, TH). Always count basic outcomes.</p>'}],
solve:[
 {t:'Bag of balls',q:'A bag has 4 red, 5 blue and 3 green balls. One is drawn at random. Find P(blue) and P(not green).',s:[
  ['Total balls = 4 + 5 + 3 = 12',''],
  ['P(blue) = 5/12',''],
  ['P(green) = 3/12 = 1/4, so P(not green) = 1 − 1/4 = 3/4','']],a:'P(blue) = 5/12, P(not green) = 3/4'},
 {t:'Two dice',q:'Two dice are thrown. Find the probability that the sum is 8.',s:[
  ['Total outcomes = 36',''],
  ['Sum 8: (2,6), (3,5), (4,4), (5,3), (6,2) → 5 outcomes','(3,5) and (5,3) are different outcomes.'],
  ['P(sum 8) = 5/36','']],a:'5/36'},
 {t:'Cards',q:'One card is drawn from a deck of 52. Find the probability of a black face card.',s:[
  ['Face cards: J, Q, K in each suit = 12. Black suits: spades and clubs.',''],
  ['Black face cards = 3 × 2 = 6',''],
  ['P = 6/52 = 3/26','']],a:'3/26'}],
ex:{
'14.1':[
 {n:'Q1',q:'Complete:\n(i) P(E) + P(not E) = ____\n(ii) The probability of an event that cannot happen is ____; it is called ____.\n(iii) The probability of an event certain to happen is ____; it is called ____.\n(iv) The sum of the probabilities of all elementary events is ____.\n(v) The probability of an event is ≥ ____ and ≤ ____.',s:[
  ['(i) 1',''],['(ii) 0, an impossible event',''],['(iii) 1, a sure (certain) event',''],['(iv) 1',''],['(v) 0 and 1','']],a:'(i) 1 (ii) 0, impossible (iii) 1, sure (iv) 1 (v) 0, 1'},
 {n:'Q2',q:'Which experiments have equally likely outcomes?\n(i) A car starts or does not start.\n(ii) A player shoots or misses a basket.\n(iii) A true-false answer is right or wrong.\n(iv) A baby is a boy or a girl.',s:[
  ['(i) Not equally likely: it depends on the car\'s condition.',''],
  ['(ii) Not equally likely: it depends on the player\'s skill.',''],
  ['(iii) Equally likely (when guessing): two choices, one correct.',''],
  ['(iv) Equally likely (taken as equally likely).','']],a:'(iii) and (iv)'},
 {n:'Q3',q:'Why is tossing a coin a fair way to decide which team gets the ball?',s:[
  ['Head and tail are equally likely, each with probability 1/2.',''],
  ['The result of a single toss cannot be predicted, so neither team has an advantage.','']],a:'Both outcomes are equally likely and unpredictable.'},
 {n:'Q4',q:'Which cannot be a probability? (A) 2/3 (B) −1.5 (C) 15% (D) 0.7',s:[['A probability must lie between 0 and 1. −1.5 is negative.','']],a:'(B) −1.5'},
 {n:'Q5',q:'If P(E) = 0.05, find P(not E).',s:[['P(not E) = 1 − 0.05 = 0.95','']],a:'0.95'},
 {n:'Q6',q:'A bag has only lemon candies. Malini takes one without looking. Find P(orange) and P(lemon).',s:[
  ['There are no orange candies: impossible event, P = 0',''],['Every candy is lemon: sure event, P = 1','']],a:'(i) 0 (ii) 1'},
 {n:'Q7',q:'The probability that 2 students do not share a birthday is 0.992. Find the probability that they do.',s:[['P(same) = 1 − 0.992 = 0.008','Complementary events.']],a:'0.008'},
 {n:'Q8',q:'A bag has 3 red and 5 black balls. Find P(red) and P(not red).',s:[
  ['Total = 8. P(red) = 3/8',''],['P(not red) = 1 − 3/8 = 5/8','']],a:'(i) 3/8 (ii) 5/8'},
 {n:'Q9',q:'A box has 5 red, 8 white and 4 green marbles. Find P(red), P(white), P(not green).',s:[
  ['Total = 17',''],['P(red) = 5/17, P(white) = 8/17',''],['P(not green) = 1 − 4/17 = 13/17','']],a:'(i) 5/17 (ii) 8/17 (iii) 13/17'},
 {n:'Q10',q:'A piggy bank has 100 coins of 50p, 50 of ₹1, 20 of ₹2 and 10 of ₹5. One falls out. Find P(50p) and P(not ₹5).',s:[
  ['Total = 100 + 50 + 20 + 10 = 180',''],['P(50p) = 100/180 = 5/9',''],['P(not ₹5) = 1 − 10/180 = 170/180 = 17/18','']],a:'(i) 5/9 (ii) 17/18'},
 {n:'Q11',q:'A tank has 5 male and 8 female fish. One is taken at random. Find P(male).',s:[['Total = 13. P(male) = 5/13','']],a:'5/13'},
 {n:'Q12',q:'An arrow stops at one of 1, 2, …, 8 (equally likely). Find P(8), P(odd), P(> 2), P(< 9).',s:[
  ['(i) P(8) = 1/8',''],['(ii) Odd: 1, 3, 5, 7 → 4/8 = 1/2',''],['(iii) Greater than 2: 3 to 8 → 6/8 = 3/4',''],['(iv) Less than 9: all 8 → 8/8 = 1','A sure event.']],a:'(i) 1/8 (ii) 1/2 (iii) 3/4 (iv) 1'},
 {n:'Q13',q:'A die is thrown once. Find P(prime), P(between 2 and 6), P(odd).',s:[
  ['(i) Primes: 2, 3, 5 → 3/6 = 1/2',''],['(ii) Between 2 and 6: 3, 4, 5 → 3/6 = 1/2','"Between" does not include 2 and 6.'],['(iii) Odd: 1, 3, 5 → 1/2','']],a:'(i) 1/2 (ii) 1/2 (iii) 1/2'},
 {n:'Q14',q:'One card is drawn from 52. Find the probability of (i) a red king (ii) a face card (iii) a red face card (iv) the jack of hearts (v) a spade (vi) the queen of diamonds.',s:[
  ['(i) Red kings: 2 → 2/52 = 1/26',''],['(ii) Face cards: 12 → 12/52 = 3/13',''],['(iii) Red face cards: 6 → 6/52 = 3/26',''],
  ['(iv) Jack of hearts: 1 → 1/52',''],['(v) Spades: 13 → 13/52 = 1/4',''],['(vi) Queen of diamonds: 1 → 1/52','']],a:'1/26, 3/13, 3/26, 1/52, 1/4, 1/52'},
 {n:'Q15',q:'The 10, J, Q, K, A of diamonds are shuffled face down. (i) P(queen)? (ii) The queen is set aside. Find P(ace) and P(queen) for the second card.',s:[
  ['(i) 1 queen out of 5: 1/5',''],['(ii) 4 cards are left. (a) P(ace) = 1/4',''],['(b) No queen left: P(queen) = 0','']],a:'(i) 1/5 (ii) (a) 1/4 (b) 0'},
 {n:'Q16',q:'12 defective pens are mixed with 132 good ones. One is taken out. Find P(good).',s:[['Total = 144. P(good) = 132/144 = 11/12','']],a:'11/12'},
 {n:'Q17',q:'(i) 20 bulbs include 4 defective. P(defective)? (ii) The bulb drawn was good and is not replaced. P(next is not defective)?',s:[
  ['(i) 4/20 = 1/5',''],['(ii) 19 bulbs left, of which 4 defective and 15 good: P = 15/19','One good bulb was removed.']],a:'(i) 1/5 (ii) 15/19'},
 {n:'Q18',q:'Discs numbered 1 to 90; one is drawn. Find P(two-digit), P(perfect square), P(divisible by 5).',s:[
  ['(i) Two-digit numbers: 10 to 90 → 81. P = 81/90 = 9/10',''],
  ['(ii) Perfect squares: 1, 4, 9, …, 81 → 9. P = 9/90 = 1/10',''],
  ['(iii) Multiples of 5: 5, 10, …, 90 → 18. P = 18/90 = 1/5','']],a:'(i) 9/10 (ii) 1/10 (iii) 1/5'},
 {n:'Q19',q:'A die has faces A, B, C, D, E, A. Find P(A) and P(D).',s:[['A appears on 2 faces: P(A) = 2/6 = 1/3',''],['D appears on 1 face: P(D) = 1/6','']],a:'(i) 1/3 (ii) 1/6'},
 {n:'Q20',q:'(Not for exams) A die is dropped at random on a 3 m × 2 m rectangle containing a circle of diameter 1 m. Find the probability that it lands inside the circle.',s:[
  ['Area of rectangle = 6 m²; area of circle = π(0.5)² = π/4 m²',''],['P = (π/4)/6 = π/24','Probability by area.']],a:'π/24'},
 {n:'Q21',q:'144 pens include 20 defective. Nuri buys only good pens. Find P(she buys) and P(she does not buy).',s:[
  ['Good pens = 124. P(buy) = 124/144 = 31/36',''],['P(not buy) = 20/144 = 5/36','']],a:'(i) 31/36 (ii) 5/36'},
 {n:'Q22',q:'(i) Complete the table of probabilities of the sum on two dice (2 to 12). (ii) A student says each of the 11 sums has probability 1/11. Do you agree?',s:[
  ['Count the pairs for each sum out of 36: 2 → 1, 3 → 2, 4 → 3, 5 → 4, 6 → 5, 7 → 6, 8 → 5, 9 → 4, 10 → 3, 11 → 2, 12 → 1',''],
  ['(i) Probabilities: 1/36, 2/36, 3/36, 4/36, 5/36, 6/36, 5/36, 4/36, 3/36, 2/36, 1/36',''],
  ['(ii) No. The 11 sums are not equally likely: 7 can happen in 6 ways but 2 in only 1 way.','']],a:'(ii) Disagree: the sums are not equally likely.'},
 {n:'Q23',q:'A coin is tossed 3 times. Hanif wins if all three results are the same. Find P(Hanif loses).',s:[
  ['Outcomes: HHH, HHT, HTH, HTT, THH, THT, TTH, TTT → 8',''],['He wins on HHH, TTT: P(win) = 2/8 = 1/4',''],['P(lose) = 1 − 1/4 = 3/4','']],a:'3/4'},
 {n:'Q24',q:'A die is thrown twice. Find P(5 does not come up either time) and P(5 comes up at least once).',s:[
  ['36 outcomes. No 5 in either throw: 5 × 5 = 25 outcomes. P = 25/36',''],['At least one 5 = 1 − 25/36 = 11/36','']],a:'(i) 25/36 (ii) 11/36'},
 {n:'Q25',q:'Correct or not?\n(i) Two coins: two heads, two tails or one of each, so each has probability 1/3.\n(ii) A die: odd or even, so P(odd) = 1/2.',s:[
  ['(i) Incorrect. "One of each" happens in 2 ways (HT, TH), so P = 2/4 = 1/2, while two heads and two tails are 1/4 each.',''],
  ['(ii) Correct. Odd (1, 3, 5) and even (2, 4, 6) each have 3 of the 6 outcomes.','']],a:'(i) Incorrect (ii) Correct'}]},
mistakes:[
 {q:'Two coins are tossed. Find P(one head and one tail).',s:['Outcomes: two heads, two tails, one of each','So there are 3 outcomes','P = 1/3'],w:0,e:'The equally likely outcomes are HH, HT, TH, TT. One head and one tail = HT, TH, so P = 2/4 = 1/2.'},
 {q:'A die is thrown. P(number between 2 and 6)?',s:['Numbers: 2, 3, 4, 5, 6','P = 5/6'],w:0,e:'"Between 2 and 6" means 3, 4, 5 only. P = 3/6 = 1/2.'},
 {q:'A card is drawn. P(face card)?',s:['Face cards: J, Q, K, A in each suit = 16','P = 16/52 = 4/13'],w:0,e:'The ace is not a face card. There are 12 face cards, so P = 12/52 = 3/13.'}],
cards:[['P(E) = ?','favourable outcomes / total outcomes'],['P(not E) = ?','1 − P(E)'],['Range of probability?','0 ≤ P(E) ≤ 1'],['Impossible event?','P = 0'],['Sure event?','P = 1'],['Outcomes with two dice?','36'],['Face cards in a deck?','12'],['Outcomes for three coins?','8']],
mcq:[
 ['Which cannot be a probability?',['−1.5','2/3','15%','0.7'],'Probability lies between 0 and 1.'],
 ['If P(E) = 0.05, then P(not E) = …',['0.95','0.05','0.5','1.05'],'1 − 0.05.'],
 ['P(red) from 3 red and 5 black balls is…',['3/8','5/8','3/5','1/3'],'3 out of 8.'],
 ['A die is thrown. P(prime) = …',['1/2','1/3','2/3','1/6'],'2, 3, 5.'],
 ['Number of face cards in a deck is…',['12','16','4','13'],'J, Q, K in four suits.'],
 ['P(a king of red colour) from 52 cards is…',['1/26','1/13','1/52','2/13'],'2 red kings.'],
 ['Two dice are thrown. P(sum = 7) is…',['1/6','1/12','7/36','1/11'],'6 of 36.'],
 ['A coin tossed 3 times. P(all same) is…',['1/4','1/8','3/4','1/2'],'HHH, TTT out of 8.'],
 ['P(5 at least once in two throws of a die) is…',['11/36','25/36','1/6','1/3'],'1 − 25/36.'],
 ['The sum of probabilities of all elementary events is…',['1','0','depends','100'],'Always 1.'],
 ['A bag has only lemon candies. P(orange) = …',['0','1','1/2','not defined'],'Impossible event.'],
 ['Discs 1 to 90. P(perfect square) is…',['1/10','1/9','9/10','1/5'],'9 squares.'],
 ['Two coins: P(one head and one tail) is…',['1/2','1/3','1/4','3/4'],'HT, TH of 4.'],
 ['A pen from 12 defective and 132 good. P(good) = …',['11/12','1/12','132/12','1/11'],'132/144.'],
 ['20 bulbs, 4 defective; a good one is removed. P(next good) = …',['15/19','16/19','4/19','15/20'],'15 good of 19 left.']],
tips:['Always write the total number of outcomes first, then the favourable outcomes, then the fraction.','Simplify fractions in the final answer (12/52 = 3/13).','For two dice or three coins, list or draw the sample space. It is worth the 30 seconds.','Use P(not E) = 1 − P(E) for "not", "at least one" and "lose" questions.','Know the deck: 52 cards, 4 suits, 26 red, 12 face cards, 4 of each rank.']
};
