# V2 screen artwork: every screen shows water (caustic light on deep blue) with real type. Seamless around the round towers (U wraps).
import numpy as np, sys
from PIL import Image, ImageFilter
from screens import text_block, to_img, font, OUT, PAL
TAU=6.2831853
def caustics(w,h,t=0.,tiles=(2,4),iters=5,inten=.005):
    u=np.linspace(0,1,w,endpoint=False,dtype=np.float32)[None,:]*tiles[0]; v=np.linspace(0,1,h,endpoint=False,dtype=np.float32)[:,None]*tiles[1]
    px=np.broadcast_to((u*TAU)%TAU-250,(h,w)).copy(); py=np.broadcast_to((v*TAU)%TAU-250,(h,w)).copy(); ix,iy=px.copy(),py.copy(); c=1.0
    for n in range(iters):
        tt=t*(1-3.5/(n+1)); ix,iy=px+np.cos(tt-ix)+np.sin(tt+iy), py+np.sin(tt-iy)+np.cos(tt+ix)
        c=c+1/np.sqrt((px/(np.sin(ix+tt)/inten))**2+(py/(np.cos(iy+tt)/inten))**2)
    c=1.17-(c/iters)**1.4; return np.clip(np.abs(c)**8,0,1)
def water(w,h,seed,tiles,deep=(.01,.05,.22),mid=(.05,.42,.95),hot=(.8,.97,1.)):
    a=caustics(w,h,seed*1.7,tiles); b=caustics(w,h,seed*3.1+9,(tiles[0]*2,tiles[1]*2))
    c=np.clip(a*.85+b*.35,0,1)[:,:,None]
    return np.array(deep,np.float32)+np.array(mid,np.float32)*np.sqrt(c)*.75+np.array(hot,np.float32)*c**2.2
