# V6 background: quiet shapes in fog. The user's picks: one dark body with scattered points of light (Blade Runner 2049), towers in depth steps each paler than the one
# in front ("Morning Coffee"), giant spires that vanish upward with two or three tiny lights ("SCI-FI CITY"). Replaces the square office towers and flat screens.
import bpy, math, random
from lib import *
def giant(name,x,y,w,d,H,r,c,K,rz=0.,lights=10,line=None,style='mass'):
    """a megastructure: tiers that narrow and drift as they rise, slabs and shafts clinging to their sides; almost no light.
       style 'spire': many tiers, a long taper and a needle; 'mass': few broad tiers and a broken flat top"""
    mb=MB(name); body=K['body']; sp=style=='spire'; n=r.randint(9,14) if sp else r.randint(4,7); hs=[r.uniform(.6,1.5) for _ in range(n)]; tot=sum(hs); z=0.; ww,dd,ox,oy=w,d,0.,0.; lit=[]
    for i,h in enumerate(hs):
        hh=H*h/tot; mb.box(ox-ww/2,ox+ww/2,oy-dd/2,oy+dd/2,z,z+hh,body,60)
        for _ in range(r.randint(1,3)):                                   # slabs and shafts standing off the tier
            sw=ww*r.uniform(.12,.4); sd=dd*r.uniform(.12,.4); sx=ox+r.choice([-1,1])*(ww/2+sw*r.uniform(-.2,.4)); sy=oy+r.uniform(-dd/2,dd/2)
            if r.random()<.5: sx,sy=ox+r.uniform(-ww/2,ww/2),oy+r.choice([-1,1])*(dd/2+sd*r.uniform(-.2,.4))
            mb.box(sx-sw/2,sx+sw/2,sy-sd/2,sy+sd/2,z-hh*r.uniform(0,.5),z+hh*r.uniform(.4,1.15),body,60)
        if i and r.random()<.6: mb.box(ox-ww/2-2,ox+ww/2+2,oy-dd/2-2,oy+dd/2+2,z-1.5,z+1.5,body,60)      # a ledge where two tiers meet
        lit.append((ox,oy,ww,dd,z,hh)); z+=hh; f=r.uniform(.8,.93) if sp else r.uniform(.72,.95); ox+=r.uniform(-.1,.1)*ww; oy+=r.uniform(-.1,.1)*dd; ww*=f; dd*=f
    if sp:
        nh=H*r.uniform(.1,.2); mb.box(ox-2.2,ox+2.2,oy-2.2,oy+2.2,z,z+nh*.6,body,10); mb.box(ox-1.,ox+1.,oy-1.,oy+1.,z+nh*.6,z+nh,body,10); mb.box(ox-1.6,ox+1.6,oy-1.6,oy+1.6,z+nh,z+nh+3.,K['red'],1)
    else:
        for _ in range(r.randint(2,4)):
            bw=ww*r.uniform(.15,.4); bd=dd*r.uniform(.15,.4); bx=ox+r.uniform(-ww/3,ww/3); by=oy+r.uniform(-dd/3,dd/3); mb.box(bx-bw/2,bx+bw/2,by-bd/2,by+bd/2,z,z+r.uniform(8,40),body,60)
    for _ in range(lights*3):                                             # a few windows left on, in ones and short rows, on the fronts that look our way
        ox_,oy_,ww_,dd_,z0,hh=r.choice(lit[:max(2,len(lit)-2)]); m=r.choice(K['win']); zz=z0+r.uniform(.05,.95)*hh; k=r.choice([1,1,1,1,2,2,3])
        if r.random()<.6:
            xs=ox_+r.uniform(-ww_/2,ww_/2-5*k)
            for j in range(k): mb.box(xs+j*5.,xs+j*5.+3.4,oy_-dd_/2-.4,oy_-dd_/2,zz,zz+2.4,m,1)
        else:
            sx=ox_+(ww_/2 if x<0 else -ww_/2); ys=oy_+r.uniform(-dd_/2,dd_/2-5*k); q=.4 if x<0 else -.4
            for j in range(k): mb.box(min(sx,sx+q),max(sx,sx+q),ys+j*5.,ys+j*5.+3.4,zz,zz+2.4,m,1)
    if line:                                                              # one thin line of light on a ledge
        ox_,oy_,ww_,dd_,z0,hh=lit[min(len(lit)-1,line[0])]; mb.box(ox_-ww_/2-.5,ox_+ww_/2+.5,oy_-dd_/2-.6,oy_-dd_/2-.2,z0+hh*.5,z0+hh*.5+1.4,K[line[1]],1)
    return mb.build((x,y,0),math.radians(rz),c)
