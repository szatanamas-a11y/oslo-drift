# model (test/red.sh, DPR=2) pod planszą, w tej samej skali -> shots/z.png
from PIL import Image
K=5440/2576; A=Image.open('ref/sheet-2c.jpg'); o=Image.new('RGB',(1330,1500),(128,128,128)); X=0
for c,k,w in((609,'f',700),(1283,'s',560),(1967,'b',700)):
    o.paste(A.crop([int(v*K) for v in(c-w/2,100,c+w/2,1240)]).resize((w*2//3,760)),(X,0)); a=Image.open(f'shots/lk5-{k}.png'); s=a.width/1000; m=478; h=1.9*m; y1=937+.05*m; ww=w/600*m
    o.paste(a.crop([int(v*s) for v in(500-ww/2,y1-h,500+ww/2,y1)]).resize((w*2//3,760)),(X,740)); X+=w*2//3+6
o.save('shots/z.png')
