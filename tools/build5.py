# czerwona postać: bryła i faktura zdjęte z planszy (ref/sheet-2b/2c), kask z ref/sheet-1 -> js/rd5.js
import numpy as np, base64, json, io, sys
from PIL import Image
from scipy import ndimage as nd
from skimage import measure
import fast_simplification as fs
sys.path.insert(0,'tools'); from prof import load,mask,K,GY,CF,CS,CB
P=600.
A2=load('ref/sheet-2c.jpg'); A1=load('ref/sheet-1.jpg'); m2=mask(A2); mb=mask(load('ref/sheet-2b.jpg')); m1=mask(A1)
ss=lambda a,b,v: (lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
def span(m,r,x0,x1,pick=0):
    q=np.where(m[int(r*K),int(x0*K):int(x1*K)])[0]
    if not len(q): return None
    b=np.where(np.diff(q)>8)[0]; s=np.r_[q[0],q[b+1]]; e=np.r_[q[b],q[-1]]; o=np.argsort(-(e-s)); 
    if pick=='all': j=[i for i in range(len(s)) if e[i]-s[i]>60]; return [(x0+s[i]/K,x0+e[i]/K) for i in j]
    return x0+s[o[0]]/K,x0+e[o[0]]/K
R=np.arange(236,1212,1.); n=len(R)
# --- tułów
TX=np.full((n,2),np.nan); TZ=TX.copy(); LX=np.full((n,2,2),np.nan)
hipout=lambda r:span(m2,r,470,750)
for i,r in enumerate(R):
    if r<296: TX[i]=(-37,37); continue
    if r>=700:
        a=span(m2,r,470,750,'all'); TX[i]=(a[0][0]-CF,a[-1][1]-CF)
    elif r<716:
        s=span(m2,r,470,750); c=106
        if s: TX[i]=(max(s[0]-CF,-c),min(s[1]-CF,c)) if r<405 else (s[0]-CF,s[1]-CF)
    if r>=716:
        a=span(m2,r,470,750,'all'); a=[q for q in a]
        if len(a)>=2: LX[i,0]=(a[0][0]-CF,a[0][1]-CF); LX[i,1]=(a[-1][0]-CF,a[-1][1]-CF)
    m=mb if 440<r<592 else m2; s=span(m,r,1160,1420)
    if s: TZ[i]=(s[0]-CS,s[1]-CS)
back=np.interp(R,[236,285,300,330,360,390,430],[1262,1250,1242,1229,1221,1216,1213])-CS
front=np.interp(R,[236,290,296,303,330,360,390,430],[1318,1318,1322,1326,1326,1342,1360,1377])-CS
q=R<430; TZ[q,0]=back[q]; TZ[q,1]=front[q]
TZ[(R>578)&(R<622),1]=np.nan # klamra zostaje w fakturze
def fill(v):
    g=~np.isnan(v); return np.interp(np.arange(len(v)),np.where(g)[0],v[g])
hem=int(np.where(R==541)[0][0]); boot=int(np.where(R==978)[0][0])
def smooth(v,s,cuts=()):
    e=[0,*cuts,len(v)]; return np.concatenate([nd.gaussian_filter1d(v[a:b],s,mode='nearest') for a,b in zip(e[:-1],e[1:])])
for k in(0,1): TX[:,k]=smooth(fill(TX[:,k]),2.5,(hem,)); TZ[:,k]=smooth(fill(TZ[:,k]),2.5,(hem,boot))
i716=int(np.where(R==716)[0][0])
for j in(0,1):
    for k in(0,1):
        v=LX[:,j,k]; v[:]=fill(v)
        outer=(j==0 and k==0) or (j==1 and k==1)
        if outer: v[:i716]=TX[:i716,k]
        else: v[:i716]=(-3 if j==0 else 3)
        LX[:,j,k]=smooth(v,2.5,(boot,))
# symetria sylwetki (plansza jest prawie symetryczna)
hx=(TX[:,1]-TX[:,0])/2; L0=(-LX[:,0,0]+LX[:,1,1])/2; L1=(-LX[:,0,1]+LX[:,1,0])/2
# pełniejsze biodra i pośladki niż na planszy; faktura dalej liczy się ze starych obrysów
hx0,L00,TZ0=hx.copy(),L0.copy(),TZ.copy(); WD=np.exp(-((R-682)/42)**2); hx=hx+3*np.exp(-((R-668)/34)**2)-7*np.exp(-((R-748)/30)**2)*(R<752); L0=L0+3*np.exp(-((R-668)/34)**2)-7*np.exp(-((R-752)/30)**2); BK=8*np.exp(-((R-672)/36)**2)+6*np.exp(-((R-728)/16)**2); TZ[:,0]+=BK; cap=np.interp(R,[405,430,450,490,540,553,554],[86,88,90,91,90,88,200]); TZ[:,1]=np.where((R>405)&(R<554),np.minimum(TZ[:,1],cap),TZ[:,1])
# sylwetka wysportowanej kobiety: krzywe anatomiczne w px planszy (600 px/m); faktura liczy się z obrysów sprzed zmiany
L10=L1.copy(); from scipy.interpolate import PchipInterpolator as _pc
WT,HM=611,753 # równa góra i dół spodenek (wiersze)
def crv(v,pts,s=3):
    a,b=pts[0][0],pts[-1][0]; q=[(a,np.interp(a,R,v)),*pts[1:-1],(b,np.interp(b,R,v))]; g=(R>=a)&(R<=b); v=v.copy(); v[g]=_pc(*zip(*q))(R[g]); w=nd.gaussian_filter1d(v,s,mode='nearest'); g=(R>=a+2)&(R<=b-2)&((R<974)|(R>982)); v[g]=w[g]; return v
# cel: obrys z planszy właściciela (tools/sheet3.py -> ref/outline3.npz), wiersz po wierszu, bez poprawek na oko
_q=np.load('ref/outline3.npz'); gs=lambda v,s=2.5:nd.gaussian_filter1d(fill(v),s,mode='nearest'); on=lambda v:np.interp(R,_q['R'],v); ok3=(R>=552)&(R<=974)
mixr=lambda old,new,a=556,b=970:np.where(ok3,old+(new-old)*ss(a-4,a+6,R)*(1-ss(b-8,b+4,R)),old)
OUT=on(gs((_q['frontO']+_q['backO'])/2)); INN=on(gs((_q['frontI']+_q['backI'])/2)); _sf=_q['sideF']-1282.5; _sf[_q['R']<592]=78.7; ZB3,ZF3=on(gs(_q['sideB']-1282.5)),on(gs(_sf))
hx=mixr(hx0,OUT); L0=mixr(L00,OUT); L1=np.where(R<716,L10,mixr(L10,INN)); TZ=np.stack([mixr(TZ0[:,0],ZB3),mixr(TZ0[:,1],ZF3)],1)
TB=TZ[:,0].copy(); TZ[:,0]=crv(TZ[:,0],[(580,0),(616,-58.),(645,-62.),(680,-63.),(712,-59.),(745,-54.),(775,0)]) # rdzeń miednicy; resztę robią elipsoidy pośladków
# --- ręce: kolumny
D=np.arange(60,399,1.); AT=np.full((len(D),2),np.nan)
for i,d in enumerate(D):
    t=[];b=[]
    for sg in(-1,1):
        X=CF+sg*d; c=np.where(m2[int(290*K):int(440*K),int(X*K)])[0]
        if len(c): t.append(290+c[0]/K); b.append(290+c[-1]/K)
    AT[i]=(np.mean(t),np.mean(b))
g=D<128; AT[g,1]=np.interp(D[g],[60,128],[AT[~g,1][0]+6,AT[~g,1][0]]); 
g=D<100; AT[g,0]=AT[~g,0][0]
AT[:,0]=nd.gaussian_filter1d(AT[:,0],2);AT[:,1]=nd.gaussian_filter1d(AT[:,1],2)
Y=lambda r:(GY-r)/P
# ---- pole
h=.0062; xs=np.arange(-.72,.72+h,h); ys=np.arange(-.02,1.63,h); zs=np.arange(-.19,.22,h)
Xg=xs[:,None,None]; Yg=ys[None,:,None]; Zg=zs[None,None,:]
rr=GY-ys*P; at=lambda v:np.interp(rr,R,v)/P
def se(dx,a,dz,b,p): 
    a=np.maximum(a,1e-3); b=np.maximum(b,1e-3); q=(np.abs(dx/a)**p+np.abs(dz/b)**p)**(1/p); return (q-1)*np.minimum(a,b)
smin=lambda a,b,k:np.minimum(a,b)-np.maximum(k-np.abs(a-b),0)**2/k*.25
kc=.028*(1-ss(.028,.055,np.abs(Xg)))+.0012
rY=(GY-Yg*P)
zl=lambda a:((591+(rY-333)*(-27/209.)) if a<0 else (630+(rY-333)*(28/204.)))
inside=ss(-3,3,(CF+Xg*P)-zl(-1))*ss(-3,3,zl(1)-(CF+Xg*P))
push=inside*ss(318,336,rY)*(1-ss(550,555,rY)); _cl=np.interp(rr,[405,430,450,490,540,556],[84,85,86,85,82,78.5])[None,:,None]/P
z0,z1=at(TZ[:,0])[None,:,None],at(TZ[:,1])[None,:,None]; ax=at(hx)[None,:,None]
push=push*np.maximum((.013+np.where(rY>405,np.clip(z1-_cl,0,.03),0))*(1-ss(538,554,rY)),ss(486,498,rY)*np.clip(z1-.131,0,.06)); ex=np.interp(rr,[300,340,420,520,560,620,700],[2.0,2.2,2.3,2.3,2.15,2.2,2.2])[None,:,None]
cleft=0.
dz=Zg-(z0+z1)/2; bz=(z1-z0)/2; bzz=np.where(dz>0,bz-push,bz-cleft)
T=se(Xg,ax,dz,bzz,ex); T=np.maximum(T,(Yg-Y(238))); T=smin(T,T,1e-6)
T=np.maximum(T,Y(712)-Yg-.012)
B=T
for sg in(-1,1):
    c=at((L0+L1)/2)[None,:,None]*sg; a=at((L0-L1)/2)[None,:,None]
    e=np.interp(rr,[700,760,975,985,1120,1180],[2.2,2.05,2.05,2.1,2.2,2.6])[None,:,None]
    L=se(Xg-c,a,dz,bz,e); L=np.maximum(L+.030*(1-ss(640,714,rY)),-(Yg-.001)); B=smin(B,L,kc)
    xa=xs*sg; d=np.abs(xa)*P; yt=Y(np.interp(d,D,AT[:,0]))[:,None,None]; yb=Y(np.interp(d,D,AT[:,1]))[:,None,None]
    zc=np.interp(d,[60,130,250,398],[-.030,-.034,-.030,-.026])[:,None,None]; hh=(yt-yb)/2; dep=hh*np.interp(d,[60,90,140,200,398],[.45,.70,.95,1.,1.])[:,None,None]
    Q=se(Yg-(yt+yb)/2,hh,Zg-zc,dep,2.1); Q=np.maximum(Q,np.maximum(70/P-Xg*sg,Xg*sg-397/P)); B=smin(B,Q,.030)
# pośladki: dwie osobne, pochylone elipsoidy wtopione w miednicę i uda (GL: x, wiersz, z środka; promienie)
GL=dict(x=.076,r=665,z=-.048,a=.092,b=.108,bd=.108,c=.100,k=.040)
for sg in(-1,1):
    ex_,ey_,ez_=Xg-sg*GL['x'],Yg-Y(GL['r']),Zg-GL['z']; ey2=ey_+.10*(np.abs(Xg)-GL['x']); eb=np.where(ey2>0,GL['b'],GL['bd']); q=((np.abs(ex_)/GL['a'])**2.1+(np.abs(ey2)/eb)**2.1+(np.abs(ez_)/GL['c'])**2.1)**(1/2.1)
    E=(q-1)*GL['c']; B=np.where(Zg<.05,smin(B,E,GL['k']),B)
# mięśnie nóg: (x, wiersz, z środka, promienie x y z, pochylenie dx/dy, wtopienie); px planszy
MU=[(89,785,19,25,82,37,.05,.026),   # obszerny boczny
    (58,785,32,25,92,33,.02,.024),   # prosty uda
    (40,858,22,17.5,36,21,-.14,.018),# obszerny przyśrodkowy, kropla nad kolanem
    (92,852,22,15,40,22,.10,.018),   # dolna część bocznego
    (80,800,-28,22,84,25,.02,.022),  # dwugłowy uda
    (40,800,-30,22,80,25,-.06,.022), # półścięgnisty
    (65.5,903,20,17,18,19,0,.014),   # rzepka
    (52,966,-28,20,46,24,-.03,.016), # łydka, głowa przyśrodkowa
    (87,958,-27,18,42,22,.03,.016)]  # łydka, głowa boczna
for sg in(-1,1):
    for mx_,mr,mz,rx,ry,rz,sl,k_ in MU:
        ey_=Yg-Y(mr); ex_=Xg*sg-mx_/P-sl*ey_; q=((ex_/(rx/P))**2+(ey_/(ry/P))**2+((Zg-mz/P)/(rz/P))**2)**.5; E=np.maximum((q-1)*min(rx,rz)/P,(rY-974)/P if mr>930 else -1.); B=smin(B,E,k_)
    # bruzdy: pasmo boczne uda i dół podkolanowy
    ex_=Xg*sg; B=B+.0032*np.exp(-((ex_-.108)/.012)**2-((rY-905)/22)**2)*ss(.006,-.022,Zg)+.0045*np.exp(-((ex_-.109)/.016)**2-((rY-800)/60)**2)*ss(-.01,-.04,Zg)
B=B+np.where(Zg<-.02,.007*np.exp(-(Xg/.015)**2)*ss(648,676,rY)*(1-ss(716,738,rY)),0) # wcięcie na szwie
# materiał leży na ciele: spodenki 2,5 mm, pasek kolejne 2,5 mm
_hip=np.abs(Xg)<.30; B=B-np.where(_hip,.0032*ss(WT-10,WT+4,rY)*(1-ss(HM-1,HM+5,rY))+.0022*ss(HM-14,HM-4,rY)*(1-ss(HM-1,HM+5,rY)),0)
B=nd.gaussian_filter(B.astype(np.float32),.7)
# krok i wewnętrzna linia nóg dokładnie z planszy
_ig=np.interp(rr,[r_ for r_ in R if r_>=714],L1[R>=714])[None,:,None]/P; B=np.where((rY>714)&(rY<974),np.maximum(B,np.minimum(np.maximum(_ig,.0045)-np.abs(Xg),(rY-714)/P)),B)
def mesh(F,org,h,red):
    v,f,_,_=measure.marching_cubes(F,0.); v=v*h+np.array(org); v=v.astype(np.float32); f=f[:,::-1].astype(np.int32) if red is None else f.astype(np.int32)
    if red: v,f=fs.simplify(v,f,red)
    f=np.asarray(f,np.int64); v=np.asarray(v,np.float64)
    # orientacja na zewnątrz
    vol=np.einsum('ij,ij->i',v[f[:,0]],np.cross(v[f[:,1]],v[f[:,2]])).sum(); 
    if vol<0: f=f[:,::-1]
    return v,f
def grad(F,v,org,h):
    G=[nd.map_coordinates(g,((v-np.array(org))/h).T,order=1,mode='nearest') for g in np.gradient(nd.gaussian_filter(F,.8))]; G=np.stack(G,1); return G/np.maximum(np.linalg.norm(G,axis=1,keepdims=True),1e-6)
def fixn(v,f,N):
    fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); V=np.zeros_like(v)
    for k in range(3): np.add.at(V,f[:,k],fn)
    V/=np.maximum(np.linalg.norm(V,axis=1,keepdims=True),1e-12); w=ss(.2,.7,(V*N).sum(1))[:,None]; N=N*w+V*(1.1-w); return N/np.linalg.norm(N,axis=1,keepdims=True)