def carpet(name,r,c,K,x0,x1,y0,y1,n,hmin,hmax,keep):
    """the low dark body of the city between the giants: many plain blocks, a light here and there"""
    mb=MB(name); body=K['body']
    for _ in range(n):
        x=r.uniform(x0,x1); y=r.uniform(y0,y1)
        if not keep(x,y): continue
        w=r.uniform(24,60); d=r.uniform(24,60); h=r.uniform(hmin,hmax); mb.box(x-w/2,x+w/2,y-d/2,y+d/2,0,h,body,60)
        if r.random()<.5: mb.box(x-w/4,x+w/4,y-d/4,y+d/4,h,h+r.uniform(6,30),body,60)
        for _ in range(r.randint(1,7)):
            xs=x+r.uniform(-w/2,w/2-3); zz=r.uniform(.3,.95)*h; mb.box(xs,xs+2.6,y-d/2-.4,y-d/2,zz,zz+1.8,r.choice(K['win']),1)
    return mb.build((0,0,0),0,c)
def build(arg,c):
    r=random.Random(int(arg('bseed','7'))); e=float(arg('bge','1')); K={}
    K['body']=pbr('Concrete036',wet=.3,color_mul=float(arg('bgc','.3')),name='bg6_body')
    K['win']=[emissive(f'bg6_win{i}',cc,st*e) for i,(cc,st) in enumerate([((1,.75,.45),14),((.6,.85,1),14),((.85,.93,1),16),((1,.3,.55),12),((.3,.9,.8),12)])]
    K['red']=emissive('beacon_red',(1,.05,.03),120); K['cyan']=emissive('bg6_cyan',(.25,.8,1),14*e); K['pink']=emissive('bg6_pink',(1,.2,.55),14*e)
    G=[ # name x y w d H rz lights line style     (kept clear of the four round towers and of the two koi rings)
      ('g_l1',-225,310,56,50,520,-12,9,None,'spire'),('g_l2',-350,450,120,90,600,8,8,(2,'cyan'),'mass'),('g_l3',-170,560,80,70,820,-5,6,None,'spire'),('g_l4',-470,640,140,110,700,12,5,None,'mass'),
      ('g_c1',-25,470,64,56,680,6,7,(4,'pink'),'spire'),('g_c2',70,620,130,100,820,-8,5,None,'mass'),('g_c3',-90,760,110,100,940,0,4,None,'spire'),
      ('g_r1',215,310,60,52,500,14,9,None,'spire'),('g_r2',340,430,110,84,580,-10,8,(2,'pink'),'mass'),('g_r3',175,600,84,74,840,5,6,None,'spire'),('g_r4',460,560,140,100,680,-14,5,None,'mass'),('g_r5',300,760,120,110,900,0,4,None,'spire')]
    for n,x,y,w,d,H,rz,li,line,st in G: giant(n,x,y,w,d,H,r,c,K,rz,li,line,st)
    clear=lambda x,y: all(math.hypot(x-a,y-b)>q for a,b,q in ((16,132,150),(-95,235,120),(118,250,75),(-250,420,70),(250,430,70))) and all(math.hypot(x-g[1],y-g[2])>g[3]*.9 for g in G)
    carpet('g_low',r,c,K,-520,520,200,760,int(arg('bgn','110')),40,130,clear)
