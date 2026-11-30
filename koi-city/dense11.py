# V11 redesign (30 Nov): density, from the user's picks on reference board 1 (refs/v11/board.json: 1, 2 expressways threading between packed blocks; 3 packed towers in haze;
# 6 a highway going into a round tower; 7 a train line through a block of flats; 18 layer behind layer). Built like the rest of the city (concrete, lived-in flats, light from lamps
# and windows): no sign boards, no bracing, no screens. Called from sides6.build() when v11=1. Names viaduct_* / L2_* / R2_* land in the mid layer (build.py layer_of).
import bpy, math, random
from mathutils import Vector
from lib import *
from layout6 import S
TW=[(16,132,33),(-95,235,27),(118,250,24)]          # the round towers: x, y, radius
def crm(P,step=4.):
    """the path through points P (Catmull-Rom), resampled about every `step` metres"""
    P=[Vector(p) for p in P]; Q=[P[0]]+P+[P[-1]]; out=[]
    for i in range(1,len(Q)-2):
        a,b,c,d=Q[i-1],Q[i],Q[i+1],Q[i+2]; n=max(2,int((c-b).length/step))
        for k in range(n):
            t=k/n; out.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t))
    out.append(P[-1]); return out
def frame(P,i):
    d=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]); d.z=0; d.normalize(); return d,Vector((-d.y,d.x,0))
def inside(p,m=0.):
    return any((p.x-x)**2+(p.y-y)**2<(R+m)**2 for x,y,R in TW)
def portal(mb,P,i,w,K,lamp,h=8.5):
    """where a road or a line goes into a building: a concrete collar round the mouth and a strip of light under its lintel"""
    d,n=frame(P,i); p=P[i]
    for sg in (-1,1): q=p+n*sg*(w/2+1.1); mb.box(q.x-1.1,q.x+1.1,q.y-1.1,q.y+1.1,p.z-2.5,p.z+h,K['deck'],4)
    a=p+n*(w/2+2.2)+Vector((0,0,h+1.)); b=p-n*(w/2+2.2)+Vector((0,0,h+1.)); mb.bar(a,b,3.2,K['deck'],2.)
    a=p+n*(w/2-.4)+Vector((0,0,h-.15)); b=p-n*(w/2-.4)+Vector((0,0,h-.15)); mb.bar(a,b,.5,lamp,.12)
def viaduct(name,pts,w,K,C,r,E,rail=False,pier=32.,portals=()):
    mb=MB(name); P=crm(pts); th=1.4 if rail else 1.7; up=Vector((0,0,1)); dist=0.; nxt=8.
    for i in range(len(P)-1):
        a,b=P[i],P[i+1]; d,n=frame(P,i); e=(b-a).normalized()*.2; mb.bar(a-e,b+e,w,K['deck'],th)                                  # the deck
        for sg in (-1,1):
            o=n*sg*(w/2-.2)+up*(th/2+(.35 if rail else .3)); mb.bar(a+o-e,b+o+e,.3,K['deck'],.7 if rail else .6)                # parapets
            if rail: o=n*sg*2.1+up*(th/2+.35); mb.bar(a+o-e,b+o+e,.9,K['slab'],.7)                                                 # the two guide beams
        if not rail: mb.bar(a+up*(th/2+.4)-e,b+up*(th/2+.4)+e,.5,K['deck'],.8)                                                       # the barrier between the two carriageways
        if not rail:                                                                                                               # traffic, as a long exposure sees it: broken trails of light
            for li,off in enumerate((-5.6,-2.4,2.4,5.6)):
                if r.random()<(.62 if abs(off)<3 else .45):
                    o=n*off+up*(th/2+.7); mb.bar(a+o,b+o,.26,E['trw'] if off<0 else E['trr'],.16)
        dist+=(b-a).length
        if dist>=nxt:
            nxt+=pier
            if not inside(a,6):
                hw=max(1.4,a.z/30.); mb.box(a.x-hw,a.x+hw,a.y-hw,a.y+hw,0,a.z-th/2-1.3,K['deck'],5); mb.bar(a+n*(w/2-1.)-up*(th/2+.65),a-n*(w/2-1.)-up*(th/2+.65),2.6,K['deck'],1.3)   # pier and crosshead
                if not rail:                                                                                                       # a lamp on a plain pole, either side in turn
                    sg=1 if int(dist/pier)%2 else -1; q=a+n*sg*(w/2-.5)+up*th/2; mb.bar(q,q+up*8.5,.22,K['slab']); t=q+up*8.5; mb.bar(t,t-n*sg*2.4,.16,K['slab']); h=t-n*sg*2.4
                    mb.box(h.x-.5,h.x+.5,h.y-.5,h.y+.5,h.z-.16,h.z-.04,E['lamp'],1)
    for x in portals:
        for i in range(1,len(P)):
            if (P[i-1].x-x)*(P[i].x-x)<=0: portal(mb,P,i,w,K,E['lamp']); break
    for i in range(1,len(P)):                                                                                                      # where it goes into / comes out of a round tower
        if inside(P[i-1])!=inside(P[i]): portal(mb,P,i,w,K,E['lamp'])
    return mb.build(c=C),P
