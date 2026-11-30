# LAYER RULE (the page draws far < mid < near < fg, each rendered alone): nothing in the mid / near layer may stand BEHIND a far-layer thing (the round towers) as seen from the camera, or it is drawn over it;
# and nothing in the far layer may stand IN FRONT of a mid / near thing, or that thing is drawn over it (the rail in the far layer was hidden by a block that stands behind it).
# V11 redesign (30 Nov): density, from the user's picks on reference board 1 (refs/v11/board.json: 1, 2 expressways threading between packed blocks; 3 packed towers in haze;
# 6 a highway going into a round tower; 7 a train line through a block of flats; 18 layer behind layer). Built like the rest of the city (concrete, lived-in flats, light from lamps
# and windows): no sign boards, no bracing, no screens. Called from sides6.build() when v11=1. Names viaduct_* / L2_* / R2_* land in the mid layer (build.py layer_of).
import bpy, math, random
from mathutils import Vector
from lib import *
from layout6 import S
TW=[(16,132,33,39,26),(-95,235,27,30,60),(118,250,24,27,70)]          # the round towers: x, y, radius of the drum, radius of the glass base, top of the base (cyber.hero / cyber.others)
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
    return any((p.x-x)**2+(p.y-y)**2<((Rb if p.z<zt else R)+m)**2 for x,y,R,Rb,zt in TW)
EYE=Vector((0,0,2.2))          # the camera (set in build() from cam=)
STREAK=True          # d11streak=0: no baked traffic streaks on the roads (the page then draws traffic that moves: roads=1 in its address)
def hidden(p):
    """a round tower's drum stands between the eye and p (so p is never seen, and must not be built in a layer the page draws over the towers)"""
    d=Vector((p.x-EYE.x,p.y-EYE.y)); L2=d.length_squared
    for x,y,R,Rb,zt in TW:
        t=((x-EYE.x)*d.x+(y-EYE.y)*d.y)/L2
        if 0<t<1 and math.hypot(EYE.x+t*d.x-x,EYE.y+t*d.y-y)<R-.5: return True
    return False
def portal(mb,P,i,w,K,lamp,h=8.5):
    """where a road or a line goes into a building: a concrete collar round the mouth and a strip of light under its lintel"""
    d,n=frame(P,i); p=P[i]
    for sg in (-1,1): q=p+n*sg*(w/2+1.1); mb.box(q.x-1.1,q.x+1.1,q.y-1.1,q.y+1.1,p.z-2.5,p.z+h,K['deck'],4)
    a=p+n*(w/2+2.2)+Vector((0,0,h+1.)); b=p-n*(w/2+2.2)+Vector((0,0,h+1.)); mb.bar(a,b,3.2,K['deck'],2.)
    a=p+n*(w/2-.4)+Vector((0,0,h-.15)); b=p-n*(w/2-.4)+Vector((0,0,h-.15)); mb.bar(a,b,.5,lamp,.12)
