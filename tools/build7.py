# Ember z modelu 3D (ref/ember.glb): wymiary 100-60-90 przy 175 cm, 16 kości, włosy -> js/rd5.js
import trimesh,numpy as np,base64,io,json,os
from PIL import Image
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.spatial import cKDTree,ConvexHull
from scipy.interpolate import PchipInterpolator
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(x,float)-a)/(b-a),0,1))
g=list(trimesh.load('ref/ember.glb',process=False).geometry.values())[0]; v=np.array(g.vertices,float); v[:,1]-=v[:,1].min(); v*=1.815/v[:,1].max(); f=np.array(g.faces); N_=2048
uv=np.array(g.visual.uv,float); uv=np.stack([uv[:,0],1-uv[:,1]],1)*N_; tex=np.asarray(g.visual.material.baseColorTexture.convert('RGB').resize((N_,N_)),np.float32)/255
OY=.085; JT=dict(hip=[.090,.990,-.012],knee=[.090,.565,-.006],ankle=[.112,.125,-.055],sh=[.140,1.448,-.046],el=[.347,1.310,-.050],wr=[.560,1.170,-.004])
_,ix,inv=np.unique(np.round(v,6),axis=0,return_index=True,return_inverse=True); inv=inv.ravel(); V=v[ix]; F=inv[f]
E=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); A=coo_matrix((np.ones(len(E)),(E[:,0],E[:,1])),(len(V),len(V))); A=((A+A.T)>0).astype(float).tocsr(); D=1/np.maximum(np.asarray(A.sum(1)).ravel(),1)
def smooth(q,n,k=.5):
    for _ in range(n): q=(1-k)*q+k*((D*(A@q).T).T if q.ndim>1 else D*(A@q))
    return q
# ---- wymiary: obwody liczone taśmą (otoczka wypukła przekroju), tułów skalowany wiersz po wierszu
def girth(V,y):
    m=trimesh.Trimesh(V,F,process=False); s=m.section([0,1,0],[0,y,0]); b=[]
    for e in s.discrete:
        p=e[:,[0,2]]
        if abs(p[:,0].mean())<.03 and len(p)>8: b.append(ConvexHull(p).area)
    return max(b)*100 if b else 0
NAR=0.
arms=lambda V:np.where(V[:,1]<1.345,(np.abs(V[:,0])>.18-NAR*ss(1.18,1.26,V[:,1])).astype(float),ss(.125-NAR,.215-NAR,np.abs(V[:,0])+.10*(V[:,1]-1.45)))
T_=np.arange(.92,1.40,.01); G0=np.array([girth(V,y) for y in T_]); wy,hy_,by=[T_[i] for i in(np.argmin(np.where((T_>1.1)&(T_<1.3),G0,999)),np.argmax(np.where(T_<1.05,G0,0)),np.argmax(np.where((T_>1.28)&(T_<1.36),G0,0)))]
print('przed: talia',wy,G0[T_==wy],'biodra',hy_,G0[T_==hy_],'biust',by,G0[T_==by])
kw,kh,kb=60/G0[T_==wy][0],90/G0[T_==hy_][0],100/G0[T_==by][0]; K=PchipInterpolator([.80,hy_,(hy_+wy)/2,wy,(wy+by)/2,by,1.44,1.9],[1,kh,(kh+kw)/2,kw,(kw+kb)/2,kb,1,1]); w=1-arms(V); y=V[:,1]; k=np.where(y<.80,1,K(np.clip(y,.8,1.9))); k=1+(k-1)*w; V=np.stack([V[:,0]*k,y,(V[:,2]+.02)*k-.02],1)
# węższa klatka, plecy i barki: tułów zwężony (z tyłu mocniej niż z przodu), ramiona dosunięte i szczuplejsze
x,y,z=V.T; a_=arms(V); r_=ss(1.15,1.31,y)*ss(1.60,1.50,y); kx=r_*(.07+.115*ss(.05,-.04,z)); dx=(1-a_)*np.abs(x)*kx+a_*.025; V=np.stack([np.sign(x)*np.maximum(np.abs(x)-dx,0),y,z+(1-a_)*r_*.05*np.maximum(-.03-z,0)],1); NAR=.025
a_=arms(V); A0,A1=np.array(JT['sh']),np.array(JT['wr']); pm=np.stack([np.abs(V[:,0]),V[:,1],V[:,2]],1); la_=np.linalg.norm(A1-A0); d_=(A1-A0)/la_; t_=(pm-A0)@d_; pr=A0+np.outer(t_,d_); kk=1-(.17*a_*ss(la_*.95,la_*.55,t_))[:,None]; pm=pr+(pm-pr)*kk; V=np.stack([np.sign(V[:,0])*pm[:,0],pm[:,1],pm[:,2]],1)
y=V[:,1]; Q0=V.copy() # obwód biustu wraca do 100 przez głębokość klatki, nie przez szerokość
for e in np.arange(0,.17,.005):
    V=Q0.copy(); V[:,2]=(V[:,2]+.02)*(1+e*(1-arms(Q0))*np.exp(-((y-by)/.085)**2))-.02
    if girth(V,by)>=99.8: break
