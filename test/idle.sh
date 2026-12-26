PRE="g.setTime('dusk');g.play();const p=g.phys;for(const e of ['hud','menu','load','pad'])document.getElementById(e).style.display='none';window.V=(sx,y,f,l,fov)=>{const s=Math.sin(p.yaw),c=Math.cos(p.yaw);g.setCam([p.x+c*sx+s*f,p.y+y,p.z-s*sx+c*f],[p.x+s*(l[2]||0)+c*(l[0]||0),p.y+l[1],p.z+c*(l[2]||0)-s*(l[0]||0)],fov)};window.K=(...a)=>{g.keys.clear();a.forEach(k=>g.keys.add(k))}"
S=""; for n in q r s t u v; do S="$S,{n:'$n',js:\`g.step(100);V(2.3,1.45,1.5,[0,.85,-.05],38)\`}"; done
node test/shot.cjs $1 "[{n:null,js:\`$PRE;K();g.step(30)\`}$S]" 560 600 1 2
python3 -c "
from PIL import Image
o=Image.new('RGB',(1680,1200))
for i,n in enumerate('qrstuv'): o.paste(Image.open(f'shots/$1-{n}.png').resize((560,600)),((i%3)*560,i//3*600))
o.save('shots/idle.png')"