def viaduct(name,pts,w,K,C,r,E,rail=False,pier=32.,portals=(),edge=None,deep=1.,gates=True,cut=False):
    """edge = a line of light built in under each edge of the deck (a key of E). Nothing is built inside a round tower: the page stacks the layers, and a road inside a far tower would be drawn over it"""
    mb=MB(name); P=crm(pts); th=1.4 if rail else 1.7; up=Vector((0,0,1)); dist=0.; nxt=8.
    for i in range(len(P)-1):
        a,b=P[i],P[i+1]; d,n=frame(P,i); e=(b-a).normalized()*.2; dist+=(b-a).length
        if (inside(a,-deep) and inside(b,-deep)) or (cut and hidden((a+b)/2)):
            while nxt<=dist: nxt+=pier
            continue
        mb.bar(a-e,b+e,w,K['deck'],th)                                                                                             # the deck
        for sg in (-1,1):
            o=n*sg*(w/2-.2)+up*(th/2+(.35 if rail else .3)); mb.bar(a+o-e,b+o+e,.3,K['deck'],.7 if rail else .6)                  # parapets
            if rail: o=n*sg*2.1+up*(th/2+.35); mb.bar(a+o-e,b+o+e,.9,K['slab'],.7); o=n*sg*2.1+up*(th/2+.76); mb.bar(a+o,b+o,.34,E['rail'],.1)   # the two guide beams, a rail of light on each
            if edge: o=n*sg*(w/2-.55)-up*(th/2+.07); mb.bar(a+o,b+o,.45,E[edge],.1)
        if not rail: mb.bar(a+up*(th/2+.4)-e,b+up*(th/2+.4)+e,.5,K['deck'],.8)                                                       # the barrier between the two carriageways
        if not rail:                                                                                                               # traffic, as a long exposure sees it: broken trails of light
            for li,off in enumerate((-5.6,-2.4,2.4,5.6)):
                if r.random()<(.62 if abs(off)<3 else .45) and STREAK:
                    o=n*off+up*(th/2+.7); mb.bar(a+o,b+o,.26,E['trw'] if off<0 else E['trr'],.16)
        if dist>=nxt:
            nxt+=pier
            if not inside(a,6):
                hw=max(1.4,a.z/30.); mb.box(a.x-hw,a.x+hw,a.y-hw,a.y+hw,0,a.z-th/2-1.3,K['deck'],5); mb.bar(a+n*(w/2-1.)-up*(th/2+.65),a-n*(w/2-1.)-up*(th/2+.65),2.6,K['deck'],1.3)   # pier and crosshead
                if not rail:                                                                                                       # a lamp on a plain pole, either side in turn
                    sg=1 if int(dist/pier)%2 else -1; q=a+n*sg*(w/2-.5)+up*th/2; mb.bar(q,q+up*8.5,.22,K['slab']); t=q+up*8.5; mb.bar(t,t-n*sg*2.4,.16,K['slab']); h=t-n*sg*2.4
                    mb.box(h.x-.5,h.x+.5,h.y-.5,h.y+.5,h.z-.16,h.z-.04,E['lamp'],1)
    for x in portals:
        for i in range(1,len(P)):
            if (P[i-1].x-x)*(P[i].x-x)<=0: portal(mb,P,i,w,K,E['gate']); break
    for i in range(1,len(P)):                                                                                                      # where it goes into / comes out of a round tower
        if gates and inside(P[i-1])!=inside(P[i]): portal(mb,P,i,w,K,E['gate'])
    return mb.build(c=C),P
def train(name,P,i0,cars,K,C,E,car=5,w=3.8,h=4.4,z=1.9):
    """built step by step along the path (car = steps per car), so it follows the curve; what a round tower hides from the eye is left out"""
    mb=MB(name); up=Vector((0,0,1)); i=i0
    for c in range(cars):
        for q in range(car):
            if i+1>=len(P): break
            a,b=P[i]+up*(z+h/2),P[i+1]+up*(z+h/2); i+=1
            if hidden((a+b)/2): continue
            e=(b-a).normalized(); n=Vector((-e.y,e.x,0)).normalized(); a2=a+e*(.6 if q==0 else -.1); b2=b-e*(.6 if q==car-1 else -.1)
            mb.bar(a2,b2,w,K['metal27'],h)
            for sg in (-1,1):
                s0=a2+n*sg*(w/2+.04)+up*(h*.14)
                for k2 in range(max(1,int((b2-a2).length/2.))): mb.bar(s0+e*(.3+k2*2.),s0+e*(1.7+k2*2.),.08,E['win'],1.)          # lit windows, one every 2 m
                s0=a2+n*sg*(w/2+.04)-up*(h*.3); mb.bar(s0,s0+(b2-a2),.08,E['stripe'],.28)                                                      # a line of light along each car
    return mb.build(c=C)
