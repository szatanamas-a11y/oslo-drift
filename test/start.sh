# ekran startu i pauza: bash test/start.sh nazwa w h
node test/shot.cjs $1 "[{n:'s0',js:\`g.choose(0);g.step(3);g.draw()\`},{n:'s1',js:\`document.getElementById('next').click();g.step(3);g.draw();return document.getElementById('who').textContent\`},{n:'gra',js:\`g.play();g.keys.add('w');g.step(330);g.draw();return [g.phys.kmh,g.phys.gear]\`},{n:'pauza',js:\`document.getElementById('pause').click();return document.body.className\`}]" $2 $3 1 2
python3 -c "
from PIL import Image
I=[Image.open(f'shots/$1-{n}.png') for n in ['s0','s1','gra','pauza']]; w,h=I[0].size
o=Image.new('RGB',(w*2,h*2))
for i,x in enumerate(I): o.paste(x,(i%2*w,i//2*h))
o.save('shots/start.png')"
