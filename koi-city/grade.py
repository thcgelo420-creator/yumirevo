import numpy as np, sys
from PIL import Image, ImageFilter
def grade(src,dst,black=.11,gamma=1.12,sat=1.35,teal=.05,vig=.35,grain=.012,seed=1):
    a=np.asarray(Image.open(src).convert('RGB')).astype(np.float32)/255.
    a=np.clip((a-black)/(1-black),0,1)                         # lift veil -> true blacks
    l=a.mean(2,keepdims=True)
    a=l+(a-l)*sat                                              # saturation
    a=np.clip(a,0,1)**gamma
    a=a*a*(3-2*a)*.55+a*.45                                    # gentle S-curve
    sh=(1-np.clip(a.mean(2,keepdims=True)*2.2,0,1))            # shadows toward teal
    a+=sh*np.array([-.4,.35,.55],np.float32)*teal
    h,w=a.shape[:2]; yy,xx=np.mgrid[0:h,0:w]; r=np.hypot((xx-w/2)/(w/2),(yy-h/2)/(h/2))
    a*=(1-vig*np.clip(r-.45,0,1)**2)[:,:,None]
    if grain: a+=np.random.default_rng(seed).normal(0,grain,a.shape[:2])[:,:,None]
    Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).save(dst)
if __name__=='__main__':
    kw={k:float(v) for k,v in (x.split('=') for x in sys.argv[3:])}
    grade(sys.argv[1],sys.argv[2],**kw)