print('głębokość klatki +',round(e*100,1),'%')
G1={n:round(girth(V,q),1) for n,q in(('talia',wy),('biodra',hy_),('biust',by))}; print('po:',G1)
v=V[inv]
def normals(V):
    fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); N=np.zeros_like(V)
    for q in range(3): np.add.at(N,F[:,q],fn)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
# lekkie wygładzenie zagięć materiału na udach i pośladkach, bez utraty objętości
wz=(ss(.60,.68,V[:,1])*ss(1.12,1.06,V[:,1])*(np.abs(V[:,0])<.2))[:,None]*.5
for _ in range(6): V=V+wz*.5*((D*(A@V).T).T-V); V=V-wz*.52*((D*(A@V).T).T-V)
Nw=normals(V)
# ---- faktura: brzegi wysepek rozciągnięte
cov=np.zeros((N_,N_),bool)
for t in f:
    a=uv[t]; lo=np.floor(a.min(0)-1).astype(int).clip(0,N_-1); hi=np.ceil(a.max(0)+1).astype(int).clip(0,N_-1); X,Y=np.meshgrid(np.arange(lo[0],hi[0]+1)+.5,np.arange(lo[1],hi[1]+1)+.5); d=(a[1,1]-a[2,1])*(a[0,0]-a[2,0])+(a[2,0]-a[1,0])*(a[0,1]-a[2,1])
    if abs(d)<1e-9: continue
    l0=((a[1,1]-a[2,1])*(X-a[2,0])+(a[2,0]-a[1,0])*(Y-a[2,1]))/d; l1=((a[2,1]-a[0,1])*(X-a[2,0])+(a[0,0]-a[2,0])*(Y-a[2,1]))/d; l2=1-l0-l1; cov[lo[1]:hi[1]+1,lo[0]:hi[0]+1]|=(l0>-.02)&(l1>-.02)&(l2>-.02)
