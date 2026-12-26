# V6c artwork. The user after V6b (80%): signs and screens look flat and pasted; content should be abstract and glitchy with few words.
# Faces and figures were tried on the big screens (public-domain photographs) and dropped by the user before the rough view was shown: "lets ditch the faces",
# then: no people at all; the big screens are fake adverts for pills and implants as glossy 3D product shots with small faults; the smaller screens pure glitch and data.
#   hero_tank, hero_wall   the two hero screens (layout6.HERO gives their lattice): the products are modelled and rendered by ads6c.py (gen/shot_*.png), nothing is a photograph
#   ad_c_*                 smaller advert screens: a lost feed, data, a sweep
#   lb_c_*                 sign boxes: mostly symbols, five words in all; rain streaks, grime, dead panels
# Run with the python that has numpy + scipy + pillow, after ads6c.py:  python screens6c.py  -> gen/*.png
import numpy as np, os
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi
from screens import OUT, to_img
from screens6 import fit, glow, scan, P as PAL
import layout6 as LY
def shot(name,size):
    """a product render (ads6c.py) brought to the cells of a picture: colour and coverage"""
    a=np.asarray(Image.open(f'{OUT}/{name}.png').convert('RGBA').resize(size,Image.BOX),np.float32)/255.; return a[...,:3],a[...,3]
def place(c,rgb,al,x0,y0):
    """lay it on the picture with its top left corner at cell (x0,y0); what falls outside is cut off"""
    h,w=al.shape; H,W=c.shape[:2]; xa,ya,xb,yb=max(x0,0),max(y0,0),min(x0+w,W),min(y0+h,H)
    if xb>xa and yb>ya: A=al[ya-y0:yb-y0,xa-x0:xb-x0,None]; c[ya:yb,xa:xb]=c[ya:yb,xa:xb]*(1-A)+rgb[ya-y0:yb-y0,xa-x0:xb-x0]*A
    return c