org=(xs[0],ys[0],zs[0]); v,f=mesh(B,org,h,.80); N=fixn(v,f,grad(B,v,org,h))
_N2=grad(nd.gaussian_filter(B,1.3),v,org,h); _w2=(ss(552,562,GY-v[:,1]*P)*(1-ss(962,972,GY-v[:,1]*P))*(np.abs(v[:,0])<.3))[:,None]; N=N*(1-_w2)+_N2*_w2; N/=np.linalg.norm(N,axis=1,keepdims=True)
# dopasowanie do obrysu: w każdym wierszu szerokość i głębokość bryły sprowadzone dokładnie do krzywych docelowych
_X=np.abs(xs)*P; _in=B<0; _lg=(xs[:,None,None]>0); rq=rr; ok=(rq>560)&(rq<972)
_o=np.array([ _X[_in[:,j].any(1)&(xs>0)&(xs<.3)].max() if ok[j] else np.nan for j in range(len(rq))]); _i=np.array([ _X[_in[:,j].any(1)&(xs>0)&(xs<.3)].min() if ok[j] else np.nan for j in range(len(rq))])
_zb=np.array([ zs[_in[:,j].any(0)].min()*P if ok[j] else np.nan for j in range(len(rq))]); _zf=np.array([ zs[_in[:,j].any(0)].max()*P if ok[j] else np.nan for j in range(len(rq))])
def rowmap(a,tg,half): # różnica celu i bryły, wygładzona po wierszach
    d=np.interp(rq,R,tg)-(a+half); d[~ok]=0; return nd.gaussian_filter1d(d,1.6)
