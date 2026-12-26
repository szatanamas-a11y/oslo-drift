# Amber z modelu 3D wygenerowanego z planszy właściciela (ref/amber.glb): skala, 16 kości, poprawki faktury -> js/rd5.js
import trimesh,numpy as np,base64,io,json,os
from PIL import Image
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.spatial import cKDTree
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(x,float)-a)/(b-a),0,1))
g=list(trimesh.load('ref/amber.glb',process=False).geometry.values())[0]; v=np.array(g.vertices,float)*.914; v[:,1]-=v[:,1].min(); f=np.array(g.faces); N_=2048
uv=np.array(g.visual.uv,float); uv=np.stack([uv[:,0],1-uv[:,1]],1)*N_; tex=np.asarray(g.visual.material.baseColorTexture.convert('RGB').resize((N_,N_)),np.float32)/255
JT=dict(hip=[.096,.905,.002],knee=[.106,.500,-.008],ankle=[.130,.125,-.032],sh=[.155,1.388,-.030],el=[.410,1.347,-.024],wr=[.655,1.348,.014])
# ---- mapa: piksel faktury -> punkt na ciele
pos=np.full((N_,N_,3),np.nan,np.float32)
for t in f:
    a=uv[t]; lo=np.floor(a.min(0)-1).astype(int).clip(0,N_-1); hi=np.ceil(a.max(0)+1).astype(int).clip(0,N_-1); X,Y=np.meshgrid(np.arange(lo[0],hi[0]+1)+.5,np.arange(lo[1],hi[1]+1)+.5)
    d=(a[1,1]-a[2,1])*(a[0,0]-a[2,0])+(a[2,0]-a[1,0])*(a[0,1]-a[2,1])
    if abs(d)<1e-9: continue
    l0=((a[1,1]-a[2,1])*(X-a[2,0])+(a[2,0]-a[1,0])*(Y-a[2,1]))/d; l1=((a[2,1]-a[0,1])*(X-a[2,0])+(a[0,0]-a[2,0])*(Y-a[2,1]))/d; l2=1-l0-l1; m=(l0>-.02)&(l1>-.02)&(l2>-.02)
    if m.any(): sl=pos[lo[1]:hi[1]+1,lo[0]:hi[0]+1]; sl[m]=(l0[...,None]*v[t[0]]+l1[...,None]*v[t[1]]+l2[...,None]*v[t[2]])[m]
cov=~np.isnan(pos[...,0]); x,y,z=[np.nan_to_num(pos[...,k],nan=9.) for k in range(3)]; ax=np.abs(x)
R,G,B=tex[...,0],tex[...,1],tex[...,2]; red=(R>2.2*G)&(R>.28); hairc=(R>.24)&(R-B>.09)&(G>.62*R)&(~red); skin=(R>.5)&(R>1.12*B)&(G>.5*R)
# kask: bez wypalonych odbić, wizjer czarny
helm=cov&(y>1.50)&(~hairc)&(ax<.13)&(~((R>.35)&(R>1.15*B))); L=tex.mean(2); L2=np.minimum(L,.075)*.55+.012; tex[helm]=np.stack([L2,L2,L2*1.06],-1)[helm]
np.savez_compressed('/tmp/claude-0/s/354367762176/scratchpad/pos6.npz',pos=pos)
def fill(mask,src,s=6): # zamalowanie najbliższym dobrym kolorem w przestrzeni ciała
    if not mask.any(): return
    T=cKDTree(pos[src]); C=tex[src]; d,i=T.query(pos[mask],k=24); w=np.exp(-(d/.006)**2)+1e-6; tex[mask]=(C[i]*w[...,None]).sum(1)/w.sum(1,keepdims=True)
# pasek i talia: ślady po czarnych liniach
band=cov&(y>.93)&(y<1.045)&(ax<.2); th_=np.arctan2(x,z-.012); K_=np.arange(-3.14,3.14,.05); hh=[]
for a0 in K_: # wysokość, na której skóra przechodzi w tkaninę
    s_=band&(np.abs(th_-a0)<.04); yy_=y[s_]; sk_=skin[s_]; rd_=red[s_]; c_=np.linspace(.94,1.04,101); hh.append(c_[np.argmin([(sk_&(yy_<q)).sum()+(rd_&(yy_>q)).sum() for q in c_])])