def train(name,P,i0,cars,K,C,E,car=21.,w=3.1,h=3.5,z=1.9):
    mb=MB(name); up=Vector((0,0,1)); step=(P[1]-P[0]).length; k=max(1,int(car/step)); i=i0
    for c in range(cars):
        a,b=P[i]+up*(z+h/2),P[min(i+k,len(P)-1)]+up*(z+h/2); e=(b-a).normalized(); a=a+e*.5; b=b-e*.5; n=Vector((-e.y,e.x,0)).normalized(); L=(b-a).length
        mb.bar(a,b,w,K['metal27'],h)
        for sg in (-1,1):
            for q in range(int((L-2.4)/1.9)):
                p=a+e*(1.2+q*1.9)+n*sg*(w/2+.02)+up*.25; mb.quad([p,p+e*1.45,p+e*1.45+up*.95,p+up*.95],E['win'])
        i+=k+1
    return mb.build(c=C)
def haze(arg,C,r):
    """packed towers in the haze behind everything (refs 3 and 18): plain dark bodies, a scatter of lit windows. Far layer; kept clear of the round towers and the koi's rings like back6's carpet"""
    mb=MB('g11_haze'); body=plain('g11_body',(.028,.032,.042),.65); W=[emissive('g11_w%d'%i,c,st) for i,(c,st) in enumerate([((1,.78,.5),9),((.8,.9,1),9),((.45,.85,.9),8)])]; n=0
    clear=lambda x,y: all(math.hypot(x-a,y-b)>q for a,b,q in ((16,132,150),(-95,235,120),(118,250,75),(-250,420,70),(250,430,70))) and not (-185<x<-120 and 200<y<320) and not (140<x<205 and 165<y<330)
    for _ in range(int(arg('d11haze','150'))):
        x=r.uniform(-460,460); y=r.uniform(250,560)
        if not clear(x,y): continue
        w=r.uniform(22,46); d=r.uniform(22,40); h=r.uniform(130,330)*(1. if y<400 else 1.25); mb.box(x-w/2,x+w/2,y-d/2,y+d/2,0,h,body,40); n+=1
        if r.random()<.6: t=r.uniform(.45,.75); mb.box(x-w*t/2,x+w*t/2,y-d*t/2,y+d*t/2,h,h+r.uniform(12,50),body,40)
        lit=r.uniform(.08,.22); m=r.choice(W); yy=y-d/2-.05
        for k in range(int(h/3.2)):
            for j in range(int((w-1)/3.2)):
                if r.random()<lit:
                    xa=x-w/2+.5+j*3.2; za=k*3.2+1.; mb.quad([(xa,yy,za),(xa+2.2,yy,za),(xa+2.2,yy,za+1.5),(xa,yy,za+1.5)],m if r.random()<.8 else r.choice(W))
    print('DENSE11 haze towers',n); return mb.build(c=C)
