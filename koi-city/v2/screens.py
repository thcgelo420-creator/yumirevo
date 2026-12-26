# Procedural screen/sign artwork (no generated imagery): colour streak media walls + real typography.
import numpy as np, random, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT='/home/ubuntu/city3d/gen'
SANS='/home/ubuntu/city3d/fonts/NotoSansJP.ttf'; SERIF='/home/ubuntu/city3d/fonts/NotoSerifJP.ttf'
def font(size,weight=900,serif=False):
    f=ImageFont.truetype(SERIF if serif else SANS,size)
    try: f.set_variation_by_axes([weight])
    except Exception: pass
    return f
PAL={'mag':(255,35,120),'pink':(255,90,170),'cyan':(20,225,215),'teal':(0,170,180),'red':(255,45,40),'vio':(130,60,255),'amb':(255,150,30),'wht':(235,245,255),'blu':(40,90,255)}
def smooth_noise(n,rng,scale):
    k=max(2,int(n/scale)+2); pts=rng.random(k); x=np.linspace(0,k-1.001,n); i=x.astype(int); t=x-i; t=t*t*(3-2*t)
    return pts[i]*(1-t)+pts[i+1]*t
def streaks(w,h,seed,cols,density=0.8,dark=0.0):
    rng=np.random.default_rng(seed); img=np.zeros((h,w,3),np.float32)
    x=0
    while x<w:
        bw=int(rng.choice([2,3,4,6,8,12,18,28,40],p=[.16,.16,.16,.14,.12,.1,.08,.05,.03])*w/512)+1
        if rng.random()<density:
            c=np.array(PAL[rng.choice(cols)],np.float32)/255.
            env=smooth_noise(h,rng,rng.choice([60,150,400])*h/2048)
            env=np.clip((env-rng.uniform(.15,.5))*rng.uniform(1.5,4),0,1)
            # streak tails: bright head, long fade
            fine=smooth_noise(h,rng,8*h/2048)*.35+.65
            v=(env*fine)[:,None]
            img[:,x:x+bw]+=v[:, :, None]*c[None,None,:]*rng.uniform(.5,1.)
        x+=bw+int(rng.integers(0,3)*w/512)
    # horizontal glitch bands
    for _ in range(int(14*h/2048)):
        y=int(rng.integers(0,h)); bh=int(rng.integers(2,26)*h/2048)+1; x0=int(rng.integers(0,w)); bw=int(rng.integers(w//8,w//1.5))
        sh=int(rng.integers(-w//10,w//10))
        seg=img[y:y+bh,x0:x0+bw].copy(); img[y:y+bh,x0:x0+bw]=np.roll(seg,sh,axis=1)*rng.uniform(.8,1.6)
    return img
def to_img(a): return Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8))
def text_block(txt,size,color,vertical=True,serif=False,weight=900,pad=.18,stroke=None):
    f=font(size,weight,serif); chars=list(txt)
    if vertical: W=int(size*(1+2*pad)); H=int(size*(len(chars)*1.08+2*pad))
    else: W=int(size*(len(chars)*1.04+2*pad)); H=int(size*(1.25+2*pad))
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    for i,ch in enumerate(chars):
        if vertical: xy=(W/2,size*pad+size*(i*1.08+.54))
        else: xy=(size*pad+size*(i*1.04+.52),H/2)
        if vertical and ch=='ー':
            g=Image.new('RGBA',(size*2,size*2),(0,0,0,0)); ImageDraw.Draw(g).text((size,size),ch,font=f,fill=color+(255,),anchor='mm')
            g=g.rotate(90).transpose(Image.FLIP_LEFT_RIGHT); im.alpha_composite(g,(int(xy[0]-size),int(xy[1]-size)))
        else: d.text(xy,ch,font=f,fill=color+(255,),anchor='mm')
    return im
def colour_masses(w,h,seed,n=46):
    """large soft vertical colour bodies (the 'poured paint' look of a giant media wall), dripping downward"""
    rng=np.random.default_rng(seed); img=np.zeros((h,w,3),np.float32)
    yy=np.arange(h,dtype=np.float32)[:,None]; xx=np.arange(w,dtype=np.float32)[None,:]
    cols=['mag','mag','red','red','pink','cyan','teal','vio','mag','amb','blu']
    for _ in range(n):
        c=np.array(PAL[rng.choice(cols)],np.float32)/255.
        cx=rng.uniform(0,w); cy=rng.uniform(.05*h,h); sx=rng.uniform(.03,.16)*w; up=rng.uniform(.03,.14)*h; dn=rng.uniform(.01,.05)*h
        gx=np.exp(-((xx-cx)/sx)**4)                                  # flat-topped column
        gy=np.where(yy<cy,np.exp(-(np.abs(cy-yy)/up)**1.5),np.exp(-((yy-cy)/dn)**2))   # long fade upward, sharp bottom edge
        img+=(gy*gx)[:,:,None]*c*rng.uniform(.35,.9)
    # vertical drip modulation so masses break into strands
    strand=np.stack([smooth_noise(w,rng,rng.choice([3,6,14])*w/1024) for _ in range(3)]).mean(0)
    img*=(.45+.9*strand)[None,:,None]
    return img
def hero_media(w=1024,h=6144,seed=7):
    a=colour_masses(w,h,seed)*.9
    a+=streaks(w,h,seed,['mag','mag','pink','cyan','teal','red','vio','wht','amb'],density=.62)*.75
    a*=np.linspace(.8,1.05,h)[:,None,None]
    im=to_img(a).convert('RGBA')
    def glyph(txt,y,size,col,x,vertical=True,frame=None,bg=None):
        t=text_block(txt,size,col,vertical,pad=.14); W,H=t.size
        p=Image.new('RGBA',(W,H),(bg+(225,)) if bg else (0,0,0,0))
        if frame:
            d=ImageDraw.Draw(p); lw=max(6,size//18)
            d.rectangle([lw//2,lw//2,W-lw//2-1,H-lw//2-1],outline=frame+(255,),width=lw)
        p.alpha_composite(t); im.alpha_composite(p,(int(x),int(y)))
    # big framed glyph blocks (outlined like the ad frames on real media facades)
    glyph('未明',h*.50,330,PAL['cyan'],w*.50,frame=PAL['cyan'],bg=(4,26,30))
    glyph('鯉',h*.36,400,PAL['wht'],w*.07,bg=(200,16,60))
    glyph('金魚',h*.66,260,PAL['wht'],w*.10,frame=PAL['wht'])
    glyph('夜明け前',h*.22,170,PAL['amb'],w*.66,bg=(20,10,4))
    glyph('MIMEI',h*.815,150,PAL['wht'],w*.16,vertical=False,frame=PAL['cyan'],bg=(4,40,46))
    glyph('未明',h*.08,260,PAL['pink'],w*.22)
    a=np.asarray(im.convert('RGB')).astype(np.float32)/255.
    a[::96,:]*=.6; a[:,::128]*=.65
    to_img(a).save(f'{OUT}/hero_media.png')
def ticker(w=4096,h=128):
    im=Image.new('RGB',(w,h),(3,3,4)); x=20; i=0
    items=[('未明',PAL['amb']),('MIMEI',PAL['wht']),('夜明け前',PAL['amb']),('鯉',PAL['red']),('次は 未明',PAL['cyan']),('BEFORE DAWN',PAL['amb']),('金魚',PAL['red']),('04:12',PAL['wht'])]
    while x<w-200:
        t,c=items[i%len(items)]; i+=1
        b=text_block(t,84,c,vertical=False,pad=.1,weight=700); 
        if x+b.size[0]>w: break
        im.paste(b,(x,(h-b.size[1])//2),b); x+=b.size[0]+90
    a=np.asarray(im).astype(np.float32)/255.; a[::4,:]*=.35; a[:,::4]*=.35      # LED dot matrix
    to_img(a*1.3).save(f'{OUT}/ticker.png')
def side_strip(w=256,h=4096,seed=3):
    a=streaks(w,h,seed,['cyan','teal','wht','blu','vio'],density=.6)
    to_img(a).save(f'{OUT}/hero_side.png')
def billboard(name,w,h,seed,cols,txt=None,tcol='wht',vertical=False,tsize=None,bgmix=.5):
    rng=np.random.default_rng(seed)
    yy,xx=np.mgrid[0:h,0:w].astype(np.float32); yy/=h; xx/=w
    c1=np.array(PAL[cols[0]],np.float32)/255; c2=np.array(PAL[cols[1]],np.float32)/255
    ang=rng.uniform(0,6.28); g=np.clip((xx-.5)*np.cos(ang)+(yy-.5)*np.sin(ang)+.5,0,1)[:,:,None]
    a=c1*(1-g)+c2*g
    a=a*(1-bgmix)+np.transpose(streaks(h,w,seed+1,cols,density=.8),(1,0,2))*bgmix if not vertical else a*(1-bgmix)+streaks(w,h,seed+1,cols,density=.8)*bgmix
    im=to_img(a*.9).convert('RGBA')
    if txt:
        s=tsize or int((h*.6) if not vertical else (w*.62))
        t=text_block(txt,s,PAL[tcol],vertical)
        if t.size[0]>w*.94 or t.size[1]>h*.94:
            k=min(w*.94/t.size[0],h*.94/t.size[1]); t=t.resize((int(t.size[0]*k),int(t.size[1]*k)),Image.LANCZOS)
        im.alpha_composite(t,((w-t.size[0])//2,(h-t.size[1])//2))
    im.convert('RGB').save(f'{OUT}/{name}.png')
def lightbox(name,txt,bg,fg,w=256,h=1024,vertical=True,serif=False):
    im=Image.new('RGBA',(w,h),bg+(255,))
    s=int(min(w*.74,h/(len(txt)*1.12+.4))) if vertical else int(min(h*.7,w/(len(txt)*1.08+.4)))
    t=text_block(txt,s,fg,vertical,serif)
    im.alpha_composite(t,((w-t.size[0])//2,(h-t.size[1])//2))
    # frame line + uneven tube falloff so it reads as a lit box, not a flat sticker
    d=ImageDraw.Draw(im); d.rectangle([6,6,w-7,h-7],outline=fg+(255,),width=max(2,w//90))
    a=np.asarray(im.convert('RGB')).astype(np.float32)/255.
    yy,xx=np.mgrid[0:h,0:w].astype(np.float32)
    fall=.72+.28*np.cos((yy/h-.5)*3.0)*np.cos((xx/w-.5)*2.2)
    to_img(a*fall[:,:,None]).save(f'{OUT}/{name}.png')
if __name__=='__main__':
    hero_media(); side_strip()
    billboard('bb_koi',1024,576,11,['red','amb'],'金魚','wht')
    billboard('bb_cyan',1024,576,12,['teal','blu'],'未明','wht')
    billboard('bb_mag',576,1024,13,['mag','vio'],'夜明け',vertical=True)
    billboard('bb_amb',1024,384,14,['amb','red'],'MIMEI')
    billboard('bb_vio',576,1024,15,['vio','cyan'],'鯉',vertical=True)
    billboard('bb_wht',1024,576,16,['wht','cyan'],None,bgmix=.75)
    ticker()
    billboard('bb_teal',576,1280,21,['cyan','teal'],'未明',vertical=True)
    billboard('bb_red',448,1280,22,['red','mag'],'金魚',vertical=True)
    billboard('bb_pink',384,1280,23,['mag','pink'],'夜明け前',vertical=True)
    billboard('bb_blu',384,1280,24,['blu','cyan'],'ホテル',vertical=True)
    L=[('lb_kissa','喫茶',(250,240,210),(190,30,30)),('lb_shoten','書店',(20,60,160),(240,245,255)),('lb_yakkyoku','薬局',(20,150,90),(240,255,245)),
       ('lb_ramen','ラーメン',(210,30,30),(255,235,180)),('lb_hotel','ホテル',(170,30,120),(255,220,240)),('lb_sakaba','酒場',(250,200,60),(60,20,10)),
       ('lb_mimei','未明',(10,20,30),(40,230,220)),('lb_koi','鯉',(200,30,40),(255,240,230)),('lb_denki','電気',(240,240,235),(20,40,150)),('lb_yu','湯',(30,60,150),(255,255,255))]
    for n,t,bg,fg in L: lightbox(n,t,bg,fg)
    print(sorted(os.listdir(OUT)))
