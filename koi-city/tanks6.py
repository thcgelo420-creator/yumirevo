# V6c: the gas works on the corner plot, front right. It replaces the capsule tower of V6b, which the user found fake ("the one with the round windows").
# The user's choice: gas tanks, and one tank is a screen. So: an old gasholder in its guide frame with an advert screen strapped round it (the right side's
# hero piece), two bullet tanks at its foot, and behind it an open steel process structure that carries a sphere and a tall column.
# The pods failed as toys: clean, regular, identical. These are built as plant: plate courses with rusty lap joints, stiffener rings, lattice standards,
# caged ladders, railed galleries, flanged pipes, photographed painted steel; no two vessels alike. Used by sides6.py; the numbers are in layout6.GASWORKS.
import bpy, math, random
from lib import *
import sides5 as S5
import cyb6 as CY
TAU=2*math.pi; V=Vector
def Pc(c,a,q,z): return (c[0]-q*math.sin(a),c[1]+q*math.cos(a),z)       # round a centre: a=0 is the back (+Y), a=pi the front, a grows to the viewer's right
def paint(m,metal=0.):
    """these are painted tanks: the photographed sets mark their steel as bare metal, which turns a white sphere into a dark mirror at night"""
    b=m.node_tree.nodes['Principled BSDF']; i=b.inputs['Metallic']
    for l in list(i.links): m.node_tree.links.remove(l)
    i.default_value=metal; return m
def kit(K,arg):
    G=lambda m,a:K['_grime'](paint(m),a)
    K['tk_green']=G(pbr('PaintedMetal006',wet=.12,color_mul=(.56,.68,.62),name='tk_green'),.75); K['tk_plate']=G(pbr('MetalPlates013',wet=.12,color_mul=.7,name='tk_plate'),.7)
    K['tk_white']=G(pbr('Metal041B',wet=.12,color_mul=(.8,.82,.84),name='tk_white'),.55); K['tk_ochre']=G(pbr('Metal041B',wet=.12,color_mul=(.78,.58,.26),name='tk_ochre'),.7)
    K['tk_red']=G(pbr('PaintedMetal004',wet=.12,color_mul=(.4,.2,.17),name='tk_red'),.8); K['tk_rust']=G(pbr('Metal064',wet=.1,color_mul=.6,name='tk_rust'),.6)
    K['tk_seam']=pbr('Rust009',color_mul=.34,name='tk_seam'); K['tk_frame']=plain('tk_frame',(.1,.125,.12),.6,.3); K['tk_deck']=plain('tk_deck',(.03,.032,.036),.7,.3)
    K['tk_work']=emissive('tk_worklamp',(1,.62,.28),40.); K['tk_cool']=emissive('tk_coollamp',(.75,1,.92),30.)
    K['SOD']=(1.,.6,.27); K['COOL']=(.8,.97,1.)
    return K
# ------------------------------------------------------------------------------------------------ parts
def lathe(mb,a,d,prof,mat,seg=16,tile=3.,swap=False):
    """turn a profile [(distance along the axis, radius), ...] round the axis that leaves point a along d: shells, heads, cones, nozzles.
       UVs are metres / tile so photographed steel keeps its size; swap=True for lying vessels, so the streaks of rust run down their sides and not along them"""
    a=V(a); d=V(d).normalized(); up=V((0,0,1)) if abs(d.z)<.95 else V((1,0,0)); u=d.cross(up).normalized(); v=d.cross(u).normalized(); acc=0.; rm=max(q[1] for q in prof)
    E=[u*math.cos(TAU*k/seg)+v*math.sin(TAU*k/seg) for k in range(seg+1)]
    for (s0,r0),(s1,r1) in zip(prof,prof[1:]):
        L=math.hypot(s1-s0,r1-r0)
        for k in range(seg):
            uv=[(TAU*k/seg*rm/tile,acc/tile),(TAU*(k+1)/seg*rm/tile,acc/tile),(TAU*(k+1)/seg*rm/tile,(acc+L)/tile),(TAU*k/seg*rm/tile,(acc+L)/tile)]
            mb.quad([a+d*s0+E[k]*r0,a+d*s0+E[k+1]*r0,a+d*s1+E[k+1]*r1,a+d*s1+E[k]*r1],mat,[(q,p) for p,q in uv] if swap else uv)
        acc+=L