do,di=rowmap(_o,L0,h*P/2),rowmap(_i,L1,-h*P/2); db,df=rowmap(_zb,TB,-h*P/2),rowmap(_zf,TZ[:,1],h*P/2); print('korekty px',*(np.round(np.nanmax(np.abs(q)),1) for q in(do,di,db,df)))
_r=GY-v[:,1]*P; at_=lambda a:np.interp(-_r,-rq,a); fade=ss(560,574,_r)*(1-ss(960,972,_r)); xo,xi=at_(np.nan_to_num(_o,nan=90)),at_(np.nan_to_num(_i)); inn=ss(722,742,_r); ax0=np.abs(v[:,0])*P; body=ax0<200
s_=np.where(_r<738,ax0/np.maximum(xo,1),np.clip((ax0-xi)/np.maximum(xo-xi,1),0,1)); dx=at_(do)*s_+at_(di)*inn*(1-s_); zb_,zf_=at_(np.nan_to_num(_zb,nan=-50)),at_(np.nan_to_num(_zf,nan=60)); tz=np.clip((v[:,2]*P-zb_)/(zf_-zb_),0,1); dz_=at_(db)*(1-tz)**1.5+at_(df)*tz**1.5
v[:,0]+=np.sign(v[:,0])*dx/P*fade*body; v[:,2]+=dz_/P*fade*body
occ=(B<0).astype(np.float32); ao=np.ones(len(v))
for s,w in((2.,.35),(5.,.55)):
    o=nd.gaussian_filter(occ,s); p=((v+N*h*s*1.2-np.array(org))/h).T; ao-=.62*w*np.clip(nd.map_coordinates(o,p,order=1,mode='nearest')-.09,0,1)*1.6
