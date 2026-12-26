# obrysy z planszy właściciela (1344x756): przód/bok/tył w pikselach siatki modelu (600 px/m, ziemia 1210) -> ref/outline3.npz
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
Z=4; im=Image.open(sys.argv[1]).convert('RGB'); im=im.resize((1344*Z,756*Z),Image.BICUBIC); a=np.asarray(im).astype(np.float32)/255
mx=a.max(2);mn=a.min(2); m=((mx-mn)/(mx+1e-4)>.13)|(mx<.55); m=nd.binary_opening(m,iterations=2); m=nd.binary_closing(m,iterations=3)
l,n=nd.label(m); s=nd.sum(m,l,range(1,n+1)); big=1+np.where(s>30000)[0]; m=np.isin(l,big)
F=lambda x0,x1:(lambda b:(np.where(b.any(0))[0],np.where(b.any(1))[0]))(m[60*Z:640*Z,x0*Z:x1*Z])
def runs(r,x0,x1):
    b=np.r_[0,m[r,x0*Z:x1*Z].astype(int),0]; d=np.diff(b); return [((p/Z+x0),(q/Z+x0)) for p,q in zip(np.where(d==1)[0],np.where(d==-1)[0]) if q-p>6]
gy=max(np.where(m[600*Z:640*Z,240*Z:400*Z].any(1))[0])/Z+600; top=min(np.where(m[60*Z:200*Z,280*Z:360*Z].any(1))[0])/Z+60; print('ziemia',gy,'czubek',top)
SC=(1210-143)/(632.0-top); print('skala',SC)
R=np.arange(541,1160.); out={}
def row(r): return int(round((632.0-(1210-r)/SC)*Z))
for nm,c0,x0,x1 in(('front',318,235,400),('back',1026,940,1110)):
    cs=[]; 
    for r in range(640,700,5): q=runs(row(r),x0,x1); cs.append((q[0][0]+q[-1][1])/2)
    c=np.median(cs); O=[];I=[]
    for r in R:
        q=runs(row(r),x0,x1)
        if not q: O.append(np.nan);I.append(np.nan);continue
        O.append((q[-1][1]-q[0][0])/2*SC); g=[(q[i][1],q[i+1][0]) for i in range(len(q)-1) if q[i][1]<c+6 and q[i+1][0]>c-6]; I.append((g[0][1]-g[0][0])/2*SC if g else 0.)
    out[nm+'O']=np.array(O); out[nm+'I']=np.array(I); print(nm,'środek',c)
B=[];Fr=[]
for r in R:
    q=[k for k in runs(row(r),610,740)]; q=max(q,key=lambda k:k[1]-k[0]) if q else (np.nan,)*2; B.append(q[0]);Fr.append(q[1])
B,Fr=np.array(B),np.array(Fr); out['sideB'],out['sideF']=B*SC,Fr*SC; np.savez('ref/outline3.npz',R=R,**out)
i=lambda r:int(r-541)
for r in(545,560,575,590,605,620,640,660,680,700,715,730,745,760,780,800,830,860,890,900,920,950,970,985,1030,1080,1130): k=i(r); print(r,*(round(float(out[n][k]),1) for n in('frontO','backO','frontI','backI')),'bok',round(B[k]*SC,1),round(Fr[k]*SC,1),'gł',round((Fr[k]-B[k])*SC,1))
# zagniecenia spodenek z planszy: jasność podzielona przez jej rozmycie, w skali 600 px/m; oś x to piksele od środka postaci
L=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32)/255; red=(L[...,0]>1.9*L[...,1]).astype(np.float32); red=nd.binary_erosion(nd.binary_opening(red>0),iterations=2).astype(np.float32); red[348:394,352:392]=0; lu=L[...,0]
bl=nd.gaussian_filter(lu*red,9)/(nd.gaussian_filter(red,9)+1e-3); ra=np.where(red>0,lu/np.maximum(bl,.05),1.); w3={}
rows=np.arange(590,772.); X3=np.arange(-140,141.)
for nm,c in(('front',317.6),('back',1026.25),('side',1282.5/SC)):
    yy,xx=np.meshgrid(632.0-(1210-rows)/SC,c+X3/SC,indexing='ij'); w3[nm]=nd.map_coordinates(nd.gaussian_filter(ra,.5),(yy,xx),order=3,mode='nearest').astype(np.float32)
# skóra talii: przód, tył, bok; wszystko, co nie jest skórą, zastąpione najbliższą skórą
r_,g_,b_=L[...,0],L[...,1],L[...,2]; sk=(r_>.42)&(r_>1.25*b_)&(r_<1.75*g_)&(r_>1.08*g_); sk=nd.binary_erosion(nd.binary_opening(sk),iterations=2); sk[:, :250]=0
ii=nd.distance_transform_edt(~sk,return_distances=False,return_indices=True); S3=L[ii[0],ii[1]]; wb=np.clip(nd.gaussian_filter((~sk).astype(np.float32),1.2),0,1)[...,None]; S3=S3*(1-wb)+np.stack([nd.gaussian_filter(S3[...,c],(1.5,4)) for c in range(3)],-1)*wb
rs=np.arange(540,616.)
for nm,c in(('front',317.6),('back',1026.25),('side',1282.5/SC)):
    yy,xx=np.meshgrid(632.0-(1210-rs)/SC,c+X3/SC,indexing='ij'); w3['skin_'+nm]=np.stack([nd.map_coordinates(S3[...,q],(yy,xx),order=1,mode='nearest') for q in range(3)],-1).astype(np.float32)
w3['srows']=rs
Image.fromarray((np.concatenate([w3['skin_front'],w3['skin_back'],w3['skin_side']],1).clip(0,1)*255).astype(np.uint8)).resize((1686,304)).save('shots/skin3.png')
np.savez_compressed('ref/folds3.npz',rows=rows,X=X3,**w3); print('fałdy',{k:(round(float(v.min()),2),round(float(v.max()),2)) for k,v in w3.items() if v.ndim==2})