def glow_text(im,txt,size,xy,color=(255,255,255),glow=(255,60,150),vertical=True,serif=False,wrap=True):
    """type with a soft coloured halo, pasted centred at xy (wraps around in x)"""
    t=text_block(txt,size,color,vertical,serif); g=Image.new('RGBA',(t.size[0]+size,t.size[1]+size),(0,0,0,0)); g.alpha_composite(text_block(txt,size,glow,vertical,serif),(size//2,size//2))
    g=g.filter(ImageFilter.GaussianBlur(size*.12)); W=im.size[0]
    for dx in ((-W,0,W) if wrap else (0,)):
        im.alpha_composite(g,(int(xy[0]-g.size[0]/2)+dx,int(xy[1]-g.size[1]/2))) if -g.size[0]<int(xy[0]-g.size[0]/2)+dx<W else None
        im.alpha_composite(t,(int(xy[0]-t.size[0]/2)+dx,int(xy[1]-t.size[1]/2))) if -t.size[0]<int(xy[0]-t.size[0]/2)+dx<W else None
def wrap(name,w,h,seed,bands,words,tiles=(3,6),pink=(1.,.12,.42)):
    """bands: list of (v0,v1) (0 = tower base) that are LED; each gets a hot pink flood rising from its lower edge"""
    a=water(w,h,seed,tiles); vv=1-np.arange(h,dtype=np.float32)[:,None]/h; rng=np.random.default_rng(seed)
    un=np.arange(w,dtype=np.float32)[None,:]/w
    # slow swells of darker and brighter water so the pattern never reads as a repeat
    sw=.62+.3*np.sin(un*TAU+vv*9.+seed)+.22*np.sin(un*TAU*2-vv*17.+seed*2.3)+.12*np.sin(un*TAU*3+vv*31.); a=a*np.clip(sw,.18,1.3)[:,:,None]
    for v0,v1 in bands:
        t=np.clip((vv-v0)/(v1-v0),0,1); inb=((vv>=v0)&(vv<=v1)).astype(np.float32)
        ph=rng.uniform(0,6.28,3); edge=.34+.1*np.sin(un*TAU*2+ph[0])+.06*np.sin(un*TAU*5+ph[1])      # the pink "tide line" wanders around the tower
        f=np.clip(1-t/edge,0,1)**1.5*inb
        lum=a.mean(2,keepdims=True); a=a*(1-f[:,:,None])+(np.array(pink,np.float32)*(.55+1.3*lum)+np.array((.9,.6,.7),np.float32)*lum**2)*f[:,:,None]
        top=np.clip((t-.86)/.14,0,1)*inb; a=a*(1-.75*top[:,:,None])+np.array((.02,.03,.12),np.float32)*top[:,:,None]*.75   # darker water toward the top lip
    im=to_img(a).convert('RGBA')
    for txt,u,v,size,vert,gl in words: glow_text(im,txt,int(size*w),(u*w,(1-v)*h),glow=gl,vertical=vert,serif=True)
    im.convert('RGB').save(f'{OUT}/{name}.png'); print(name,im.size)
def ring(name,w,h,seed,col,txts):
    a=np.zeros((h,w,3),np.float32)+np.array(col,np.float32)*.9; im=to_img(a).convert('RGBA'); x=0; i=0; s=int(h*.62)
    while x<w-s*2:
        t=text_block(txts[i%len(txts)],s,(255,245,235),False); 
        if x+t.size[0]>w: break
        im.alpha_composite(t,(x,(h-t.size[1])//2)); x+=t.size[0]+int(s*1.2); i+=1
    im.convert('RGB').save(f'{OUT}/{name}.png')
def board(name,w,h,seed,txt,vertical,tint=(1,1,1),pink=None,tiles=(1,2)):
    a=water(w,h,seed,tiles)*np.array(tint,np.float32)
    if pink is not None:
        t=(np.arange(h,dtype=np.float32)[:,None]/h); f=np.clip((t-.62)/.38,0,1)**1.4; lum=a.mean(2,keepdims=True); a=a*(1-f[:,:,None])+np.array(pink,np.float32)*(.55+1.3*lum)*f[:,:,None]
    im=to_img(a).convert('RGBA')
    if txt:
        s=int(w*.6) if vertical else int(h*.55); t=text_block(txt,s,(255,255,255),vertical,True)
        if t.size[0]>w*.9 or t.size[1]>h*.9:
            k=min(w*.9/t.size[0],h*.9/t.size[1]); s=int(s*k)
        glow_text(im,txt,s,(w/2,h/2),glow=(255,60,150) if pink is None else (40,200,255),vertical=vertical,serif=True,wrap=False)
    im.convert('RGB').save(f'{OUT}/{name}.png')
if __name__=='__main__':
    P=(255,50,140); C=(40,200,255)
    # hero: H=372; LED 34..132 and 166..296
    wrap('w_hero',2048,4096,1,[(34/372,132/372),(166/372,296/372)],
         [('未明',.5,.63,.17,True,P),('鯉',.4,.24,.15,True,P),('MIMEI',.52,.385,.035,False,C),('夜明け前',.76,.62,.07,True,C),('金魚',.2,.62,.11,True,P),('水',.68,.22,.12,True,C),('未明',.98,.25,.1,True,P)],tiles=(2,5))
    wrap('w_a',1024,2048,2,[(60/290,238/290)],[('金魚',.5,.52,.14,True,P),('水',.2,.4,.13,True,C),('未明',.8,.5,.12,True,P)],tiles=(2,4))
    wrap('w_b',1024,2048,3,[(70/330,170/330),(200/330,300/330)],[('夜明け',.5,.74,.11,True,C),('鯉',.45,.36,.15,True,P),('水',.85,.7,.12,True,P),('MIMEI',.12,.36,.06,False,C)],tiles=(2,5),pink=(1.,.2,.2))
    wrap('w_c',1024,2048,4,[(80/380,330/380)],[('未明',.5,.55,.16,True,P),('金魚',.05,.5,.13,True,C)],tiles=(2,5),pink=(.75,.2,1.))
    ring('ring_pink',4096,96,1,(1.,.1,.4),['未明','MIMEI','鯉','夜明け前','04:12','金魚','水の都'])
    ring('ring_red',4096,96,2,(1.,.12,.08),['BEFORE DAWN','未明','鯉','MIMEI','水'])
    board('bb_koi',1024,576,11,'金魚',False,pink=(1,.15,.3)); board('bb_cyan',1024,576,12,'未明',False)
    board('bb_mag',576,1024,13,'夜明け',True,tint=(1.3,.5,1.2)); board('bb_amb',1024,384,14,'MIMEI',False,pink=(1,.1,.45))
    board('bb_vio',576,1024,15,'鯉',True,tint=(1.1,.6,1.4)); board('bb_wht',1024,576,16,None,False)
    board('bb_teal',576,1280,21,'未明',True,tint=(.6,1.2,1)); board('bb_red',448,1280,22,'金魚',True,pink=(1,.12,.2))
    board('bb_pink',384,1280,23,'夜明け前',True,tint=(1.4,.45,1.),pink=(1,.1,.45)); board('bb_blu',384,1280,24,'ホテル',True)
