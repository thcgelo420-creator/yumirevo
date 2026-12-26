# V6b artwork: the cyberpunk layer of the side buildings. Few and big, not the shop-sign clutter of V3; mostly Latin, a little kanji as on the centre.
#   lb_v6_*  sign boxes (lit from inside; the page lets a few flicker)      ad_*  advert screens (LED; the page makes them ripple like every screen here)
#   holo_*   holograms (RGBA)                                               dc_*  paint on concrete (RGBA)
# Never the site's name and never a clock. Run: python screens6.py  -> gen/*.png
import numpy as np, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from screens import OUT, SANS, SERIF, to_img
IMPACT='/System/Library/Fonts/Supplemental/Impact.ttf'; DIN='/System/Library/Fonts/Supplemental/DIN Condensed Bold.ttf'
def F(size,kind='lat'):
    """lat: a heavy condensed face (Impact, or Noto Black where there is none). jp / serif: the repo's Noto fonts at their heaviest"""
    p={'lat':IMPACT,'din':DIN}.get(kind)
    if p and os.path.exists(p): return ImageFont.truetype(p,size)
    f=ImageFont.truetype(SERIF if kind=='serif' else SANS,size)
    try: f.set_variation_by_axes([900])
    except Exception: pass
    return f
def glow(im,layer,rad,k=1.):
    """add a layer of light and its halo to an RGB picture"""
    a=np.asarray(im,np.float32)/255.; l=np.asarray(layer.convert('RGB'),np.float32)/255.; h=np.asarray(layer.convert('RGB').filter(ImageFilter.GaussianBlur(rad)),np.float32)/255.
    return to_img(a+l+h*k)
def fit(d,txt,box,kind,fill,stroke=0):
    """draw txt as large as fits the box (x0,y0,x1,y1), centred"""
    x0,y0,x1,y1=box; s=int((y1-y0)*1.3)
    while s>6:
        f=F(s,kind); b=d.textbbox((0,0),txt,font=f,stroke_width=stroke)
        if b[2]-b[0]<=x1-x0 and b[3]-b[1]<=y1-y0: break
        s=int(s*.94)
    d.text(((x0+x1)/2-(b[0]+b[2])/2,(y0+y1)/2-(b[1]+b[3])/2),txt,font=f,fill=fill,stroke_width=stroke,stroke_fill=fill)