ao=np.clip(ao,.25,1); _r=GY-v[:,1]*P; _m=ss(604,616,_r)*(1-ss(722,745,_r))*ss(.02,-.03,v[:,2]); ao=ao+(np.maximum(ao,.80)-ao)*_m
x,y,z=v.T; r=GY-y*P
# --- wagi: 0 biodra 1 klatka 2,3 ramię 4,5 przedramię 6,7 udo 8,9 łydka 10 głowa 11,12 stopa 13-15 kucyk
JT=dict(hip=[.090,Y(664),.0],knee=[(at0:=0) or np.interp(903,R,(L0+L1)/2)/P,Y(903),-.004],ankle=[np.interp(1135,R,(L0+L1)/2)/P,Y(1135),-.030],sh=[.152,Y(362),-.032],el=[.410,Y(372),-.030],wr=[.655,Y(381),-.026])
W=np.zeros((len(v),16)); side=(x<0).astype(int); ax_=np.abs(x); I=np.arange(len(v))
arm=ss(.118,.215,ax_+.10*(y-Y(362)))*ss(Y(455),Y(425),y+.0); fore=ss(JT['el'][0]-.045,JT['el'][0]+.045,ax_)
u=(JT['hip'][1]-y)+.42*(z-.0)*1.0; th=ss(-.055,.085,u)*ss(-.004,.034,ax_+ .6*np.clip(JT['hip'][1]-.07-y,0,1)); shn=ss(-.066,.066,JT['knee'][1]-y); ft=ss(-.030,.035,JT['ankle'][1]+.012-y)
ch=ss(-.075,.085,y-Y(575)); hd=ss(Y(292),Y(262),y)*0+ss(0,1,(y-Y(296))/(Y(262)-Y(296)))
legs=th*(1-ch); 
W[I,6+side]=legs*(1-shn); W[I,8+side]=legs*shn*(1-ft); W[I,11+side]=legs*shn*ft
W[:,0]=(1-ch)*(1-th); W[:,1]=ch*(1-arm)*(1-hd); W[:,10]=ch*(1-arm)*hd; W[I,2+side]+=ch*arm*(1-fore); W[I,4+side]+=ch*arm*fore
# --- faktura: front/tył z x,y; bok z z,y
isarm=(ax_>np.interp(r,[392,410],[.19,.225]))&(r<440); u_=x.copy(); vv=y.copy()
a_=np.where(r<716,np.interp(r,R,hx)/P,np.interp(r,R,(L0-L1)/2)/P); c_=np.where(r<716,0,np.sign(x)*np.interp(r,R,(L0+L1)/2)/P)
def ang(s): s=np.clip(s,-1,1); return (.72*s+.28*np.arcsin(s)/(np.pi/2))*.955
_ut=np.interp(r,R,hx0)/P*ang(x/np.maximum(np.interp(r,R,hx)/P,1e-3)); _cl=np.sign(x)*np.interp(r,R,(L0+L1)/2)/P; _ul=np.sign(x)*np.interp(r,R,(L00+L10)/2)/P+np.interp(r,R,(L00-L10)/2)/P*ang((x-_cl)/np.maximum(np.interp(r,R,(L0-L1)/2)/P,1e-3)); _wl=ss(722,752,r); k=~isarm; u_[k]=(_ut*(1-_wl)+_ul*_wl)[k]
yt=Y(np.interp(ax_*P,D,AT[:,0])); yb=Y(np.interp(ax_*P,D,AT[:,1])); vv[isarm]=((yt+yb)/2+(yt-yb)/2*ang((y-(yt+yb)/2)/((yt-yb)/2)))[isarm]
vv=np.clip(vv,.006,1.6)
_a=np.interp(r,R,(TZ[:,0]+TZ[:,1])/2)/P; _b=np.interp(r,R,(TZ[:,1]-TZ[:,0])/2)/P; _a0=np.interp(r,R,(TZ0[:,0]+TZ0[:,1])/2)/P; _b0=np.interp(r,R,(TZ0[:,1]-TZ0[:,0])/2)/P; zs_=_a0+_b0*np.clip((z-_a)/_b,-.94,.94)
wf=ss(-.30,.30,N[:,2]); out=np.where(r<716,np.where(r<556,ss(-.05,.25,np.sign(x)*N[:,0]),1.),ss(-.1,.3,np.sign(x)*np.sign(x-c_)*np.abs(N[:,0]))); ws=ss(.50,.80,np.abs(N[:,0]))*out*(~isarm)*(r>300); ws*=1-ss(536,539,r)*(1-ss(566,572,r)); _t=(z-_a)/np.maximum(_b,.02); _q=(~isarm)&(r<700)&(np.abs(N[:,0])<.55); wf=np.where(_q&(_t>.45),1.,np.where(_q&(_t<-.45),0.,wf)); star=(x>0)&(r>655)&(r<750); ws[star]*=0; wf[star]=np.where(z[star]>-.01,1.,ss(-.60,-.25,N[star,2]))
neck=r<297
# ---- atlas 3072x2048, 1000 px/m
S=1000; AW,AH=3072,2048; atlas=np.zeros((AH,AW,3),np.float32)
def chart(img,msk,X0,sgn,w,h_,top,s=S,erode=5,rowoff=0.):
    # piksel (i,j) -> plansza
    j=np.arange(w); i=np.arange(h_); X=(X0+sgn*j/s*P)*K; Yp=(top+i/s*P-rowoff)*K
    er=nd.binary_erosion(msk,iterations=erode); idx=nd.distance_transform_edt(~er,return_distances=False,return_indices=True)
    im=img[idx[0],idx[1]]; im=nd.gaussian_filter(im,(.8,.8,0)); g=np.meshgrid(Yp,X,indexing='ij'); return np.stack([nd.map_coordinates(im[...,c],g,order=1,mode='nearest') for c in range(3)],-1)
def crop(img,m,x0,x1,y0,y1): 
    a=[int(y0*K),int(y1*K),int(x0*K),int(x1*K)]; return img[a[0]:a[1],a[2]:a[3]].copy(),m[a[0]:a[1],a[2]:a[3]].copy(),x0,y0
TOP=GY-1.56*P
def put(img,m,x0,x1,y0,y1,X0,w,h_,top,ox,oy,s=S,erode=5):
    c,mm,cx,cy=crop(img,m,x0,x1,y0,y1); atlas[oy:oy+h_,ox:ox+w]=chart(c,mm,X0-cx,1,w,h_,top-cy,s,erode)
