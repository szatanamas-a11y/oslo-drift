# suwak rozpięty w V: poły rozsunięte razem ze ściegiem i kołnierzem, pod spodem skóra szyi i górnej klatki
from sheetm import *
im=np.asarray(Image.open('ember3-front.png').convert('RGB')).astype(float); C=765; Y,X=np.mgrid[0:1530,0:1530].astype(float); dx=X-C; ad=np.abs(dx)
Y0,Y1=350.,492.; t=np.clip((Y-Y0)/(Y1-Y0),0,1); u=np.clip((Y-322)/30,0,1); g=33*(1-t)**.72*(Y<Y1)*u*u*(3-2*u); W=92.
src=np.where(ad<W,3+(ad-g)*(W-3)/(W-g),ad); src=np.where(Y<Y1,src,ad); k=np.clip((Y1-Y)/6,0,1); src=ad*(1-k)+src*k; src=np.where(Y<322,ad,src)
out=np.stack([nd.map_coordinates(im[...,q],[Y,C+np.sign(dx+1e-6)*src],order=1,mode='nearest') for q in range(3)],-1)
G=lambda x,s:np.exp(-(x/s)**2)
sh=1.0-.62*np.exp(-np.clip(Y-352,0,99)/13)            # cień pod kaskiem
sh+=.07*G(ad-13,7)*G(Y-388-.25*ad,6)-.10*G(ad-12,8)*G(Y-396-.25*ad,5)  # obojczyki
sh-=.13*G(dx,5)*G(Y-384,7)                                # dołek szyjny
sh-=.08*G(dx,5)*np.clip((Y-405)/30,0,1)                    # mostek
sh-=.30*np.exp(-np.clip(g-ad,0,99)/3.2)                    # cień od poły
dl=np.clip((Y-425)/45,0,1); dl=dl*dl*(3-2*dl); sh-=dl*(.34*G(dx,1.7+.02*(Y-425).clip(0))+.13*G(dx,6)); sh+=.07*G(ad-13,6)*G(Y-448,18)   # naturalna linia dekoltu
rng=np.random.default_rng(3); sh+=nd.gaussian_filter(rng.normal(size=sh.shape),1.2)*.02
skin=np.array([214,160,130.])*np.clip(sh,.08,1.1)[...,None]**np.array([.9,1.05,1.12]); hy=357.5-.0072*(np.arange(1530.)-C)**2
a=np.clip(g-ad+.5,0,1)*(Y>=322)*(Y<Y1)*np.clip(Y-hy[None,:]+.5,0,1); out=out*(1-a[...,None])+skin*a[...,None]
kp=np.clip(hy[None,:]-Y+.5,0,1)*(ad<62); kp=kp[...,None]; out=out*(1-kp)+im*kp
# ząbki suwaka wzdłuż krawędzi, jasny rant skóry i suwak na dole
e=ad-g; z=np.clip(1.6-np.abs(e-1.2),0,1)*(Y>hy[None,:]+2)*(Y<Y1); teeth=np.where((Y.astype(int)%3)<1,150.,38.); out=out*(1-z[...,None])+(teeth[...,None]*np.array([1,.98,.95]))*z[...,None]
rim=G(e-4.2,1.3)*(Y>hy[None,:]+2)*(Y<Y1-4)*.22; out=out*(1+rim[...,None])
p=(ad<2.4)&(Y>Y1-3)&(Y<Y1+4); out[p]=[150,148,146]; p=(ad<1.3)&(Y>Y1+5)&(Y<Y1+15); out[p]=[120,118,116]
Image.fromarray(out.clip(0,255).astype('uint8')).save('ember4-front.png')
c=lambda n,l,r:Image.open(n).crop((l,60,r,1500)); Q=[c('ember4-front.png',230,1300),c('ember3-side.png',560,970),c('ember3-back.png',230,1300)]; o=Image.new('RGB',(sum(i.width for i in Q),1440)); x=0
for i in Q: o.paste(i,(x,0)); x+=i.width
o.save('ember4-sheet.png')
f=Image.open('ember4-front.png').crop((615,320,915,620)).resize((900,900),3); s=Image.open('ember3-side.png').crop((615,320,915,620)).resize((900,900),3); o=Image.new('RGB',(1800,900)); o.paste(f,(0,0)); o.paste(s,(900,0)); o.save('../shots/chest.png')