BF=lambda a:np.stack([np.ones_like(a)]+[fn(k*a) for k in(1,2,3) for fn in(np.cos,np.sin)],-1); cf=np.linalg.lstsq(BF(K_),np.array(hh),rcond=None)[0]; cf[2::2]=0; edge=BF(th_)@cf; print('góra spodenek przód/bok/tył',[round(float((BF(np.array([q]))@cf)[0]),3) for q in(0,1.57,3.14)])
# linia pasa po biodrach: przód wcięty (.948), boki .992, tył 1.000
LV=lambda a:.983-.026*np.cos(a)-.009*np.cos(2*a)
dO=y-edge; dy=y-LV(th_); zone=cov&(y>.915)&(y<1.05)&(ax<.2); okS=zone&(dO>.016)&skin&(y<1.045); okF=zone&(dO<-.016)&red&(R>.4)
toS=zone&(dy>=0)&(~(okS&(dO>.020))); toF=zone&(dy<0)&(~(okF&(dO<-.020))); src=tex.copy()
def fill2(mask,sr,s): # kolor z najbliższego dobrego miejsca o tym samym kącie, uśredniony
    T=cKDTree(pos[sr]*np.array([1,.6,1])); C=src[sr]; d,i=T.query(pos[mask]*np.array([1,.6,1]),k=48); w=np.exp(-(d/s)**2)+1e-9; tex[mask]=(C[i]*w[...,None]).sum(1)/w.sum(1,keepdims=True)
