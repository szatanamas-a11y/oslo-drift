import numpy as np,sys
from PIL import Image
from scipy import ndimage as nd
def mask(f):
    im=np.asarray(Image.open(f).convert('RGB')).astype(float); bg=im[5:40,5:40].reshape(-1,3).mean(0); m=np.abs(im-bg).max(-1)>26; return im,bg,nd.binary_closing(m,iterations=2)
def runs(r):
    q=np.where(r)[0]
    if not len(q): return []
    b=np.where(np.diff(q)>4)[0]; return list(zip(np.r_[q[0],q[b+1]],np.r_[q[b],q[-1]]))
def per(w,d): a,b=w/2,d/2; return np.pi*(3*(a+b)-((3*a+b)*(a+3*b))**.5)*1.02
