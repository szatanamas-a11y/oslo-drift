PRE="g.setTime(window.TT||'dusk');g.setTier(+(window.TI||1));g.play();window.p=g.phys;window.K=(...a)=>{g.keys.clear();a.forEach(k=>g.keys.add(k))};window.AT=(v)=>{const A=g.C.node(2,5),B=g.C.node(6,5);p.reset(A[0]+(B[0]-A[0])*.02,A[1]+(B[1]-A[1])*.02,Math.atan2(B[0]-A[0],B[1]-A[1]));p.vx=Math.sin(p.yaw)*v/3.6;p.vz=Math.cos(p.yaw)*v/3.6;g.chase.reset();K('w');g.step(26);g.draw();g.step(2);g.draw();return p.kmh}"
node test/shot.cjs $1 "[{n:null,js:\`$PRE;K();g.step(30)\`},{n:'a',js:\`AT(60)\`},{n:'b',js:\`AT(104)\`},{n:'c',js:\`AT(140)\`},{n:'d',js:\`AT(181)\`}]" 844 390 2 1
python3 -c "
from PIL import Image
o=Image.new('RGB',(1688,780))
for i,n in enumerate('abcd'): o.paste(Image.open(f'shots/$1-{n}.png').resize((844,390)),((i%2)*844,i//2*390))
o.save('shots/fast.png')"