def build(arg,K,C,r,UP,cluster,street):
    r=random.Random(int(arg('seed11','11')))
    E=dict(lamp=emissive('v11_lamp',(1.,.86,.62),float(arg('d11lamp','45'))),trw=emissive('v11_trw',(1.,.9,.75),float(arg('d11tr','14'))),trr=emissive('v11_trr',(1.,.07,.03),float(arg('d11tr','14'))*.8),
           win=emissive('v11_win',(1.,.9,.72),9.))
    D=[dict(name='L2_d1',side='L',xf=-40,y0=160,fl=3.1,bay=3.2,shafts=[S(14,24,0.,22,wall=1,conc='c1',stacks=2),S(12,34,1.,24,wall=0,conc='c3',stacks=3,lit=.3),S(15,20,0.,20,wall=2,conc='brown',stacks=1),S(13,40,2.,26,wall=4,conc='c0',stacks=3,lit=.3)]),
       dict(name='R2_d1',side='R',xf=58,y0=172,fl=3.1,bay=3.2,shafts=[S(13,28,0.,22,wall=2,conc='c0',stacks=2),S(14,38,1.5,26,wall=1,conc='c2',stacks=3,lit=.3),S(12,22,0.,20,wall=3,conc='pale',stacks=1),S(15,32,1.,24,wall=0,conc='c1',stacks=3)]),
       dict(name='L2_d2',side='L',xf=-128,y0=205,fl=3.0,bay=3.2,shafts=[S(14,30,0.,22,wall=0,conc='c2',stacks=2,lit=.3),S(16,46,1.,22,wall=4,conc='c0',stacks=4,lit=.3),S(13,26,0.,20,wall=1,conc='c3',stacks=2)]),
       dict(name='R2_d2',side='R',xf=152,y0=170,fl=3.0,bay=3.1,shafts=[S(14,34,0.,22,wall=1,conc='c1',stacks=3,lit=.3),S(13,24,1.,20,wall=2,conc='brown',stacks=1),S(16,48,0.,24,wall=0,conc='c3',stacks=4,lit=.3)]),
       dict(name='L2_d3',side='L',xf=-10,y0=215,fl=3.0,bay=3.3,shafts=[S(11,12,0.,20,wall=3,conc='pale',stacks=1,lit=.42),S(13,20,1.,24,wall=1,conc='c2',stacks=2),S(10,14,0.,20,wall=2,conc='brown',stacks=1,lit=.42),S(14,24,2.,24,wall=0,conc='c0',stacks=2)]),
       dict(name='R2_d3',side='R',xf=18,y0=215,fl=3.0,bay=3.3,shafts=[S(12,16,0.,22,wall=0,conc='c1',stacks=1,lit=.42),S(10,11,1.,18,wall=2,conc='brown',stacks=1,lit=.42),S(14,22,0.,24,wall=4,conc='c3',stacks=2),S(12,15,1.,20,wall=1,conc='pale',stacks=1)]),
       dict(name='L2_d4',side='L',xf=-150,y0=260,fl=3.0,bay=3.2,shafts=[S(16,36,0.,24,wall=1,conc='c0',stacks=3,lit=.3),S(14,52,1.,24,wall=0,conc='c2',stacks=4,lit=.3),S(15,30,0.,22,wall=4,conc='c1',stacks=2,lit=.3)]),
       dict(name='R2_d4',side='R',xf=170,y0=270,fl=3.0,bay=3.2,shafts=[S(15,40,0.,24,wall=2,conc='c3',stacks=3,lit=.3),S(16,28,1.,22,wall=1,conc='c0',stacks=2,lit=.3),S(14,50,0.,24,wall=0,conc='c1',stacks=4,lit=.3)])]
    D+=[dict(name='R2_n1',side='R',xf=92,y0=28,fl=3.0,bay=3.2,shafts=[S(13,30,0.,24,wall=1,conc='c1',stacks=3),S(15,22,1.,22,wall=0,conc='c3',stacks=2),S(12,14,0.,20,wall=2,conc='brown',stacks=1,lit=.42)]),          # block-out 2: the frame's edges and upper corners
        dict(name='L2_n1',side='L',xf=-78,y0=30,fl=3.0,bay=3.2,shafts=[S(14,36,0.,24,wall=0,conc='c2',stacks=3),S(13,26,1.,22,wall=4,conc='c0',stacks=2),S(15,16,0.,20,wall=1,conc='pale',stacks=1,lit=.42)]),
        dict(name='L2_n2',side='L',xf=-150,y0=120,fl=3.0,bay=3.2,shafts=[S(16,60,0.,26,wall=1,conc='c0',stacks=4,lit=.3),S(16,72,1.,26,wall=0,conc='c3',stacks=5,lit=.3),S(15,54,0.,24,wall=4,conc='c1',stacks=4,lit=.3)]),
        dict(name='R2_n2',side='R',xf=165,y0=110,fl=3.0,bay=3.2,shafts=[S(15,58,0.,26,wall=2,conc='c1',stacks=4,lit=.3),S(16,70,1.,26,wall=1,conc='c0',stacks=5,lit=.3),S(16,50,0.,24,wall=0,conc='c3',stacks=4,lit=.3)])]
    only=arg('d11only'); cols=[(.5,.7,1),(.45,.82,.9),(.7,.86,1)]
    for i,c in enumerate(D):
        if only and c['name'] not in only.split('+'): continue
        cluster(c,K,C,r); street(c,cols[i%3],UP*4,C,UP*5)
    viaduct('viaduct_e1',[(330,120,32),(220,96,29),(150,90,27),(105,92,26),(72,101,26),(46,111,26),(16,113,26),(-14,111,26),(-50,104,26),(-90,99,26),(-125,95,27),(-200,98,29),(-330,120,32)],16.,K,C,r,E)          # through the main tower's base
    _,P=viaduct('viaduct_r1',[(330,150,88),(220,128,85),(191,126,84),(165,123,84),(147,121,83),(124,122,83),(110,142,82),(90,165,82),(55,180,82),(16,184,82),(-25,174,82),(-50,154,82),(-72,143,82),(-104,139,82),(-126,137,82),(-150,134,83),(-176,133,83),(-240,136,85),(-330,150,88)],
                8.5,K,C,r,E,rail=True,pier=42.,portals=(191,165,147,124,-104,-125.5,-150,-176))          # block-out 3: high enough (82 m) to show over the near roofs; through R2_n2, R2_t, L2_s, L2_n2
    i0=min(range(len(P)),key=lambda i:abs(P[i].x-5)+(0 if P[i].y>150 else 999)); train('viaduct_t1',P,i0,6,K,C,E)          # the train comes out from behind the main tower and crosses the left gap
    viaduct('viaduct_e2',[(-120,-140,26),(-70,-70,24),(-36,-10,22),(-20,35,20),(-8,70,18),(4,92,17),(10,104,17),(14,118,17)],16.,K,C,r,E)          # block-out 3: along the view, over the street, into the main tower's front (ref 6)
    haze(arg,C,r)
    print('DENSE11 built',len(D),'clusters, 3 viaducts, 1 train (block-out 3)')
