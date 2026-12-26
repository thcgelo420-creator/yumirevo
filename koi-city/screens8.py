# V8 artwork (the user after V7: signs and screens look fake; "keep them, build them real").
#   ab8_a, ab8_b   what the two big screens show: still abstract and cold, but now real pictures instead of drawn blobs: Jupiter's cloud swirls (NASA Juno, "Jupiter Blues")
#                  and a plankton bloom in the Baltic seen by Landsat 8 (NASA). Both public domain; tex/nasa/CREDITS.json has the sources.
#   lb8_*, pl8_*   the white sign boxes of V7 as they look after years outdoors with real tubes inside: bright bands where the tubes are and dark tube ends, the frame's shadow
#                  round the edge, acrylic gone yellow in patches, every box its own white (cold, warm, greenish) and its own brightness, one with a dead tube
# Run after screens7.py with the python that has numpy + scipy + pillow:  python screens8.py  -> gen/*.png
import numpy as np, os
from PIL import Image
from scipy import ndimage as ndi
from screens import OUT, to_img
import screens7 as S7
R=os.path.dirname(os.path.abspath(__file__))
def screen(src,dst,box,seed,gain=1.35,hue=0.,w=512,h=768):
    """a crop of a real picture made ready for an LED wall: cold, deep blacks, bright lights. box = (x0,y0,x1,y1) in 0..1 of the source"""
    im=Image.open(f'{R}/tex/nasa/{src}.jpg').convert('RGB'); W,H=im.size; im=im.crop((int(box[0]*W),int(box[1]*H),int(box[2]*W),int(box[3]*H))).resize((w,h),Image.LANCZOS)
    hsv=np.asarray(im.convert('HSV'),np.float32)/255.; hh,ss,vv=hsv[...,0],hsv[...,1],hsv[...,2]
    hh=np.minimum(np.where((hh<.42)|(hh>.72),.5+(hh-.5)*.12,hh),.635)+hue; ss=np.clip(ss*1.25+.12,0,1)                    # warm and green parts are pulled toward teal; blues stay
    lo,hi=np.percentile(vv,4),np.percentile(vv,99.2); vv=np.clip((vv-lo)/(hi-lo),0,1)**1.5*gain
    to_img(np.asarray(Image.fromarray((np.dstack([hh%1.,ss,np.clip(vv,0,1)])*255).astype(np.uint8),'HSV').convert('RGB'),np.float32)/255.).save(f'{OUT}/{dst}.png')
def aged(src,dst,seed,vertical=True,dead=False):
    """a lit sign face as a camera sees it at night"""
    g=np.random.default_rng(seed); a=np.asarray(Image.open(f'{OUT}/{src}.png').convert('RGB'),np.float32)/255.; h,w=a.shape[:2]; n,m=(w,h) if vertical else (h,w)
    x=np.arange(n,dtype=np.float32)/n; t=np.arange(m,dtype=np.float32)/m; k=2 if n<m*.6 or vertical else 3; cs=[(i+.5)/k for i in range(k)]
    across=sum(np.exp(-((x-c)/(.2/k*1.6))**2) for c in cs); across=.5+.5*across/across.max(); along=np.clip(np.minimum(t,1-t)/.07,0,1)**.6*.5+.5      # the tubes, and their dark ends
    lamp=(across[None,:]*along[:,None]) if vertical else (across[:,None]*along[None,:])
    if dead: q=int(g.integers(0,k)); msk=(np.abs(x-cs[q])<.5/k).astype(np.float32); msk=msk[None,:] if vertical else msk[:,None]; lamp=lamp*(1-.8*msk)
    yy,xx=np.mgrid[0:h,0:w].astype(np.float32); e=np.minimum(np.minimum(xx,w-1-xx),np.minimum(yy,h-1-yy))/(min(w,h)*.09); lamp*=.55+.45*np.clip(e,0,1)**.7         # the frame's shadow
    nz=ndi.gaussian_filter(g.random((h,w)),min(w,h)*.12); nz=(nz-nz.min())/(nz.max()-nz.min()); yel=np.clip((nz-.45)/.3,0,1)[...,None]
    tint=np.array([(.9,.97,1.),(1.,.95,.84),(.93,1.,.93),(1.,.9,.72),(.96,.98,1.)][int(g.integers(0,5))],np.float32)
    a=a*lamp[...,None]*tint*(1-yel*np.array([0.,.07,.24],np.float32))*g.uniform(.62,1.)
    to_img(a).save(f'{OUT}/{dst}.png')
if __name__=='__main__':
    screen('jupiter_blues','ab8_a',(.02,.0,.62,.76),1,gain=1.5); screen('baltic2015','ab8_b',(.05,.1,.95,.95),2,gain=1.4,hue=.02)
    for i,(n,c,dead,dim,tint) in enumerate(S7.BOXES): aged(n,n.replace('lb_w_','lb8_'),300+i,True,dead=(i in (4,9)))
    for i,(n,t,s) in enumerate(S7.PLATES): aged(n,n.replace('pl_w_','pl8_'),330+i,False,dead=(i==1))
    print('done')
