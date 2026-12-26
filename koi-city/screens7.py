# V7 artwork. After the second example board and the sixth interview: pink lives only on the centre; the sides are cold (teal, blue, white light).
#   lb_w_*        plain white sign boxes (the user's pick 21): white acrylic lit from inside, black lettering, years of dirt
#   pl_w_*        the same as wide boxes flat on a wall
#   ab7_*         the few big screens: abstract colour with no subject (pick 13), cold
#   holo_jelly_*  jellyfish drawn in light (pick 16), RGBA
#   ws_c7, ring_c7  the round side tower's band of water and its ring, turned cold
# Run with the python that has numpy + scipy + pillow:  python screens7.py  -> gen/*.png
import numpy as np, math
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi
from screens import OUT, to_img
from screens6 import fit
from screens6c import wear
INK=(10,11,14); FACE=(238,242,244)
def tubes(a,vertical=True):
    """the fluorescent tubes behind the acrylic: two brighter bands"""
    n=a.shape[1 if vertical else 0]; x=np.arange(n,dtype=np.float32); m=.84+.16*(np.exp(-((x-n*.3)/(n*.13))**2)+np.exp(-((x-n*.7)/(n*.13))**2))
    return a*(m[None,:,None] if vertical else m[:,None,None])
def wbox(name,cells,seed=0,dead=(),dim=(),w=256,tint=(1.,1.,1.)):
    """a tall white sign box, one glyph to a cell"""
    g=np.random.default_rng(seed); n=len(cells); pad=int(w*.13); ch=w-2*pad; h=pad*2+n*ch; im=Image.new('RGB',(w,h),FACE); d=ImageDraw.Draw(im)
    for i,k in enumerate(cells): fit(d,k,(pad+8,pad+i*ch+int(ch*.07),w-pad-8,pad+(i+1)*ch-int(ch*.07)),('lat' if k.isascii() else 'jp'),INK)
    d.rectangle((pad*.4,pad*.4,w-pad*.4,h-pad*.4),outline=INK,width=max(3,w//64))
    a=tubes(np.asarray(im,np.float32)/255.)*np.array(tint,np.float32); wear(to_img(a),g,pad,ch,dead,dim).save(f'{OUT}/{name}.png')
def wplate(name,txt,sub=None,w=1024,h=288,seed=0,tint=(1.,1.,1.)):
    """a wide white sign box: the name, and a smaller word in Latin letters beside it"""
    g=np.random.default_rng(seed); im=Image.new('RGB',(w,h),FACE); d=ImageDraw.Draw(im); p=int(h*.1)
    if sub: fit(d,txt,(p*2,p,int(w*.64),h-p),('lat' if txt.isascii() else 'jp'),INK); d.line([(int(w*.67),p*2),(int(w*.67),h-p*2)],fill=INK,width=max(3,h//56)); fit(d,sub,(int(w*.7),int(h*.28),w-p*2,int(h*.72)),'lat',INK)
    else: fit(d,txt,(p*2,p,w-p*2,h-p),('lat' if txt.isascii() else 'jp'),INK)
    d.rectangle((p*.5,p*.5,w-p*.5,h-p*.5),outline=INK,width=max(3,h//56))
    a=tubes(np.asarray(im,np.float32)/255.,False)*np.array(tint,np.float32); wear(to_img(a),g,0,h).save(f'{OUT}/{name}.png')
def noise(g,h,w,s):
    n=ndi.gaussian_filter(g.random((h,w)),s,mode='wrap'); return (n-n.min())/(n.max()-n.min())
def abstract(name,seed,pal,w=384,h=576):
    """colour with no subject: slow bands folded by noise, islands of white light, one dark body. The page makes every screen ripple, so it moves."""
    g=np.random.default_rng(seed); y,x=np.mgrid[0:h,0:w].astype(np.float32); n1=noise(g,h,w,w*.16); n2=noise(g,h,w,w*.07); n3=noise(g,h,w,w*.03)
    band=((n1*2.2+n2*.7+x/w*.5+y/h*.8)*1.25)%1.; t=np.where(band<.5,band*2,(1-band)*2); t=np.clip((t-.08)/.84,0,1); t=t*t*(3-2*t); t=np.floor(t*6)/6*.6+t*.4
    P=np.array(pal,np.float32); idx=t*(len(P)-1); i0=np.clip(idx.astype(int),0,len(P)-2); fr=(idx-i0)[...,None]; c=P[i0]*(1-fr)+P[i0+1]*fr
    isl=np.clip((n2-.8)/.08,0,1)[...,None]; c=c*(1-isl)+np.array([.9,1.,1.],np.float32)*isl; dk=np.clip((n3*.5+n1*.5-.56)/.1,0,1)[...,None]; c*=1-.92*dk
    to_img(c).save(f'{OUT}/{name}.png')
def jelly(name,seed,col=(.25,.8,1.),w=512,h=1024):
    """a jellyfish drawn in lines of light: the bell with its ribs, a scalloped rim, tentacles and frilled arms trailing under it"""
    g=np.random.default_rng(seed); S=2; W,H=w*S,h*S; core=Image.new('L',(W,H),0); d=ImageDraw.Draw(core); cx=W*.5; R=W*.34; cy=H*.25; ry=R*.84; lw=7*S
    arc=lambda rx,a0,a1,n=72:[(cx+rx*math.cos(a),cy+ry*math.sin(a)) for a in np.linspace(a0,a1,n)]
    d.line(arc(R,math.pi,2*math.pi),fill=255,width=lw+2,joint='curve')
    for k in (.34,.63,.87): d.line(arc(R*k,math.pi,2*math.pi),fill=160,width=lw-2,joint='curve')
    for q,br in ((.42,140),(.74,110)): yy=cy-ry*q; rx=R*math.sqrt(1-q*q); d.line([(cx+rx*math.cos(a),yy+rx*.16*math.sin(a)) for a in np.linspace(0,math.pi,48)],fill=br,width=lw-2,joint='curve')
    n=9
    for i in range(n): x0=cx-R+2*R*i/n; x1=x0+2*R/n; d.line([(x0+(x1-x0)*t,cy+R*.1*math.sin(math.pi*t)) for t in np.linspace(0,1,14)],fill=255,width=lw,joint='curve')
    def trail(f,L,b0,b1,width,m=110):
        p=[f(t) for t in np.linspace(0,1,m)]
        for j in range(m-1): d.line([p[j],p[j+1]],fill=int(b0+(b1-b0)*j/m),width=width)
    for i in range(n+1):
        x0=cx-R+2*R*i/n; L=H*g.uniform(.3,.66); ph=g.uniform(0,6.28); fq=g.uniform(5,9); amp=W*g.uniform(.012,.034); dr=g.uniform(-.07,.07)*W
        trail(lambda t,x0=x0,L=L,ph=ph,fq=fq,amp=amp,dr=dr:(x0+(cx-x0)*.22*min(1,t*2)+dr*t+amp*(.3+t*1.6)*math.sin(ph+fq*t),cy+t*L),L,235,45,lw-2)
    for k in (-.24,.02,.26):
        L=H*g.uniform(.3,.46); ph=g.uniform(0,6.28)
        for sg in (-1,1): trail(lambda t,k=k,L=L,ph=ph,sg=sg:(cx+R*k+W*.022*math.sin(ph+t*9)+sg*W*.02*(1+.6*math.sin(t*44+ph))*(1-t*.5),cy+ry*.06+t*L),L,215,50,lw-1,150)
    for _ in range(28): px=g.uniform(.06,.94)*W; py=g.uniform(.03,.92)*H; r=g.uniform(1.5,3.6)*S; d.ellipse((px-r,py-r,px+r,py+r),fill=int(g.uniform(80,220)))
    core=core.resize((w,h),Image.LANCZOS); c=np.asarray(core,np.float32)/255.; gl=np.asarray(core.filter(ImageFilter.GaussianBlur(w*.016)),np.float32)/255.; wd=np.asarray(core.filter(ImageFilter.GaussianBlur(w*.055)),np.float32)/255.
    yy,xx=np.mgrid[0:h,0:w].astype(np.float32); body=((((xx-w/2)/(w*.34))**2+((yy-h*.25)/(w*.34*.84))**2<1)&(yy<h*.25)).astype(np.float32)*.24
    a=np.clip(c*1.3+gl*1.2+wd*1.1+body,0,1)*(.84+.16*np.sin(yy*math.pi/2.)); k=np.clip(c*.8,0,1)[...,None]; rgb=np.array(col,np.float32)*(1-k)+np.array([.8,1.,1.],np.float32)*k
    Image.fromarray((np.dstack([rgb,a])*255).astype(np.uint8),'RGBA').save(f'{OUT}/{name}.png')
def cold(src,dst):
    """a picture made for the centre, turned cold: its pinks, reds and violets become cyan and azure, its blues stay"""
    hsv=np.asarray(Image.open(f'{OUT}/{src}.png').convert('RGB').convert('HSV'),np.float32)/255.; H,S,V=hsv[...,0],hsv[...,1],hsv[...,2]; warm=(H>.7)|(H<.1)
    H2=np.where(H>.7,.52+(H-.7)*.3,np.where(H<.1,.5,H)); S2=S*np.where(warm,.82,1.)
    Image.fromarray((np.dstack([H2,S2,V])*255).astype(np.uint8),'HSV').convert('RGB').save(f'{OUT}/{dst}.png')
BOXES=[ # name cells dead dim tint
  ('lb_w_sakaba','酒場',(),(),(1,1,1)),('lb_w_bar','BAR',(),(),(.94,.98,1)),('lb_w_dennou','電脳',(),(),(1,1,1)),('lb_w_men','麺',(),(),(.96,1,1)),('lb_w_ryokan','旅館',(),(1,),(1,1,1)),
  ('lb_w_kohi','珈琲',(),(),(.94,.98,1)),('lb_w_yakkyoku','薬局',(),(),(1,1,1)),('lb_w_hotel','HOTEL',(2,),(),(.96,1,1)),('lb_w_ryu','龍',(),(),(1,1,1)),('lb_w_shichi','質',(),(),(.94,.98,1)),
  ('lb_w_yu','湯',(),(),(1,1,1)),('lb_w_fuyajo','不夜城',(),(0,),(1,1,1))]
PLATES=[('pl_w_shokudo','大衆食堂','DINER'),('pl_w_sakaba','酒場','BAR'),('pl_w_denki','電脳商会',None)]
if __name__=='__main__':
    for i,(n,c,dead,dim,tint) in enumerate(BOXES): wbox(n,c,seed=40+i,dead=dead,dim=dim,tint=tint)
    for i,(n,t,s) in enumerate(PLATES): wplate(n,t,s,seed=70+i)
    abstract('ab7_a',3,[(0,.01,.05),(0,.04,.3),(0,.16,.8),(0,.4,1),(0,.75,1),(.5,1,1)]); abstract('ab7_b',8,[(0,.02,.04),(0,.14,.2),(0,.4,.46),(0,.7,.7),(.05,.95,.85),(.6,1,.95)]); abstract('ab7_c',5,[(.01,.01,.07),(.02,.06,.4),(.04,.18,.9),(.1,.4,1),(.3,.65,1),(.8,.95,1)])
    jelly('holo_jelly_a',1,(.1,.75,1.)); jelly('holo_jelly_b',2,(.05,1.,.8)); jelly('holo_jelly_c',3,(.3,.6,1.))
    cold('ws_b','ws_c7'); cold('ring_s5','ring_c7'); print('done')
