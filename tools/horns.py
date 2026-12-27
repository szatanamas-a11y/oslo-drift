# kask bez rogów: obrys kopuły dociągnięty łukiem w miejscu rogów, reszta zamalowana lakierem kasku
from sheetm import *
from scipy.interpolate import PchipInterpolator
for n,cx in(('front',765),('back',765),('side',772)):
    im,bg,m=mask(f'ember2-{n}.png'); cy=238; Y,X=np.mgrid[0:1530,0:1530].astype(float); hd=(Y<232)
    red=hd&(im[...,0]>1.45*im[...,1])&(im[...,0]>40)&(np.abs(X-cx)>(28 if n!='side' else -1)); red=nd.binary_opening(red,iterations=1); lab,k=nd.label(red); sz=nd.sum(red,lab,range(k+1)); red=np.isin(lab,[i for i in range(1,k+1) if sz[i]>250]); rd=nd.binary_dilation(red,iterations=7)&hd
    th=np.linspace(-np.pi,0,721); r=np.arange(40,190,.5); ok=np.zeros(721,bool); R=np.zeros(721)
    for i,t in enumerate(th):
        yy=(cy+r*np.sin(t)).round().astype(int); xx=(cx+r*np.cos(t)).round().astype(int); q=m[yy,xx]; j=np.where(q)[0]; R[i]=r[j[-1]]; ok[i]=not rd[yy,xx].any()
    ok=nd.binary_erosion(ok,iterations=4,border_value=1); g=np.where(ok)[0]; Ri=PchipInterpolator(th[g],nd.gaussian_filter1d(R[g],1.5))(th); 
    bad=np.where(~ok)[0]; 
    # łagodny łuk: wielomian przez okolice przerw
    if n!='side':
        s=np.abs(np.degrees(th)+90)<78; w=s&ok; c=np.polyfit(np.abs(th[w]+np.pi/2),R[w],4); fit=np.polyval(c,np.abs(th+np.pi/2)); wt=nd.gaussian_filter1d((~ok).astype(float),6); Ri=np.where(~ok,fit,Ri); Ri=nd.gaussian_filter1d(Ri,4)
    T=np.arctan2(Y-cy,X-cx); D=np.hypot(X-cx,Y-cy); lim=np.interp(T,th,Ri); inside=D<lim; al=np.clip(lim-D+.5,0,1)[...,None]
    src=(~rd)&m&(im.max(-1)<95)&(Y<300); i=nd.distance_transform_edt(~src,return_distances=False,return_indices=True); f=im[i[0],i[1]]; f=np.stack([nd.gaussian_filter(f[...,q],6) for q in range(3)],-1)
    out=im.copy(); z=rd&hd; new=f*al+bg*(1-al); w=np.clip(nd.gaussian_filter(rd.astype(float),1)*2-.5,0,1)[...,None]; out=out*(1-w)+new*w
    top=(Y<232)&(D>lim+1)&nd.binary_dilation(rd,iterations=12); out[top]=bg
    if n=='side': out[343:356,790:810]=bg
    Image.fromarray(out.clip(0,255).astype('uint8')).save(f'ember3-{n}.png'); print(n,red.sum(),len(bad))
c=lambda n,l,r:Image.open(n).crop((l,60,r,1500)); W=[c('ember3-front.png',230,1300),c('ember3-side.png',560,970),c('ember3-back.png',230,1300)]; o=Image.new('RGB',(sum(i.width for i in W),1440)); x=0
for i in W: o.paste(i,(x,0)); x+=i.width
o.save('ember3-sheet.png')
q=Image.new('RGB',(1500,600)); [q.paste(Image.open(f'ember3-{n}.png').crop((640,120,890,370)).resize((500,500)),(500*i,0)) for i,n in enumerate(('front','side','back'))]; q.save('../shots/helm.png')
