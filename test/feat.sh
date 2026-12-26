PRE="g.setTime(window.TT||'dusk');g.play();document.body.className='play';window.p=g.phys;window.K=(...a)=>{g.keys.clear();a.forEach(k=>g.keys.add(k))}"
node test/shot.cjs $1 "[{n:null,js:\`$PRE;K('w');g.step(110)\`},{n:'a',js:\`K('w','shift');g.step(45);g.draw();return [p.up,p.kmh]\`},
{n:'b',js:\`K('w');g.step(30);const s=Math.sin(p.yaw),c=Math.cos(p.yaw),q=g.C.parked.reduce((a,b)=>Math.hypot(b[0]-p.x,b[1]-p.z)<Math.hypot(a[0]-p.x,a[1]-p.z)?b:a);const f=[Math.sin(q[2]),Math.cos(q[2])];p.reset(q[0]-f[0]*11,q[1]-f[1]*11,q[2]);p.vx=f[0]*15;p.vz=f[1]*15;p.up=.3;g.chase.reset();K('w','shift');g.step(38);g.draw();return [p.y,p.hop,p.up,p.grounded]\`},
{n:'c',js:\`g.step(28);g.draw();return [p.y,p.grounded]\`},{n:'d',js:\`g.step(75);g.draw();return [p.y,p.grounded,document.getElementById('dl').textContent]\`},
{n:'e',js:\`g.pipe.lens.splash(.9,.5);g.pipe.lens.splash(.6,.55);g.step(7);g.draw();return [g.pipe.lens.d.length,g.pipe.lens.mist]\`},{n:'f',js:\`g.step(35);g.draw();return [g.pipe.lens.d.length,g.pipe.lens.mist]\`}]" 844 390 1 2
python3 -c "
from PIL import Image
o=Image.new('RGB',(1688,1170))
for i,n in enumerate('abcdef'): o.paste(Image.open(f'shots/$1-{n}.png').resize((844,390)),((i%2)*844,i//2*390))
o.save('shots/feat.png')"
