# Trzy czyste widoki (przód, lewy bok, tył) z planszy właściciela jako wejście do generatora 3D: bez twarzy, w kasku
import sys,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
K=4; W,H=1344*K,756*K; op=lambda p:np.asarray(Image.open(p).convert('RGB').resize((W,H),Image.LANCZOS),np.float32)
a,b,c=op(sys.argv[1]),op('ref/sheet-2c.jpg'),op('ref/sheet-1.jpg'); ss=lambda p,q,x:(lambda t:t*t*(3-2*t))(np.clip((x-p)/(q-p),0,1))
def poly(p,S=1): m=Image.new('L',(W,H)); ImageDraw.Draw(m).polygon([(x*K,y*K) for x,y in p],fill=255); return np.asarray(m)>0
# goła skóra talii: ciemna linia zastąpiona skórą nad i pod nią, kolumna po kolumnie
for L in([(269,294.5),(272,297),(280,306),(289,317.5)],[(365.5,294),(358,301.5),(350,310.5),(345,317.5)],[(643.5,305),(649,299),(655,295.8),(662,294.5),(668,294.3),(676,295.5),(684,298),(691,302.5),(696,308),(700,314),(703.5,318)],[(977,296.5),(984,295.8),(992,298.3),(1000,302.5),(1009,307)],[(1074,297),(1068,295.8),(1060,298),(1052,302.3),(1043,307)]):
    L=np.array(sorted(L)); m=Image.new('L',(W,H)); ImageDraw.Draw(m).line([(x*K,y*K) for x,y in L],fill=255,width=int(8*K),joint='curve'); m=np.asarray(m)>0
    G=nd.gaussian_filter(a,(1,1,0)); r,g,bl=G[...,0],G[...,1],G[...,2]; red=(r>85)&(g<.42*r); dk=m&(r<158)&(~((r>85)&(g<.36*r))); dk=nd.binary_dilation(dk,iterations=7)&m&~red
    ok=(~dk)&(r>150)&(g>.55*r)&(r>1.12*bl); box=(slice(280*K,330*K),slice(int((L[:,0].min()-15)*K),int((L[:,0].max()+15)*K))); w=ok[box].astype(np.float32); s=(14,14); n=nd.gaussian_filter(w,s)+1e-6
    f=np.stack([nd.gaussian_filter(a[box][...,k]*w,s)/n for k in range(3)],-1); q=nd.gaussian_filter(dk[box].astype(np.float32),1.2)[...,None]; q=np.maximum(q,dk[box][...,None]); a[box]=a[box]*(1-q)+f*q
yy,xx=np.mgrid[0:H,0:W]/K
# ostra kurtka, rękawice i buty z dużej planszy; talia, biodra i nogi z planszy właściciela
arm=(xx>718)&(xx<840)&(yy<372); w=np.maximum(np.maximum(1-ss(262,270,yy),ss(519,527,yy)),arm)[...,None]; o=a*(1-w)+b*w
bgc=lambda x0:np.median(o[int(40*K):int(60*K),int((x0-60)*K):int((x0+60)*K)].reshape(-1,3),0)
KS=.87
# (środek kasku na planszy 1, środek na postaci, dolna krawędź kasku, głowa do usunięcia)
f=lambda p,x0:[((x-x0)/400*190*.896+[215.04,555.52,958.72][[0,500,1000].index(x0)],(y-500)/400*190*.896) for x,y in p]
V=[(297.2,318,f([(95,560),(300,560),(290,700),(262,775),(240,800),(222,813),(170,813),(148,800),(125,775),(102,700)],0),[(280,60),(356,60),(356,149),(280,149)]),
   (673.9,676,f([(660,560),(900,560),(900,700),(884,770),(866,818),(850,815),(800,790),(720,765),(676,748)],500),[(634,60),(722,60),(722,152),(697,152),(664,136),(660,141),(652,128),(634,116)]),
   (1046.8,1026,f([(1100,560),(1310,560),(1302,700),(1280,772),(1250,792),(1246,755),(1170,755),(1164,792),(1135,772),(1112,700)],1000),[(990,60),(1062,60),(1062,150),(1046,150),(1006,150),(990,150)])]