fill2(toS&(y<1.04),okS,.012); fill2(toF,okF,.012); print('pas: skóra px',toS.sum(),'tkanina px',toF.sum())
tex*=(1-.50*np.exp(-((dy-.0005)/.0012)**2)*zone)[...,None]; tex*=(1-.30*np.exp(-((dy+.022)/.0009)**2)*zone)[...,None]; tex*=(1-.13*np.exp(-np.clip(dy,0,1)/.005)*(zone&(dy>0)))[...,None]
# prostowniki grzbietu: wałki po obu stronach kręgosłupa, rowek pośrodku i cień z boku
ERX=lambda yy:.031+.10*(yy-1.0)
eb=(cov&skin&(z<-.01)&(y>.96)&(y<1.16)&(ax<.12))|(zone&(dy>=0)&(z<-.01)); cx_=ERX(y); gro=np.exp(-(x/.015)**2); col=np.exp(-((ax-cx_)/.020)**2); lat=np.exp(-((ax-cx_-.036)/.020)**2); vz=ss(1.0,1.02,y)
bk=cov&skin&(z<.02)&(y>.985)&(y<1.09); src=tex.copy(); q_=np.argwhere(bk); T=cKDTree(pos[bk][::5]); C=src[bk][::5]; d,i=T.query(pos[bk],k=60); w=np.exp(-(d/.010)**2)+1e-9; tex[bk]=(C[i]*w[...,None]).sum(1)/w.sum(1,keepdims=True) # skóra pleców bez śladów i linii
tex=np.where(eb[...,None],tex*(1-.17*gro-.06*lat+.04*col)[...,None]*np.stack([1+0*gro,1-.10*gro-.05*lat,1-.14*gro-.07*lat],-1),tex)
# nogawka: równa krawędź na wysokości .742, bez różowej poświaty
le=cov&(y>.70)&(y<.79)&(ax<.25); hb=[]; 
for q in np.linspace(.71,.77,61): hb.append((le&skin&(y>q)).sum()+(le&red&(y<q)).sum())
HY=np.linspace(.71,.77,61)[int(np.argmin(hb))]; print('nogawka',HY); fill(le&(y>=HY)&(y<HY+.010),le&red&(R>.4)&(y>HY+.010)); fill(le&(y<HY)&(y>HY-.014),le&skin&(y<HY-.014)); tex*=(1-.40*np.exp(-((y-HY)/.0010)**2)*le)[...,None]
cream=cov&(y>1.2)&(ax>.16)&(R>.62)&(G>.75*R); tex[cream]*=np.array([.66,.64,.60])
# gwiazda: ostry wielokąt na lewym udzie
star=cov&red|(cov&(tex.max(2)<.30)); st=cov&(y>.74)&(y<.90)&(x>.09)&(z>-.02); dk=st&(tex.max(2)<.30)
P=pos[dk]; c0=P.mean(0); print('gwiazda',c0.round(3),dk.sum()); st2=nd.binary_dilation(st&(R<.45),iterations=5)&st; fill(st2,st&(~nd.binary_dilation(st2,iterations=2)))
q=pos-c0; n0=np.array([c0[0]-.105,0,c0[2]]); n0/=np.linalg.norm(n0); tx=np.array([n0[2],0,-n0[0]]); u_=(q*tx).sum(-1); w_=q[...,1]; r_=np.hypot(u_,w_); an=np.arctan2(u_,w_); k=np.pi/5; aa=np.abs((an+k)%(2*k)-k); Ro,Ri=.0265,.0108
px_,py_=r_*np.cos(aa),r_*np.sin(aa); ex,ey=Ri*np.cos(k),Ri*np.sin(k); d_=-((px_-Ro)*ey-py_*(ex-Ro))/np.hypot(ex-Ro,ey); d_=np.where(cov&(np.abs((q*n0).sum(-1))<.05),d_,-1); m=np.clip(d_/.0009+.5,0,1)[...,None]; m=m*st[...,None]; tex=tex*(1-m)+np.array([.055,.05,.052])*m
# ściegi i obszycie spodenek
hem=np.nan_to_num(np.exp(-((y-HY-.016)/.0009)**2)*.35)*(cov&red&(ax<.25)&(y<.80)); tex*=(1-hem)[...,None]
# brzegi wysepek faktury rozciągnięte, żeby mipmapy nie łapały tła
ii=nd.distance_transform_edt(~cov,return_distances=False,return_indices=True); tex=np.where(cov[...,None],tex,tex[ii[0],ii[1]])
# ---- siatka: zespolone wierzchołki do normalnych i sąsiedztwa
def subdiv(v,uv,f,sel): # zagęszczenie: krawędzie wybranych trójkątów dzielone na pół, środek wypchnięty na krzywiznę
    _,i_,q=np.unique(np.round(v,5),axis=0,return_index=True,return_inverse=True); q=q.ravel(); P=v[i_]; g_=q[f]; n_=np.cross(P[g_[:,1]]-P[g_[:,0]],P[g_[:,2]]-P[g_[:,0]]); N=np.zeros_like(P)
    for k in range(3): np.add.at(N,g_[:,k],n_)
    N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12); N=N[q]; ek=lambda a,b:tuple(sorted((q[a],q[b]))); cut={ek(t[k],t[(k+1)%3]) for t in f[sel] for k in range(3)}
    V_,U_=list(v),list(uv); mid={}; out=[]
    def M(a,b):
        k=(min(a,b),max(a,b))
        if k not in mid:
            d=v[b]-v[a]; L_=np.linalg.norm(d); h=np.clip(d@(N[b]-N[a])/8,-.12*L_,.12*L_)*(N[a]@N[b]>.35); m_=N[a]+N[b]; mid[k]=len(V_); V_.append((v[a]+v[b])/2+h*m_/max(np.linalg.norm(m_),1e-9)); U_.append((uv[a]+uv[b])/2)
        return mid[k]
    for t in f:
        s=[ek(t[k],t[(k+1)%3]) in cut for k in range(3)]; a,b_,c_=t; n=sum(s)
        if n==0: out.append((a,b_,c_)); continue
        if n==3: x_,y_,z_=M(a,b_),M(b_,c_),M(c_,a); out+=[(a,x_,z_),(x_,b_,y_),(z_,y_,c_),(x_,y_,z_)]; continue
        while not (s[0] and not s[2]): t=np.roll(t,-1); s=s[1:]+s[:1]
        a,b_,c_=t; x_=M(a,b_)
        if n==1: out+=[(a,x_,c_),(x_,b_,c_)]
        else: y_=M(b_,c_); out+=[(x_,b_,y_),(a,x_,y_),(a,y_,c_)]
    return np.array(V_),np.array(U_),np.array(out)