# ------------------------------------------------------------------------------------------------ what a tired LED wall does
def tear(c,g,n=9,far=.2):
    """bands torn sideways, their colours pulled apart, a row or two stuck"""
    h,w=c.shape[:2]
    for _ in range(n):
        y=int(g.integers(0,h)); bh=int(g.integers(1,max(2,h//10))); c[y:y+bh]=np.roll(c[y:y+bh],int(g.integers(-int(w*far),int(w*far)+1)),axis=1)
        if g.random()<.6: k=int(g.integers(1,4)); c[y:y+bh,:,0]=np.roll(c[y:y+bh,:,0],k,axis=1); c[y:y+bh,:,2]=np.roll(c[y:y+bh,:,2],-k,axis=1)
    for _ in range(max(1,n//4)): y=int(g.integers(0,h)); c[y]=c[y].max(axis=0,keepdims=True)*g.uniform(.4,.9)
    return c
def cabinets(c,g,cu,cv,dead=(),stuck=(),noise=()):
    """cabinets that have failed, by (column,row from the top): dark, stuck on one colour, or showing snow"""
    h,w=c.shape[:2]; R=lambda x,y:(slice(h*y//cv,h*(y+1)//cv),slice(w*x//cu,w*(x+1)//cu))
    for x,y in dead: c[R(x,y)]*=.03
    for x,y,col in stuck: c[R(x,y)]=np.array(col,np.float32)
    for x,y in noise: r=R(x,y); c[r]=g.random(c[r].shape[:2]+(1,))*np.array([.75,.9,1.],np.float32)
    return c
def pips(c,g,x0,x1,y0,y1,col,p=.55):
    """a block of data: dots on and off"""
    m=g.random((y1-y0,x1-x0))<p; c[y0:y1,x0:x1]=np.where(m[...,None],np.array(col,np.float32),c[y0:y1,x0:x1]*.3); return c
def save_dots(c,name,k=6):
    """the picture is drawn at twice the lattice of the screen and blown up without smoothing; the diodes themselves are cut by the material"""
    Image.fromarray((np.clip(c,0,1)*255).astype(np.uint8)).resize((c.shape[1]*k,c.shape[0]*k),Image.NEAREST).save(f'{OUT}/{name}.png')
Q=2         # picture cells per diode, each way
def hero_tank(name='hero_tank',seed=4):
    """the screen round the gasholder sells a pill: one capsule the size of a house in front of a hot disc, the chemist's cross in the corner. Small faults only."""
    nu,nv=LY.HERO['tank']; nu*=Q; nv*=Q; g=np.random.default_rng(seed); y,x=np.mgrid[0:nv,0:nu].astype(np.float32); c=np.zeros((nv,nu,3),np.float32)+np.array([.004,.0,.03],np.float32)
    c+=((x+y)%8<2)[...,None]*np.array([.0,.03,.09],np.float32)                                                        # a weave in the dark
    cx,cy,R=nu*.5,nv*.47,nv*.44; r=np.hypot(x-cx,y-cy); disc=(r<R)&~((y>cy+R*.25)&(((y-cy)/R*8)%1<.3)); t=np.clip((y-(cy-R))/(2*R),0,1)[...,None]
    c=np.where(disc[...,None],(np.array([1.,.08,.42],np.float32)*(1-t)+np.array([1.,.42,.1],np.float32)*t)*.8,c)      # the disc: pink going to amber, cut into bars low down
    rgb,al=shot('shot_pill',(nu,nv)); c=place(c,rgb,al,0,0)
    q=5; kx,ky=nu-26,7                                                                                                # the cross
    for x0,x1,y0,y1 in ((kx+q,kx+2*q,ky,ky+3*q),(kx,kx+3*q,ky+q,ky+2*q)): c[y0:y1,x0:x1]=np.array([.1,1.,.45],np.float32)
    c=pips(c,g,4,12,8,nv-8,(.1,.85,1.)); c=pips(c,g,nu-10,nu-4,nv//2,nv-6,(1.,.2,.5),.4)
    c[nv-6:nv-2,16:nu-16]=np.where((x[nv-6:nv-2,16:nu-16]%12<8)[...,None],np.array([1.,.7,.15],np.float32),c[nv-6:nv-2,16:nu-16])
    c=tear(c,g,3,.05); c=cabinets(c,g,14,9,dead=[(13,8),(0,0)],stuck=[(12,7,(.9,.95,1.))],noise=[(1,8)]); save_dots(c,name)
def hero_wall(name='hero_wall',seed=9):
    """the wall over the left roofs sells an implant: a black and gold chip with its core alight, hanging over its own glow. Small faults only."""
    nu,nv=LY.HERO['wall']; nu*=Q; nv*=Q; g=np.random.default_rng(seed); y,x=np.mgrid[0:nv,0:nu].astype(np.float32)
    c=np.array([.0,.02,.1],np.float32)+((y%6<2)[...,None]*np.array([.0,.1,.22],np.float32))*(.4+.6*x/nu)[...,None]
    rgb,al=shot('shot_chip',(nu,nv)); c=place(c,rgb,al,10,2)
    c=pips(c,g,nu-12,nu-4,10,nv//2,(.1,.85,1.)); c[6:10,6:nu//3]=np.array([1.,.75,.2],np.float32); c[nv-10:nv-6,nu//2:nu-6]=np.where((x[nv-10:nv-6,nu//2:nu-6]%10<6)[...,None],np.array([.1,.85,1.],np.float32),c[nv-10:nv-6,nu//2:nu-6])
    c=tear(c,g,3,.05); c=cabinets(c,g,12,13,dead=[(0,11),(11,0)],stuck=[(1,12,(1.,.1,.45))],noise=[(11,12)]); save_dots(c,name)
def blocks(c,g,x0,x1,y0,y1,q,col,p=.5):
    """data: squares of q pixels, on or off"""
    for yy in range(y0,y1-q+1,q):
        for xx in range(x0,x1-q+1,q):
            if g.random()<p: c[yy+1:yy+q-1,xx+1:xx+q-1]=np.array(col,np.float32)*g.uniform(.5,1.)
    return c
def ad_glitch(name='ad_c_glitch',w=384,h=576,seed=2):
    """a screen that has lost its feed: bars of colour torn sideways, a band of snow, a block of data"""
    g=np.random.default_rng(seed); cols=np.array([(1,.08,.4),(.05,.8,1),(1,.6,.1),(.1,.2,.9),(.9,.95,1),(.5,.1,1),(.02,.02,.05)],np.float32); c=np.broadcast_to(cols[(np.arange(w)*7//w)][None],(h,w,3)).copy()
    c[int(h*.72):]*=.18; c=tear(c,g,30,.3); y0=int(h*.4); c[y0:y0+int(h*.07)]=g.random((int(h*.07),w,1))*np.array([.7,.85,1.],np.float32)
    c=blocks(c,g,int(w*.08),int(w*.92),int(h*.76),int(h*.96),w//16,(.1,.85,1.),.45); to_img(scan(c,.2,3)).save(f'{OUT}/{name}.png')
def ad_data(name='ad_c_data',w=384,h=576,seed=6):
    """nothing but data: rows of blocks like lines of text, one line of pink running through them, a level at the foot"""
    g=np.random.default_rng(seed); c=np.zeros((h,w,3),np.float32)+np.array([.005,.01,.04],np.float32); yy=int(h*.05)
    while yy<h*.8:
        xx=int(w*.07); col=np.array([1.,.7,.15] if g.random()<.12 else [.1,.85,1.],np.float32)*g.uniform(.45,1.)
        while xx<w*.9 and g.random()<.93: l=int(g.integers(8,60)); c[yy:yy+9,xx:min(xx+l,int(w*.93))]=col; xx+=l+int(g.integers(6,16))
        yy+=17
    X=np.arange(w); Y=(h*.45+np.sin(X/w*19)*h*.05+np.sin(X/w*53+1.)*h*.025).astype(int)
    for k in range(-2,3): c[np.clip(Y+k,0,h-1),X]=np.array([1.,.15,.5],np.float32)
    c[int(h*.87):int(h*.92),int(w*.07):int(w*.07+w*.86*.62)]=np.array([.9,.95,1.],np.float32); c[int(h*.87):int(h*.92),int(w*.07+w*.86*.62):int(w*.93)]=np.array([.05,.1,.2],np.float32)
    to_img(scan(tear(c,g,7,.12),.18,3)).save(f'{OUT}/{name}.png')
def ad_scope(name='ad_c_scope',w=512,h=768,seed=5):
    """a sweep: rings, a bright wedge turning, blips; under it a block of data"""
    g=np.random.default_rng(seed); y,x=np.mgrid[0:h,0:w].astype(np.float32); cx,cy,R=w/2,h*.38,w*.42; r=np.hypot(x-cx,y-cy)/R; th=np.arctan2(y-cy,x-cx)
    ring=(np.abs((r*4)%1-.5)>.46)|(np.abs(np.sin(th*2))<.012); wedge=np.clip(1-((th-.9)%(2*np.pi))/1.4,0,1)**2
    c=np.array([.004,.02,.03],np.float32)+((r<1)[...,None]*(ring[...,None]*np.array([.05,.7,.6],np.float32)*.8+wedge[...,None]*np.array([.1,1.,.6],np.float32)*.75))
    for _ in range(9):
        a=g.uniform(0,6.283); q=g.uniform(.15,.92); bx,by=cx+np.cos(a)*q*R,cy+np.sin(a)*q*R; c+=np.exp(-((x-bx)**2+(y-by)**2)/30.)[...,None]*np.array([1.,.25,.5] if g.random()<.35 else [.8,1.,.9],np.float32)
    c=blocks(c,g,int(w*.08),int(w*.92),int(h*.72),int(h*.95),w//16,(.1,.85,1.),.42); to_img(scan(tear(c,g,6,.1),.16,3)).save(f'{OUT}/{name}.png')
# ------------------------------------------------------------------------------------------------ sign boxes
INV=['00100000100','00010001000','00111111100','01101110110','11111111111','10111111101','10100000101','00011011000']
def sym(d,k,box,fg,g):
    """one symbol in its cell"""
    x0,y0,x1,y1=box; w=x1-x0; cx=(x0+x1)/2; cy=(y0+y1)/2; lw=max(3,int(w*.09)); r=w*.36; L=lambda p:d.line(p,fill=fg,width=lw,joint='curve')
    if k in 'v^':
        s=1 if k=='v' else -1
        for dy in (-.17,.15): L([(cx-r,cy+w*dy-s*r*.4),(cx,cy+w*dy+s*r*.35),(cx+r,cy+w*dy-s*r*.4)])
    elif k=='o':
        for q in (1,.62): d.ellipse((cx-r*q,cy-r*q,cx+r*q,cy+r*q),outline=fg,width=lw)
        d.ellipse((cx-r*.24,cy-r*.24,cx+r*.24,cy+r*.24),fill=fg)
    elif k=='x': L([(cx-r,cy-r),(cx+r,cy+r)]); L([(cx+r,cy-r),(cx-r,cy+r)])
    elif k=='tri': L([(cx,cy-r),(cx+r,cy+r*.8),(cx-r,cy+r*.8),(cx,cy-r)]); d.rectangle((cx-lw*.5,cy-r*.2,cx+lw*.5,cy+r*.45),fill=fg)
    elif k=='eq':
        for i in range(5): bx=x0+w*(.16+.14*i); bh=w*g.uniform(.15,.7); d.rectangle((bx,cy+r-bh,bx+w*.09,cy+r),fill=fg)
    elif k=='dots':
        for i in range(4):
            for j in range(4):
                if g.random()<.7: q=w*.07; px=x0+w*(.2+.2*i); py=y0+w*(.2+.2*j); d.ellipse((px-q,py-q,px+q,py+q),fill=fg)
    elif k=='bits':
        for i in range(5):
            for j in range(5):
                if g.random()<.5: q=w*.14; px=x0+w*.15+q*i; py=y0+w*.15+q*j; d.rectangle((px+2,py+2,px+q-2,py+q-2),fill=fg)
    elif k=='bolt': d.polygon([(cx+r*.25,cy-r),(cx-r*.55,cy+r*.12),(cx-r*.02,cy+r*.12),(cx-r*.3,cy+r),(cx+r*.55,cy-r*.2),(cx+r*.02,cy-r*.2)],fill=fg)
    elif k=='wave':
        for dy in (-.22,0,.22): L([(x0+w*(.14+.72*i/24),cy+w*dy+np.sin(i/24*6.283*2)*w*.07) for i in range(25)])
    elif k=='sq':
        for q in (1,.55): L([(cx,cy-r*q),(cx+r*q,cy),(cx,cy+r*q),(cx-r*q,cy),(cx,cy-r*q)])
    elif k=='inv':
        q=w*.07; ox=cx-q*5.5; oy=cy-q*4
        for j,row in enumerate(INV):
            for i,ch in enumerate(row):
                if ch=='1': d.rectangle((ox+i*q,oy+j*q,ox+(i+1)*q-1,oy+(j+1)*q-1),fill=fg)
    elif k=='bowl':
        d.pieslice((cx-r,cy-r*.75,cx+r,cy+r*1.05),0,180,fill=fg); d.rectangle((cx-r*.4,cy+r*.95,cx+r*.4,cy+r*1.1),fill=fg)
        for dx in (-.4,0,.4): L([(cx+r*dx+np.sin(i/8*6.283)*w*.03,cy-r*.05-r*.9*i/8) for i in range(9)])
    elif k=='bar':
        px=x0+w*.14
        while px<x1-w*.16: bw=w*g.choice([.02,.035,.06]); d.rectangle((px,cy-r,px+bw,cy+r),fill=fg); px+=bw+w*g.choice([.025,.04])
    elif k=='mark':
        for i in (-1,0,1): yy=cy+i*r*.55; L([(cx-r,yy+r*.3),(cx,yy-r*.3),(cx+r,yy+r*.3)])
    else: fit(d,k,(x0+6,y0+int(w*.06),x1-6,y1-int(w*.06)),('lat' if k.isascii() else 'serif'),fg)
def wear(im,g,pad,ch,dead=(),dim=()):
    """years on the street: rain streaks down the face, grime along the bottom, a panel or two that no longer lights"""
    a=np.asarray(im,np.float32)/255.; h,w=a.shape[:2]; col=g.random(w); col=ndi.gaussian_filter1d(col,1.5); st=np.clip((col-col.mean())/max(col.std(),1e-3),0,3)/3
    y=np.arange(h,dtype=np.float32)[:,None]/h; dirt=1-.45*st[None,:]*(.35+.65*ndi.gaussian_filter(g.random((h,w)),(18,1.5))*2).clip(0,1)-.3*np.clip((y-.9)/.1,0,1)
    blot=ndi.gaussian_filter(g.random((h,w)),9); dirt*=1-.35*np.clip((blot-blot.mean())/blot.std()-1.,0,1); a*=np.clip(dirt,.25,1)[...,None]
    for i in dead: a[pad+i*ch:pad+(i+1)*ch]*=.07
    for i in dim: a[pad+i*ch:pad+(i+1)*ch]*=.4
    return to_img(a)
def xsign(name,cells,bg,fg,w=256,seed=0,dead=(),dim=(),rim=None):
    """a tall sign box, one symbol or glyph to a cell"""
    g=np.random.default_rng(seed); n=len(cells); pad=int(w*.13); ch=int(w-2*pad); h=pad*2+n*ch; im=Image.new('RGB',(w,h),bg); L=Image.new('RGB',(w,h),(0,0,0)); d=ImageDraw.Draw(L)
    for i,k in enumerate(cells): sym(d,k,(pad,pad+i*ch,w-pad,pad+(i+1)*ch),fg,g)
    d.rounded_rectangle((pad*.38,pad*.38,w-pad*.38,h-pad*.38),radius=pad*.5,outline=rim or fg,width=max(3,w//56)); wear(glow(im,L,w*.05,.7),g,pad,ch,dead,dim).save(f'{OUT}/{name}.png')
SIGNS=[ # name cells background colour dead dim
  ('lb_c_bar','BAR',(12,0,0),PAL['red'],(),()),('lb_c_chev','vvvv',(0,8,3),PAL['green'],(),(2,)),('lb_c_dennou','電脳',(0,5,16),PAL['cyan'],(),()),
  ('lb_c_inv',['inv','inv','x','inv'],(22,4,44),PAL['amber'],(),()),('lb_c_fuyajo','不夜城',(8,0,10),PAL['pink'],(),(1,)),('lb_c_rings',['o','wave','o'],(6,14,60),PAL['white'],(),()),
  ('lb_c_mark',['mark','bar','mark','bits','mark','bar','mark'],(2,4,8),PAL['white'],(3,),()),('lb_c_eq',['eq','eq','sq','eq'],(4,0,12),PAL['vio'],(),()),
  ('lb_c_bowl',['bowl','bowl','bowl'],(120,8,14),PAL['white'],(),(2,)),('lb_c_bolt',['bolt','bolt','tri','bolt'],(6,6,2),PAL['amber'],(),()),('lb_c_ryu','龍',(110,6,10),PAL['gold'],(),()),
  ('lb_c_hotel','HOTEL',(10,0,8),PAL['pink'],(2,),()),('lb_c_bits',['bits','dots','bits','^'],(0,6,12),PAL['cyan'],(),(1,))]
if __name__=='__main__':
    for i,(n,c,bg,fg,dead,dim) in enumerate(SIGNS): xsign(n,c,bg,fg,seed=i,dead=dead,dim=dim)
    hero_tank(); hero_wall(); ad_glitch(); ad_data(); ad_scope(); print('done')
