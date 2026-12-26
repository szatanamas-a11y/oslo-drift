# sylwetka kierowczyni: postój, jazda, pełny gaz, zakręt: bash test/figure.sh
PRE="g.choose(${RIDE:-1});g.setTime(Object.keys(g.TIMES)[2]);g.play();const p=g.phys;window.p=p;for(const e of ['hud','menu','load','pad'])document.getElementById(e).style.display='none';window.V=(sx,y,f,l,fov)=>{const s=Math.sin(p.yaw),c=Math.cos(p.yaw);g.setCam([p.x+c*sx+s*f,p.y+y,p.z-s*sx+c*f],[p.x+s*(l[2]||0)+c*(l[0]||0),p.y+l[1],p.z+c*(l[2]||0)-s*(l[0]||0)],fov)};window.K=(...a)=>{g.keys.clear();a.forEach(k=>g.keys.add(k))}"
node test/shot.cjs fga "[{n:null,js:\`$PRE;g.step(60)\`},{n:'a',js:\`V(-3.2,1.05,-.2,[0,.92,-.1],25)\`},{n:'b',js:\`K('w');g.step(70);V(-3.2,1.05,-.2,[0,.92,-.1],25);return p.kmh\`},{n:'c',js:\`g.keys.clear();p.reset(p.x,p.z,p.yaw);g.step(120);V(-2.35,1.45,-1.75,[0,.98,-.18],22)\`}]" 760 700 1 3 &
node test/shot.cjs fgb "[{n:null,js:\`$PRE;K('w');g.step(100)\`},{n:'d',js:\`V(-.2,1.6,-2.8,[0,.95,0],28)\`},{n:'e',js:\`V(1.7,1.3,1.9,[0,.95,0],34)\`},{n:'f',js:\`K('d');g.step(35);V(.4,1.4,-3,[0,.8,0],32);return p.lean*57\`}]" 760 700 1 3 & wait
python3 -c "
from PIL import Image
o=Image.new('RGB',(2280,1400))
for i,n in enumerate(['a-a','a-b','a-c','b-d','b-e','b-f']): o.paste(Image.open(f'shots/fg{n}.png'),(i%3*760,i//3*700))
o.save('shots/figure.png')"