o0=o.copy(); hair=(o[...,0]-o[...,2]>22)&(o[...,1]>.52*o[...,0])&(o[...,0]<246); hs=hair&(np.abs(xx-318)<40)&(yy>140)&(yy<156)
soft=lambda m,s=2:nd.gaussian_filter(m.astype(np.float32),s)[...,None]
q=soft(nd.binary_dilation(hs,iterations=5)&~poly([(300,150),(336,150),(338,175),(298,175)])); o=o*(1-q)+bgc(318)*q
FILL={676:[(664,134),(702,148),(697,158),(664,149)],1026:[(1008,132),(1044,132),(1046,156),(1006,156)],318:[(303,140),(333,140),(334,156),(302,156)]} # kominiarka między kaskiem a kołnierzem
for sx,tx,pl,hd in V:
    m=nd.gaussian_filter(poly(hd).astype(np.float32),2)[...,None]; o=o*(1-m)+bgc(tx)*m
    q=soft(poly(FILL[tx])); o=o*(1-q)+np.array([24,24,26.])*q
    M=poly(pl)&(c.max(2)<196); M=nd.binary_fill_holes(nd.binary_opening(M,iterations=2)); lb,n=nd.label(M); M=lb==(1+np.argmax(nd.sum(M,lb,range(1,n+1)))); M=nd.gaussian_filter(M.astype(np.float32),1.2)
    h=c.copy(); skin=(h[...,0]-h[...,2]>5)&(h.max(2)<150)&(yy>75); vz=nd.binary_dilation(skin&M.astype(bool),iterations=14); z=nd.gaussian_filter(vz.astype(np.float32),6)[...,None]; h=h*(1-z)+np.array([20,21,23.])*z
    yi=(yy-152.)/KS+133.6; xi=(xx-tx)/KS+sx; box=(slice(int(55*K),int(156*K)),slice(int((tx-60)*K),int((tx+60)*K))); q=(yi[box]*K,xi[box]*K)
    mm=nd.map_coordinates(M,q,order=1)[...,None]; hh=np.stack([nd.map_coordinates(h[...,k],q,order=1) for k in range(3)],-1); o[box]=o[box]*(1-mm)+hh*mm
pt=(o0[...,0]-o0[...,2]>22)&(np.abs(xx-1026)<np.interp(yy,[122,132,150],[7,10,17]))&(yy>122)&(yy<160); q=soft(nd.binary_closing(pt,iterations=4),1.5); o=o*(1-q)+o0*q
im=Image.fromarray(o.clip(0,255).astype(np.uint8)); im.save('shots/v_full.png')
for n,(x0,x1) in dict(front=(45,591),side=(545,805),back=(753,1299)).items():
    I=np.asarray(im).astype(np.float32).copy()
    for (u0,u1,w0,w1) in dict(front=[(45,55,50,648),(582,591,50,648)],side=[(545,609,50,648),(803,805,50,648),(750,805,50,250)],back=[(753,762,50,648),(753,860,240,420),(1290,1299,50,648)])[n]: I[w0*K:w1*K,u0*K:u1*K]=238
    q=I[50*K:648*K,x0*K:x1*K]; s=max(q.shape[:2]); cv=np.full((s,s,3),238.); cv[(s-q.shape[0])//2:(s-q.shape[0])//2+q.shape[0],(s-q.shape[1])//2:(s-q.shape[1])//2+q.shape[1]]=q
    Image.fromarray(cv.astype(np.uint8)).resize((2048,2048),Image.LANCZOS).save(f'shots/view-{n}.jpg',quality=93)
