# arkusz Ember sprowadzony do 175 cm, 90-60-90 (7,2 px/cm)
from sheetm import *
from scipy.interpolate import PchipInterpolator as P
C=765; PPC=7.2; H=np.arange(1530.)
pc=lambda pts:P(*zip(*pts),extrapolate=True)
YO=[(0,25),(127,152),(340,340),(600,584),(795,764),(833,800),(1080,1062),(1458,1458),(1530,1530)] # stare y -> nowe
yin=np.interp(H,[b for a,b in YO],[a for a,b in YO]); yin=nd.gaussian_filter1d(yin,10,mode='nearest'); yin=np.where(H>1400,H*1.,yin)
OUT=pc([(350,104),(420,105),(470,111),(500,114),(522,109),(556,88),(600,77),(640,86),(690,101),(740,111),(795,115),(840,116),(870,113.5),(960,102),(1050,96),(1120,109),(1200,112),(1320,110),(1400,120),(1458,130)])
INN=pc([(833,3),(840,5),(870,7),(960,18),(1050,25),(1120,29),(1200,33),(1320,48),(1400,49),(1458,58)])
SB=pc([(345,-68),(390,-92),(450,-99),(500,-96),(550,-73),(600,-62),(640,-66),(690,-85),(740,-110),(775,-115),(810,-106),(840,-88),(870,-73),(960,-61),(1050,-53),(1110,-65),(1200,-79),(1230,-84),(1320,-79),(1400,-92),(1458,-92)])
SF=pc([(345,40),(385,50),(410,62),(432,84),(455,106),(478,119),(503,122.5),(524,115),(542,98),(557,76),(574,59),(600,50),(640,54),(690,59),(740,60),(795,58),(870,57),(960,47),(1050,48),(1110,43),(1200,20),(1230,20),(1320,4),(1400,92),(1458,98)])
sm=lambda v,s=5:nd.gaussian_filter1d(v,s,mode='nearest')
def fill(v): g=~np.isnan(v); return np.interp(H,H[g],v[g])
def smp(ch,Y,X): return nd.map_coordinates(ch,[Y,X],order=1,mode='nearest')
head=lambda y:.88+.12*np.clip((y-325)/30,0,1)
YY,XX=np.mgrid[0:1530,0:1530].astype(float); DX=XX-C; YI=np.repeat(yin[:,None],1530,1)
def front(name):
    im,bg,m=mask(name); a=nd.gaussian_filter(m.astype(float),.8); O=np.full(1530,np.nan); I=np.full(1530,np.nan)
    for y in range(1530):
        r=[(p-C,q-C) for p,q in runs(m[y]) if q-p>12]
        if 505<=y<=832: 
            c=[q for q in r if q[0]<=0<=q[1]]
            if c: O[y]=(c[0][1]-c[0][0])/2
        elif y>=838: 
            c=[q for q in r if abs((q[0]+q[1])/2)<170]
            if len(c)>=2: O[y]=(c[-1][1]-c[0][0])/2; I[y]=(c[-1][0]-c[0][1])/2
    O[1435:]=np.nan; I[1435:]=np.nan; O[:500]=123; O=sm(fill(O)); I=sm(fill(I)); cut=np.where(H<498,O,O+np.clip((H-498)*1.2,2,60)); ad=np.abs(DX)
    # ramię: środek w pionie dla każdego x
    ax=np.arange(765); ct=np.full(765,np.nan)
    for x in range(135,520):
        q=np.where(m[340:760,C+x])[0]; q2=np.where(m[340:760,C-x])[0]
        if len(q) and len(q2): ct[x]=340+(q[0]+q[-1]+q2[0]+q2[-1])/4
    g=~np.isnan(ct); ct=sm(np.interp(ax,ax[g],ct[g]),12)
    armA=a*((np.abs(DX)>(cut-np.where(H<500,8,0))[:,None])&(YY>340)&(YY<760)); bodA=a*(~((np.abs(DX)>cut[:,None])&(YY>340)&(YY<760)))
    yi=YI; o=np.interp(yi,H,O); i=np.interp(yi,H,I); o2=OUT(np.clip(yi,350,1458)); i2=INN(np.clip(yi,833,1458))
    xi=np.where(yi>836,np.where(ad<i2,ad*i/np.maximum(i2,1),np.where(ad<o2,i+(ad-i2)*(o-i)/(o2-i2),o+ad-o2)),np.where(ad<o2,ad*o/o2,o+ad-o2)); hd=ad/head(yi); t=np.clip((yi-335)/25,0,1); xi=hd*(1-t)+xi*t
    BX=C+np.sign(DX)*xi
    shift=np.interp(ad,[100,190],[18.,24.]); axx=ad+shift; c=np.interp(axx,ax,ct); s=1-.20*np.clip((axx-135)/70,0,1); AYn=np.interp(c,yin,H); w_=np.clip((axx-118)/75,0,1); w_=w_*w_*(3-2*w_); AY=(c+(YY-AYn)/s)*w_+YI*(1-w_); AX=C+np.sign(DX)*axx
    out=np.repeat(np.repeat(bg[None,None],1530,0),1530,1)
    for A,Y_,X_ in((armA,AY,AX),(bodA,yi,BX)):
        al=np.clip(smp(A,Y_,X_)*1.6-.45,0,1)[...,None]; out=out*(1-al)+np.stack([smp(im[...,k],Y_,X_) for k in range(3)],-1)*al
    return out
