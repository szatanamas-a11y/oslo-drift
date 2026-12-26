# bash test/pose.sh nazwa -> pozycja z boku, z tyłu, przód, gaz/hamulec, zakręt
PRE="g.setTime(window.TT||'dusk');g.play();const p=g.phys;for(const e of ['hud','menu','load','pad'])document.getElementById(e).style.display='none';window.V=(sx,y,f,l,fov)=>{const s=Math.sin(p.yaw),c=Math.cos(p.yaw);g.setCam([p.x+c*sx+s*f,p.y+y,p.z-s*sx+c*f],[p.x+s*(l[2]||0)+c*(l[0]||0),p.y+l[1],p.z+c*(l[2]||0)-s*(l[0]||0)],fov)};window.K=(...a)=>{g.keys.clear();a.forEach(k=>g.keys.add(k))}"
rm -f shots/$1-[g-l].png
node test/shot.cjs $1 "[{n:null,js:\`$PRE;K('w');g.step(110);K();g.step(60)\`},{n:'g',js:\`V(-3.2,1.1,-.1,[0,.85,-.05],36)\`},{n:'h',js:\`V(-.9,1.75,-1.9,[0,1.1,-.1],30)\`},{n:'i',js:\`V(-1.5,1.35,1.6,[0,1.0,-.1],36)\`},{n:'j',js:\`K('w');g.step(30);V(-3.2,1.1,-.1,[0,.85,-.05],36)\`},{n:'k',js:\`K('s');g.step(22);V(-3.2,1.1,-.1,[0,.85,-.05],36)\`},{n:'l',js:\`K('w');g.step(60);K('w','a');g.step(60);V(.6,1.2,-3.2,[.2,.75,0],38)\`}]" 760 700 1 2
python3 -c "
from PIL import Image
o=Image.new('RGB',(2280,1400))
for i,n in enumerate('ghijkl'): o.paste(Image.open(f'shots/$1-{n}.png'),((i%3)*760,i//3*700))
o.save('shots/pose.png')"
