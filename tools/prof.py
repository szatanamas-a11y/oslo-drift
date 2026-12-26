# obrysy z planszy: przód, bok, tył -> profile w metrach
import numpy as np
from PIL import Image
from scipy import ndimage as nd
K=5440/2576; PX=600*K            # piksele pełnej planszy na metr
GY=1210; CF,CS,CB=609,1283,1967  # linia ziemi i osie postaci (piksele podglądu)
def load(p): return np.asarray(Image.open(p).convert('RGB')).astype(np.float32)/255
def mask(a):
    mx=a.max(2);mn=a.min(2);sat=(mx-mn)/(mx+1e-4)
    m=(sat>.09)|(mx<.62); m=nd.binary_opening(m,iterations=2); m=nd.binary_closing(m,iterations=4); m=nd.binary_fill_holes(m)
    l,n=nd.label(m); s=nd.sum(m,l,range(1,n+1)); return np.isin(l,1+np.where(s>60000)[0])
