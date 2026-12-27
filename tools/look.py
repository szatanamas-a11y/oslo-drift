# podgląd siatki z fakturą: przód, bok, tył, 3/4 (rasteryzacja w numpy)
import numpy as np,sys
from PIL import Image
def render(v,f,uv,tex,yaw,S=900,box=None,N=None):
    c,s=np.cos(yaw),np.sin(yaw); X=v[:,0]*c+v[:,2]*s; Z=-v[:,0]*s+v[:,2]*c; x0,x1,y0,y1=box; k=S/(y1-y0); W=int((x1-x0)*k); P=np.stack([(X-x0)*k,(y1-v[:,1])*k],1)
    im=np.full((S,W,3),.80); zb=np.full((S,W),-9.); fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); 
    if N is None: N=np.zeros_like(v); [np.add.at(N,f[:,q],fn) for q in range(3)]; 
    N=N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12); L=np.array([.35,.5,.8]); L=L/np.linalg.norm(L); nx=N[:,0]*c+N[:,2]*s; nz=-N[:,0]*s+N[:,2]*c; sh=.45+.65*np.clip(nx*L[0]+N[:,1]*L[1]+nz*L[2],0,1); T=tex.shape[0]
    for t in f:
        p=P[t]; a,b=np.floor(p.min(0)).astype(int),np.ceil(p.max(0)).astype(int); a=np.maximum(a,0); b=np.minimum(b,[W-1,S-1])
        if (b<a).any(): continue
        d=(p[1,1]-p[2,1])*(p[0,0]-p[2,0])+(p[2,0]-p[1,0])*(p[0,1]-p[2,1])
        if abs(d)<1e-9 : continue
        gx,gy=np.meshgrid(np.arange(a[0],b[0]+1),np.arange(a[1],b[1]+1)); l0=((p[1,1]-p[2,1])*(gx-p[2,0])+(p[2,0]-p[1,0])*(gy-p[2,1]))/d; l1=((p[2,1]-p[0,1])*(gx-p[2,0])+(p[0,0]-p[2,0])*(gy-p[2,1]))/d; l2=1-l0-l1; m=(l0>=-1e-6)&(l1>=-1e-6)&(l2>=-1e-6)
        if not m.any(): continue
        z=l0*Z[t[0]]+l1*Z[t[1]]+l2*Z[t[2]]; g=zb[gy,gx]; m&=z>g; yy,xx=gy[m],gx[m]; zb[yy,xx]=z[m]; q=(l0[m][:,None]*uv[t[0]]+l1[m][:,None]*uv[t[1]]+l2[m][:,None]*uv[t[2]]); u=np.clip(q.astype(int),0,T-1); s_=l0[m]*sh[t[0]]+l1[m]*sh[t[1]]+l2[m]*sh[t[2]]
        im[yy,xx]=tex[u[:,1],u[:,0]]*s_[:,None]
    return im