def vsign(name,txt,bg,fg,kind='lat',w=256,cell=1.0,frame=True,rim=None):
    """a tall sign box, one glyph to a cell"""
    n=len(txt); pad=int(w*.13); ch=int((w-2*pad)*cell); h=pad*2+n*ch; im=Image.new('RGB',(w,h),bg); L=Image.new('RGB',(w,h),(0,0,0)); d=ImageDraw.Draw(L)
    for i,c in enumerate(txt): fit(d,c,(pad+6,pad+i*ch+int(ch*.06),w-pad-6,pad+(i+1)*ch-int(ch*.06)),kind,fg)
    if frame: d.rounded_rectangle((pad*.38,pad*.38,w-pad*.38,h-pad*.38),radius=pad*.5,outline=rim or fg,width=max(3,w//56))
    glow(im,L,w*.05,.7).save(f'{OUT}/{name}.png')
def scan(a,k=.22,p=4):
    y=np.arange(a.shape[0],dtype=np.float32)[:,None,None]; return a*(1-k+k*np.sin(y*np.pi*2/p))
def ad_eye(name,w=512,h=768,seed=3):
    """a giant iris looking down the street"""
    g=np.random.default_rng(seed); y,x=np.mgrid[0:h,0:w].astype(np.float32); cx,cy,R=w/2,h*.40,w*.37; dx,dy=x-cx,y-cy; r=np.hypot(dx,dy)/R; th=np.arctan2(dy,dx); fib=np.zeros_like(r)
    for k,a in ((41,.45),(97,.33),(223,.22)): fib+=a*(.5+.5*np.sin(th*k+g.uniform(0,6.28)+r*g.uniform(3,9)))
    t=np.clip((r-.34)/.3,0,1)[...,None]; c=np.stack([1.-.2*fib,.25+.25*fib,.62+0*fib],-1)*(1-t)+np.stack([.03+.12*fib,.5+.5*fib,.72+.28*fib],-1)*t
    c*=(.3+.7*np.clip(1-np.abs(r-.6)/.5,0,1))[...,None]*np.clip((1-r)/.1,0,1)[...,None]**.6; c[r<.34]=0
    lid=(np.abs(dy)/R<1.02*(1-(dx/(R*1.32))**2)).astype(np.float32)[...,None]; out=np.where((r<1)[...,None],c,np.array([.035,.06,.11],np.float32))*lid
    out+=np.exp(-(((dx+R*.3)/(R*.16))**2+((dy+R*.34)/(R*.1))**2))[...,None]*np.array([.9,.97,1.])*lid          # the window in the eye
    im=to_img(scan(out)); L=Image.new('RGB',(w,h)); d=ImageDraw.Draw(L); fit(d,'OPTIK',(w*.14,h*.70,w*.86,h*.86),'lat',(120,240,255)); fit(d,'SEE  EVERYTHING',(w*.2,h*.88,w*.8,h*.93),'din',(255,70,150))
    glow(im,L,w*.03,.8).save(f'{OUT}/{name}.png')
def ad_sun(name,w=512,h=768):
    """a striped sun going down over a grid"""
    y,x=np.mgrid[0:h,0:w].astype(np.float32); hz=h*.66; v=np.clip(y/hz,0,1)[...,None]; out=np.array([.02,.0,.07],np.float32)*(1-v)+np.array([.5,.03,.36],np.float32)*v**2.2
    cx,cy,R=w/2,h*.43,w*.33; r=np.hypot(x-cx,y-cy); t=np.clip((y-(cy-R))/(2*R),0,1)[...,None]; sun=np.array([1.,.86,.2],np.float32)*(1-t)+np.array([1.,.1,.5],np.float32)*t
    cut=((y-cy)>0)&((((y-cy)/R*9)%1)<(.18+.5*(y-cy)/R)); out=np.where(((r<R)&~cut&(y<hz))[...,None],sun,out)
    f=y>hz; p=np.clip((y-hz)/(h-hz),1e-3,1); gx=np.abs((((x-cx)/p/(w*.11))%1)-.5)<.5*.07/np.sqrt(p); gy=np.abs(((1/p*1.6)%1)-.5)<.07
    out=np.where(f[...,None],np.array([.01,.0,.04],np.float32)+((gx|gy)[...,None]*np.array([.1,.85,1.],np.float32)*np.clip(p*1.6,.25,1)[...,None]),out)
    im=to_img(scan(out,.15)); L=Image.new('RGB',(w,h)); d=ImageDraw.Draw(L); fit(d,'NOVA',(w*.12,h*.03,w*.88,h*.17),'lat',(255,240,250)); glow(im,L,w*.03,.9).save(f'{OUT}/{name}.png')
def ad_koi(name,w=512,h=768):
    """the city's fish sells a drink"""
    y,x=np.mgrid[0:h,0:w].astype(np.float32); r=np.hypot(x-w*.5,y-h*.62); ring=(.5+.5*np.sin(r/w*46))**6; out=np.array([.01,.02,.1],np.float32)+ring[...,None]*np.array([.9,.08,.36],np.float32)*np.clip(1-r/(w*.9),0,1)[...,None]*.7
    im=to_img(scan(out,.12)); d=ImageDraw.Draw(im); cx=w//2; d.rounded_rectangle((cx-w*.17,h*.36,cx+w*.17,h*.86),radius=w*.05,fill=(232,238,246)); d.rectangle((cx-w*.17,h*.5,cx+w*.17,h*.69),fill=(235,30,60))
    d.rounded_rectangle((cx-w*.15,h*.345,cx+w*.15,h*.375),radius=6,fill=(150,160,175)); fit(d,'鯉',(cx-w*.13,h*.515,cx+w*.13,h*.675),'serif',(255,255,255))
    L=Image.new('RGB',(w,h)); d=ImageDraw.Draw(L); fit(d,'KOI',(w*.1,h*.04,w*.9,h*.3),'lat',(255,60,130)); fit(d,'ENERGY',(w*.24,h*.89,w*.76,h*.95),'din',(120,235,255)); glow(im,L,w*.035,.9).save(f'{OUT}/{name}.png')
def ad_bars(name,w=512,h=384,seed=5):
    """a screen that lost its feed: colour bars torn sideways"""
    g=np.random.default_rng(seed); cols=np.array([(.75,.75,.75),(.75,.75,0),(0,.75,.75),(0,.75,0),(.75,0,.75),(.75,0,0),(0,0,.75)],np.float32); x=np.arange(w); a=np.broadcast_to(cols[(x*7//w)][None],(h,w,3)).copy()
    a[int(h*.72):]=np.broadcast_to(cols[::-1][(x*7//w)][None]*.25,(h-int(h*.72),w,3))
    for _ in range(26): yy=int(g.integers(0,h)); bh=int(g.integers(2,18)); a[yy:yy+bh]=np.roll(a[yy:yy+bh],int(g.integers(-w//5,w//5)),axis=1)*g.uniform(.5,1.5)
    im=to_img(scan(a,.25,3)); d=ImageDraw.Draw(im); d.rectangle((w*.2,h*.36,w*.8,h*.6),fill=(8,8,12)); fit(d,'NO SIGNAL',(w*.24,h*.4,w*.76,h*.56),'din',(240,240,240)); im.save(f'{OUT}/{name}.png')
def ad_cross(name,w=384,h=384):
    """the green cross of a chemist"""
    L=Image.new('RGB',(w,h)); d=ImageDraw.Draw(L); c=w/2
    for k,(q,wd) in enumerate(((.34,10),(.24,7),(.14,5))):
        a=w*q; b=a*.36; P=[(c-b,c-a),(c+b,c-a),(c+b,c-b),(c+a,c-b),(c+a,c+b),(c+b,c+b),(c+b,c+a),(c-b,c+a),(c-b,c+b),(c-a,c+b),(c-a,c-b),(c-b,c-b)]; d.line(P+P[:1],fill=(40,255,120) if k!=1 else (220,255,235),width=wd,joint='curve')
    glow(Image.new('RGB',(w,h),(0,6,3)),L,w*.03,1.1).save(f'{OUT}/{name}.png')
def ad_corp(name,w=512,h=768):
    """the owner's mark: quiet, white and cold"""
    y,x=np.mgrid[0:h,0:w].astype(np.float32); hx=(np.abs(((x/22)%1)-.5)<.04)|(np.abs((((y+((x//22)%2)*11)/22)%1)-.5)<.04); out=np.array([.004,.008,.016],np.float32)+hx[...,None]*np.array([.02,.05,.07],np.float32)
    L=Image.new('RGB',(w,h)); d=ImageDraw.Draw(L); cx,cy,s=w/2,h*.36,w*.2
    for k in range(3): yy=cy+(k-1)*s*.62; d.line([(cx-s,yy+s*.34),(cx,yy-s*.34),(cx+s,yy+s*.34)],fill=(225,245,255),width=int(s*.2),joint='curve')
    fit(d,'O R B I T A L',(w*.1,h*.62,w*.9,h*.7),'din',(225,245,255)); fit(d,'HABITAT  SYSTEMS',(w*.22,h*.72,w*.78,h*.76),'din',(70,200,255)); glow(to_img(out),L,w*.025,.8).save(f'{OUT}/{name}.png')
def ad_type(name,txt,c0,c1,w=384,h=1024,kind='serif'):
    """big glyphs running down a tall screen, one colour melting into another, over a field of dots"""
    y,x=np.mgrid[0:h,0:w].astype(np.float32); dots=(np.hypot((x%16)-8,(y%16)-8)<(1.5+4.5*y/h)); bg=np.array([.02,.01,.06],np.float32)+dots[...,None]*np.array(c1,np.float32)*.16
    M=Image.new('L',(w,h)); d=ImageDraw.Draw(M); n=len(txt); ch=h*.9/n
    for i,c in enumerate(txt): fit(d,c,(w*.1,h*.05+i*ch+ch*.05,w*.9,h*.05+(i+1)*ch-ch*.05),kind,255)
    m=np.asarray(M,np.float32)[...,None]/255.; t=(y/h)[...,None]; col=np.array(c0,np.float32)*(1-t)+np.array(c1,np.float32)*t
    hal=np.asarray(M.filter(ImageFilter.GaussianBlur(w*.05)),np.float32)[...,None]/255.; to_img(scan(bg+col*m+col*hal*.6,.14)).save(f'{OUT}/{name}.png')
def holo_moon(name,n=512):
    """a moon made of points of light, hung over the roofs. The points are big enough to stay points from 250 m away, and dense enough that the disc holds its own against the sky
       (a layer's colour is stored at display range, so a hologram can only be as bright as it is opaque)"""
    y,x=np.mgrid[0:n,0:n].astype(np.float32); c=n/2; r=np.hypot(x-c,y-c)/(n*.44); p=22; dot=np.hypot((x%p)-p/2,(y%p)-p/2)<(p*.43*(1-.3*r)); sh=np.clip(1.15-.55*np.hypot(x-c*.72,y-c*.7)/(n*.44),.3,1.15)
    a=(dot&(r<1)).astype(np.float32)*np.clip(sh,0,1)+np.clip(1-r,0,1)*.22*(r<1); rim=np.exp(-((r-1)/.02)**2); a=np.clip(a+rim,0,1)
    rgb=np.stack([.55+.4*sh,.92+0*sh,1.+0*sh],-1); Image.fromarray((np.dstack([np.clip(rgb,0,1),a])*255).astype(np.uint8),'RGBA').save(f'{OUT}/{name}.png')
def holo_type(name,txt,col,w=256,h=1024,kind='serif'):
    """glyphs of light standing in the air: outlines and scan lines, nothing behind them"""
    M=Image.new('L',(w,h)); d=ImageDraw.Draw(M); n=len(txt); ch=h*.94/n
    for i,c in enumerate(txt): fit(d,c,(w*.08,h*.03+i*ch+ch*.04,w*.92,h*.03+(i+1)*ch-ch*.04),kind,255)
    m=np.asarray(M,np.float32)/255.; ed=np.asarray(M.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(1.2)),np.float32)/255.; y=np.arange(h,dtype=np.float32)[:,None]
    a=np.clip(m*(.3+.25*np.sin(y*np.pi*2/5))+ed*2.2+np.asarray(M.filter(ImageFilter.GaussianBlur(w*.06)),np.float32)/255.*.25,0,1)
    rgb=np.broadcast_to(np.array(col,np.float32),(h,w,3))*(.7+.3*ed[...,None]*2); Image.fromarray((np.dstack([np.clip(rgb,0,1),a])*255).astype(np.uint8),'RGBA').save(f'{OUT}/{name}.png')
def decal(name,txt,w=512,h=512,seed=1,col=(.82,.84,.86)):
    """a block number painted on concrete long ago: stencil type, worn"""
    g=np.random.default_rng(seed); M=Image.new('L',(w,h)); d=ImageDraw.Draw(M); fit(d,txt,(w*.04,h*.04,w*.96,h*.96),'lat',255)
    nz=np.asarray(Image.fromarray((g.random((h//6,w//6))*255).astype(np.uint8)).resize((w,h),Image.BICUBIC),np.float32)/255.; fine=g.random((h,w)).astype(np.float32)
    a=np.asarray(M,np.float32)/255.*np.clip((nz-.22)*3.2,0,1)*(.7+.3*fine); cut=((np.arange(w)[None,:]%(w//7))<w//90); a=a*(1-cut)        # stencil bridges
    Image.fromarray((np.dstack([np.broadcast_to(np.array(col,np.float32),(h,w,3)),a])*255).astype(np.uint8),'RGBA').save(f'{OUT}/{name}.png')
P=dict(pink=(255,50,140),cyan=(40,230,255),red=(255,40,45),amber=(255,170,30),green=(60,255,130),white=(235,245,255),vio=(150,80,255),gold=(255,205,70))
SIGNS=[ # name text background glyphs kind
  ('lb_v6_hotel','HOTEL',(10,0,8),P['pink'],'lat'),('lb_v6_data','DATA',(0,6,12),P['cyan'],'lat'),('lb_v6_bar','BAR',(12,0,0),P['red'],'lat'),('lb_v6_arcade','ARCADE',(22,4,44),P['amber'],'lat'),
  ('lb_v6_synth','SYNTH',(0,8,3),P['green'],'lat'),('lb_v6_orbital','ORBITAL',(2,4,8),P['white'],'lat'),('lb_v6_noodle','NOODLE',(120,8,14),P['white'],'lat'),('lb_v6_volt','VOLT',(6,6,2),P['amber'],'lat'),('lb_v6_open','OPEN',(4,0,12),P['vio'],'lat'),
  ('lb_v6_dennou','電脳',(0,5,16),P['cyan'],'jp'),('lb_v6_ryu','龍',(110,6,10),P['gold'],'serif'),('lb_v6_fuyajo','不夜城',(8,0,10),P['pink'],'serif'),('lb_v6_sake','酒',(6,14,60),P['white'],'serif')]
if __name__=='__main__':
    for n,t,bg,fg,k in SIGNS: vsign(n,t,bg,fg,k)
    ad_eye('ad_eye'); ad_sun('ad_sun'); ad_koi('ad_koi'); ad_bars('ad_bars'); ad_cross('ad_cross'); ad_corp('ad_corp'); ad_type('ad_fuyajo','不夜城',(1.,.12,.5),(.1,.85,1.)); ad_type('ad_neo','NEO',(.1,.9,1.),(1.,.15,.55),kind='lat')
    holo_moon('holo_moon'); holo_type('holo_yoru','電脳都市',(.35,.95,1.)); holo_type('holo_koi','KOI',(1.,.3,.6),kind='lat',h=768)
    decal('dc_07','07',seed=1); decal('dc_k12','K-12',w=768,h=384,seed=2); decal('dc_31','31',seed=3)
    print('done')
