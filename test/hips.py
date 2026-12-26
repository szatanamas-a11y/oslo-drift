# zbliżenie bioder z test/red.sh i test/figure.sh -> shots/z.png
from PIL import Image
o=Image.new('RGB',(2000,1423))
for i,k in enumerate('fsb'):
    a=Image.open(f'shots/lk5-{k}.png').resize((2000,2000)); o.paste(a.crop((670,720,1330,1520)).resize((666,807)),(i*667,0))
for i,n in enumerate(['a-a','a-c','b-d']): o.paste(Image.open(f'shots/fg{n}.png').resize((666,613)),(i*667,810))
o.save('shots/z.png')