def head(r,dep,n=5,s0=0.,sg=1): return [(s0+sg*dep*math.sin(math.pi/2*i/n),r*math.cos(math.pi/2*i/n)) for i in range(n+1)]       # a dished end, from its rim to its pole
def vessel(L,r,dep,n=5): return head(r,dep,n,0.,-1)[::-1]+head(r,dep,n,L,1)                                                    # a pressure vessel: head, shell, head
def cap(R,rise,n=6):
    """the shallow crown of a gasholder: part of a sphere rising `rise` over radius R"""
    Rs=(R*R+rise*rise)/(2*rise); ph=math.asin(min(1.,R/Rs)); return [(Rs*math.cos(ph*(1-i/n))-(Rs-rise),Rs*math.sin(ph*(1-i/n))) for i in range(n+1)]
def tube(mb,p0,p1,r,mat,seg=10): lathe(mb,p0,V(p1)-V(p0),[(0,r),((V(p1)-V(p0)).length,r)],mat,seg,2.)
def pipe(mb,K,pts,r,mat,seg=10,every=3.2):
    """a run of pipe through the points: elbows at the corners, a flange every few metres"""
    for a,b in zip(pts,pts[1:]):
        tube(mb,a,b,r,mat,seg); A=V(a); B=V(b); L=(B-A).length; d=(B-A).normalized(); n=int(L/every)
        for i in range(1,n+1): c=A+(B-A)*(i/(n+1)); tube(mb,c-d*.06,c+d*.06,r*1.45,K['dark'],seg)
    for p in pts[1:-1]: mb.sphere(p,r*1.06,mat,seg,6)
def courses(mb,K,r,c,R,z0,z1,seg,ch=2.3,vs=7.):
    """the plates a tank is rolled from: a rusty lap joint between courses, upright seams that never line up"""
    sm=K['tk_seam']; n=max(1,round((z1-z0)/ch)); h=(z1-z0)/n; m=max(3,round(TAU*R/vs))
    for i in range(n):
        za=z0+i*h; o=r.uniform(0,TAU/m)
        if i: lathe(mb,(c[0],c[1],za-.05),(0,0,1),[(0,R+.02),(.1,R+.02)],sm,seg)
        for j in range(m):
            a=o+TAU*j/m; d=.045/R; mb.quad([Pc(c,a-d,R+.02,za+.05),Pc(c,a+d,R+.02,za+.05),Pc(c,a+d,R+.02,za+h-.05),Pc(c,a-d,R+.02,za+h-.05)],sm)
def hoop(mb,c,R,z,h,out,mat,seg):
    """a stiffener ring standing proud of a round wall"""
    lathe(mb,(c[0],c[1],z),(0,0,1),[(0,R),(0,R+out),(h,R+out),(h,R)],mat,seg)
def rail(mb,K,c,R,z,a0=0.,a1=TAU,h=1.1):
    d=K['dark']; n=max(4,round((a1-a0)*R/1.4))
    for i in range(n+1): a=a0+(a1-a0)*i/n; mb.bar(Pc(c,a,R,z),Pc(c,a,R,z+h),.045,d)
    for i in range(n):
        b0=a0+(a1-a0)*i/n; b1=a0+(a1-a0)*(i+1)/n
        for q in (h,h*.52): mb.bar(Pc(c,b0,R,z+q),Pc(c,b1,R,z+q),.04,d)
def srail(mb,K,p0,p1,h=1.1):
    """a straight handrail"""
    d=K['dark']; a=V(p0); b=V(p1); n=max(1,round((b-a).length/1.5)); up=V((0,0,1))
    for i in range(n+1): q=a+(b-a)*(i/n); mb.bar(q,q+up*h,.045,d)
    for k in (h,h*.52): mb.bar(a+up*k,b+up*k,.04,d)