def gate(name,P,w,K,C,E,T=0,span=32.,z1=26.5):
    """the road goes INTO the tower's foot: a concrete wall hugging the round base either side of the mouth, a lintel above it with a strip of light, and a lit tunnel behind the mouth. Near layer (it stands on the side that faces us)"""
    x0,y0,R,Rb,zt=TW[T]; mb=MB(name); i=next(i for i in range(1,len(P)) if inside(P[i]) and not inside(P[i-1])); p=P[i]; d,n=frame(P,i); a0=math.atan2(p.y-y0,p.x-x0); Rw=Rb+.7; N=40; zr=p.z
    pt=lambda a,rr,z: Vector((x0+rr*math.cos(a),y0+rr*math.sin(a),z))
    for k in range(N):
        a=a0+math.radians(span)*(2*k/N-1); b=a0+math.radians(span)*(2*(k+1)/N-1); m=pt((a+b)/2,Rw,0); lat=abs((m-p).dot(n))
        if lat<w/2+.6:                                                                             # the mouth: wall only below the deck and above the opening
            mb.quad([pt(a,Rw,0),pt(b,Rw,0),pt(b,Rw,zr-1.),pt(a,Rw,zr-1.)],K['deck']); mb.quad([pt(a,Rw,zr+8.),pt(b,Rw,zr+8.),pt(b,Rw,z1),pt(a,Rw,z1)],K['deck'])
            mb.quad([pt(a,Rw+.05,zr+7.5),pt(b,Rw+.05,zr+7.5),pt(b,Rw+.05,zr+7.9),pt(a,Rw+.05,zr+7.9)],E['gate'])
            mb.quad([pt(a,Rb-9.,zr+.9),pt(b,Rb-9.,zr+.9),pt(b,Rb-9.,zr+8.),pt(a,Rb-9.,zr+8.)],E['tun'])                                           # the tunnel's lit depth
        else: mb.quad([pt(a,Rw,0),pt(b,Rw,0),pt(b,Rw,z1),pt(a,Rw,z1)],K['deck'])
        mb.quad([pt(a,Rw,z1),pt(b,Rw,z1),pt(b,Rb-.5,z1),pt(a,Rb-.5,z1)],K['deck'])
    return mb.build(c=C)
def haze(arg,C,r):
    """packed towers in the haze behind everything (refs 3 and 18): plain dark bodies, a scatter of lit windows. Far layer; kept clear of the round towers and the koi's rings like back6's carpet"""
    mb=MB('g11_haze'); body=plain('g11_body',(.028,.032,.042),.65); n=0
    W=[emissive('g11_w%d'%i,c,st) for i,(c,st) in enumerate([((1,.78,.5),26),((.8,.9,1),26),((.45,.85,.9),24),((.55,.5,1),24),((.3,1,.6),19)])]
    LN=[emissive('g11_l%d'%i,c,30) for i,c in enumerate([(.06,.8,1),(1,.5,.08),(.45,.4,1),(.8,.92,1)])]; red=emissive('g11_beacon',(1,.05,.03),90)
    clear=lambda x,y: all(math.hypot(x-a,y-b)>q for a,b,q in ((16,132,150),(-95,235,120),(118,250,75),(-250,420,70),(250,430,70))) and not (-185<x<-120 and 200<y<320) and not (140<x<205 and 165<y<330)
    for _ in range(int(arg('d11haze','150'))):
        x=r.uniform(-460,460); y=r.uniform(250,560)
        if not clear(x,y): continue
        w=r.uniform(22,46); d=r.uniform(22,40); h=r.uniform(130,330)*(1. if y<400 else 1.25); mb.box(x-w/2,x+w/2,y-d/2,y+d/2,0,h,body,40); n+=1; top=h
        if r.random()<.6: t=r.uniform(.45,.75); top=h+r.uniform(12,50); mb.box(x-w*t/2,x+w*t/2,y-d*t/2,y+d*t/2,h,top,body,40)
        lit=r.uniform(.14,.36); m=r.choice(W); yy=y-d/2-.05
        for k in range(int(h/3.2)):
            for j in range(int((w-1)/3.2)):
                if r.random()<lit:
                    xa=x-w/2+.5+j*3.2; za=k*3.2+1.; mb.quad([(xa,yy,za),(xa+2.2,yy,za),(xa+2.2,yy,za+1.5),(xa,yy,za+1.5)],m if r.random()<.75 else r.choice(W))
        if r.random()<.4:                                                                                  # a line of light built into a corner, or along the top
            ln=r.choice(LN); xa=x+r.choice([-1,1])*(w/2-.8); mb.quad([(xa-.5,yy-.1,h*r.uniform(.2,.5)),(xa+.5,yy-.1,h*r.uniform(.2,.5)),(xa+.5,yy-.1,h-1),(xa-.5,yy-.1,h-1)],ln)
            if r.random()<.5: mb.quad([(x-w/2,yy-.1,h-2.2),(x+w/2,yy-.1,h-2.2),(x+w/2,yy-.1,h-1.2),(x-w/2,yy-.1,h-1.2)],ln)
        if r.random()<.35: mb.box(x-.6,x+.6,y-.6,y+.6,top,top+1.2,red,1)
    print('DENSE11 haze towers',n); return mb.build(c=C)
