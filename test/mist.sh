PRE="g.setTime(window.TT||'dusk');g.play();window.p=g.phys;window.K=(...a)=>{g.keys.clear();a.forEach(k=>g.keys.add(k))};document.getElementById('hud').style.display='none'"
node test/shot.cjs $1 "[{n:null,js:\`$PRE;K('w');g.step(110)\`},{n:'a',js:\`g.pipe.lens.splash(.9,.5);g.pipe.lens.splash(.6,.55);g.step(5);g.draw();return [g.pipe.lens.d.length,g.pipe.lens.mist]\`},{n:'b',js:\`g.step(30);g.draw();return [g.pipe.lens.d.length,g.pipe.lens.mist]\`}]" 844 390 2 2
python3 -c "
from PIL import Image
o=Image.new('RGB',(1688,1560));o.paste(Image.open('shots/$1-a.png'),(0,0));o.paste(Image.open('shots/$1-b.png'),(0,780));o.save('shots/mist.png')"
