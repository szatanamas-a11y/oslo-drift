rm -f shots/$1-[a-f].png; bash test/riderview.sh $1 && python3 -c "
from PIL import Image
o=Image.new('RGB',(2280,1400))
for i,n in enumerate('abcdef'): o.paste(Image.open(f'shots/$1-{n}.png'),((i%3)*760,i//3*700))
o.save('shots/sh.png')"