def build(arg,K,C,r,UP,cluster,street):
    global EYE,STREAK; STREAK=arg('d11streak','1')=='1'; EYE=Vector([float(v) for v in arg('cam','0,0,2.2,33,-3,18').split(',')][:3]); r=random.Random(int(arg('seed11','11')))
    E=dict(lamp=emissive('v11_lamp',(1.,.86,.62),float(arg('d11lamp','45'))),trw=emissive('v11_trw',(1.,.9,.75),float(arg('d11tr','14'))),trr=emissive('v11_trr',(1.,.07,.03),float(arg('d11tr','14'))*.8),
           win=emissive('v11_win',(1.,.66,.26),12.),stripe=emissive('v11_stripe',(.06,.8,1.),7.),rail=emissive('v11_rail',(1.,.5,.08),5.),tun=emissive('v11_tun',(1.,.62,.28),5.),
           uc=emissive('v11_uc',(.06,.8,1.),7.),uv=emissive('v11_uv',(.45,.4,1.),7.),ua=emissive('v11_ua',(1.,.5,.08),4.),gate=emissive('v11_gate',(1.,.55,.15),30.))
    D=[dict(name='L2_d1',side='L',xf=-46,y0=160,fl=3.1,bay=3.2,shafts=[S(14,24,0.,22,wall=1,conc='c1',stacks=2),S(12,34,1.,24,wall=0,conc='c3',stacks=3,lit=.3),S(15,20,0.,20,wall=2,conc='brown',stacks=1),S(13,40,2.,26,wall=4,conc='c0',stacks=3,lit=.3)]),
       dict(name='R2_d1',side='R',xf=72,y0=172,fl=3.1,bay=3.2,shafts=[S(13,28,0.,22,wall=2,conc='c0',stacks=2),S(14,38,1.5,26,wall=1,conc='c2',stacks=3,lit=.3),S(12,22,0.,20,wall=3,conc='pale',stacks=1),S(15,32,1.,24,wall=0,conc='c1',stacks=3)]),
       dict(name='L2_d2',side='L',xf=-140,y0=205,fl=3.0,bay=3.2,shafts=[S(14,30,0.,22,wall=0,conc='c2',stacks=2,lit=.3),S(16,46,1.,22,wall=4,conc='c0',stacks=4,lit=.3),S(13,26,0.,20,wall=1,conc='c3',stacks=2)]),
       dict(name='R2_d2',side='R',xf=152,y0=170,fl=3.0,bay=3.1,shafts=[S(14,34,0.,22,wall=1,conc='c1',stacks=3,lit=.3),S(13,24,1.,20,wall=2,conc='brown',stacks=1),S(16,48,0.,24,wall=0,conc='c3',stacks=4,lit=.3)]),
       dict(name='L2_d4',side='L',xf=-150,y0=260,fl=3.0,bay=3.2,shafts=[S(16,36,0.,24,wall=1,conc='c0',stacks=3,lit=.3),S(14,52,1.,24,wall=0,conc='c2',stacks=4,lit=.3),S(15,30,0.,22,wall=4,conc='c1',stacks=2,lit=.3)]),
       dict(name='R2_d4',side='R',xf=170,y0=270,fl=3.0,bay=3.2,shafts=[S(15,40,0.,24,wall=2,conc='c3',stacks=3,lit=.3),S(16,28,1.,22,wall=1,conc='c0',stacks=2,lit=.3),S(14,50,0.,24,wall=0,conc='c1',stacks=4,lit=.3)])]
    D+=[dict(name='R2_n1',side='R',xf=92,y0=28,fl=3.0,bay=3.2,shafts=[S(13,30,0.,24,wall=1,conc='c1',stacks=3),S(15,22,1.,22,wall=0,conc='c3',stacks=2),S(12,14,0.,20,wall=2,conc='brown',stacks=1,lit=.42)]),          # block-out 2: the frame's edges and upper corners
        dict(name='L2_n1',side='L',xf=-78,y0=30,fl=3.0,bay=3.2,shafts=[S(14,36,0.,24,wall=0,conc='c2',stacks=3),S(13,26,1.,22,wall=4,conc='c0',stacks=2),S(15,16,0.,20,wall=1,conc='pale',stacks=1,lit=.42)]),
        dict(name='L2_n2',side='L',xf=-150,y0=120,fl=3.0,bay=3.2,shafts=[S(16,60,0.,26,wall=1,conc='c0',stacks=4,lit=.3),S(16,72,1.,26,wall=0,conc='c3',stacks=5,lit=.3),S(15,54,0.,24,wall=4,conc='c1',stacks=4,lit=.3)]),
        dict(name='R2_n2',side='R',xf=165,y0=110,fl=3.0,bay=3.2,shafts=[S(15,58,0.,26,wall=2,conc='c1',stacks=4,lit=.3),S(16,70,1.,26,wall=1,conc='c0',stacks=5,lit=.3),S(16,50,0.,24,wall=0,conc='c3',stacks=4,lit=.3)])]
    pal=['c','c','c','w','w','a','a','v','v','g']          # colour built into the new blocks: more rooms lit, and lines of light like the megaslabs' (teal, white, amber, violet, green; pink stays on the centre)
    for c in D:
        for sh in c['shafts']:
            H=sh['n']*c['fl']; n2=c['name'].endswith('_n2'); sh['lit']=min(.6,sh['lit']+(.3 if n2 else .18))
            if sh['n']<18: continue
            dr=list(sh['dress']); ga=list(sh['gable'])
            if n2 or r.random()<.7: dr.append(('hstrip',H-.4,r.choice(pal)))
            if n2 or r.random()<.6: dr.append(('vstrip',r.choice([0.,1.]),r.uniform(.15,.5)*H,None,r.choice(pal)))
            if n2 or r.random()<.5: ga.append(('vstrip',.02,r.uniform(.15,.5)*H,None,r.choice(pal)))
            sh['dress']=dr; sh['gable']=ga
    only=arg('d11only'); cols=[(.5,.7,1),(.45,.82,.9),(.7,.86,1)]
    for i,c in enumerate(D):
        if only and c['name'] not in only.split('+'): continue
        cluster(c,K,C,r); street(c,cols[i%3],UP*4,C,UP*5)
    viaduct('viaduct_e1',[(330,120,30),(220,96,26),(150,90,22),(105,92,18),(72,101,16),(46,111,15),(16,113,15),(-14,111,15),(-50,104,16),(-90,99,18),(-125,95,21),(-200,98,25),(-330,120,30)],16.,K,C,r,E,edge='uv')          # the cross road, through the main tower's glass base (below z 26). Mid layer
    _,P=viaduct('viaduct_r1',[(330,150,88),(220,128,85),(191,126,84),(165,123,84),(147,121,83),(124,122,83),(110,142,82),(90,165,82),(55,180,82),(16,184,82),(-25,174,82),(-50,154,82),(-72,143,82),(-104,139,82),(-126,137,82),(-150,134,83),(-176,133,83),(-240,136,85),(-330,150,88)],
                8.5,K,C,r,E,rail=True,pier=42.,portals=(191,165,147,124,-104,-125.5,-150,-176),edge='ua',cut=True)          # a rail of light 82 m up. MID layer; the stretch the main tower hides from the eye is not built
    i0=min(range(len(P)),key=lambda i:(P[i].x-92)**2+(P[i].y-163)**2); train('viaduct_t1',P,i0,11,K,C,E)          # from right of the main tower, round behind it, out on the left
    _,P2=viaduct('L1_road',[(-120,-140,26),(-70,-70,24),(-36,-10,22),(-20,35,20),(-8,70,17),(2,88,15),(8,96,14),(12,110,14)],16.,K,C,r,E,edge='uc',deep=8.,gates=False)          # along the view, over the street, into the main tower's glass base (ref 6). NEAR layer (it passes in front of L1_a)
    gate('L1_gate',P2,16.,K,C,E)
    haze(arg,C,r)
    print('DENSE11 built',len(D),'clusters, 3 viaducts, 1 train (rough 11)')