def gallery(mb,K,c,R0,R1,z,a0=0.,a1=TAU):
    """a ring of grating round a vessel on brackets, with its handrail"""
    dk=K['tk_deck']; n=max(6,round((a1-a0)*R1/1.2))
    for i in range(n):
        b0=a0+(a1-a0)*i/n; b1=a0+(a1-a0)*(i+1)/n
        mb.quad([Pc(c,b0,R0,z-.08),Pc(c,b1,R0,z-.08),Pc(c,b1,R1,z-.08),Pc(c,b0,R1,z-.08)],dk); mb.quad([Pc(c,b0,R1,z),Pc(c,b1,R1,z),Pc(c,b1,R0,z),Pc(c,b0,R0,z)],dk)
        mb.quad([Pc(c,b0,R1,z-.08),Pc(c,b1,R1,z-.08),Pc(c,b1,R1,z),Pc(c,b0,R1,z)],dk)
        if i%2==0: mb.bar(Pc(c,b0,R0,z-.9),Pc(c,b0,R1-.1,z-.08),.07,K['dark'])
    rail(mb,K,c,R1-.04,z,a0,a1)
def ladder(mb,K,c,a,R,z0,z1,cage=True):
    """a ladder up a round wall at angle a, in a safety cage from head height"""
    d=K['dark']; da=.26/R; Ro=R+.2
    for s in (-1,1):
        mb.bar(Pc(c,a+s*da,Ro,z0),Pc(c,a+s*da,Ro,z1+1.),.05,d); z=z0+.4
        while z<z1: mb.bar(Pc(c,a+s*da,R,z),Pc(c,a+s*da,Ro,z),.04,d); z+=2.8
    z=z0+.3
    while z<z1: mb.bar(Pc(c,a-da,Ro,z),Pc(c,a+da,Ro,z),.03,d); z+=.3
    if cage:
        H=[(-1.35*da,Ro),(-1.5*da,Ro+.4),(-.75*da,Ro+.7),(.75*da,Ro+.7),(1.5*da,Ro+.4),(1.35*da,Ro)]; z=z0+2.4
        while z<z1+.9:
            for (b0,q0),(b1,q1) in zip(H,H[1:]): mb.bar(Pc(c,a+b0,q0,z),Pc(c,a+b1,q1,z),.035,d)
            z+=1.2
        for b,q in H[1:5]: mb.bar(Pc(c,a+b,q,z0+2.4),Pc(c,a+b,q,z1+.9),.03,d)
def standard(mb,K,c,a,Ri,Ro0,Ro1,H,w=.5,panel=1.6):
    """one standard of a gasholder's guide frame: a lattice post standing in the radial plane. Its inner chords are upright, its outer ones lean in as they rise"""
    m=K['tk_frame']; n=round(H/panel); h=H/n; Ro=lambda z:Ro0+(Ro1-Ro0)*z/H; da=lambda R:(w/2)/R
    for s in (-1,1):
        mb.bar(Pc(c,a+s*da(Ri),Ri,0),Pc(c,a+s*da(Ri),Ri,H),.14,m); mb.bar(Pc(c,a+s*da(Ro0),Ro0,0),Pc(c,a+s*da(Ro1),Ro1,H),.14,m)
        for i in range(n):
            z0=i*h; z1=z0+h; e=i%2==0
            mb.bar(Pc(c,a+s*da(Ri),(Ri if e else Ro(z0)),z0),Pc(c,a+s*da(Ri),(Ro(z1) if e else Ri),z1),.06,m)
    for i in range(n+1):
        z=i*h; mb.bar(Pc(c,a-da(Ro(z)),Ro(z),z),Pc(c,a+da(Ro(z)),Ro(z),z),.06,m); mb.bar(Pc(c,a-da(Ri),Ri,z),Pc(c,a+da(Ri),Ri,z),.06,m)
def girder(mb,K,p0,p1,depth=1.1,n=6):
    """a lattice girder between two standards"""
    m=K['tk_frame']; a=V(p0); b=V(p1); up=V((0,0,depth)); o=V((0,0,0)); mb.bar(a,b,.12,m); mb.bar(a+up,b+up,.12,m)
    for i in range(n): mb.bar(a+(b-a)*(i/n)+(up if i%2 else o),a+(b-a)*((i+1)/n)+(o if i%2 else up),.05,m)
def fixture(mb,K,p,col,power,warm=True,rad=.3):
    """a work lamp: the lit box you see and the light it throws"""
    mb.box(p[0]-.25,p[0]+.25,p[1]-.12,p[1]+.12,p[2]-.1,p[2],K['tk_work'] if warm else K['tk_cool'],1); CY.lamp(mb,(p[0],p[1],p[2]-.5),col,power,rad)
