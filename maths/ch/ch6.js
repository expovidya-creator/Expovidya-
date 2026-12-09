window.CH={
title:'Triangles',
intro:'Same shape, different size: learn when two triangles are similar, and use the Basic Proportionality Theorem to find missing lengths.',
lab:{nav:'BPT lab',title:'BPT lab: slide a line parallel to the base',text:'Drag the slider to move the line <b>DE</b> up and down, always <b>parallel to BC</b>. However you move it, it cuts the two sides in the <b>same ratio</b>: <span class="a">AD/DB</span> = <span class="o">AE/EC</span>. Change the shape of the triangle too.'},
notes:[
 {h:'1. Similar figures',b:'<p>Two figures are <b>similar</b> if they have the same shape but not necessarily the same size.</p><p>Two polygons with the same number of sides are similar if (a) their corresponding <b>angles are equal</b> and (b) their corresponding <b>sides are in the same ratio</b>.</p><p class="note">All circles are similar. All squares are similar. All equilateral triangles are similar. Congruent figures are also similar.</p>'},
 {h:'2. Basic Proportionality Theorem (BPT)',b:'<p>If a line is drawn <b>parallel to one side</b> of a triangle and cuts the other two sides, it divides them in the <b>same ratio</b>.</p><div class="key">In △ABC, if DE ∥ BC, then <span class="fr"><b>AD</b><i>DB</i></span> = <span class="fr"><b>AE</b><i>EC</i></span></div><p><b>Converse:</b> if a line divides two sides in the same ratio, it is parallel to the third side.</p>'},
 {h:'3. Tests for similar triangles',b:'<ul><li><b>AAA</b> (or <b>AA</b>): corresponding angles are equal. Two equal angles are enough, because the third is then equal too.</li><li><b>SSS</b>: all three pairs of sides are in the same ratio.</li><li><b>SAS</b>: one angle is equal and the sides including it are in the same ratio.</li></ul>'},
 {h:'4. Writing similarity correctly',b:'<p>△ABC ~ △PQR means A ↔ P, B ↔ Q, C ↔ R. The order matters:</p><div class="key">∠A = ∠P, ∠B = ∠Q, ∠C = ∠R and <span class="fr"><b>AB</b><i>PQ</i></span> = <span class="fr"><b>BC</b><i>QR</i></span> = <span class="fr"><b>CA</b><i>RP</i></span></div><p class="note">In similar triangles, medians, altitudes and angle bisectors are also in the same ratio as the sides.</p>'}],
tricks:[
 {h:'Match the angles, then the letters',b:'<p>Before writing △ABC ~ △___, find which angle equals ∠A, which equals ∠B, which equals ∠C, and write those letters in that order.</p>'},
 {h:'Shadows are similar triangles',b:'<p>At the same time of day, sun rays make equal angles. So <b>height ÷ shadow</b> is the same for a pole and a tower: 6/4 = h/28 gives h = 42 m.</p>'},
 {h:'"Show it is parallel"? Use the converse',b:'<p>Find both ratios. If they are equal, the converse of BPT says the line is parallel. If not, it is not.</p>'}],
solve:[
 {t:'Using BPT',q:'In △ABC, DE ∥ BC, AD = 4 cm, DB = 6 cm and AE = 5 cm. Find EC.',s:[
  ['By BPT: AD/DB = AE/EC','DE is parallel to BC.'],
  ['4/6 = 5/EC → EC = 5 × 6/4','Cross-multiply.'],
  ['EC = 7.5 cm','']],a:'EC = 7.5 cm'},
 {t:'Is it parallel?',q:'In △PQR, E is on PQ and F is on PR. PE = 4, EQ = 4.5, PF = 8, FR = 9 (cm). Is EF ∥ QR?',s:[
  ['PE/EQ = 4/4.5 = 8/9',''],
  ['PF/FR = 8/9',''],
  ['The ratios are equal, so by the converse of BPT, EF ∥ QR.','']],a:'Yes, EF ∥ QR'},
 {t:'Shadow problem',q:'A 1.5 m tall girl casts a 2 m shadow. At the same time a tree casts a 12 m shadow. How tall is the tree?',s:[
  ['The girl with her shadow and the tree with its shadow form two similar right triangles (AA: right angle and the same sun angle).',''],
  ['height/shadow is the same: 1.5/2 = h/12',''],
  ['h = 1.5 × 12/2 = 9 m','']],a:'The tree is 9 m tall'}],
ex:{
'6.1':[
 {n:'Q1',q:'Fill in the blanks:\n(i) All circles are ____ (congruent, similar)\n(ii) All squares are ____ (similar, congruent)\n(iii) All ____ triangles are similar (isosceles, equilateral)\n(iv) Two polygons with the same number of sides are similar if their corresponding angles are ____ and their corresponding sides are ____ (equal, proportional)',s:[
  ['(i) similar: circles can have different radii but always the same shape.',''],
  ['(ii) similar',''],
  ['(iii) equilateral: all their angles are 60°.','Isosceles triangles can have different angles.'],
  ['(iv) equal; proportional','']],a:'(i) similar (ii) similar (iii) equilateral (iv) equal, proportional'},
 {n:'Q2',q:'Give two different examples of pairs of (i) similar figures (ii) non-similar figures.',s:[
  ['(i) Similar: two circles of radii 2 cm and 5 cm; two equilateral triangles of sides 3 cm and 6 cm.',''],
  ['(ii) Non-similar: a square and a rectangle that is not a square; a square and a rhombus whose angles are not 90°.','Many correct answers are possible.']],a:'Examples as above'},
 {n:'Q3',q:'State whether the quadrilaterals in Fig. 6.8 (a square and a rhombus with equal sides) are similar.',s:[
  ['Their sides are in the same ratio (all sides equal in both).',''],
  ['But the angles of the square are 90°, while the angles of the rhombus are not.','Both conditions (equal angles and proportional sides) are needed.']],a:'No, they are not similar.'}],
'6.2':[
 {n:'Q1',q:'In Fig. 6.17, DE ∥ BC. Find EC in (i): AD = 1.5 cm, DB = 3 cm, AE = 1 cm. Find AD in (ii): DB = 7.2 cm, AE = 1.8 cm, EC = 5.4 cm.',s:[
  ['(i) By BPT: AD/DB = AE/EC → 1.5/3 = 1/EC → EC = 2 cm',''],
  ['(ii) AD/DB = AE/EC → AD/7.2 = 1.8/5.4 → AD = 7.2 × 1/3 = 2.4 cm','1.8/5.4 = 1/3']],a:'(i) EC = 2 cm (ii) AD = 2.4 cm'},
 {n:'Q2',q:'E and F are on PQ and PR of △PQR. Is EF ∥ QR?\n(i) PE = 3.9, EQ = 3, PF = 3.6, FR = 2.4\n(ii) PE = 4, QE = 4.5, PF = 8, RF = 9\n(iii) PQ = 1.28, PR = 2.56, PE = 0.18, PF = 0.36 (all in cm)',s:[
  ['(i) PE/EQ = 3.9/3 = 1.3, PF/FR = 3.6/2.4 = 1.5. Not equal: EF is not parallel to QR.',''],
  ['(ii) PE/EQ = 4/4.5 = 8/9, PF/FR = 8/9. Equal: EF ∥ QR (converse of BPT).',''],
  ['(iii) EQ = 1.28 − 0.18 = 1.10, FR = 2.56 − 0.36 = 2.20. PE/EQ = 0.18/1.10 = 9/55, PF/FR = 0.36/2.20 = 9/55. Equal: EF ∥ QR.','Find EQ and FR first.']],a:'(i) No (ii) Yes (iii) Yes'},
 {n:'Q3',q:'In Fig. 6.18, LM ∥ CB and LN ∥ CD. Prove that AM/AB = AN/AD.',s:[
  ['In △ABC, LM ∥ CB, so by BPT: AM/MB = AL/LC, which gives AM/AB = AL/AC … (1)','If AM/MB = AL/LC, adding 1 to the flipped ratios gives AM/AB = AL/AC.'],
  ['In △ADC, LN ∥ CD, so similarly AN/AD = AL/AC … (2)',''],
  ['From (1) and (2): AM/AB = AN/AD','Both equal AL/AC.']],a:'Hence proved.'},
 {n:'Q4',q:'In Fig. 6.19, DE ∥ AC and DF ∥ AE. Prove that BF/FE = BE/EC.',s:[
  ['In △ABC, DE ∥ AC, so by BPT: BD/DA = BE/EC … (1)',''],
  ['In △ABE, DF ∥ AE, so by BPT: BD/DA = BF/FE … (2)',''],
  ['From (1) and (2): BF/FE = BE/EC','']],a:'Hence proved.'},
 {n:'Q5',q:'In Fig. 6.20, DE ∥ OQ and DF ∥ OR. Show that EF ∥ QR.',s:[
  ['In △POQ, DE ∥ OQ, so PE/EQ = PD/DO … (1)',''],
  ['In △POR, DF ∥ OR, so PF/FR = PD/DO … (2)',''],
  ['From (1) and (2): PE/EQ = PF/FR',''],
  ['So in △PQR, by the converse of BPT, EF ∥ QR.','']],a:'Hence EF ∥ QR.'},
 {n:'Q6',q:'In Fig. 6.21, A, B, C are on OP, OQ, OR with AB ∥ PQ and AC ∥ PR. Show that BC ∥ QR.',s:[
  ['In △OPQ, AB ∥ PQ, so OA/AP = OB/BQ … (1)',''],
  ['In △OPR, AC ∥ PR, so OA/AP = OC/CR … (2)',''],
  ['So OB/BQ = OC/CR. In △OQR, by the converse of BPT, BC ∥ QR.','']],a:'Hence BC ∥ QR.'},
 {n:'Q7',q:'Using Theorem 6.1, prove that a line through the mid-point of one side of a triangle, parallel to another side, bisects the third side.',s:[
  ['Let D be the mid-point of AB in △ABC, and DE ∥ BC with E on AC.',''],
  ['By BPT: AD/DB = AE/EC',''],
  ['AD = DB, so AD/DB = 1. Hence AE/EC = 1, i.e. AE = EC.','']],a:'So E is the mid-point of AC: the line bisects the third side.'},
 {n:'Q8',q:'Using Theorem 6.2, prove that the line joining the mid-points of two sides of a triangle is parallel to the third side.',s:[
  ['Let D and E be the mid-points of AB and AC in △ABC.',''],
  ['AD = DB and AE = EC, so AD/DB = 1 = AE/EC',''],
  ['By the converse of BPT (Theorem 6.2), DE ∥ BC.','']],a:'Hence DE ∥ BC.'},
 {n:'Q9',q:'ABCD is a trapezium with AB ∥ DC; its diagonals meet at O. Show that AO/BO = CO/DO.',s:[
  ['Through O draw EO ∥ AB (so also ∥ DC), with E on AD.','This construction lets us use BPT twice.'],
  ['In △ADC, EO ∥ DC: AE/ED = AO/OC … (1)',''],
  ['In △DAB, EO ∥ AB: AE/ED = BO/OD … (2)',''],
  ['From (1) and (2): AO/OC = BO/OD, i.e. AO/BO = CO/DO','Rearrange the proportion.']],a:'Hence proved.'},
 {n:'Q10',q:'The diagonals of quadrilateral ABCD meet at O such that AO/BO = CO/DO. Show that ABCD is a trapezium.',s:[
  ['Through O draw OE ∥ AB, with E on AD.',''],
  ['In △DAB, EO ∥ AB: AE/ED = BO/OD … (1)',''],
  ['Given AO/BO = CO/DO, so AO/OC = BO/OD … (2)',''],
  ['From (1) and (2): AE/ED = AO/OC. In △ADC, by the converse of BPT, EO ∥ DC.',''],
  ['So AB ∥ EO ∥ DC: one pair of opposite sides is parallel.','']],a:'Hence ABCD is a trapezium.'}],
'6.3':[
 {n:'Q1',q:'State which pairs of triangles in Fig. 6.34 are similar, the criterion used, and write them in symbolic form.',s:[
  ['(i) Angles 60°, 80°, 40° in both: AAA, △ABC ~ △PQR',''],
  ['(ii) Sides 2, 2.5, 3 and 4, 5, 6 (ratio 1/2 each): SSS, △ABC ~ △QRP','Match the shortest with the shortest, and so on, to get the letter order.'],
  ['(iii) Ratios 2.7/4, 2/5, 3/6 are not equal: not similar.',''],
  ['(iv) ∠M = ∠Q = 70° and the sides around them are in ratio 1/2: SAS, △MNL ~ △QPR',''],
  ['(v) The equal angle is not between the proportional sides: not similar.',''],
  ['(vi) △DEF has 70°, 80°, 30°; △PQR has 80°, 30°, 70°: AA, △DEF ~ △PQR','Find the missing third angle using the angle sum 180°.']],a:'(i) AAA (ii) SSS (iv) SAS (vi) AA are similar; (iii) and (v) are not.'},
 {n:'Q2',q:'In Fig. 6.35, △ODC ~ △OBA, ∠BOC = 125° and ∠CDO = 70°. Find ∠DOC, ∠DCO and ∠OAB.',s:[
  ['∠DOC = 180° − 125° = 55°','DOB is a straight line, so the angles form a linear pair.'],
  ['∠DCO = 180° − 70° − 55° = 55°','Angle sum of △ODC.'],
  ['△ODC ~ △OBA, so ∠OAB = ∠OCD = 55°','Corresponding angles of similar triangles.']],a:'∠DOC = 55°, ∠DCO = 55°, ∠OAB = 55°'},
 {n:'Q3',q:'Diagonals AC and BD of trapezium ABCD (AB ∥ DC) meet at O. Using a similarity criterion, show that OA/OC = OB/OD.',s:[
  ['In △AOB and △COD: ∠OAB = ∠OCD and ∠OBA = ∠ODC','Alternate angles, since AB ∥ DC.'],
  ['So △AOB ~ △COD (AA criterion).',''],
  ['Corresponding sides are proportional: OA/OC = OB/OD','']],a:'Hence proved.'},
 {n:'Q4',q:'In Fig. 6.36, QR/QS = QT/PR and ∠1 = ∠2. Show that △PQS ~ △TQR.',s:[
  ['∠1 = ∠2 in △PQR, so PQ = PR (sides opposite equal angles).',''],
  ['Given QR/QS = QT/PR, so QR/QS = QT/PQ, i.e. QS/QR = QP/QT','Replace PR by PQ.'],
  ['In △PQS and △TQR: QS/QR = QP/QT and ∠Q is common.',''],
  ['So △PQS ~ △TQR (SAS criterion).','']],a:'Hence proved.'},
 {n:'Q5',q:'S and T are on PR and QR of △PQR such that ∠P = ∠RTS. Show that △RPQ ~ △RTS.',s:[
  ['In △RPQ and △RTS: ∠RPQ = ∠RTS (given) and ∠R is common.',''],
  ['So △RPQ ~ △RTS (AA criterion).','']],a:'Hence proved.'},
 {n:'Q6',q:'In Fig. 6.37, if △ABE ≅ △ACD, show that △ADE ~ △ABC.',s:[
  ['△ABE ≅ △ACD, so AB = AC and AE = AD (CPCT).',''],
  ['So AD/AB = AE/AC.',''],
  ['In △ADE and △ABC: AD/AB = AE/AC and ∠A is common. So △ADE ~ △ABC (SAS).','']],a:'Hence proved.'},
 {n:'Q7',q:'In Fig. 6.38, altitudes AD and CE of △ABC meet at P. Show that (i) △AEP ~ △CDP (ii) △ABD ~ △CBE (iii) △AEP ~ △ADB (iv) △PDC ~ △BEC',s:[
  ['(i) ∠AEP = ∠CDP = 90° and ∠APE = ∠CPD (vertically opposite). AA: △AEP ~ △CDP',''],
  ['(ii) ∠ADB = ∠CEB = 90° and ∠B is common. AA: △ABD ~ △CBE',''],
  ['(iii) ∠AEP = ∠ADB = 90° and ∠PAE = ∠BAD (same angle). AA: △AEP ~ △ADB',''],
  ['(iv) ∠PDC = ∠BEC = 90° and ∠C is common. AA: △PDC ~ △BEC','']],a:'All four pairs are similar by AA.'},
 {n:'Q8',q:'E is a point on AD produced of parallelogram ABCD, and BE meets CD at F. Show that △ABE ~ △CFB.',s:[
  ['∠A = ∠C (opposite angles of a parallelogram).',''],
  ['AE ∥ BC (AD extended), so ∠AEB = ∠CBF (alternate angles).',''],
  ['So △ABE ~ △CFB (AA criterion).','']],a:'Hence proved.'},
 {n:'Q9',q:'In Fig. 6.39, △ABC and △AMP are right-angled at B and M. Prove (i) △ABC ~ △AMP (ii) CA/PA = BC/MP',s:[
  ['(i) ∠ABC = ∠AMP = 90° and ∠A is common. So △ABC ~ △AMP (AA).',''],
  ['(ii) Corresponding sides of similar triangles are proportional: CA/PA = BC/MP','']],a:'Hence proved.'},
 {n:'Q10',q:'CD and GH bisect ∠ACB and ∠EGF, with D on AB and H on FE. If △ABC ~ △FEG, show that (i) CD/GH = AC/FG (ii) △DCB ~ △HGE (iii) △DCA ~ △HGF',s:[
  ['△ABC ~ △FEG gives ∠A = ∠F, ∠B = ∠E and ∠ACB = ∠FGE. Halving the last: ∠ACD = ∠FGH and ∠DCB = ∠HGE.',''],
  ['(iii) In △DCA and △HGF: ∠A = ∠F, ∠DCA = ∠HGF. So △DCA ~ △HGF (AA).',''],
  ['(i) From (iii): CD/GH = AC/FG',''],
  ['(ii) In △DCB and △HGE: ∠B = ∠E, ∠DCB = ∠HGE. So △DCB ~ △HGE (AA).','']],a:'Hence proved.'},
 {n:'Q11',q:'In Fig. 6.40, E is on CB produced of isosceles △ABC (AB = AC). AD ⊥ BC and EF ⊥ AC. Prove △ABD ~ △ECF.',s:[
  ['AB = AC, so ∠ABC = ∠ACB, i.e. ∠ABD = ∠ECF.','Angles opposite equal sides are equal.'],
  ['∠ADB = ∠EFC = 90°',''],
  ['So △ABD ~ △ECF (AA).','']],a:'Hence proved.'},
 {n:'Q12',q:'AB, BC and median AD of △ABC are proportional to PQ, QR and median PM of △PQR. Show that △ABC ~ △PQR.',s:[
  ['AB/PQ = BC/QR = AD/PM. Since BD = BC/2 and QM = QR/2: AB/PQ = BD/QM = AD/PM',''],
  ['So △ABD ~ △PQM (SSS), which gives ∠B = ∠Q.',''],
  ['In △ABC and △PQR: AB/PQ = BC/QR and ∠B = ∠Q. So △ABC ~ △PQR (SAS).','']],a:'Hence proved.'},
 {n:'Q13',q:'D is a point on BC of △ABC such that ∠ADC = ∠BAC. Show that CA² = CB × CD.',s:[
  ['In △ADC and △BAC: ∠ADC = ∠BAC (given) and ∠C is common.',''],
  ['So △ADC ~ △BAC (AA).',''],
  ['CA/CB = CD/CA, so CA² = CB × CD','Corresponding sides: CA in △ADC matches CB in △BAC.']],a:'Hence proved.'},
 {n:'Q14',q:'AB, AC and median AD of △ABC are proportional to PQ, PR and median PM of △PQR. Show that △ABC ~ △PQR.',s:[
  ['Produce AD to E so that DE = AD, and PM to N so that MN = PM. Join EC and NR.','The diagonals of ABEC bisect each other, so ABEC is a parallelogram; likewise PQNR.'],
  ['So CE = AB, RN = PQ, AE = 2AD, PN = 2PM. Hence AC/PR = CE/RN = AE/PN.',''],
  ['△AEC ~ △PNR (SSS), so ∠CAD = ∠RPM. In the same way △ABE ~ △PQN, so ∠BAD = ∠QPM.',''],
  ['Adding: ∠BAC = ∠QPR. With AB/PQ = AC/PR, △ABC ~ △PQR (SAS).','']],a:'Hence proved.'},
 {n:'Q15',q:'A 6 m pole casts a 4 m shadow; at the same time a tower casts a 28 m shadow. Find the tower\'s height.',s:[
  ['The two right triangles (object and shadow) are similar: equal sun angle and a right angle (AA).',''],
  ['6/4 = h/28 → h = 6 × 28/4 = 42','']],a:'42 m'},
 {n:'Q16',q:'AD and PM are medians of △ABC and △PQR, and △ABC ~ △PQR. Prove that AB/PQ = AD/PM.',s:[
  ['△ABC ~ △PQR gives AB/PQ = BC/QR and ∠B = ∠Q.',''],
  ['BD = BC/2 and QM = QR/2, so AB/PQ = BD/QM.',''],
  ['In △ABD and △PQM: AB/PQ = BD/QM and ∠B = ∠Q. So △ABD ~ △PQM (SAS).',''],
  ['Hence AB/PQ = AD/PM','']],a:'Hence proved.'}]},
mistakes:[
 {q:'DE ∥ BC in △ABC with AD = 2, DB = 3, AE = 4. Find EC.',s:['By BPT: AD/AB = AE/EC','2/5 = 4/EC','EC = 10'],w:0,e:'BPT compares the two parts of each side: AD/DB = AE/EC, so 2/3 = 4/EC and EC = 6.'},
 {q:'△ABC has ∠A = 50°, ∠B = 60°; △PQR has ∠P = 60°, ∠Q = 50°.',s:['Two angles are equal, so the triangles are similar (AA)','So △ABC ~ △PQR'],w:1,e:'Letters must match equal angles: ∠A = ∠Q, ∠B = ∠P, so △ABC ~ △QPR.'},
 {q:'Is EF ∥ QR if PE = 3, EQ = 2, PF = 6, FR = 5?',s:['PE/EQ = 3/2 = 1.5','PF/FR = 6/5 = 1.2','Both ratios are more than 1, so EF ∥ QR'],w:2,e:'The ratios must be equal, not just both greater than 1. 1.5 ≠ 1.2, so EF is not parallel to QR.'}],
cards:[['BPT says…','If DE ∥ BC, then AD/DB = AE/EC'],['Converse of BPT?','Equal ratios → the line is parallel'],['AA criterion?','Two pairs of equal angles'],['SSS criterion?','All three side ratios equal'],['SAS criterion?','One equal angle and the sides around it in the same ratio'],['All circles are…','similar'],['△ABC ~ △PQR means…','A↔P, B↔Q, C↔R'],['Shadow rule?','height/shadow is the same for both objects']],
mcq:[
 ['All circles are…',['similar','congruent','neither','equal in area'],'Same shape, possibly different size.'],
 ['In △ABC, DE ∥ BC, AD = 1.5, DB = 3, AE = 1. Then EC = …',['2 cm','3 cm','1.5 cm','4.5 cm'],'1.5/3 = 1/EC.'],
 ['Which criterion uses two equal angles?',['AA','SSS','SAS','RHS'],'Two equal angles force the third to be equal.'],
 ['A 6 m pole has a 4 m shadow. A tower has a 28 m shadow. Its height is…',['42 m','18.7 m','24 m','38 m'],'6/4 = h/28.'],
 ['All squares are…',['similar','congruent','not similar','equal'],'All angles 90°, all sides in the same ratio.'],
 ['If PE/EQ = PF/FR in △PQR, then…',['EF ∥ QR','EF ⊥ QR','EF = QR','PE = PF'],'Converse of BPT.'],
 ['△ABC ~ △PQR. Then AB/PQ = …',['BC/QR','BC/PR','AC/QR','PQ/AB'],'Corresponding sides.'],
 ['The line joining the mid-points of two sides of a triangle is…',['parallel to the third side','perpendicular to the third side','equal to the third side','a median'],'Ratios 1 = 1.'],
 ['In trapezium ABCD (AB ∥ DC) with diagonals meeting at O, which is true?',['AO/OC = BO/OD','AO = OC','AO/OC = OD/OB','AO × OC = 1'],'△AOB ~ △COD.'],
 ['Which pair is always similar?',['Two equilateral triangles','Two isosceles triangles','Two rectangles','Two rhombuses'],'All angles are 60°.'],
 ['A square and a rhombus with equal sides are…',['not similar','similar','congruent','always equal in area'],'Their angles differ.'],
 ['If ∠ADC = ∠BAC with D on BC, then CA² = …',['CB × CD','AB × AD','BD × DC','AD × DC'],'△ADC ~ △BAC.'],
 ['In △ODC ~ △OBA with ∠BOC = 125°, ∠DOC = …',['55°','125°','35°','70°'],'Linear pair.'],
 ['The SAS similarity criterion needs…',['an equal included angle and proportional sides around it','three equal angles','three proportional sides','two equal sides'],'The angle must be between the two sides.'],
 ['In similar triangles, the ratio of corresponding medians equals…',['the ratio of corresponding sides','1','the square of the side ratio','the ratio of the angles'],'Medians scale like sides.']],
tips:['Name the triangle pair with letters in matching order. Examiners check this.','In BPT questions, write "By BPT" or "By the converse of BPT" before the ratio.','For AA, give the reason for each equal angle: common, vertically opposite, alternate, or 90°.','In proofs, number your steps and finish with "Hence proved".','Shadow and height questions: draw two triangles and write height/shadow = height/shadow.']
};