sat=lambda a:(a.max(2)-a.min(2))/(a.max(2)+1e-4)
red=lambda a:(a[...,0]>1.9*a[...,1])
# przód: głowę odcinam, ręce do mankietu
mf=m2.copy(); rows=np.arange(mf.shape[0])[:,None]/K; cols=np.arange(mf.shape[1])[None,:]/K
hr=(A2[...,0]>A2[...,2]*1.25)&~red(A2)   # włosy i skóra
mf&=~((rows<300)&hr); mf&=rows>286; mf&=(np.abs(cols-CF)<396)
put(A2,mf,470-260,470+660,250,1230,CF-.68*P,1360,1560,TOP,0,0)
# tył: spod kucyka wydobywam skórę kurtki
bk=A2.copy(); reg=(rows>283)&(rows<440)&(np.abs(cols-1967)<62); hair=reg&~red(A2)&(A2.max(2)>.0); hair=(rows>300)&(rows<452)&(np.abs(cols-1967)<58)
yy,xx=np.where(hair); ry=(441+(440-yy/K)*.55)*K; src=A2.copy(); src[yy,xx]=A2[np.clip(ry.astype(int),0,None),xx]; w_=(ss(300,304,rows)*(1-ss(441,452,rows))*(1-ss(50,58,np.abs(cols-1967))))[...,None].astype(np.float32); bk=A2*(1-w_)+src*w_
col=(rows>283)&(rows<306)&(np.abs(cols-1967)<62); bk[col]=(.10,.10,.105)
mt=m2.copy(); mt&=rows>286; mt&=(np.abs(cols-CB)<396)
put(bk,mt,CB-440,CB+440,250,1230,CB-.68*P,1360,1560,TOP,1370,0)
msd=m2.copy(); msd&=(rows>560)&(cols<1375); put(A2,msd,1150,1400,250,1230,CS-.150*P,332,1560,TOP,2740,0)
# bok kurtki zasłania ręka: skóra z próbki materiału, szew i pas u dołu
sw=nd.gaussian_filter(A2[int(1268*K):int(1392*K),int(1662*K):int(1856*K)],(.7,.7,0)); sw=np.concatenate([sw,sw[::-1]],0); sw=np.concatenate([sw,sw[:,::-1]],1); q0,q1=int((300-TOP)/P*S),int((546.5-TOP)/P*S)
ii,jj=np.mgrid[q0:q1,0:332]; tl=sw[(ii*2)%sw.shape[0],(jj*2)%sw.shape[1]]*.92; rw=TOP+ii/S*P
for ln in(511,539): tl*=(1-.55*np.exp(-((rw-ln)/1.1)**2))[...,None]
tl*=(1-.5*np.exp(-((jj-150-(ii-q0)*.05)/1.6)**2))[...,None]; atlas[q0:q1,2740:3072]=tl
# kucyk
pm=m2&(A2[...,0]>A2[...,2]*1.22)&~red(A2)&(rows>228)&(rows<440)&(np.abs(cols-1967)<60); pm=nd.binary_opening(pm,iterations=3)
s2=1300; put(A2,pm,1900,2035,215,445,CB-.09*P,int(.18*s2),int(.36*s2),228,0,1570,s2,4)
# kask
H0=(571,1292,2005); sH=1500; wH=int(.31*sH); hH=int(.316*sH)
for k_,(c,x0,x1) in enumerate(((571,480,660),(1292,1190,1395),(2005,1915,2095))):
    mh=m1.copy(); mh&=rows<(262 if k_!=2 else 240); mh&=~((A1[...,0]>A1[...,2]*1.3)&(A1[...,0]>.25)&(rows>205)); put(A1,mh,x0,x1,60,275,c-.155*P,wH,hH,72,260+k_*(wH+8),1570,sH,4)
# przyciemniany wizjer: to, co cieliste i pod szybą, staje się ciemnym szkłem
hb_=atlas[1570:1570+hH,260:260+3*(wH+8)]; warm=nd.gaussian_filter(((hb_[...,0]>hb_[...,2]*1.12)&(hb_[...,0]>.07)).astype(np.float32),5); warm=np.clip(warm*3,0,1)[...,None]; hb_[:]=hb_*(1-warm)+np.array([.030,.032,.036])*warm
# szyja i wnętrze kołnierza: czarny golf malowany w atlasie (podmiana współrzędnych robiła czerwone strzępki na granicy)
for c0 in(.68*S,1370+.68*S,2740+.150*S):
    ra=int((302-TOP)/P*S); rb=int((326-TOP)/P*S); c0=int(c0); w_=int(.14*S); L_=max(c0-w_,0 if c0<1360 else 1370 if c0<2730 else 2740); atlas[:ra,L_:c0+w_]=(.035,.034,.036)
    w_=int(.062*S); q_=atlas[ra:rb,c0-w_:c0+w_]; 
    if c0<1360: q_[q_.max(-1)>.30]=(.035,.034,.036)