# ------------------------------------------------------------------------------------------------ the gasholder with the screen
def gasholder(t,K,C,r):
    """a telescopic gasholder: the tank it stands in, two lifts with their rims, a shallow crown, and round it the guide frame of lattice standards, girders and tie rods.
       The advert screen is LED cabinets hung on the frame, with its service gallery underneath; the holder shows above and below it and the frame rises clear over the crown."""
    name=t['name']; x,y=t['at']; R=t['R']; H=t['H']; n=t.get('n',12); seg=72; mb=MB(name); O=(0,0); dk=K['dark']; fr=K['tk_frame']; zb=t.get('base',9.); SP=K['sp']
    Rb=R+.45; lathe(mb,(0,0,0),(0,0,1),[(0,Rb),(zb,Rb)],K['tk_plate'],seg,4.); courses(mb,K,r,O,Rb,0,zb,seg,2.2); hoop(mb,O,Rb,zb-.4,.4,.24,K['tk_rust'],seg)
    for j in range(n*2): S5.fin(mb,TAU*j/(n*2),Rb,Rb+.18,.3,zb-.4,.12,K['tk_plate'])
    z=zb; Rl=R; tops=[]
    for i,h in enumerate(t['lifts']):
        lathe(mb,(0,0,z),(0,0,1),[(0,Rl),(h,Rl)],K['tk_green'],seg,5.); courses(mb,K,r,O,Rl,z,z+h,seg,2.1); hoop(mb,O,Rl,z+h-.45,.45,.2,K['tk_rust'],seg); hoop(mb,O,Rl,z+.1,.2,.12,K['tk_rust'],seg)
        for j in range(n*3): S5.fin(mb,TAU*(j+.5)/(n*3),Rl,Rl+.1,z+.3,z+h-.45,.08,K['tk_green'])
        tops.append((z+h,Rl)); z+=h; Rl-=.34
    Rl+=.34; rise=t.get('rise',1.7); cp=cap(Rl,rise); lathe(mb,(0,0,z),(0,0,1),cp,K['tk_green'],seg,5.)
    for j in range(16):
        a=TAU*j/16
        for (s0,r0),(s1,r1) in zip(cp,cp[1:-1]): mb.bar(Pc(O,a,r0,z+s0+.02),Pc(O,a,r1,z+s1+.02),.08,K['tk_seam'])
    rail(mb,K,O,Rl-.15,z,h=1.05); lathe(mb,(1.6,1.,z+rise*.8),(0,0,1),[(0,.32),(2.2,.32),(2.35,.55),(2.8,.55),(2.8,0)],K['tk_rust'],10)
    # the guide frame
    Ri=Rb+.3; Ro0=Ri+1.15; Ro1=Ri+.42; A=[TAU*(j+.5)/n for j in range(n)]; Ro=lambda q:Ro0+(Ro1-Ro0)*q/H
    for a in A: standard(mb,K,O,a,Ri,Ro0,Ro1,H)
    for k in (1,2,3):
        zt=H*k/3; Rg=(Ri+Ro(zt))/2
        for j in range(n): girder(mb,K,Pc(O,A[j],Rg,zt-1.1),Pc(O,A[j]+TAU/n,Rg,zt-1.1))
        z0=H*(k-1)/3+.2; z1=zt-1.2
        for j in range(n): mb.bar(Pc(O,A[j],Ri+.1,z0),Pc(O,A[j]+TAU/n,Ri+.1,z1),.05,fr); mb.bar(Pc(O,A[j]+TAU/n,Ri+.1,z0),Pc(O,A[j],Ri+.1,z1),.05,fr)
    for zt,Rq in tops:                                                                       # the carriages: where each lift's rim runs on the standards
        for a in A: mb.bar(Pc(O,a,Rq+.15,zt-.2),Pc(O,a,Ri,zt+.25),.22,dk)
    for j,a in enumerate(A):
        Rm=(Ri+Ro1)/2; mb.bar(Pc(O,a,Rm,H),Pc(O,a,Rm,H+.8),.1,dk)
        if j%3==1: mb.sphere(Pc(O,a,Rm,H+1.),.28,K['beacon'],8,5)
    s=t.get('screen'); ac=math.pi+(s.get('turn',0.) if s else 0.)
    if s:
        za,zc=s['z0'],s['z1']; Rs=Ro(za)+.55; a0=ac-s['arc']/2; a1=ac+s['arc']/2; W=Rs*s['arc']; nu,nv=s['dots']; mt=K['metal27']; ns=max(8,round(seg*s['arc']/TAU)); B=lambda k:a0+(a1-a0)*k/ns
        m=S5.led_mat('led_'+name+'_scr',f"{GEN}/{s['tex']}.png",s.get('st',4.5),nu,nv,max(1,round(W/1.6)),max(1,round((zc-za)/1.6)))
        for k in range(ns):
            b0,b1=B(k),B(k+1); mb.quad([Pc(O,b0,Rs,za),Pc(O,b1,Rs,za),Pc(O,b1,Rs,zc),Pc(O,b0,Rs,zc)],m,[(k/ns,0),((k+1)/ns,0),((k+1)/ns,1),(k/ns,1)])
            mb.quad([Pc(O,b1,Rs-.3,za),Pc(O,b0,Rs-.3,za),Pc(O,b0,Rs-.3,zc),Pc(O,b1,Rs-.3,zc)],dk)
            for q0,q1 in ((za-.4,za),(zc,zc+.4)):                                            # the steel frames above and below the cabinets
                mb.quad([Pc(O,b0,Rs+.08,q0),Pc(O,b1,Rs+.08,q0),Pc(O,b1,Rs+.08,q1),Pc(O,b0,Rs+.08,q1)],mt,[(b0*Rs/2,q0/2),(b1*Rs/2,q0/2),(b1*Rs/2,q1/2),(b0*Rs/2,q1/2)])
                mb.quad([Pc(O,b0,Rs-.35,q0),Pc(O,b1,Rs-.35,q0),Pc(O,b1,Rs+.08,q0),Pc(O,b0,Rs+.08,q0)],mt); mb.quad([Pc(O,b0,Rs+.08,q1),Pc(O,b1,Rs+.08,q1),Pc(O,b1,Rs-.35,q1),Pc(O,b0,Rs-.35,q1)],mt)
        for b,sg in ((a0,1),(a1,-1)):                                                        # its two ends: a plate, and an upright on the face
            mb.quad([Pc(O,b,Rs-.35,za-.4),Pc(O,b,Rs+.08,za-.4),Pc(O,b,Rs+.08,zc+.4),Pc(O,b,Rs-.35,zc+.4)],mt); d=.3/Rs
            mb.quad([Pc(O,min(b,b+sg*d),Rs+.08,za),Pc(O,max(b,b+sg*d),Rs+.08,za),Pc(O,max(b,b+sg*d),Rs+.08,zc),Pc(O,min(b,b+sg*d),Rs+.08,zc)],mt)
        for a in A:                                                                          # brackets back to the standards
            if a0-.05<a<a1+.05:
                for i in range(5): zz=za+(zc-za)*i/4; mb.bar(Pc(O,a,Ro(zz),zz),Pc(O,a,Rs-.3,zz),.14,fr)
        gallery(mb,K,O,Rs-.3,Rs+.95,za-.55,a0-.03,a1+.03)
        for k in (.2,.5,.8): a=a0+(a1-a0)*k; mb.bar(Pc(O,a,Rs-.1,zc+.4),Pc(O,a,Rs-.1,zc+r.uniform(2.,4.)),.05,dk)
        for i in range(5):                                                                   # what the picture throws on everything round it: a light for each part of it, in that part's colour
            for j in range(3):
                col,br=CY.tcol(s['tex'],(i/5,j/3,(i+1)/5,(j+1)/3)); CY.lamp(mb,Pc(O,a0+(a1-a0)*(i+.5)/5,Rs+2.4,za+(zc-za)*(j+.5)/3),col,SP*26.*br*W*(zc-za)/15,1.2)
    al=ac+(s['arc']/2+.32 if s else 1.2); ladder(mb,K,O,al,Ri+.3,zb,H)
    # light: a lamp on every standard at every tier (some of them throw real light on the lifts), floods from the tank's rim up the lower lift and from the top girders down on the crown
    for j,a in enumerate(A):
        for k in (1,2,3):
            zz=H*k/3-1.5; mb.sphere(Pc(O,a,Ri-.12,zz),.13,K['tk_work'],6,4)
            if (j+k)%2==0: CY.lamp(mb,Pc(O,a,Ri-.45,zz),K['SOD'],SP*(210 if k<3 else 320),.25)
        if j%2==0: CY.spot(mb,Pc(O,a,Rb+1.3,zb-.3),Pc(O,a,R,zb+7.),K['SOD'],SP*2600,75.)
        if j%3==0: CY.spot(mb,Pc(O,a,Ri-.3,H-1.4),(0,0,zb+sum(t['lifts'])),K['COOL'],SP*5200,60.)
    o=mb.build((x,y,0),S5.face(x,y),C); CY.lamps(mb,o,C); return o
