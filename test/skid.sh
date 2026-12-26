PRE="g.setTime('dusk');g.setTier(1);g.play();window.p=g.phys;window.K=(...a)=>{g.keys.clear();a.forEach(k=>g.keys.add(k))};window.AT=(v)=>{const A=g.C.node(2,5),B=g.C.node(6,5);p.reset(A[0]+(B[0]-A[0])*.02,A[1]+(B[1]-A[1])*.02,Math.atan2(B[0]-A[0],B[1]-A[1]));p.vx=Math.sin(p.yaw)*v/3.6;p.vz=Math.cos(p.yaw)*v/3.6;g.chase.reset();K('w');g.step(26)}"
node test/shot.cjs $1 "[{n:null,js:\`$PRE;g.step(30)\`},{n:'a',js:\`AT(110);K('s');g.step(40);g.draw();return [p.kmh,p.skid,p.beta*57]\`},{n:'b',js:\`AT(95);K('d');g.step(12);K('d','s');g.step(36);g.draw();return [p.kmh,p.skid,p.beta*57]\`}]" 844 390 1 1
python3 -c "
from PIL import Image
o=Image.new('RGB',(1688,390))
for i,n in enumerate('ab'): o.paste(Image.open(f'shots/$1-{n}.png').resize((844,390)),(i*844,0))
o.save('shots/skid.png')"