ii=nd.distance_transform_edt(~cov,return_distances=False,return_indices=True); tex=tex[ii[0],ii[1]]
c=tex[uv[:,1].astype(int).clip(0,N_-1),uv[:,0].astype(int).clip(0,N_-1)]; cw=np.zeros_like(V); np.add.at(cw,inv,c); cw/=np.bincount(inv)[:,None]; r_,g_,b_=cw.T; redw=(r_>2.*g_)&(r_>.22); dark=cw.max(1)<.25
# ---- wagi: 0 biodra 1 klatka 2,3 ramię 4,5 przedramię 6,7 udo 8,9 łydka 10 głowa 11,12 stopa 13-15 kucyk
n=len(V); I=np.arange(n); x,y,z=V.T; ax=np.abs(x); side=(x<0).astype(int); W=np.zeros((n,16)); J={k:np.array(q) for k,q in JT.items()}
Pm=np.stack([ax,y,z],1); da=(J['wr']-J['sh'])[:2]; la=np.linalg.norm(da); da/=la; ta=(Pm[:,:2]-J['sh'][:2])@da; te=(J['el'][:2]-J['sh'][:2])@da
arm=arms(V); fore=ss(te-.045,te+.045,ta)
u=(J['hip'][1]-y)+.42*z; th=ss(-.055,.085,u)*ss(-.004,.034,ax+.6*np.clip(J['hip'][1]-.07-y,0,1)); shn=ss(-.060,.060,J['knee'][1]-y); ft=ss(-.030,.035,J['ankle'][1]+.012-y); ch=ss(-.075,.085,y-1.130)
helm=(y>1.60)|((z>.045)&(y>1.505)&dark&(ax<.14)); hd=np.maximum(ss(1.548,1.598,y),helm)
legs=th*(1-ch); W[I,6+side]=legs*(1-shn); W[I,8+side]=legs*shn*(1-ft); W[I,11+side]=legs*shn*ft; W[:,0]=(1-ch)*(1-th); W[:,1]=ch*(1-arm)*(1-hd); W[:,10]=ch*(1-arm)*hd; W[I,2+side]+=ch*arm*(1-fore); W[I,4+side]+=ch*arm*fore
low=y<1.0; W[low&(ax<9)]=W[low&(ax<9)]; far=(arm>.99); W[far]=0; W[I[far],2+side[far]]=1-fore[far]; W[I[far],4+side[far]]=fore[far]
Ws=smooth(W,5); W=np.where(helm[:,None],W,Ws); W[helm]=0; W[helm,10]=1; W/=W.sum(1,keepdims=True)
# ---- połysk (z) i cienie zagłębień (w); x: kask, y: skóra ciała
sk=(r_>.45)&(~redw)&(g_>.5*r_)&(z>-.02)&(y>1.28)|((r_>.45)&(~redw)&(g_>.5*r_)&(y>1.52)); rough=np.full(n,.55); rough[redw]=.27; rough[dark&(y<.42)]=.36; rough[helm]=.12; rough[sk]=.52; rough=smooth(rough,1); rough[helm]=.12
occ=V+Nw*.022; T=cKDTree(V); dd,ij=T.query(occ,k=12); beh=(((V[ij]-occ[:,None])*Nw[:,None]).sum(-1)>-.004)&(dd<.05); ao=smooth(np.clip(1-.05*beh.sum(1),.4,1),3); MT=np.stack([helm*1.,smooth(sk*1.,1),rough,ao],1)
# dłonie rysuje gra
keep=~((ta[F]>la+.012)&(arm[F]>.5)).all(1); f=f[keep]
# ---- włosy: gęsty pęk pasm spod kasku, trzy kości
PB=[[0,1.598,-.086],[0,1.494,-.150],[0,1.378,-.176],[0,1.262,-.172]]; pb=np.array(PB); cs=PchipInterpolator([0,1,2,3],pb); rng=np.random.default_rng(7); HV,HN,HT,HB,HF=[],[],[],[],[]
M_=44; R_=15; Q_=6
for i in range(M_):
    a=i*2.39996; q=((i+.5)/M_)**.5; ox,oz=.030*q*np.cos(a),.017*q*np.sin(a); L=3.0-1.15*rng.random()**1.4*(.35+.65*q); sp=.75+.9*rng.random(); ph=rng.random()*6.28; am=.004+.007*rng.random(); b0=len(HV)
    for j in range(R_):
        t=j/(R_-1); s=t*L; C=cs(s); wd=.50+1.15*np.sin(np.pi*min(t*1.15,1))**.8*(1-.35*t)-.12*t*t+.16*t*sp; cen=C+np.array([ox*wd+am*np.sin(ph+s*2.1)*t,0,oz*wd+am*.7*np.cos(ph+s*1.7)*t]); rr=.0115*(1-.25*q)*(.65+.6*np.sin(np.pi*min(t+.12,1))**.7)*(1-t**1.9)**.9+.0003; Tn=cs(min(s+.05,3))-cs(max(s-.05,0)); Tn/=np.linalg.norm(Tn); Sx=np.array([1.,0,0]); Sz=np.cross(Sx,Tn); Sz/=np.linalg.norm(Sz)
        for m in range(Q_+1):
            b=m/Q_*2*np.pi; d=Sx*np.cos(b)*1.25+Sz*np.sin(b)*.8; HV.append(cen+d*rr); nn=d*.75+np.array([ox,0,oz])/.03*.8; HN.append(nn/np.linalg.norm(nn)); HT.append((i,t)); w_=np.zeros(16); s2=min(s,2.999)
            hw=1-ss(0,.22,s); w_[10]=hw; e=s2-.5; k0=int(np.clip(np.floor(e),0,1)); fr=np.clip(e-k0,0,1); fr=fr*fr*(3-2*fr); w_[13+k0]+=(1-hw)*(1-fr); w_[14+k0]+=(1-hw)*fr; HB.append(w_)
    for j in range(R_-1):
        for m in range(Q_):
            p=b0+j*(Q_+1)+m; HF+= [(p,p+Q_+1,p+1),(p+1,p+Q_+1,p+Q_+2)]