# ------------------------------------------------------------------------------------------------ bullets
def bullets(t,K,C,r):
    """two lying pressure vessels on saddles at the holder's foot: nozzles, a manway, a relief valve, the pipe that joins them"""
    mb=MB(t['name']+'_b'); dk=K['dark']
    for i,(x0,x1,y,z,R,mat) in enumerate(t['bullets']):
        m=K[mat]; L=x1-x0; lathe(mb,(x0,y,z),(1,0,0),vessel(L,R,R*.55),m,20,3.,swap=True)
        for q in (.18,.82):
            xs=x0+L*q; mb.box(xs-.3,xs+.3,y-R*.8,y+R*.8,z-R-.5,z-R*.5,K['tk_frame'],2); lathe(mb,(xs-.08,y,z),(1,0,0),[(0,R+.03),(.16,R+.03)],K['tk_seam'],20)
        for q in (.3,.55,.72): xs=x0+L*q; lathe(mb,(xs,y,z+R-.1),(0,0,1),[(0,.14),(.5,.14),(.5,.24),(.58,.24)],dk,8)
        lathe(mb,(x0+L*.45,y-R+.1,z),(0,-1,0),[(0,.42),(.35,.42),(.35,.5),(.45,.5),(.45,0)],K['tk_rust'],12)
        mb.box(x0+L*.6,x0+L*.9,y-.5,y+.5,z+R+.4,z+R+.46,K['tk_deck'],2); srail(mb,K,(x0+L*.6,y-.5,z+R+.46),(x0+L*.9,y-.5,z+R+.46))
    (x0,x1,y,z,R,_),(_,_,y2,z2,R2,_)=t['bullets'][0],t['bullets'][-1]
    pipe(mb,K,[(x0+1.2,y-R-.5,z-R-1.),(x0+1.2,y-R-.5,z2),(x0+1.2,y2-R2-.3,z2+R2+1.2),(x1-1.,y2-R2-.3,z2+R2+1.2)],.16,K['tk_ochre'])
    mb.bar((x0-.4,y-R-.9,0),(x0-.4,y-R-.9,z2+R2+3.2),.1,dk); mb.sphere((x0-.4,y-R-.9,z2+R2+3.3),.16,K['tk_work'],6,4); CY.lamp(mb,(x0+.2,y-R-1.2,z2+R2+2.8),K['SOD'],K['sp']*900,.3)
    o=mb.build((0,0,0),0,C); CY.lamps(mb,o,C); return o
