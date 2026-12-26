# Panigale bez kierowcy i z kierowczynią: bash test/pani.sh nazwa
node test/shot.cjs $1 "[{n:null,js:\`g.choose(1);g.setTime(Object.keys(g.TIMES)[2]);g.play();const p=g.phys;g.step(20);document.body.className='';for(const e of ['hud','menu','load','pad'])document.getElementById(e).style.display='none';window.V=(sx,y,f,l,fov)=>{const s=Math.sin(p.yaw),c=Math.cos(p.yaw);g.setCam([p.x+c*sx+s*f,p.y+y,p.z-s*sx+c*f],[p.x+s*(l[2]||0)+c*(l[0]||0),p.y+l[1],p.z+c*(l[2]||0)-s*(l[0]||0)],fov)};g.bike.riderParts.forEach(o=>o.visible=false)\`},{n:'side',js:\`V(-7,.75,0.05,[0,.58,0.05],15)\`},{n:'fq',js:\`V(-1.8,1.1,2.3,[0,.58,.1],38)\`},{n:'rq',js:\`V(-1.7,1.2,-2.2,[0,.58,0],38)\`},{n:'r1',js:\`g.bike.riderParts.forEach(o=>o.visible=true);g.step(30);V(-6,.95,0.05,[0,.75,0.05],20)\`},{n:'r2',js:\`V(-1.7,1.6,-2.3,[0,.75,0],38)\`},{n:'r3',js:\`V(1.9,1.3,2.2,[0,.75,.1],38)\`}]" 900 620 1 3
python3 -c "
from PIL import Image
o=Image.new('RGB',(1800,1860))
for i,n in enumerate(['side','r1','fq','r2','rq','r3']): o.paste(Image.open(f'shots/$1-{n}.png'),(i%2*900,i//2*620))
o.save('shots/pani.png')"