_c=v[f].mean(1); _e=np.linalg.norm(v[f]-v[np.roll(f,1,1)],axis=2).max(1); v,uv,f=subdiv(v,uv,f,((_c[:,1]>.735)&(_c[:,1]<1.06)&(np.abs(_c[:,0])<.21))|((_e>.013)&(_c[:,1]>.33)&(_c[:,1]<1.47)&(np.abs(_c[:,0])<.60))); print('po zagęszczeniu',len(v),len(f))
_c=v[f].mean(1); v,uv,f=subdiv(v,uv,f,(_c[:,1]>.985)&(_c[:,1]<1.10)&(np.abs(_c[:,0])<.10)&(_c[:,2]<-.02)&(tex[uv[f].mean(1)[:,1].astype(int).clip(0,N_-1),uv[f].mean(1)[:,0].astype(int).clip(0,N_-1),1]>.3)); print('plecy',len(v),len(f))
_,ix,inv=np.unique(np.round(v,5),axis=0,return_index=True,return_inverse=True); inv=inv.ravel(); V=v[ix]; F=inv[f]; fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
_E=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); _A=coo_matrix((np.ones(len(_E)),(_E[:,0],_E[:,1])),(len(V),len(V))); _A=((_A+_A.T)>0).astype(float); _D=1/np.asarray(_A.sum(1)).ravel()[:,None]
# pod gumką gładka powierzchnia: promień r(kąt, wysokość) z ciała nad i pod starą krawędzią, bez guzków i uskoku
from scipy.interpolate import RBFInterpolator
th2=np.arctan2(V[:,0],V[:,2]-.012); e_=BF(th2)@cf; dv=V[:,1]-e_; hipz=(np.abs(V[:,0])<.2)&(np.abs(dv)<.075); ro=np.hypot(V[:,0],V[:,2]-.012); key=lambda a,h:np.stack([.15*np.cos(a),.15*np.sin(a),h],1)
sp=hipz&(np.abs(dv)>.024); rf=RBFInterpolator(key(th2[sp],V[sp,1]),ro[sp],neighbors=90,smoothing=2e-6,kernel='thin_plate_spline'); bd=np.where(hipz&(np.abs(dv)<.034))[0]; wb=1-ss(.018,.034,np.abs(dv[bd])); fit=rf(key(th2[bd],V[bd,1])); print('guzki: największa korekta mm',round(float(np.abs((fit-ro[bd])*wb).max()*1000),1))
rn=ro[bd]+(fit-ro[bd])*wb-.0012*ss(-.0010,.0030,V[bd,1]-LV(th2[bd]))*wb; V[bd,0]=np.sin(th2[bd])*rn; V[bd,2]=np.cos(th2[bd])*rn+.012
h_=.004; ra=(rf(key(th2[bd]+h_/.15,V[bd,1]))-rf(key(th2[bd]-h_/.15,V[bd,1])))/(2*h_/.15); ry=(rf(key(th2[bd],V[bd,1]+h_))-rf(key(th2[bd],V[bd,1]-h_)))/(2*h_); er=np.stack([np.sin(th2[bd]),0*fit,np.cos(th2[bd])],1); et=np.stack([np.cos(th2[bd]),0*fit,-np.sin(th2[bd])],1); nf=er-et*(ra/fit)[:,None]-ry[:,None]*np.array([0,1.,0]); nf/=np.linalg.norm(nf,axis=1,keepdims=True)
ey=ss(.955,.995,V[:,1])*ss(1.20,1.12,V[:,1])*ss(-.010,-.045,V[:,2])*(np.abs(V[:,0])<.12); axv=np.abs(V[:,0]); cxv=ERX(V[:,1]); er_=(.0052*np.exp(-((axv-cxv)/.020)**2)-.0042*np.exp(-(V[:,0]/.015)**2)-.0018*np.exp(-((axv-cxv-.036)/.020)**2))*ey
jr=cKDTree(pos[cov&red&(y>1.03)][::7]).query(V)[0]; er_*=ss(.004,.012,jr) # kurtka zostaje bez zmian
V[:,2]-=er_; wk=(ss(.985,1.0,V[:,1])*ss(1.12,1.10,V[:,1])*(V[:,2]<-.005)*(np.abs(V[:,0])<.13)*ss(.003,.010,jr))[:,None]
for _ in range(14): V=V+wk*.6*(_D*(_A@V)-V); V=V-wk*.61*(_D*(_A@V)-V)
wc=(np.exp(-(V[:,0]/.020)**2)*(V[:,2]<-.02)*ss(.775,.800,V[:,1])*ss(.965,.945,V[:,1]))[:,None]; wa=(hipz*0+(np.abs(V[:,0])<.2)*(V[:,1]>.755)*(V[:,1]<.945))[:,None]*.35
for _ in range(16): V=V+wc*.6*(_D*(_A@V)-V) # gładki rowek szwu z tyłu
for _ in range(4): V=V+wa*.5*(_D*(_A@V)-V); V=V-wa*.52*(_D*(_A@V)-V)
fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); Nw=np.zeros_like(V)
for k in range(3): np.add.at(Nw,F[:,k],fn)
Nw/=np.maximum(np.linalg.norm(Nw,axis=1,keepdims=True),1e-12)
Nw[bd]=Nw[bd]*(1-wb[:,None])+nf*wb[:,None]; Nw[bd]/=np.linalg.norm(Nw[bd],axis=1,keepdims=True)
c=tex[uv[:,1].astype(int).clip(0,N_-1),uv[:,0].astype(int).clip(0,N_-1)]; cw=np.zeros_like(V); np.add.at(cw,inv,c); cw/=np.bincount(inv)[:,None]
x,y,z=V.T; ax=np.abs(x); r_,g_,b_=cw.T; redw=(r_>2.0*g_)&(r_>.22)
E=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); A=coo_matrix((np.ones(len(E)),(E[:,0],E[:,1])),(len(V),len(V))); A=((A+A.T)>0).astype(float); D=1/np.asarray(A.sum(1)).ravel(); smooth=lambda q,n:[q:=(.5*q+.5*D*(A@q)) for _ in range(n)][-1]
hair=((r_>.22)&(r_-b_>.08)&(g_>.60*r_)&(~redw)&(z<-.075)&(y>1.22)&(y<1.68)&(ax<.10)).astype(float); hair=smooth(hair,3)>.5; print('włosy',hair.sum())
out=dict(V=V,F=F,N=Nw,hair=hair,c=cw,inv=inv,f=f); np.savez_compressed('/tmp/claude-0/s/354367762176/scratchpad/m6.npz',**out)
# ---- wagi: 0 biodra 1 klatka 2,3 ramię 4,5 przedramię 6,7 udo 8,9 łydka 10 głowa 11,12 stopa 13-15 kucyk
n=len(V); W=np.zeros((n,16)); I=np.arange(n); side=(x<0).astype(int)
arm=ss(.118,.215,ax+.10*(y-1.388))*ss(1.262,1.315,y); fore=ss(JT['el'][0]-.045,JT['el'][0]+.045,ax)
u=(JT['hip'][1]-y)+.42*z; th=ss(-.055,.085,u)*ss(-.004,.034,ax+.6*np.clip(JT['hip'][1]-.07-y,0,1)); th=th*ss(-.004,-.070,y-LV(np.arctan2(x,z-.012))) # pas trzyma się bioder, nie uda
shn=ss(-.060,.060,JT['knee'][1]-y); ft=ss(-.030,.035,JT['ankle'][1]+.012-y)
ch=ss(-.075,.085,y-1.045); hd=ss(1.480,1.535,y)
legs=th*(1-ch); W[I,6+side]=legs*(1-shn); W[I,8+side]=legs*shn*(1-ft); W[I,11+side]=legs*shn*ft
W[:,0]=(1-ch)*(1-th); W[:,1]=ch*(1-arm)*(1-hd); W[:,10]=ch*(1-arm)*hd; W[I,2+side]+=ch*arm*(1-fore); W[I,4+side]+=ch*arm*fore
PB=[[0,1.590,-.105],[0,1.506,-.146],[0,1.424,-.160],[0,1.342,-.158]]
t=np.clip((PB[0][1]-y)/.083,0,2.999); Wh=np.zeros((n,16)); Wh[:,10]=ss(1.565,1.605,y)
for k in range(3): Wh[:,13+k]=(1-Wh[:,10])*np.clip(1-np.abs(t-.5-k) if k else np.where(t<.5,1,1-np.abs(t-.5)),0,1)
Wh[:,15]=np.where(t>2.5,1-Wh[:,10],Wh[:,15]); W=np.where(hair[:,None],Wh,W); W/=W.sum(1,keepdims=True)
# kurtka na wietrze: x nadymanie, y trzepotanie, z rozpięta poła, w rękaw
isarm=ax>np.interp(y,[1.28,1.32],[.24,.205]); outer=redw&(y>1.05)&(y<1.47)&(~hair); jt=cKDTree(V[outer]); dj,_=jt.query(V); jk=np.exp(-(dj/.012)**2)*(y>1.045)*(y<1.48)*(~hair); belly=(r_>.45)&(~redw)&(g_>.5*r_)&(ax<.16)&(y<1.22); jk[belly]=0; blk=(cw.max(1)<.16)&(z>.05)&(ax<.07); jk[blk]=0
tor=jk*(~isarm); r=1210-600*y; hm=ss(1.33,1.09,y); puf=tor*ss(1.33,1.16,y)*(1-.45*ss(1.10,1.05,y)); fl=tor*(.18+.82*hm)*ss(1.38,1.30,y)
fr=outer&(z>.05)&(~isarm); ed=np.full(n,9.)
for sg in(-1,1):
    s_=fr&(np.sign(x)==sg); bn=((y-1.0)/.02).astype(int)
    for k in np.unique(bn[s_]): q=s_&(bn==k); e0=ax[q].min(); w2=(np.sign(x)==sg)&(bn==k)&(z>.03); ed[w2]=ax[w2]-e0