# ------------------------------------------------------------------------------------------------ the process structure
def structure(t,K,C,r):
    """an open steel frame of decks, as in any chemical plant: vessels stand on its levels and pipes thread through it. On top a sphere on its legs with the stair that
       winds over it; beside it a tall column with its galleries and caged ladders. A line runs across to the crown of the gasholder."""
    s=t['struct']; name=t['name']+'_s'; cx,cy=s['at']; hx,hy=s['half']; LV=s['levels']; zt=LV[-1]; mb=MB(name); fr=K['tk_frame']; dk=K['dark']; SP=K['sp']
    XS=[-hx,0,hx]; YS=[-hy,hy]
    for xx in XS:
        for yy in YS: mb.box(xx-.24,xx+.24,yy-.24,yy+.24,0,zt,fr,3)
    for li,z in enumerate(LV):
        for yy in YS: mb.box(-hx-.3,hx+.3,yy-.14,yy+.14,z-.6,z,fr,3)
        for xx in XS: mb.box(xx-.14,xx+.14,-hy,hy,z-.6,z,fr,3)
        nj=round(2*hx/1.6)
        for i in range(1,nj): xx=-hx+2*hx*i/nj; mb.box(xx-.06,xx+.06,-hy,hy,z-.32,z,fr,3)
        mb.box(-hx-.6,hx+.6,-hy-.6,hy+.6,z,z+.06,K['tk_deck'],3)
        E=[(-hx-.6,-hy-.6),(hx+.6,-hy-.6),(hx+.6,hy+.6),(-hx-.6,hy+.6)]
        for (xa,ya),(xb,yb) in zip(E,E[1:]+E[:1]): srail(mb,K,(xa,ya,z+.06),(xb,yb,z+.06))
        if li:                                                                               # bracing: every end bay, the long sides in turn
            z0=LV[li-1]; z1=z-.6
            for xx in (-hx,hx): mb.bar((xx,-hy,z0),(xx,hy,z1),.12,fr); mb.bar((xx,hy,z0),(xx,-hy,z1),.12,fr)
            xa,xb=(XS[0],XS[1]) if li%2 else (XS[1],XS[2])
            for yy in YS: mb.bar((xa,yy,z0),(xb,yy,z1),.12,fr); mb.bar((xb,yy,z0),(xa,yy,z1),.12,fr)
            for xx in (-hx*.5,hx*.5): fixture(mb,K,(xx,-hy+.5,z-.62),(.75,1,.92),SP*180,warm=False)
    # the sphere on the top deck
    q=s['sphere']; R=q['R']; c=V((q['x'],0,zt+R+1.4)); n=24
    lathe(mb,(c.x,c.y,c.z-R),(0,0,1),[(R-R*math.cos(math.pi*i/n),R*math.sin(math.pi*i/n)) for i in range(n+1)],K['tk_white'],36,5.)
    for la in (-.9,-.35,.2,.75): mb.ring((c.x,c.y,c.z+R*math.sin(la)),(0,0,1),R*math.cos(la)+.015,.035,K['tk_seam'],40)
    for k in range(4): a=math.pi*k/4+.2; mb.ring(c,(math.cos(a),math.sin(a),0),R+.015,.035,K['tk_seam'],48)
    L=[(c.x+R*.78*math.cos(TAU*(k+.5)/6),c.y+R*.78*math.sin(TAU*(k+.5)/6)) for k in range(6)]
    for (xa,ya),(xb,yb) in zip(L,L[1:]+L[:1]):
        tube(mb,(xa,ya,zt),(xa,ya,c.z-R*.3),.2,K['tk_white'],10); mb.bar((xa,ya,zt+.2),(xb,yb,c.z-R*.55),.06,dk); mb.bar((xb,yb,zt+.2),(xa,ya,c.z-R*.55),.06,dk)
    S=[]                                                                                     # the stair that winds over it
    for i in range(37): u=i/36; la=-.55+2.02*u; lo=-2.2+4.9*u; S.append((V((math.cos(la)*math.cos(lo),math.cos(la)*math.sin(lo),math.sin(la))),la))
    for i,((e0,l0),(e1,l1)) in enumerate(zip(S,S[1:])):
        p0=c+e0*(R+.35); p1=c+e1*(R+.35); h0=c+e0*(R+1.35); h1=c+e1*(R+1.35); mb.bar(p0,p1,.3,K['tk_deck'],h=.08); mb.bar(h0,h1,.04,dk)
        if i%2==0: mb.bar(p0,h0,.04,dk)
        if i%6==0: mb.bar(c+e0*R,p0,.06,dk)
    for dx in (-R-.6,R+.3): CY.spot(mb,(c.x+dx,-hy-.3,zt+.5),(c.x,c.y,c.z+.5),K['COOL'],SP*2600,70.)
    top=(c.x,c.y); gallery(mb,K,top,.2,1.5,c.z+R+.12); lathe(mb,(c.x+.4,c.y,c.z+R),(0,0,1),[(0,.16),(1.3,.16),(1.3,.3),(1.6,.3),(1.6,0)],dk,8); mb.bar((c.x-.3,c.y,c.z+R),(c.x-.3,c.y,c.z+R+2.6),.07,dk); mb.sphere((c.x-.3,c.y,c.z+R+2.75),.26,K['beacon'],8,5)
    # the column
    q=s['column']; cc=(q['x'],0); Rc=q['R']; zc=q['top']; z0=LV[0]+.6
    lathe(mb,(cc[0],0,0),(0,0,1),[(0,Rc+.35),(z0-.6,Rc+.35),(z0,Rc)],K['conc'][3],24,3.)
    lathe(mb,(cc[0],0,z0),(0,0,1),[(0,Rc),(zt-z0-6.,Rc)],K['tk_plate'],24,4.); lathe(mb,(cc[0],0,zt-6.),(0,0,1),[(0,Rc),(zc-zt+6.-Rc*.6,Rc)]+head(Rc,Rc*.6,5,zc-zt+6.-Rc*.6),K['tk_white'],24,5.)
    lathe(mb,(cc[0],0,zc-5.4),(0,0,1),[(0,Rc+.015),(1.6,Rc+.015)],K['tk_red'],24,3.); courses(mb,K,r,cc,Rc,zt-6.,zc-Rc*.6,24,2.4,5.)
    z=z0+3.
    while z<zc-2.: hoop(mb,cc,Rc,z,.16,.12,K['tk_rust'],24); z+=5.2
    G=[zt+5.5,zt+11.5]; a0,a1=math.pi-2.3,math.pi+1.9
    for i,g in enumerate(G): gallery(mb,K,cc,Rc+.02,Rc+1.15,g,a0,a1); fixture(mb,K,Pc(cc,math.pi-.6+i*.9,Rc+.5,g+2.3),(1,.62,.3),SP*220)
    ladder(mb,K,cc,math.pi+1.2,Rc,zt+.1,G[0]); ladder(mb,K,cc,math.pi-1.5,Rc,G[0],G[1]); ladder(mb,K,cc,math.pi+.9,Rc,G[1],zc-.4,cage=False)
    pipe(mb,K,[(cc[0],0,zc-.05),(cc[0],0,zc+.9),(cc[0]-.3,-Rc-.7,zc+.9),(cc[0]-.3,-Rc-.7,zt+.4)],.19,K['tk_rust'],10,4.2)
    mb.bar((cc[0]+.5,0,zc-.2),(cc[0]+.5,0,zc+3.4),.07,dk); mb.sphere((cc[0]+.5,0,zc+3.55),.26,K['beacon'],8,5)
    CY.spot(mb,(cc[0]-1.6,-hy-.3,zt+.5),(cc[0],0,zt+11.),K['SOD'],SP*2400,60.); CY.spot(mb,(cc[0]+1.4,-hy-.3,zt+.5),(cc[0],0,zc-3.),K['COOL'],SP*2400,45.)
    for z in LV[1:]:
        for i in range(5): mb.sphere((-hx+2*hx*(i+.5)/5,-hy-.55,z-.75),.11,K['tk_cool'],6,4)
    # vessels on the lower decks, seen through the holder's frame
    for li,(xa,xb,yy,Rv,mat) in s.get('drums',()):
        z=LV[li]; lathe(mb,(xa,yy,z+Rv+.55),(1,0,0),vessel(xb-xa,Rv,Rv*.55),K[mat],18,3.,swap=True)
        for k in (.2,.8): xs=xa+(xb-xa)*k; mb.box(xs-.25,xs+.25,yy-Rv*.8,yy+Rv*.8,z+.06,z+.55+Rv*.45,fr,2)
    # the line across to the holder's crown, and the risers that climb the frame
    hx_,hy_=t['at'][0]-cx,t['at'][1]-cy; zr=t.get('base',9.)+sum(t['lifts'])+t.get('rise',1.7)
    pipe(mb,K,[(hx_+.4,hy_+.3,zr-.3),(hx_+.4,hy_+.3,zr+2.6),(hx_+.4,-hy-1.1,zr+2.6),(hx_+.4,-hy-1.1,LV[-2]+.3)],.28,K['tk_ochre'],12,3.6)
    for i,(xx,rr,m) in enumerate(((-hx+1.2,.22,'tk_rust'),(-hx+1.9,.14,'tk_white'),(hx-2.4,.18,'tk_green'))): pipe(mb,K,[(xx,-hy-.9,0),(xx,-hy-.9,LV[2+i%2]+1.),(xx,-hy+.6,LV[2+i%2]+1.)],rr,K[m],10,4.)
    o=mb.build((cx,cy,0),0,C); CY.lamps(mb,o,C); return o
def build(t,K,C,r):
    gasholder(t,K,C,r); structure(t,K,C,r)
    if t.get('bullets'): bullets(t,K,C,r)
