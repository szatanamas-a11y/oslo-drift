sed -n 1p test/feat.sh > ${TMPDIR:-/tmp}/oslo-pre; . ${TMPDIR:-/tmp}/oslo-pre
node test/shot.cjs $1 "[{n:null,js:\`$PRE;K('w');g.step(140);p.grounded=false;p.air=0;p.y=2;p.vy=2;let k=0;while(!p.grounded&&k++<200)g.step(1);g.step(1)\`},{n:'a',js:\`g.step(8);g.draw();return [p.susp,p.beta*57]\`},{n:'b',js:\`g.step(12);g.draw();return [p.susp,p.beta*57]\`},{n:'c',js:\`g.step(22);g.draw();return [p.susp,p.beta*57]\`},{n:'d',js:\`g.step(30);g.draw();return [p.susp,p.beta*57]\`}]" 844 390 1 1
python3 -c "
from PIL import Image
o=Image.new('RGB',(1688,780))
for i,n in enumerate('abcd'): o.paste(Image.open(f'shots/$1-{n}.png').resize((844,390)),((i%2)*844,i//2*390))
o.save('shots/land.png')"
