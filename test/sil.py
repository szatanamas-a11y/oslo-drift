# obrys modelu (js/rd5.js, poza T, rzut prostokątny) na tle planszy: przód, bok, tył + tabela szerokości -> shots/sil.png
import re,sys,base64,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
s=open(sys.argv[1] if len(sys.argv)>1 else 'js/rd5.js').read()
def arr(k,dt): m=re.search(r'\b'+k+r'"?\s*:\s*["\'`]([A-Za-z0-9+/=]+)["\'`]',s); return np.frombuffer(base64.b64decode(m.group(1)),dt)
p=arr('p',np.int16).reshape(-1,3)/16000; f=arr('f',np.uint16).reshape(-1,3); K=5440/2576; P,GY=600,1210
src=Image.open(sys.argv[2]).convert('RGB'); SC=1.91648; im=Image.new('RGB',(2576,1449),(235,235,236)); big=src.resize((round(1344*SC),round(756*SC)),Image.LANCZOS) # plansza właściciela sprowadzona do siatki modelu
for x0,x1,c,cc in((0,600,317.6,609),(600,765,1282.5/SC,1283),(765,1344,1026.25,1967)): q=big.crop((round(x0*SC),0,round(x1*SC),big.height)); im.paste(q,(round(cc-(c-x0)*SC),round(1210-632*SC))); a=np.asarray(im).astype(np.float32)/255; mx=a.max(2);mn=a.min(2); m=((mx-mn)/(mx+1e-4)>.09)|(mx<.62); m=nd.binary_fill_holes(nd.binary_closing(nd.binary_opening(m),iterations=2)); l,n=nd.label(m); m=np.isin(l,1+np.where(nd.sum(m,l,range(1,n+1))>14000)[0])
o=im.copy(); D=ImageDraw.Draw(o,'RGBA'); M={}
for c,k,ax,sg in((609,'przód',0,1),(1283,'bok',2,1),(1967,'tył',0,-1)):
    q=np.stack([c+sg*p[:,ax]*P,GY-p[:,1]*P],1); L=Image.new('L',(2576,1449)); d=ImageDraw.Draw(L)
    for t in q[f]: d.polygon([tuple(v) for v in t],fill=255)
    b=np.asarray(L)>0; M[k]=b; e=b^nd.binary_erosion(b,iterations=2); r=np.asarray(o).copy(); r[e]=(0,110,255); o=Image.fromarray(r)
def run(b,r,c,w):
    g=np.where(b[r,c-w:c+w])[0]; return (g[0]-w,g[-1]-w) if len(g) else (0,0)
def leg(b,r,c):
    g=b[r,c:c+190]; i=np.where(g)[0]; return (i[0],i[-1]) if len(i) else (0,0)
print('wiersz | przód plansza/model | bok plansza/model (tył,przód) | noga plansza/model (wewn,zewn)')
for r in(330,400,470,530,565,590,615,640,665,690,715,745,775,805,840,870,900,930,960,1000,1060,1120):
    print(r,tuple(map(int,run(m,r,609,190 if r>440 else 100))),tuple(map(int,run(M['przód'],r,609,190 if r>440 else 100))),'|',tuple(map(int,run(m,r,1283,190 if r>590 else 100))),tuple(map(int,run(M['bok'],r,1283,190))),'|',tuple(map(int,leg(m,r,609))),tuple(map(int,leg(M['przód'],r,609))))
print('góra głowy/kasku',[int(np.where(x[:,c-60:c+60].any(1))[0][0]) for x,c in((m,609),(M['przód'],609))])
w=[(609-230,609+230),(1283-200,1283+200),(1967-230,1967+230)]; O=Image.new('RGB',(1290,1130)); X=0
for x0,x1 in w: O.paste(o.crop((x0,110,x1,1240)),(X,0)); X+=x1-x0-15
O.save('shots/sil.png')