FO=np.load('ref/folds3.npz'); FO={k:FO[k] for k in FO.files}
# skóra nad spodenkami i pod nogawką: rozciągnięta z planszy, a tam, gdzie plansza miała tło lub materiał, uzupełniona skórą
def isskin(a): r_,g_,b_=a[...,0],a[...,1],a[...,2]; return (r_>.34)&(r_>1.22*b_)&(r_<1.95*g_)&(r_>1.10*g_)
prow=lambda r_:int(round((r_-TOP)/P*S)); t0,t1=prow(586),prow(HM-1)+1
from PIL import ImageDraw,ImageFilter
for x0,x1,cx in((0,1360,680),(1370,2730,2050),(2740,3072,2890)):
    T_=atlas[:,x0:x1]; W_=x1-x0; xx=np.arange(W_); u=(xx+x0-cx)/S
    # talia 1:1 z planszy: bez rozciągania, pępek na wierszu 566; środek brzucha ostry z dużej planszy, reszta z planszy właściciela
    a,b=prow(541),prow(WT)+2; q_=T_[a:b]; ro=TOP+np.arange(a,b)/S*P
    if x0==2740: _u0,_u1,_n0,_n1=[np.interp(ro,R,q) for q in(TZ0[:,0],TZ0[:,1],TB,TZ[:,1])]; px=_n0[:,None]+(u[None,:]*P-_u0[:,None])/(_u1-_u0)[:,None]*(_n1-_n0)[:,None]
    else: px=(u[None,:]*P)*(np.interp(ro,R,OUT)/np.interp(ro,R,hx0))[:,None]
    sk3=FO['skin_'+('front' if x0==0 else 'back' if x0==1370 else 'side')]; tn=np.stack([nd.map_coordinates(sk3[...,c],(np.broadcast_to((ro-FO['srows'][0])[:,None],px.shape),px-FO['X'][0]),order=1,mode='nearest') for c in range(3)],-1)
    if x0==0: _z=(np.abs(ro-560)<9)[:,None]&(np.abs(u)<.05)[None,:]; GN=np.median(q_[_z],0)/np.median(tn[_z],0); print('barwa skóry',np.round(GN,2))
    if x0==0: TN=np.median(tn[_z],0)
    fl=TN[None,None]*np.array([1.,.985,.97])*(1-.30*np.exp(-np.maximum(ro-552,0)/7.))[:,None,None]; we=(ss(66,92,np.abs(px)) if x0<2740 else np.ones_like(px))[...,None]; tn=tn*(1-we)+fl*we
    tn=tn*GN*(1+.012*nd.gaussian_filter(np.random.default_rng(9+x0).standard_normal((b-a,W_)),1.2)*4)[...,None]
    ctr=(1-ss(.045,.068,np.abs(u)))[None,:]*(1-ss(572,580,ro))[:,None] if x0==0 else 0.; w_=((1-ctr)*ss(551,554,ro)[:,None])[...,None]; q_[:]=q_*(1-w_)+tn*w_
    a,b=prow(HM)-2,prow(850); q_=T_[a:b]; bad=~isskin(q_); bad[prow(790)-a:]=False; bad=nd.binary_dilation(nd.binary_opening(bad),iterations=4)
    i_=nd.distance_transform_edt(bad,return_distances=False,return_indices=True); fl=q_[i_[0],i_[1]]; bl=np.stack([nd.gaussian_filter(fl[...,c],(7,7)) for c in range(3)],-1); w_=np.clip(nd.gaussian_filter(bad.astype(np.float32),2.5)*1.4,0,1)[...,None]; q_[:]=q_*(1-w_)+bl*w_
    # materiał: równa czerwień z drobnym splotem, od WT do HM dookoła
    a,b=prow(WT),prow(HM); H_=b-a; rg=np.random.default_rng(5+x0); n1=nd.gaussian_filter(rg.standard_normal((H_,W_)),1.0)*2.2; n2=nd.gaussian_filter(rg.standard_normal((H_,W_)),(26,14))*30
    fab=np.array([.60,.085,.115])*(1+.030*n1+.030*n2)[...,None]; ro=TOP+(np.arange(H_)+a)/S*P
    if x0==2740: _u0,_u1,_n0,_n1=[np.interp(ro,R,q) for q in(TZ0[:,0],TZ0[:,1],TB,TZ[:,1])]; px=_n0[:,None]+(u[None,:]*P-_u0[:,None])/(_u1-_u0)[:,None]*(_n1-_n0)[:,None]
    else: px=(u[None,:]*P)*(np.interp(ro,R,OUT)/np.interp(ro,R,np.where(R<716,hx0,L00)))[:,None]
    fo_=nd.map_coordinates(FO['front' if x0==0 else 'back' if x0==1370 else 'side'],(np.broadcast_to((ro-FO['rows'][0])[:,None],px.shape),px-FO['X'][0]),order=1,mode='nearest'); fo_=1+(np.clip(nd.gaussian_filter(fo_,1.4),.82,1.16)-1)*(1-.65*np.exp(-(px/34)**2-((ro[:,None]-712)/30)**2))*(ss(WT+20,WT+34,ro)*(1-ss(HM-16,HM-8,ro)))[:,None]
    T_[a:b]=fab*fo_[...,None]
    if x0==0: q4=4; im=Image.new('L',(120*q4,120*q4)); ImageDraw.Draw(im).polygon([(60*q4+q4*rd*np.sin(k*np.pi/5),60*q4-q4*rd*np.cos(k*np.pi/5)) for k,rd in((k,34 if k%2==0 else 13.5) for k in range(10))],fill=255); s_=np.asarray(im.resize((120,120),Image.BOX),np.float32)[...,None]/255; a2=prow(712)-60; q_=T_[a2:a2+120,680+int(.160*S)-60:680+int(.160*S)+60]; q_[:]=q_*(1-s_)+np.array([.07,.06,.065])*s_
    # podwinięcie nogawki i cień na skórze
    for r_,am,wd in((HM-10,.16,1.0),(HM-1,.45,1.3)): T_[a:b]*=(1-am*np.exp(-((ro-r_)/wd)**2))[:,None,None]
    st=(np.abs(ro-(HM-7.5))<.75)[:,None]&((xx%7)<5)[None,:]; T_[a:b][st]=(.74,.20,.22)
    c_=prow(HM); T_[c_:c_+14]*=(1-.42*np.exp(-np.arange(14)/4.5))[:,None,None]; c_=prow(WT); T_[c_-9:c_]*=(1-.34*np.exp(-np.arange(9)[::-1]/3.5))[:,None,None]
    # płaski pas: cienka czarna lamówka u góry, podwójne przeszycie u dołu
    hr3=lambda r_:(ro-r_); T_[a:b]*=(1+.05*(1-ss(WT+19,WT+22,ro)))[:,None,None]
    for r_,am,wd in((WT+22,.34,.9),): T_[a:b]*=(1-am*np.exp(-(hr3(r_)/wd)**2))[:,None,None]
    T_[a:b]*=(1+.10*np.exp(-(hr3(WT+24)/1.2)**2))[:,None,None]
    for r_ in(WT+19.5,): st=(np.abs(ro-r_)<.55)[:,None]&((xx%6)<4)[None,:]; T_[a:b][st]=(.74,.20,.22)
    k_=prow(WT+5); T_[a:k_]=(np.array([.075,.070,.074])*(1.25-.5*np.linspace(-1,1,k_-a)**2)[:,None])[:,None,:]; T_[k_:k_+2]*=.72
# krój spodenek: szew środkowy, karczek, szwy boczne, przeszycia i zagniecenia (rysowane w 4x, 1 px atlasu = 1 mm)
from PIL import ImageDraw,ImageFilter
def seams(cx,x0,x1,curves,folds):
    H=t1-t0; W=x1-x0; q4=4; row=lambda r:((r-TOP)/P*S-t0)*q4; col=lambda u:(cx-x0+u*S)*q4; dk=Image.new('L',(W*q4,H*q4)); lt=dk.copy(); th=dk.copy(); D1,D2,D3=map(ImageDraw.Draw,(dk,lt,th))
    for pts,off in curves:
        pts=np.array([(col(u),row(r)) for u,r in pts]); n_=np.stack([-np.gradient(pts[:,1]),np.gradient(pts[:,0])],1); n_/=np.maximum(np.linalg.norm(n_,axis=1,keepdims=True),1e-6)
        D1.line([tuple(q) for q in pts],fill=255,width=7); D2.line([tuple(q) for q in pts+n_*7],fill=255,width=5)
        for o_ in off:
            p2=pts+n_*o_*q4; s_=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p2,axis=0),axis=1))]
            for a in np.arange(0,s_[-1]-14,20): D3.line([tuple(np.array([np.interp(v_,s_,p2[:,0]),np.interp(v_,s_,p2[:,1])])) for v_ in(a,a+13)],fill=255,width=6)
    g_=lambda im,b:np.asarray(im.filter(ImageFilter.GaussianBlur(b)).resize((W,H),Image.BOX),np.float32)[...,None]/255
    fo=np.zeros((H,W),np.float32); yy,xx=np.mgrid[0:H,0:W]; yy=(yy+t0)/S*P+TOP; xx=(xx+x0-cx)/S
    for u,r,an,le,wd,am in folds: # zagniecenie: grzbiet i cień obok siebie
        a=np.radians(an); dx=xx-u; dy=(yy-r)/P; l_=dx*np.cos(a)+dy*np.sin(a); w_=-dx*np.sin(a)+dy*np.cos(a)+l_*l_*2.; fo+=am*np.exp(-(l_/le)**2)*(w_/wd)*np.exp(-(w_/wd)**2)*1.6
    T_=atlas[t0:t1,x0:x1]; m_=np.clip(nd.gaussian_filter(((T_[...,0]>1.9*T_[...,1])&(T_[...,0]>.18)).astype(np.float32),1.),0,1)[...,None]
    T_[:]=T_*(1-m_*(.40*g_(dk,3)+.22*g_(dk,14)))*(1+m_*.22*g_(lt,4))*(1+m_*fo[...,None]); T_[:]=T_+(np.array([.80,.23,.24])-T_)*(m_*.75*g_(th,2))
