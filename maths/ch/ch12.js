window.CH={
title:'Surface Areas and Volumes',
intro:'Real objects are made of simple solids joined together. Add up only the outside surfaces for surface area, and add (or subtract) volumes.',
lab:{nav:'Solids lab',title:'Solids lab: build a combined solid',text:'Pick a shape made of two solids, then change the <b>radius</b> and <b>height</b>. Watch which surfaces stay on the outside (counted) and which get hidden at the joint (not counted). Volume simply adds up.'},
notes:[
 {h:'1. Formulas you need',b:'<table><thead><tr><th>Solid</th><th>Curved surface</th><th>Volume</th></tr></thead><tbody><tr><td>Cylinder</td><td>2πrh</td><td>πr²h</td></tr><tr><td>Cone</td><td>πrl, l = √(r² + h²)</td><td>⅓πr²h</td></tr><tr><td>Hemisphere</td><td>2πr²</td><td>⅔πr³</td></tr><tr><td>Sphere</td><td>4πr²</td><td>⁴⁄₃πr³</td></tr><tr><td>Cuboid</td><td>TSA 2(lb + bh + hl)</td><td>lbh</td></tr><tr><td>Cube</td><td>TSA 6a²</td><td>a³</td></tr></tbody></table>'},
 {h:'2. Surface area of a combination',b:'<p>Add only the surfaces you can <b>see and touch</b> from outside. The faces that are joined together disappear.</p><div class="key">Toy = cone on a hemisphere: TSA = CSA of cone + CSA of hemisphere (the circle where they meet is hidden)</div><p class="note">Use curved surface areas (CSA) of the parts, not total surface areas.</p>'},
 {h:'3. Volume of a combination',b:'<p>Volumes simply <b>add</b>: the total space is the sum of the parts.</p><div class="key">Capsule = cylinder + two hemispheres (= one sphere): V = πr²h + ⁴⁄₃πr³</div><p>When something is <b>scooped out</b> or <b>hollowed</b>, subtract its volume.</p>'},
 {h:'4. Scooped and cut-out solids',b:'<ul><li>A hemisphere scooped from a cube: the surface area <b>loses</b> the flat circle πr² but <b>gains</b> the inside bowl 2πr². Net change +πr².</li><li>Volume of what remains = volume of the block − volume removed.</li></ul>'}],
tricks:[
 {h:'"Can I touch it?"',b:'<p>For surface area, run your finger over the object in your mind. Count a surface only if your finger can touch it from outside.</p>'},
 {h:'Find the hidden heights first',b:'<p>Questions often give the <b>total</b> height. Subtract the radius of a hemisphere or the cone\'s height to get the cylinder\'s height.</p>'},
 {h:'Two hemispheres = one sphere',b:'<p>A capsule or gulab jamun has two hemisphere ends: together they are one full sphere (4πr² surface, ⁴⁄₃πr³ volume).</p>'}],
solve:[
 {t:'Surface area',q:'A toy is a cone of radius 7 cm and height 24 cm on a hemisphere of the same radius. Find its total surface area.',s:[
  ['Slant height l = √(7² + 24²) = √625 = 25 cm',''],
  ['CSA of cone = πrl = 22/7 × 7 × 25 = 550 cm²',''],
  ['CSA of hemisphere = 2πr² = 2 × 22/7 × 49 = 308 cm²',''],
  ['TSA = 550 + 308 = 858 cm²','The joining circle is hidden, so it is not counted.']],a:'858 cm²'},
 {t:'Volume',q:'A capsule is a cylinder 10 mm long with hemispheres of radius 3.5 mm at both ends. Find its volume.',s:[
  ['Cylinder: πr²h = 22/7 × 12.25 × 10 = 385 mm³',''],
  ['Two hemispheres = one sphere: ⁴⁄₃πr³ = 4/3 × 22/7 × 42.875 = 179.67 mm³',''],
  ['Total ≈ 564.67 mm³','']],a:'≈ 564.67 mm³'},
 {t:'Scooped out',q:'A 10 cm cube has a hemisphere of radius 3 cm scooped out of one face. Find the new surface area (π = 3.14).',s:[
  ['Cube surface = 6 × 100 = 600 cm²',''],
  ['Remove the circle: − πr² = −28.26 cm². Add the bowl: + 2πr² = 56.52 cm²',''],
  ['New area = 600 + 28.26 = 628.26 cm²','Net change is +πr².']],a:'628.26 cm²'}],
ex:{
'12.1':[
 {n:'Q1',q:'Two cubes, each of volume 64 cm³, are joined end to end. Find the surface area of the cuboid formed.',s:[
  ['Side of each cube = ∛64 = 4 cm. The cuboid is 8 × 4 × 4 cm.',''],
  ['TSA = 2(lb + bh + hl) = 2(32 + 16 + 32) = 160 cm²','']],a:'160 cm²'},
 {n:'Q2',q:'A vessel is a hollow hemisphere with a hollow cylinder on top. Diameter 14 cm, total height 13 cm. Find the inner surface area.',s:[
  ['r = 7 cm. Cylinder height = 13 − 7 = 6 cm','The hemisphere takes up 7 cm of the height.'],
  ['Hemisphere CSA = 2πr² = 2 × 22/7 × 49 = 308 cm²',''],
  ['Cylinder CSA = 2πrh = 2 × 22/7 × 7 × 6 = 264 cm²',''],
  ['Inner surface = 308 + 264 = 572 cm²','']],a:'572 cm²'},
 {n:'Q3',q:'A toy is a cone of radius 3.5 cm on a hemisphere of the same radius. Total height 15.5 cm. Find the TSA.',s:[
  ['Cone height = 15.5 − 3.5 = 12 cm; l = √(12² + 3.5²) = √156.25 = 12.5 cm',''],
  ['Cone CSA = πrl = 22/7 × 3.5 × 12.5 = 137.5 cm²',''],
  ['Hemisphere CSA = 2πr² = 2 × 22/7 × 12.25 = 77 cm²',''],
  ['TSA = 137.5 + 77 = 214.5 cm²','']],a:'214.5 cm²'},
 {n:'Q4',q:'A cube of side 7 cm is surmounted by a hemisphere. Find the greatest diameter of the hemisphere and the surface area of the solid.',s:[
  ['The hemisphere must sit on a 7 cm face, so the greatest diameter is 7 cm (r = 3.5).',''],
  ['SA = cube surface − covered circle + hemisphere CSA = 6 × 49 − πr² + 2πr² = 294 + πr²',''],
  ['= 294 + 22/7 × 12.25 = 294 + 38.5 = 332.5 cm²','']],a:'7 cm; 332.5 cm²'},
 {n:'Q5',q:'A hemispherical depression is cut from one face of a cube so that its diameter l equals the edge of the cube. Find the surface area of the remaining solid.',s:[
  ['Cube surface = 6l². Radius of the hemisphere = l/2.',''],
  ['Remove the circle π(l/2)², add the bowl 2π(l/2)²',''],
  ['SA = 6l² + π(l/2)² = 6l² + πl²/4 = l²/4 (π + 24)','']],a:'l²/4 (π + 24)'},
 {n:'Q6',q:'A capsule is a cylinder with a hemisphere at each end. Total length 14 mm, diameter 5 mm. Find its surface area.',s:[
  ['r = 2.5 mm. Cylinder length = 14 − 2 × 2.5 = 9 mm',''],
  ['SA = 2πrh + 4πr² = 2π × 2.5 × 9 + 4π × 6.25 = 45π + 25π = 70π','Two hemispheres = 4πr².'],
  ['= 70 × 22/7 = 220 mm²','']],a:'220 mm²'},
 {n:'Q7',q:'A tent is a cylinder (height 2.1 m, diameter 4 m) with a conical top of slant height 2.8 m. Find the canvas area and its cost at ₹500 per m² (no base).',s:[
  ['r = 2 m. Cylinder CSA = 2πrh = 2π × 2 × 2.1 = 8.4π',''],
  ['Cone CSA = πrl = π × 2 × 2.8 = 5.6π',''],
  ['Canvas = 14π = 14 × 22/7 = 44 m²',''],
  ['Cost = 44 × 500 = ₹22000','']],a:'44 m²; ₹22000'},
 {n:'Q8',q:'From a solid cylinder (height 2.4 cm, diameter 1.4 cm), a cone of the same height and diameter is hollowed out. Find the TSA of the remaining solid (nearest cm²).',s:[
  ['r = 0.7 cm, h = 2.4 cm. Cone slant l = √(0.49 + 5.76) = 2.5 cm',''],
  ['Surfaces: cylinder CSA 2πrh = 3.36π, bottom circle πr² = 0.49π, cone inside πrl = 1.75π','The top circle is removed because the cone opens there.'],
  ['TSA = 5.6π = 5.6 × 22/7 = 17.6 ≈ 18 cm²','']],a:'18 cm² (approx.)'},
 {n:'Q9',q:'A hemisphere is scooped out from each end of a solid cylinder (height 10 cm, radius 3.5 cm). Find the TSA.',s:[
  ['Cylinder CSA = 2πrh = 2 × 22/7 × 3.5 × 10 = 220 cm²',''],
  ['Two hemispherical bowls = 4πr² = 4 × 22/7 × 12.25 = 154 cm²','The flat ends are gone; the bowls replace them.'],
  ['TSA = 220 + 154 = 374 cm²','']],a:'374 cm²'}],
'12.2':[
 {n:'Q1',q:'A solid is a cone on a hemisphere, both of radius 1 cm, cone height 1 cm. Find its volume in terms of π.',s:[
  ['Hemisphere = ⅔πr³ = ⅔π',''],['Cone = ⅓πr²h = ⅓π',''],['Total = π cm³','']],a:'π cm³'},
 {n:'Q2',q:'A model is a cylinder with a cone at each end. Diameter 3 cm, length 12 cm, each cone 2 cm high. Find the volume of air inside.',s:[
  ['r = 1.5 cm. Cylinder length = 12 − 2 − 2 = 8 cm',''],
  ['V = πr²(8) + 2 × ⅓πr²(2) = πr²(8 + 4/3) = π × 2.25 × 28/3 = 21π',''],
  ['= 21 × 22/7 = 66 cm³','']],a:'66 cm³'},
 {n:'Q3',q:'A gulab jamun (cylinder with hemispherical ends, length 5 cm, diameter 2.8 cm) is 30% syrup. Find the syrup in 45 of them.',s:[
  ['r = 1.4 cm. Cylinder length = 5 − 2.8 = 2.2 cm',''],
  ['One = πr²h + ⁴⁄₃πr³ = 22/7 × 1.96 × 2.2 + 4/3 × 22/7 × 2.744 ≈ 13.55 + 11.50 = 25.05 cm³',''],
  ['45 of them ≈ 1127.4 cm³; 30% ≈ 338 cm³','']],a:'About 338 cm³'},
 {n:'Q4',q:'A wooden pen stand (15 × 10 × 3.5 cm cuboid) has four conical depressions of radius 0.5 cm and depth 1.4 cm. Find the volume of wood.',s:[
  ['Cuboid = 15 × 10 × 3.5 = 525 cm³',''],
  ['Four cones = 4 × ⅓ × 22/7 × 0.25 × 1.4 = 1.47 cm³',''],
  ['Wood = 525 − 1.47 = 523.53 cm³','']],a:'523.53 cm³'},
 {n:'Q5',q:'An inverted cone (height 8 cm, top radius 5 cm) is full of water. Lead shots of radius 0.5 cm are dropped in until one-fourth of the water flows out. How many shots?',s:[
  ['Cone volume = ⅓ × 22/7 × 25 × 8 = 4400/21 cm³',''],
  ['Water out = ¼ × 4400/21 = 1100/21 cm³',''],
  ['One shot = ⁴⁄₃ × 22/7 × 0.125 = 11/21 cm³',''],
  ['Number = (1100/21) ÷ (11/21) = 100','']],a:'100 lead shots'},
 {n:'Q6',q:'An iron pole is a cylinder (height 220 cm, diameter 24 cm) with a cylinder (height 60 cm, radius 8 cm) on top. 1 cm³ of iron weighs 8 g. Find the mass (π = 3.14).',s:[
  ['Lower = 3.14 × 144 × 220 = 99475.2 cm³',''],
  ['Upper = 3.14 × 64 × 60 = 12057.6 cm³',''],
  ['Total = 111532.8 cm³; mass = 8 × 111532.8 = 892262.4 g','']],a:'≈ 892.26 kg'},
 {n:'Q7',q:'A cone (height 120 cm, radius 60 cm) on a hemisphere (radius 60 cm) is placed in a full cylinder of water (radius 60 cm, height 180 cm). Find the water left.',s:[
  ['Cylinder = π × 3600 × 180 = 648000π cm³',''],
  ['Cone = ⅓π × 3600 × 120 = 144000π; hemisphere = ⅔π × 216000 = 144000π',''],
  ['Water left = 648000π − 288000π = 360000π cm³',''],
  ['= 360000 × 22/7 ≈ 1131428.57 cm³ ≈ 1.131 m³','1 m³ = 1000000 cm³.']],a:'≈ 1.131 m³'},
 {n:'Q8',q:'A spherical vessel (diameter 8.5 cm) has a cylindrical neck 8 cm long and 2 cm in diameter. A child finds its volume to be 345 cm³. Is she correct? (π = 3.14)',s:[
  ['Sphere = ⁴⁄₃ × 3.14 × 4.25³ ≈ 321.39 cm³',''],
  ['Neck = 3.14 × 1² × 8 = 25.12 cm³',''],
  ['Total ≈ 346.51 cm³, not 345 cm³','']],a:'She is not correct; the volume is 346.51 cm³.'}]},
mistakes:[
 {q:'TSA of a cone of radius 3 cm on a hemisphere of radius 3 cm (l = 5 cm).',s:['Cone TSA = πrl + πr²','Hemisphere TSA = 3πr²','Add them'],w:0,e:'Use only curved surfaces: cone CSA πrl + hemisphere CSA 2πr². The two circular faces are joined together and hidden.'},
 {q:'Capsule of total length 14 mm and radius 2.5 mm: cylinder height?',s:['Cylinder height = 14 mm','…'],w:0,e:'The two hemispheres take up 2 × 2.5 = 5 mm, so the cylinder is 14 − 5 = 9 mm long.'},
 {q:'Volume of a cylinder with a cone scooped out.',s:['V = πr²h + ⅓πr²h','= ⁴⁄₃πr²h'],w:0,e:'Scooped out means removed: V = πr²h − ⅓πr²h = ⅔πr²h.'}],
cards:[['CSA of cylinder?','2πrh'],['Volume of cone?','⅓πr²h'],['Slant height of cone?','l = √(r² + h²)'],['CSA of hemisphere?','2πr²'],['Volume of sphere?','⁴⁄₃πr³'],['Volume of hemisphere?','⅔πr³'],['Combined SA rule?','Add only outside surfaces'],['Combined volume rule?','Add parts, subtract scooped parts']],
mcq:[
 ['Two 64 cm³ cubes joined end to end make a cuboid of surface area…',['160 cm²','192 cm²','128 cm²','96 cm²'],'8 × 4 × 4 cuboid.'],
 ['The CSA of a hemisphere of radius r is…',['2πr²','3πr²','4πr²','πr²'],'Half of a sphere\'s 4πr².'],
 ['The slant height of a cone with r = 3.5 and h = 12 is…',['12.5','15.5','8.5','13'],'√(144 + 12.25).'],
 ['Volume of a cone on a hemisphere (r = h = 1 cm) is…',['π cm³','2π cm³','π/3 cm³','4π/3 cm³'],'⅔π + ⅓π.'],
 ['A capsule\'s two hemispherical ends together have volume…',['⁴⁄₃πr³','⅔πr³','2πr³','πr³'],'One full sphere.'],
 ['Canvas for a tent (cylinder + cone) excludes…',['the base','the cone','the cylinder walls','nothing'],'The floor is not covered.'],
 ['A hemisphere scooped from a cube changes the surface area by…',['+πr²','−πr²','+2πr²','0'],'−πr² + 2πr².'],
 ['Volume of a cone is what fraction of a cylinder with the same r and h?',['1/3','1/2','2/3','1'],'⅓πr²h vs πr²h.'],
 ['Number of shots (r = 0.5 cm) displacing 1100/21 cm³ of water is…',['100','50','200','10'],'Each is 11/21 cm³.'],
 ['The TSA of a toy (cone r = 3.5, l = 12.5 on a hemisphere) is…',['214.5 cm²','137.5 cm²','77 cm²','252 cm²'],'137.5 + 77.'],
 ['The greatest diameter of a hemisphere on a 7 cm cube is…',['7 cm','3.5 cm','14 cm','10 cm'],'It must fit on a face.'],
 ['Volume of a cylinder with a cone of the same size hollowed out is…',['⅔πr²h','⅓πr²h','πr²h','⁴⁄₃πr²h'],'πr²h − ⅓πr²h.'],
 ['1 m³ equals…',['1000000 cm³','1000 cm³','100 cm³','10000 cm³'],'100³.'],
 ['CSA of a cone is…',['πrl','πr²','2πrl','⅓πrl'],'Standard formula.'],
 ['Volume of air in a cylinder (r = 1.5, length 8) with two cones (h = 2) is…',['66 cm³','56.57 cm³','75 cm³','21 cm³'],'21π.']],
tips:['Draw the combined solid and mark which surfaces are outside before writing any formula.','Write r, h and l clearly, and find hidden heights (total height minus the other parts) first.','Use the π value asked for. Keep π as a symbol until the last line to make arithmetic easier.','Check units: surface area in cm² or m², volume in cm³ or m³. Convert carefully (1 m³ = 10⁶ cm³).','For "how many" questions (shots, balls, coins), divide the big volume by the small volume.']
};
