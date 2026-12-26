# prawdziwa kamera gry: skręt w lewo, drift w lewo, skręt w prawo, postój
PRE="g.setTime('dusk');g.play();document.getElementById('menu').style.display='none';window.K=(...a)=>{g.keys.clear();a.forEach(k=>g.keys.add(k))}"
node test/shot.cjs $1 "[{n:null,js:\`$PRE;K('w');g.step(110)\`},{n:'m',js:\`K('w','a');g.step(45);g.draw()\`},{n:'n',js:\`K('a');g.step(9);K('w','a');g.step(45);g.draw();return g.chase.latOut/g.chase.halfW\`},{n:'o',js:\`const q=g.phys;q.reset(q.x,q.z,q.yaw);K('w');g.step(120);K('w','d');g.step(45);g.draw()\`},{n:'p',js:\`K('s');g.step(170);K();g.step(360);g.draw();return g.phys.kmh\`}]" 844 390 1 2
python3 -c "
from PIL import Image
o=Image.new('RGB',(1688,780))
for i,n in enumerate('mnop'): o.paste(Image.open(f'shots/$1-{n}.png').resize((844,390)),((i%2)*844,i//2*390))
o.save('shots/game.png')"