U=np.linspace(-1,1,60); V_=np.linspace(0,1,60)
mid=[(0.,636+88*v_) for v_ in V_]; yoke=[(u*.165,669-22*abs(u)**1.15) for u in U]; under=lambda s_:[(s_*(.012+.128*v_),716+13*np.sin(np.pi*min(1,v_*1.15))-15*v_**2.5) for v_ in V_]
side=lambda s_:[(s_*(.163+.014*np.sin(np.pi*v_)),643+99*v_) for v_ in V_]
fb=[(s_*u,r,s_*an,le,wd,am) for s_ in(-1,1) for u,r,an,le,wd,am in((.030,706,-40,.030,.0045,.15),(.050,735,-10,.045,.0050,.12),(.028,690,-55,.024,.0040,.10),(.125,722,28,.036,.0055,.10),(.026,655,42,.024,.0045,.10),(.034,668,55,.020,.0040,.07))]
seams(int(1370+.68*S),1370,2730,[(mid,())],[])
for s_ in(-1,1): # miękkie załamanie materiału pod krzywizną
    q_=np.array(under(s_)); T_=atlas[t0:t1,1370:2730]; yy,xx=np.mgrid[0:T_.shape[0],0:T_.shape[1]]; o_=np.argsort(q_[:,0]); uu_=(xx-.68*S)/S; d_=(yy+t0)/S*P+TOP-np.interp(uu_,q_[o_,0],q_[o_,1]); e_=ss(.004,.03,uu_*s_)*(1-ss(.095,.14,uu_*s_)); T_[:]=T_*(1-(.16*np.exp(-(d_/3.2)**2)-.06*np.exp(-((d_+7)/5)**2))*e_)[...,None]
ff=[(s_*u,r,s_*an,le,wd,am) for s_ in(-1,1) for u,r,an,le,wd,am in((.045,700,-30,.040,.0055,.12),(.050,714,-20,.045,.0055,.12),(.110,640,20,.035,.0060,.07))]
seams(int(.68*S),0,1360,[([(0.,636+62*v_) for v_ in V_],())],[])
seams(2890,2740,3072,[([(-.004+.006*np.sin(np.pi*v_),636+108*v_) for v_ in V_],(4,))],[])
atlas[1570:1700,1700:1830]=(.055,.055,.06)
lum=atlas.mean(2)
# szorstkość z materiału
def samp(u,w): return nd.map_coordinates(lum,(np.clip(w,0,AH-1),np.clip(u,0,AW-1)),order=1)
rowT=(1.56-vv)*S
colr=np.stack([nd.map_coordinates(atlas[...,c],(np.clip(rowT,0,AH-1),np.where(wf>.5,(u_+.68)*S,1370+(.68-u_)*S)),order=1) for c in range(3)],1)
isred=colr[:,0]>1.9*colr[:,1]; skin=(colr[:,0]>.5)&~isred&(r>488); rough=np.where(isred,np.where(r>560,.60,.40),np.where(skin,.60,.42)); top=(np.abs(x)*P<34)&(r>300)&(r<493)&(z>0)&~isred; _g3=(r>598)&(r<760)&(~isarm); rough[_g3]=np.maximum(rough[_g3],.62); rough[top]=.82; rough[neck]=.85; neck=neck|((r<318)&(colr[:,0]>.32)&~isred&(np.abs(x)<.075)&(z>-.02))|((r<324)&(np.abs(x)<.085)&isred); rough[neck]=.85
# ---- kask i kucyk jako osobne bryły
def solid(rows_,ha,za,zb,p,hh,cx=0.):
    ylo,yhi=Y(rows_[-1])-.012,Y(rows_[0])+.012; m=max(ha)/P+.015; X=np.arange(-m,m+hh,hh); Yy=np.arange(ylo,yhi+hh,hh); Zz=np.arange(min(za)/P-.015,max(zb)/P+.015+hh,hh); q=GY-Yy*P
    a=np.interp(q,rows_,ha)/P; b0=np.interp(q,rows_,za)/P; b1=np.interp(q,rows_,zb)/P
    F=se(X[:,None,None],a[None,:,None],Zz[None,None,:]-((b0+b1)/2)[None,:,None],((b1-b0)/2)[None,:,None],p); F=np.maximum(F,np.maximum(Yy-Y(rows_[0]),Y(rows_[-1])-Yy)[None,:,None]); F=nd.gaussian_filter(F.astype(np.float32),1.); o=(X[0],Yy[0],Zz[0]); v,f=mesh(F,o,hh,.6); return v,f,fixn(v,f,grad(F,v,o,hh))
OFF=53; hr_=np.arange(77,259,1.); HA=[];HZ0=[];HZ1=[]
for q in hr_:
    a=span(m1,q,480,660); s=span(m1,q,1190,1395); HA.append((a[1]-a[0])/2); HZ0.append(s[0]-1292); HZ1.append(s[1]-1292)
HA=np.array(HA);HZ0=np.array(HZ0);HZ1=np.array(HZ1); g=hr_>212; HZ0[g]=np.interp(hr_[g],[212,240,259],[HZ0[~g][-1],HZ0[~g][-1]+22,HZ0[~g][-1]+52]); g=hr_>246; HA[g]=np.minimum(HA[g],np.interp(hr_[g],[246,259],[HA[~g][-1],HA[~g][-1]*.7]))
sm=lambda v:nd.gaussian_filter1d(v,2.5,mode='nearest'); zoff=9.
hv,hf,hn=solid(hr_+OFF,sm(HA),sm(HZ0)+zoff,sm(HZ1)+zoff,2.35,.0048)
pr=np.arange(262,438,1.); PA=[];PC=[]; P0=[]; P1=[]
for q in pr:
    a=span(pm,q,1900,2035); a=a or (1962,1972); PA.append((a[1]-a[0])/2)
    w=np.interp(q,[262,290,320,360,400,437],[13,20,22,20,14,5]); c=np.interp(q,[262,290,330,370,437],[1236,1226,1206,1197,1190]); P0.append(c-w-CS); P1.append(c+w*.8-CS)
