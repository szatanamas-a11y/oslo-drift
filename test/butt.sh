PRE="g.setTime('dusk');g.play();const p=g.phys;for(const e of ['hud','menu','load','pad'])document.getElementById(e).style.display='none';window.V=(sx,y,f,l,fov)=>{const s=Math.sin(p.yaw),c=Math.cos(p.yaw);g.setCam([p.x+c*sx+s*f,p.y+y,p.z-s*sx+c*f],[p.x+s*(l[2]||0)+c*(l[0]||0),p.y+l[1],p.z+c*(l[2]||0)-s*(l[0]||0)],fov)};window.K=(...a)=>{g.keys.clear();a.forEach(k=>g.keys.add(k))}"
node test/shot.cjs $1 "[{n:null,js:\`$PRE;K('w');g.step(100)\`},{n:'a',js:\`V(-1.5,1.75,-2.0,[0,1.0,-.1],32)\`},{n:'b',js:\`V(0,1.6,-2.6,[0,1.0,0],32)\`},{n:'c',js:\`K('w','a');g.step(60);V(0,1.4,-3,[.3,.7,0],34)\`}]" 700 700 1 2
python3 -c "
from PIL import Image
o=Image.new('RGB',(2100,700))
for i,n in enumerate('abc'): o.paste(Image.open(f'shots/$1-{n}.png'),(i*700,0))
o.save('shots/butt.png')"
