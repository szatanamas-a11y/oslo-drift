sed -n 1p test/feat.sh > ${TMPDIR:-/tmp}/oslo-pre; . ${TMPDIR:-/tmp}/oslo-pre
node test/shot.cjs $1 "[{n:null,js:\`$PRE;K('w');g.step(110)\`},{n:'a',js:\`K('w');g.step(30);const q=g.C.parked.reduce((a,b)=>Math.hypot(b[0]-p.x,b[1]-p.z)<Math.hypot(a[0]-p.x,a[1]-p.z)?b:a);const f=[Math.sin(q[2]),Math.cos(q[2])];p.reset(q[0]-f[0]*14,q[1]-f[1]*14,q[2]);p.vx=f[0]*22;p.vz=f[1]*22;p.up=.3;g.chase.reset();K('w','shift');g.step(46);g.draw();return [p.y]\`},{n:'b',js:\`g.step(25);g.draw();return [p.y]\`}]" 844 390 1 1
python3 -c "
from PIL import Image
o=Image.new('RGB',(1688,390))
for i,n in enumerate('ab'): o.paste(Image.open(f'shots/$1-{n}.png').resize((844,390)),(i*844,0))
o.save('shots/fly.png')"
