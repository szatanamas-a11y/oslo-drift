# kurtka na postoju i przy prędkości: bash test/wind.sh
P="g.choose(1);g.setTime('dawn');g.play();const p=g.phys;window.p=p;for(const e of ['hud','menu','load','pad'])document.getElementById(e).style.display='none';window.V=(sx,y,f,l,fov)=>{const s=Math.sin(p.yaw),c=Math.cos(p.yaw);g.setCam([p.x+c*sx+s*f,p.y+y,p.z-s*sx+c*f],[p.x+s*(l[2]||0)+c*(l[0]||0),p.y+l[1],p.z+c*(l[2]||0)-s*(l[0]||0)],fov)};window.W=(x,y)=>{let u;g.bike.root.traverse(o=>{if(o.material?.uniforms?.uWind&&o.material.defines.PHOTO!==undefined)u=o.material.uniforms.uWind.value});u.x=x;u.y=y;u.z=y*.3;return u.x}"
node test/shot.cjs wd "[{n:null,js:\`$P;g.keys.add('w');g.step(100)\`},{n:'a',js:\`W(0,0);V(-2.6,1.35,-.9,[0,1.1,-.05],22)\`},{n:'b',js:\`W(1,2);V(-2.6,1.35,-.9,[0,1.1,-.05],22)\`},{n:'c',js:\`W(1,4.5);V(-2.6,1.35,-.9,[0,1.1,-.05],22)\`},{n:'d',js:\`W(1,2);V(-.2,1.6,-2.8,[0,1.1,0],22)\`},{n:'e',js:\`W(1,2);V(1.6,1.45,2.2,[0,1.1,0],24)\`},{n:'f',js:\`W(0,2);V(1.6,1.45,2.2,[0,1.1,0],24)\`}]" 640 560 1 3
python3 -c "
from PIL import Image
o=Image.new('RGB',(1920,1120))
for i,n in enumerate('abcdef'): o.paste(Image.open(f'shots/wd-{n}.png'),(i%3*640,i//3*560))
o.save('shots/wind.png')"