HV,HN,HB,HF=np.array(HV),np.array(HN),np.array(HB),np.array(HF); e1=np.cross(HV[HF[:,1]]-HV[HF[:,0]],HV[HF[:,2]]-HV[HF[:,0]]); 
if (e1*HN[HF[:,0]]).sum()<0: HF=HF[:,::-1]
nh=len(HV); print('włosy',nh,len(HF))
used=np.unique(f); mp=np.full(len(v),-1); mp[used]=np.arange(len(used)); f=mp[f]; iv=inv[used]; n0=len(used)
P_=np.concatenate([V[iv],HV]); N__=np.concatenate([Nw[iv],HN]); U_=np.concatenate([uv[used],np.full((nh,2),4.)]); hm=np.stack([np.zeros(nh),np.zeros(nh),np.full(nh,.42),np.clip(.55+.45*np.array([(HV[i]-cs(min(HT[i][1]*3,3)))@HN[i] for i in range(nh)])/.03,.45,1)],1); M4=np.concatenate([MT[iv],hm]); W4=np.concatenate([W[iv],HB]); f=np.concatenate([f,HF+n0]); n=len(P_); assert n<65536
bi=np.argsort(-W4,1)[:,:4]; bw=np.take_along_axis(W4,bi,1); bw/=bw.sum(1,keepdims=True); bq=(bw*255).round(); bq[:,0]+=255-bq.sum(1); assert (bq.sum(1)==255).all() and bq.min()>=0
b=lambda a:base64.b64encode(np.ascontiguousarray(a).tobytes()).decode(); bio=io.BytesIO(); Image.fromarray((tex.clip(0,1)*255).astype(np.uint8)).save(bio,'JPEG',quality=88)
d=dict(n=n,oy=OY,p=b((P_*16000).round().astype(np.int16)),nr=b((N__*127).round().clip(-127,127).astype(np.int8)),t=b((np.stack([U_[:,0]]*3+[U_[:,1]],1)*8).round().clip(0,65535).astype(np.uint16)),m=b((M4*255).round().clip(0,255).astype(np.uint8)),bi=b(bi.astype(np.uint8)),bw=b(bq.astype(np.uint8)),f=b(f.astype(np.uint16)),j=JT,ph=PB[0],pb=[[a-c_ for a,c_ in zip(q,PB[0])] for q in PB],img='data:image/jpeg;base64,'+base64.b64encode(bio.getvalue()).decode())
open('js/rd5.js','w').write('// wygenerowane przez tools/build7.py\nexport default '+json.dumps(d,default=float)+';\n'); tv=np.einsum('ij,ij->i',V[F[:,0]],np.cross(V[F[:,1]],V[F[:,2]]))/6; hf=helm[F].all(1); print('objętość l: całość',round(tv.sum()*1000,1),'kask ok.',round(tv[hf].sum()*1000,1)); print('wierzchołki',n,'trójkąty',len(f),'KB',os.path.getsize('js/rd5.js')//1024)