def side(name):
    im,bg,m=mask(name); a=nd.gaussian_filter(m.astype(float),.8); B=np.full(1530,np.nan); F=B.copy()
    for y in range(345,1459):
        r=[(p-C,q-C) for p,q in runs(m[y]) if q-p>12]
        if r: B[y]=r[0][0]; F[y]=r[-1][1]
    B[1425:]=np.nan; F[1425:]=np.nan; F[560:672]=np.nan; F[1190:1380]=np.nan if False else F[1190:1380]; B=sm(fill(B)); F=sm(fill(F)); yi=YI; yc=np.clip(yi,345,1458); b,f=np.interp(yc,H,B),np.interp(yc,H,F); b2,f2=SB(yc),SF(yc); f2=np.where(yi>1140,b2+(f-b)*.93,f2) if True else f2
    w=np.clip((yi-1090)/60,0,1); f2=SF(yc)*(1-w)+(b2+(f-b)*.92)*w
    xi=np.where(DX<b2,b+DX-b2,np.where(DX>f2,f+DX-f2,b+(DX-b2)*(f-b)/(f2-b2))); hd=(DX-8)/head(yi)+8; t=np.clip((yi-335)/40,0,1)*np.where(DX>38,np.clip((yi-362)/4,0,1),1); xi=hd*(1-t)+xi*t
    al=np.clip(smp(a,yi,C+xi)*1.6-.45,0,1)[...,None]; return bg*(1-al)+np.stack([smp(im[...,k],yi,C+xi) for k in range(3)],-1)*al
R={'front':front('ember-front.png'),'side':side('ember-side.png'),'back':front('ember-back.png')}
for n,v in R.items(): Image.fromarray(v.clip(0,255).astype('uint8')).save(f'ember2-{n}.png')
f,s=mask('ember2-front.png')[2],mask('ember2-side.png')[2]
wd=lambda y:[q-p for p,q in runs(f[y]) if p-C<=0<=q-C][0]/PPC
def dp(y,o): return (SF(o)-SB(o))/PPC
yn=lambda o:int(np.interp(o,yin,H))
for n,o in(('biust',497),('talia',600),('biodra',790)): w,d=wd(yn(o)),dp(0,o); print(n,round(w,1),round(float(d),1),'obwód',round(float(per(w,d)),1))
c=lambda n,l,r:Image.open(n).crop((l,60,r,1500)); W=[c('ember2-front.png',230,1300),c('ember2-side.png',560,970),c('ember2-back.png',230,1300)]; o=Image.new('RGB',(sum(i.width for i in W),1440)); x=0
for i in W: o.paste(i,(x,0)); x+=i.width
o.save('ember2-sheet.png')

# masa: przekroje eliptyczne głowa..stopy, bez kasku (głowa+szyja 5 kg), gęstość 1,03
v=0
for y in range(350,1440):
    o=yin[y]; q=[(p-C,q_-C) for p,q_ in runs(f[y])]; q=[t for t in q if abs((t[0]+t[1])/2)<145]; d=float(SF(o)-SB(o)) if o<1190 else 92.
    v+=sum(np.pi/4*min(b-a,250)*d for a,b in q if b-a>12)/PPC**3
arm=2*np.pi/4*8.2*8.2*54
print('masa ok. kg',round(v*1.03/1000+arm*1.03/1000+5,1))
