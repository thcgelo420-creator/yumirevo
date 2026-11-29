# layers/*.png + *_z/_n/_m/_a.npy  ->  web/assets/{L}.webp (colour), {L}_g.png (R,G = 16-bit disparity ZREF/Z, B = material id*40), {L}_n.webp (normals, half res)
import numpy as np, sys, os
from PIL import Image
from scipy import ndimage as ndi
_R=os.path.dirname(os.path.abspath(__file__)); SRC=sys.argv[1] if len(sys.argv)>1 else _R+'/layers'; DST=sys.argv[2] if len(sys.argv)>2 else _R+'/web/assets'; ZREF=6.0
os.makedirs(DST,exist_ok=True)
for L in ('far','mid','near','fg'):
    if not os.path.exists(f'{SRC}/{L}.png'): print('skip',L,'(not in',SRC+', keeping what is already packed)'); continue
    im=Image.open(f'{SRC}/{L}.png').convert('RGBA'); w,h=im.size
    z=np.load(f'{SRC}/{L}_z.npy'); a=np.load(f'{SRC}/{L}_a.npy'); m=np.load(f'{SRC}/{L}_m.npy'); n=np.load(f'{SRC}/{L}_n.npy')
    d=np.clip(ZREF/np.maximum(z,ZREF),0,1); d[z>1e6]=0
    if L!='far':
        # give every pixel the depth of the nearest piece of geometry, so cut-out edges and thin wires warp as one with their object
        # (the 1-sample depth pass misses sub-pixel wires that the colour pass still shows)
        ok=d>0; idx=ndi.distance_transform_edt(~ok,return_distances=False,return_indices=True); d=d[idx[0],idx[1]]
        if L=='fg': d=ndi.maximum_filter(d,size=3)
    if L!='far' and os.environ.get('V9') and (np.round(m)==3).any():          # only for V9 (final6.sh and t6.sh are run with V9=1): in older versions id 3 is a ticker
        # V9, the willow of light: thin bright strings on nothing. The page blends neighbouring pixels, and an empty pixel is black, so every string got a dark fringe
        # (dark specks along it against a bright tower). Round the willow (material id 3) the empty pixels take the colour of the nearest pixel that has one.
        px=np.asarray(im).copy(); em=px[...,3]==0; fill=em&ndi.binary_dilation(np.round(m)==3,iterations=5)
        if fill.any(): ix=ndi.distance_transform_edt(em,return_distances=False,return_indices=True); px[fill,:3]=px[ix[0][fill],ix[1][fill],:3]; im=Image.fromarray(px)
        # and one smooth depth for the whole tree: the 1-sample depth pass hits a string in one pixel and the wall behind it in the next, so on the page neighbouring pixels
        # were looked up at different places and at different sharpness (the strings came out as salt and pepper). Every pixel round the willow gets the willow's own depth.
        is3=(np.round(m)==3)&(d>0); nb=ndi.binary_dilation(is3,iterations=7); g=ndi.gaussian_filter((d*is3).astype(np.float64),6.); wg=ndi.gaussian_filter(is3.astype(np.float64),6.); d[nb]=(g/np.maximum(wg,1e-9))[nb]
    q=np.round(d*65535).astype(np.uint32)
    g=np.zeros((h,w,3),np.uint8); g[...,0]=q>>8; g[...,1]=q&255; g[...,2]=np.clip(m*40,0,255)
    Image.fromarray(g).save(f'{DST}/{L}_g.png',optimize=True)
    if L=='far': im.convert('RGB').save(f'{DST}/{L}.webp',quality=92,method=6)
    else: im.save(f'{DST}/{L}.webp',quality=92,method=6,exact=True)
    if L!='fg':
        nn=np.clip(n*.5+.5,0,1); Image.fromarray((nn*255).astype(np.uint8)).resize((w//2,h//2),Image.LANCZOS).save(f'{DST}/{L}_n.webp',quality=85)
    print(L,w,h,'disp range',d[d>0].min() if (d>0).any() else 0,d.max())
os.system(f'ls -la {DST}')