PA=np.minimum(sm(np.array(PA)),44); 
pv,pf,pn=solid(pr,PA,sm(np.array(P0)),sm(np.array(P1)),2.0,.0052)
def pack(v,f,n,aT,aM,bi,bw,o): 
    o['p'].append(v);o['f'].append(f+o['n']);o['nr'].append(n);o['t'].append(aT);o['m'].append(aM);o['bi'].append(bi);o['bw'].append(bw);o['n']+=len(v)
O=dict(p=[],f=[],nr=[],t=[],m=[],bi=[],bw=[],n=0)
def topw(W):
    bi=np.argsort(-W,1)[:,:4]; bw=np.take_along_axis(W,bi,1); return bi,bw/bw.sum(1,keepdims=True)
# aT: piksele atlasu (przód u, tył u, bok u, v); aM: waga przodu, waga boku, szorstkość, ao
f_=np.stack([(u_+.68)*S,1370+(.68-u_)*S,2740+np.clip(zs_+.150,.004,.328)*S,rowT],1)
pack(v,f,N,f_,np.stack([wf,ws,rough,ao],1),*topw(W),O)
hx_,hy,hz=hv.T; hrw=(GY-hy*P)-OFF; ha=np.interp(hrw,hr_,sm(HA))/P; U=ha*ang(hx_/np.maximum(ha,.01)); vH=1570+(hrw-72)/P*sH; o1=260; st=wH+8; cz=lambda q:np.clip(q,4,wH-4)
aT=np.stack([o1+cz((U+.155)*sH),o1+2*st+cz((.155-U)*sH),o1+st+cz((hz-zoff/P+.155)*sH),np.clip(vH,1574,1570+hH-4)],1)
KS,KR=.87,302; hv=np.stack([hx_*KS,Y(KR)+(hy-Y(hr_[-1]+OFF))*KS,(hz-.012)*KS+.012],1) # kask w skali do głowy, osadzony nad kołnierzem
Wh=np.zeros((len(hv),16));Wh[:,10]=1; pack(hv,hf,hn,aT,np.stack([ss(-.3,.3,hn[:,2]),ss(.60,.85,np.abs(hn[:,0])),np.full(len(hv),.20),np.clip(.45+.55*ss(258,225,hrw),.3,1)],1),*topw(Wh),O)
px,py,pz=pv.T; prw=GY-py*P; pa=np.interp(prw,pr,PA)/P; pu=pa*ang(px/np.maximum(pa,.006)); uu=np.clip((.09-pu)*s2,3,.18*s2-3); vP=1570+np.clip((prw-228)/P*s2,3,.36*s2-4)
Wp=np.zeros((len(pv),16)); t=np.clip((prw-292)/48,0,2.999); Wp[:,10]=ss(300,280,prw); 
for k_ in range(3): Wp[:,13+k_]=(1-Wp[:,10])*np.clip(1-np.abs(t-.5-k_) if not((k_==0)&True) else np.where(t<.5,1,1-np.abs(t-.5)),0,1)
Wp[:,15]=np.where(t>2.5,1-Wp[:,10],Wp[:,15]); pack(pv,pf,pn,np.stack([uu,uu,uu,vP],1),np.stack([np.zeros(len(pv)),np.zeros(len(pv)),np.full(len(pv),.55),np.clip(.6+.4*ss(290,330,prw),0,1)],1),*topw(Wp),O)
p=np.concatenate(O['p']);F=np.concatenate(O['f']);nr=np.concatenate(O['nr']);t=np.concatenate(O['t']);m=np.concatenate(O['m']);bi=np.concatenate(O['bi']);bw=np.concatenate(O['bw'])
print('wierzchołki',len(v),len(hv),len(pv),'trójkąty',len(F)); assert len(p)<65536
b=lambda a:base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
bio=io.BytesIO(); im=Image.fromarray((np.clip(atlas,0,1)*255).astype(np.uint8)); im.save(bio,'JPEG',quality=84); __import__('os').makedirs('shots',exist_ok=True); im.resize((1536,1024)).save('shots/atlas5.png')
# kurtka na wietrze: x nadymanie, y trzepotanie, z rozpięta poła przy zamku, w rękaw
_ins=ss(-4,4,(CF+x*P)-(591+(r-333)*(-27/209.)))*ss(-4,4,(630+(r-333)*(28/204.))-(CF+x*P))*(z>0); _ed=np.where(x<0,(591+(r-333)*(-27/209.))-(CF+x*P),(CF+x*P)-(630+(r-333)*(28/204.)))/P
_tor=(r<553)*(1-_ins)*(~isarm); _hem=ss(350,520,r); _puf=_tor*ss(345,455,r)*(1-.45*ss(500,550,r)); _fl=_tor*(.18+.82*_hem)*ss(320,380,r); _pol=(z>0)*(_ed>-.012)*(1-ss(.0,.085,_ed))*(r<553)*ss(345,530,r)*(~isarm)
_slv=isarm*(~neck)*ss(.17,.24,np.abs(x))*(1-ss(.58,.64,np.abs(x))); JK=np.zeros((len(p),4)); JK[:len(v)]=np.stack([_puf,_fl,_pol,_slv],1)
d=dict(jk=b((np.clip(JK,0,1)*255).round().astype(np.uint8)),n=len(p),p=b((p*16000).round().astype(np.int16)),nr=b((nr*127).round().astype(np.int8)),t=b((t*8).round().astype(np.uint16)),m=b((np.clip(m,0,1)*255).round().astype(np.uint8)),bi=b(bi.astype(np.uint8)),bw=b((bw*255).round().astype(np.uint8)),f=b(F.astype(np.uint16)),j=JT,ph=[0,Y(292),(1232-CS)/P],img='data:image/jpeg;base64,'+base64.b64encode(bio.getvalue()).decode())
json.dumps; open('js/rd5.js','w').write('// wygenerowane przez tools/build5.py\nexport default '+json.dumps(d,default=float)+';\n')
import os; print('rozmiar',os.path.getsize('js/rd5.js')//1024,'KB', {k:[round(float(q),3) for q in w] for k,w in JT.items()})
if __import__('os').environ.get('DBG'):
    fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); A=np.linalg.norm(fn,axis=1); n=fn/np.maximum(A,1e-12)[:,None]; d_=(n*N[f].mean(1)).sum(1); rc=(GY-v[f][:,:,1]*P).mean(1); e=np.stack([np.linalg.norm(v[f[:,i]]-v[f[:,(i+1)%3]],axis=1) for i in range(3)],1); q=A/np.maximum(e.max(1)**2,1e-12); b=np.abs(v[f][:,:,0]).max(1)<.3
    for r0 in range(560,760,10):
        m=b&(rc>=r0)&(rc<r0+10); print(r0,m.sum(),'wywrócone',(d_[m]<0).sum(),'cienkie',(q[m]<.05).sum(),'n<.5',(d_[m]<.5).sum())
