window.CH={
title:'Some Applications of Trigonometry',
intro:'Find the height of a tower or the width of a river from one angle and one distance, using tan, sin and cos.',
lab:{nav:'Tower lab',title:'Tower lab: measure a tower with one angle',text:'Stand at a distance <span class="a">d</span> from the tower and look up at its top. Change the <b>angle of elevation θ</b> and the distance. The tower\'s height is <span class="o">h = d × tan θ</span> (plus your eye height).'},
notes:[
 {h:'1. Line of sight and angles',b:'<ul><li><b>Line of sight</b>: the line from the eye to the object.</li><li><b>Angle of elevation</b>: the angle between the horizontal and the line of sight when you look <b>up</b>.</li><li><b>Angle of depression</b>: the angle between the horizontal and the line of sight when you look <b>down</b>.</li></ul><p class="note">The angle of depression from A to B equals the angle of elevation from B to A (alternate angles).</p>'},
 {h:'2. Which ratio to use',b:'<ul><li>Height and horizontal distance → <b>tan θ = height/distance</b></li><li>Height and slanted length (rope, ladder, string) → <b>sin θ = height/length</b></li><li>Horizontal distance and slanted length → <b>cos θ = distance/length</b></li></ul><div class="key">Most questions use tan, so remember tan 30° = 1/√3, tan 45° = 1, tan 60° = √3.</div>'},
 {h:'3. Method for every question',b:'<ol><li>Draw a neat figure and mark the right angle.</li><li>Mark the given angle and lengths; call the unknown h or x.</li><li>Pick the right triangle that has one known and one unknown side.</li><li>Write tan (or sin, cos) of the angle = side/side and solve.</li><li>If there are two angles, write two equations and solve them together.</li></ol>'},
 {h:'4. Two-angle questions',b:'<p>When an observer moves, or looks at two objects, you get two right triangles that share a side (usually the height).</p><div class="key">Moving from 30° to 60°: distance walked = h(√3 − 1/√3) = 2h/√3</div><p class="note">If the observer has a height (eye level), subtract it from the object\'s height first.</p>'}],
tricks:[
 {h:'TOA is the hero',b:'<p><b>T</b>an = <b>O</b>pposite/<b>A</b>djacent: the height is opposite the angle and the ground distance is adjacent. That is why tan appears in almost every question.</p>'},
 {h:'Bigger angle, closer object',b:'<p>The closer you are to a tower, the larger the angle of elevation. So the point with 60° is nearer than the point with 30°.</p>'},
 {h:'Rationalise at the end',b:'<p>Answers like 30/√3 become 10√3 (multiply top and bottom by √3). Use √3 ≈ 1.732 only if the question asks for a decimal.</p>'}],
solve:[
 {t:'One angle',q:'From a point 20 m from the foot of a tower, the angle of elevation of its top is 60°. Find the height of the tower.',s:[
  ['Let the height be h. The triangle has h opposite 60° and 20 m adjacent.',''],
  ['tan 60° = h/20 → √3 = h/20',''],
  ['h = 20√3 m ≈ 34.64 m','']],a:'20√3 m'},
 {t:'Slanted length',q:'A ladder makes an angle of 60° with the ground and reaches a window 6 m high. Find the length of the ladder.',s:[
  ['Height 6 m is opposite 60°; the ladder is the hypotenuse.','Height and slanted length → sin.'],
  ['sin 60° = 6/L → √3/2 = 6/L',''],
  ['L = 12/√3 = 4√3 m','']],a:'4√3 m'},
 {t:'Two angles',q:'The angles of elevation of a tower from two points on the same side, 10 m apart in a line with its foot, are 45° and 30°. Find the height.',s:[
  ['Let the height be h and the nearer point x m from the foot.',''],
  ['From 45°: tan 45° = h/x → x = h',''],
  ['From 30°: tan 30° = h/(x + 10) → x + 10 = √3h → h + 10 = √3h',''],
  ['h(√3 − 1) = 10 → h = 10/(√3 − 1) = 5(√3 + 1) m','Multiply top and bottom by (√3 + 1).']],a:'5(√3 + 1) m ≈ 13.66 m'}],
ex:{
'9.1':[
 {n:'Q1',q:'A circus artist climbs a 20 m rope stretched from the top of a pole to the ground. The rope makes 30° with the ground. Find the height of the pole.',s:[
  ['The rope is the hypotenuse; the height is opposite 30°.','Height + slanted length → sin.'],
  ['sin 30° = h/20 → 1/2 = h/20 → h = 10','']],a:'10 m'},
 {n:'Q2',q:'A tree breaks in a storm; the top touches the ground at 30°, 8 m from the foot. Find the height of the tree.',s:[
  ['Let the standing part be h and the broken part l. The ground distance 8 m is adjacent to 30°.',''],
  ['tan 30° = h/8 → h = 8/√3',''],
  ['cos 30° = 8/l → l = 16/√3',''],
  ['Height = h + l = 24/√3 = 8√3 m','The whole tree is the standing part plus the broken part.']],a:'8√3 m'},
 {n:'Q3',q:'One slide has its top 1.5 m high at 30° to the ground; another is 3 m high at 60°. Find the length of each slide.',s:[
  ['Small slide: sin 30° = 1.5/L → L = 3 m',''],
  ['Big slide: sin 60° = 3/L → L = 3 × 2/√3 = 2√3 m','']],a:'3 m and 2√3 m'},
 {n:'Q4',q:'From a point 30 m from the foot of a tower, the angle of elevation of its top is 30°. Find the height.',s:[
  ['tan 30° = h/30 → h = 30/√3',''],['h = 10√3 m','Rationalise: 30/√3 = 30√3/3.']],a:'10√3 m'},
 {n:'Q5',q:'A kite is 60 m above the ground; its string makes 60° with the ground. Find the length of the string.',s:[
  ['sin 60° = 60/L → √3/2 = 60/L',''],['L = 120/√3 = 40√3 m','']],a:'40√3 m'},
 {n:'Q6',q:'A 1.5 m boy stands near a 30 m building. The angle of elevation of the top from his eyes increases from 30° to 60° as he walks towards it. How far did he walk?',s:[
  ['Height above his eyes = 30 − 1.5 = 28.5 m','Measure from eye level.'],
  ['At 30°: distance = 28.5/tan 30° = 28.5√3',''],
  ['At 60°: distance = 28.5/tan 60° = 28.5/√3',''],
  ['Walked = 28.5√3 − 28.5/√3 = 28.5 × 2/√3 = 57/√3 = 19√3 m','']],a:'19√3 m'},
 {n:'Q7',q:'From a point on the ground, the angles of elevation of the bottom and top of a tower on a 20 m building are 45° and 60°. Find the height of the tower.',s:[
  ['Let the distance be x and the tower height h.',''],
  ['Bottom: tan 45° = 20/x → x = 20',''],
  ['Top: tan 60° = (20 + h)/20 → 20 + h = 20√3',''],
  ['h = 20√3 − 20 = 20(√3 − 1) m','']],a:'20(√3 − 1) m'},
 {n:'Q8',q:'A 1.6 m statue stands on a pedestal. From a point, the angle of elevation of the statue\'s top is 60° and of the pedestal\'s top is 45°. Find the pedestal\'s height.',s:[
  ['Let the pedestal height be h and the distance x.',''],
  ['tan 45° = h/x → x = h',''],
  ['tan 60° = (h + 1.6)/h → √3h = h + 1.6',''],
  ['h = 1.6/(√3 − 1) = 1.6(√3 + 1)/2 = 0.8(√3 + 1) m','']],a:'0.8(√3 + 1) m'},
 {n:'Q9',q:'The angle of elevation of a building\'s top from the foot of a tower is 30°, and of the tower\'s top from the foot of the building is 60°. The tower is 50 m. Find the building\'s height.',s:[
  ['Let the distance between them be d.',''],
  ['Tower: tan 60° = 50/d → d = 50/√3',''],
  ['Building: tan 30° = h/d → h = d/√3 = 50/3','']],a:'50/3 m = 16⅔ m'},
 {n:'Q10',q:'Two equal poles stand on opposite sides of an 80 m road. From a point between them, the angles of elevation of their tops are 60° and 30°. Find the height and the distances.',s:[
  ['Let the point be x m from the first pole (60°) and 80 − x from the other (30°).',''],
  ['h = x tan 60° = √3x and h = (80 − x) tan 30° = (80 − x)/√3',''],
  ['√3x = (80 − x)/√3 → 3x = 80 − x → x = 20',''],
  ['h = 20√3 m; distances 20 m and 60 m','']],a:'Height 20√3 m; 20 m and 60 m from the poles'},
 {n:'Q11',q:'A TV tower stands on one bank of a canal. From the opposite bank the angle of elevation is 60°; from 20 m further back it is 30°. Find the height and the canal\'s width.',s:[
  ['Let the width be x and height h. tan 60° = h/x → h = √3x',''],
  ['tan 30° = h/(x + 20) → x + 20 = √3h = 3x',''],
  ['2x = 20 → x = 10; h = 10√3','']],a:'Height 10√3 m, width 10 m'},
 {n:'Q12',q:'From the top of a 7 m building, the angle of elevation of a tower\'s top is 60° and the angle of depression of its foot is 45°. Find the tower\'s height.',s:[
  ['Let the distance between them be x. Depression 45° to the foot: tan 45° = 7/x → x = 7',''],
  ['Elevation 60° to the top: the part above the building\'s level is h₁ = x tan 60° = 7√3',''],
  ['Tower = 7 + 7√3 = 7(√3 + 1) m','']],a:'7(√3 + 1) m'},
 {n:'Q13',q:'From the top of a 75 m lighthouse, the angles of depression of two ships (one behind the other) are 30° and 45°. Find the distance between the ships.',s:[
  ['Nearer ship (45°): distance = 75/tan 45° = 75',''],
  ['Farther ship (30°): distance = 75/tan 30° = 75√3',''],
  ['Gap = 75√3 − 75 = 75(√3 − 1) m','']],a:'75(√3 − 1) m'},
 {n:'Q14',q:'A 1.2 m girl sees a balloon moving horizontally at 88.2 m. The angle of elevation changes from 60° to 30°. How far did the balloon travel?',s:[
  ['Height above her eyes = 88.2 − 1.2 = 87 m',''],
  ['At 60°: horizontal distance = 87/√3 = 29√3',''],
  ['At 30°: horizontal distance = 87√3',''],
  ['Travelled = 87√3 − 29√3 = 58√3 m','']],a:'58√3 m'},
 {n:'Q15',q:'From the top of a tower, a car approaching the foot is seen at a depression of 30°. Six seconds later the depression is 60°. How long will the car take to reach the foot?',s:[
  ['Let the tower height be h.',''],
  ['At 30°: distance = h/tan 30° = √3h. At 60°: distance = h/√3',''],
  ['Distance covered in 6 s = √3h − h/√3 = 2h/√3',''],
  ['Remaining distance h/√3 is half of that, so it takes half the time: 3 s','Uniform speed.']],a:'3 seconds'}]},
mistakes:[
 {q:'A boy 1.5 m tall sees the top of a 21.5 m pole at 45°. Find his distance from the pole.',s:['tan 45° = 21.5/d','d = 21.5 m'],w:0,e:'Use the height above his eyes: 21.5 − 1.5 = 20 m. So d = 20 m.'},
 {q:'A kite string makes 30° with the ground; the kite is 40 m high. Find the string length.',s:['tan 30° = 40/L','L = 40√3 m'],w:0,e:'The string is the hypotenuse, so use sin: sin 30° = 40/L → L = 80 m.'},
 {q:'From a cliff top, the angle of depression of a boat is 30°.',s:['Mark the 30° angle between the cliff and the line of sight','…'],w:0,e:'The angle of depression is measured from the horizontal line at the eye, not from the vertical cliff.'}],
cards:[['Angle of elevation?','Angle above the horizontal when looking up'],['Angle of depression?','Angle below the horizontal when looking down'],['Height & ground distance → ?','tan θ'],['Height & slanted length → ?','sin θ'],['tan 30° = ?','1/√3'],['tan 60° = ?','√3'],['Depression from A = elevation from…','B (alternate angles)'],['With eye height e, use…','object height − e']],
mcq:[
 ['The angle of elevation of a tower\'s top from 30 m away is 30°. Its height is…',['10√3 m','30√3 m','15 m','30 m'],'30 × 1/√3.'],
 ['A 20 m rope at 30° to the ground. The pole is…',['10 m','20 m','10√3 m','40 m'],'20 × sin 30°.'],
 ['A kite at 60 m with string at 60°. String length is…',['40√3 m','60√3 m','120 m','30 m'],'60 ÷ sin 60°.'],
 ['The angle of depression of a ship from a 75 m lighthouse is 45°. The ship is…',['75 m away','75√3 m away','25√3 m away','150 m away'],'tan 45° = 1.'],
 ['As you walk towards a tower, the angle of elevation…',['increases','decreases','stays the same','becomes zero'],'Closer means steeper.'],
 ['Which ratio links height and horizontal distance?',['tan','sin','cos','sec'],'Opposite over adjacent.'],
 ['A ladder of 10 m makes 60° with the ground. The height reached is…',['5√3 m','5 m','10√3 m','20 m'],'10 sin 60°.'],
 ['The shadow of a pole is √3 times its height. The sun\'s elevation is…',['30°','45°','60°','90°'],'tan θ = 1/√3.'],
 ['If the shadow equals the height, the sun\'s elevation is…',['45°','30°','60°','0°'],'tan θ = 1.'],
 ['The angle of depression from A to B equals…',['the angle of elevation from B to A','90° minus it','twice it','zero'],'Alternate angles.'],
 ['A car seen at 30° depression reaches 60° in 6 s. It reaches the foot in…',['3 s','6 s','9 s','12 s'],'Remaining distance is half.'],
 ['Tower on a 20 m building: angles 45° (bottom) and 60° (top). Tower height:',['20(√3 − 1) m','20√3 m','20 m','40 m'],'20√3 − 20.'],
 ['A tree breaks: top touches the ground at 30°, 8 m from the foot. Height of tree:',['8√3 m','16 m','8 m','24 m'],'8/√3 + 16/√3.'],
 ['tan 60° equals…',['√3','1/√3','1','√3/2'],'From the table.'],
 ['A 1.5 m boy sees a 30 m building at 60°. Height used in the calculation is…',['28.5 m','30 m','31.5 m','1.5 m'],'Subtract eye height.']],
tips:['A clear, labelled figure earns marks even if the answer is wrong. Always draw it.','Write the angle in the right place: elevation and depression are measured from the horizontal.','Subtract eye height when the observer is a person of given height.','Leave answers in surd form (like 20√3 m) unless asked to use √3 = 1.732.','In two-angle questions, call the common side h and form two equations.']
};
