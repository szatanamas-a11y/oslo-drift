# kierowczyni w ruchu: bash test/girl.sh nazwa
PRE="g.choose(1);g.setTime('dusk');g.play();const p=g.phys;for(const e of ['hud','menu','load','pad'])document.getElementById(e).style.display='none';window.V=(sx,y,f,l,fov)=>{const s=Math.sin(p.yaw),c=Math.cos(p.yaw);g.setCam([p.x+c*sx+s*f,p.y+y,p.z-s*sx+c*f],[p.x+s*(l[2]||0)+c*(l[0]||0),p.y+l[1],p.z+c*(l[2]||0)-s*(l[0]||0)],fov)};window.K=(...a)=>{g.keys.clear();a.forEach(k=>g.keys.add(k))}"
node test/shot.cjs $1a "[{n:null,js:\`$PRE;K('w');g.step(130)\`},{n:'a',js:\`V(-2.6,1.5,-.6,[0,.95,-.1],38);return g.phys.kmh\`},{n:'b',js:\`V(-1.2,1.7,-1.8,[0,1.05,-.1],36)\`},{n:'c',js:\`V(2.0,1.3,1.6,[0,.95,-.1],38)\`}]" 760 700 1 2 &
node test/shot.cjs $1b "[{n:null,js:\`$PRE;K('w');g.step(100)\`},{n:'d',js:\`K('w','a');g.step(60);V(-.3,1.5,-3.1,[.3,.8,0],40)\`},{n:'e',js:\`K('a');g.step(9);K('w','a');g.step(42);V(0,1.4,-3,[.3,.8,0],38);return [g.phys.beta*57,g.phys.lean*57]\`},{n:'f',js:\`K();g.step(240);K('w');g.step(1);K();g.step(200);V(-1.8,1.3,-1.6,[0,.8,0],42);return g.phys.kmh\`}]" 760 700 1 2 & wait
python3 -c "
from PIL import Image
o=Image.new('RGB',(2280,1400))
for i,n in enumerate(['a-a','a-b','a-c','b-d','b-e','b-f']): o.paste(Image.open(f'shots/$1{n}.png'),(i%3*760,i//3*700))
o.save('shots/girl.png')"