pol=tor*(z>.03)*(ed>-.012)*(1-ss(0,.085,ed))*ss(1.33,1.08,y); slv=jk*isarm*ss(.17,.24,ax)*(1-ss(.58,.62,ax)); JK=np.stack([puf,fl,pol,slv],1); JK=np.clip(np.stack([smooth(JK[:,k],2) for k in range(4)],1),0,1); JK[belly|blk]=0
# połysk: kask, skóra kurtki, buty, spodenki, skóra ciała, włosy
rough=np.full(n,.52); rough[redw&(y>1.04)]=.40; rough[(cw.max(1)<.2)&(y<.40)]=.42; rough[redw&(y<1.03)]=.27; rough[(cw.max(1)<.2)&(y>1.2)&(y<1.45)&(ax<.08)&(z>.05)]=.85; sk=(r_>.45)&(~redw)&(g_>.5*r_)&(y<1.25); rough[sk]=.55; rough=smooth(rough,1); rough[hair]=.60; hl=(y>1.525)&(~hair)&(cw.max(1)<.2); rough[hl]=.20
# cienie zagłębień
occ_o=V+Nw*.022; T=cKDTree(V); dd,ii=T.query(occ_o,k=12); beh=(((V[ii]-occ_o[:,None])*Nw[:,None]).sum(-1)>-.004)&(dd<.05); ao=np.clip(1-.055*beh.sum(1),.4,1); ao=smooth(ao,3)
# dłonie rysuje gra; włosy oddzielone od kurtki
keep=~(ax[F]>.664).all(1); hf=hair[F].sum(1); mixf=(hf>0)&(hf<3)&(V[F][:,:,1].max(1)<1.53); print('mostki włosy-kurtka',mixf.sum()); keep&=~mixf; f=f[keep]
from scipy.interpolate import LinearNDInterpolator,NearestNDInterpolator
bs=(~hair)&(Nw[:,2]<-.25)&(z<-.035)&(ax<.16)&(y>1.18)&(y<1.475); zi=LinearNDInterpolator(V[bs][:,:2],V[bs][:,2]); gx,gy=np.meshgrid(np.linspace(-.105,.105,22),np.linspace(1.22,1.465,25)); gz=zi(gx,gy); _n=np.isnan(gz); gz[_n]=NearestNDInterpolator(V[bs][:,:2],V[bs][:,2])(gx[_n],gy[_n]); gz=nd.gaussian_filter(gz,1.2)+.004; assert not np.isnan(gz).any()
gN=np.stack([np.gradient(gz,gx[0,1]-gx[0,0],axis=1),np.gradient(gz,gy[1,0]-gy[0,0],axis=0),-np.ones_like(gz)],-1).reshape(-1,3); gN/=np.linalg.norm(gN,axis=1,keepdims=True); q=np.arange(gz.size).reshape(gz.shape); gF=np.concatenate([np.stack([q[:-1,:-1],q[1:,:-1],q[:-1,1:]],-1).reshape(-1,3),np.stack([q[1:,:-1],q[1:,1:],q[:-1,1:]],-1).reshape(-1,3)])
pr=np.argmin(np.linalg.norm(v-np.array([.075,1.22,-.10]),axis=1)); k0,n0_=len(v),len(V); ng=gz.size # kolor z gładkiego miejsca pleców
V=np.concatenate([V,np.stack([gx,gy,gz],-1).reshape(-1,3)]); Nw=np.concatenate([Nw,gN]); wg=np.zeros((ng,16)); wg[:,1]=1; W=np.concatenate([W,wg]); jp=np.zeros((ng,4)); JK=np.concatenate([JK,jp]); rough=np.concatenate([rough,np.full(ng,.45)]); ao=np.concatenate([ao,np.full(ng,.75)]); inv=np.concatenate([inv,n0_+np.arange(ng)]); uv=np.concatenate([uv,np.repeat(uv[pr:pr+1],ng,0)]); v=np.concatenate([v,np.zeros((ng,3))]); f=np.concatenate([f,gF+k0])
used=np.unique(f); mp=np.full(len(v),-1); mp[used]=np.arange(len(used)); f=mp[f]; iv=inv[used]; uu=uv[used]
bi=np.argsort(-W[iv],1)[:,:4]; bw=np.take_along_axis(W[iv],bi,1); assert len(iv)<65536
bw/=bw.sum(1,keepdims=True)
bq=(bw*255).round(); bq[:,0]+=255-bq.sum(1); assert (bq.sum(1)==255).all() and bq.min()>=0
b=lambda a:base64.b64encode(np.ascontiguousarray(a).tobytes()).decode(); bio=io.BytesIO(); Image.fromarray((tex.clip(0,1)*255).astype(np.uint8)).save(bio,'JPEG',quality=88); Image.fromarray((tex.clip(0,1)*255).astype(np.uint8)).save('shots/tex6.png')
m=np.stack([np.zeros(len(iv)),np.zeros(len(iv)),rough[iv],ao[iv]],1); assert len(iv)<65536
d=dict(jk=b((JK[iv]*255).round().astype(np.uint8)),n=len(iv),p=b((V[iv]*16000).round().astype(np.int16)),nr=b((Nw[iv]*127).round().astype(np.int8)),t=b((np.stack([uu[:,0],uu[:,0],uu[:,0],uu[:,1]],1)*8).round().clip(0,65535).astype(np.uint16)),m=b((m*255).round().astype(np.uint8)),bi=b(bi.astype(np.uint8)),bw=b(bq.astype(np.uint8)),f=b(f.astype(np.uint16)),j=JT,ph=PB[0],pb=[[a-b_ for a,b_ in zip(q,PB[0])] for q in PB],img='data:image/jpeg;base64,'+base64.b64encode(bio.getvalue()).decode())
open('js/rd5.js','w').write('// wygenerowane przez tools/build6.py\nexport default '+json.dumps(d,default=float)+';\n'); print('wierzchołki',len(iv),'trójkąty',len(f),'KB',os.path.getsize('js/rd5.js')//1024)
