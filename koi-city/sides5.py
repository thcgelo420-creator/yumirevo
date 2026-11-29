# V5 sides: three sketches built from the centre's own things: round shapes, water screens, pink rings, lit glass. LOW and BRIGHT.
#   sk=a  Siblings   small round towers, little brothers of the hero
#   sk=b  Terraces   low round hills of glass terraces stepping back from the street, trees on every step
#   sk=c  Lily pads  slim stems carrying wide round discs; from the street you look up at their glowing undersides
# No words, no signs, no bridge. Poles and wires stay (near.py). Pick one with the build argument sk=a|b|c.
import bpy, bmesh, math, random
from lib import *
from cyber import shell, annulus
from mathutils import Vector
TAU=2*math.pi
def face(x,y): return math.atan2(-x,y)        # turn a round thing so its front (u=.5) looks at the camera
def kit(M,arg):
    K=dict(M); e=float(arg('s5e','1'))
    K['dk']=plain('dark_metal',(.02,.022,.025),.45,.9); K['slab']=plain('s5_slab',(.1,.12,.17),.45); K['stem']=emissive('s5_stem',(.2,.45,1),.07*e,base=(.3,.36,.5),rough=.3)
    K['line']={k:emissive('s5_line_'+k,c,s*e) for k,(c,s) in {'c':((.1,.75,1),1.6),'p':((1,.06,.38),2.4),'w':((.7,.9,1),2.2)}.items()}
    rooms=[((.5,.8,1),.34),((.62,.86,1),.42),((.35,.7,1),.28),((1,.3,.6),.3),((.3,.5,.8),.12)]; K['ceilw']=[4,3,3,.8,1.2]
    K['ceil']=[emissive(f'room_s5_{i}',c,s*e,base=(.3,.3,.32),rough=.9) for i,(c,s) in enumerate(rooms)]
    K['core']=emissive('room_s5c',(.4,.72,1),.1*e,base=(.2,.2,.24),rough=.9)
    K['leaf']=[emissive(f's5_leaf{i}',c,.12*e,base=tuple(v*.5 for v in c),rough=.6) for i,c in enumerate([(.2,.8,.5),(.14,.65,.58),(.3,.85,.4)])]; K['trunk']=plain('s5_trunk',(.05,.04,.035),.8)
    K['e']=e; K['wst']=float(arg('s5w','8')); K['rst']=float(arg('s5r','2.6')); K['pst']=float(arg('s5p','5'))
    return K
def wrap_mat(K,name,tex,R,h,pitch=.16): return emissive('led_'+name,(1,1,1),K['wst']*K['e'],tex=f'{GEN}/{tex}.png',pixel=(TAU*R/pitch,h/pitch))
def ring_mat(K,name,R,h,pitch=.16): return emissive('led_ring_'+name,(1,1,1),K['rst']*K['e'],tex=f'{GEN}/ring_s5.png',pixel=(TAU*R/pitch,h/pitch))
def smooth(o):
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4); bm.to_mesh(o.data); bm.free()
    for p in o.data.polygons: p.use_smooth=True
    try: o.data.set_sharp_from_angle(angle=math.radians(35))
    except Exception as e: print('sharp',e)
    return o
def tgt(name,loc,aim,size,color,power,c):
    """soft light standing in the street, aimed at a building from below; never seen itself"""
    l=bpy.data.lights.new(name,'AREA'); l.shape='SQUARE'; l.size=size; l.color=color; l.energy=power
    o=bpy.data.objects.new(name,l); o.location=loc; o.rotation_euler=(Vector(aim)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; link(o,c); return o
def glow(name,loc,color,power,c,rad=.5):
    l=bpy.data.lights.new(name,'POINT'); l.color=color; l.energy=power; l.shadow_soft_size=rad
    o=bpy.data.objects.new(name,l); o.location=loc; o.visible_camera=False; link(o,c); return o
def arc(mb,R,z0,z1,mat,a0,a1,n):
    p=lambda a,z:(-R*math.sin(a),R*math.cos(a),z)
    for k in range(n):
        b0=a0+(a1-a0)*k/n; b1=a0+(a1-a0)*(k+1)/n; mb.quad([p(b0,z0),p(b1,z0),p(b1,z1),p(b0,z1)],mat)
def sector(mb,R0,R1,z,mat,a0,a1,n):
    """a piece of a flat ring; faces down when R1>R0"""
    p=lambda a,R:(-R*math.sin(a),R*math.cos(a),z)
    for k in range(n):
        b0=a0+(a1-a0)*k/n; b1=a0+(a1-a0)*(k+1)/n; mb.quad([p(b0,R0),p(b1,R0),p(b1,R1),p(b0,R1)],mat)
def floors(mb,r,K,R,z0,n,fh,seg=72):
    """n glass floors of a round building as you see them from the street: dark slab edges and mullions, and through the glass a ring of softly lit ceilings, each room a little different"""
    Rc=max(R-3.4,R*.4); u=lambda a,z:(a*TAU*R/3.,z/3.); nb=max(8,int(TAU*R/4.4)); sub=max(2,seg//nb); p=lambda a,q,z:(-q*math.sin(a),q*math.cos(a),z)
    for k in range(n+1): shell(mb,R+.22,z0+k*fh-.16,z0+k*fh+.16,K['slab'],u,seg)
    for k in range(n):
        z=z0+k*fh; off=r.uniform(0,TAU); za,zb=z+.16,z+fh-.16; shell(mb,R,za,zb,K['glass'],u,seg); shell(mb,Rc,za,zb,K['core'],u,seg)
        for j in range(nb):
            a0=off+TAU*j/nb; a1=off+TAU*(j+1)/nb; sector(mb,Rc,R+.2,zb-.01,r.choices(K['ceil'],K['ceilw'])[0],a0,a1,sub)
            for a in (a0,(a0+a1)/2):                                                                         # mullions
                da=.06/R; mb.quad([p(a-da,R+.04,za),p(a+da,R+.04,za),p(a+da,R+.04,zb),p(a-da,R+.04,zb)],K['dk'])
def tree(mb,r,K,x,y,z,h):
    """a small garden tree: a short trunk under a dome of leaves that glows a little, as if lit from the planting below"""
    mb.bar((x,y,z),(x+r.uniform(-.15,.15),y+r.uniform(-.15,.15),z+h*.5),.14,K['trunk'])
    for _ in range(r.randint(9,13)):
        a=r.uniform(0,TAU); f=math.sqrt(r.random()); q=h*.3*f
        mb.sphere((x+q*math.cos(a),y+q*math.sin(a),z+h*(.45+.45*r.random()*(1-.6*f*f))),h*r.uniform(.14,.22),r.choice(K['leaf']),7,4,r.uniform(.65,.9))
# ------------------------------------------------------------------------------------------------ A: siblings (chosen; built for real)
# Same means as the centre: a photographed curtain wall with its own lit offices (ambientCG Facade009, 4K because we stand close), LED walls made of diodes and cabinets,
# brushed dark metal for every frame, louvres, housing and rail, and real trees (Poly Haven) in the roof gardens. The sketch version used flat glass and ball trees.
FH=3.9; TILE=FH*16                      # Facade009 holds 16 floors and 32 window bays to a tile; at this size a floor is 3.9 m and a bay 1.95 m
# which offices are lit in that photograph: one number per floor (bottom to top), one bit per bay (highest bit = first bay). Most of it is dark, so each tower looks for a lit stretch to turn toward the street.
F9LIT=[0x202000,0x61806,0x187807e,0x1ff18063,0x1807ff00,0xe41e1fe7,0x9060001,0x4173c1e0,0x240103f,0x4000c,0xffccfc00,0xc30000,0xc0001618,0xc1e7000,0xc000007,0x834100c3]
def lit_offset(r,nb,n,lo=.55,hi=.85):
    """where to start in the photograph (floor k0, bay j0) so that the n floors facing the camera have between lo and hi of their offices lit"""
    js=range(math.ceil(.27*nb),math.floor(.73*nb)+1); best=[]; alt=[]
    for k0 in range(16):
        for j0 in range(32):
            f=sum((F9LIT[(k0+i)%16]>>(31-(j0+j)%32))&1 for i in range(n) for j in js)/(n*len(js))
            (best if lo<=f<=hi else alt).append((f,k0,j0))
    if best: f,k0,j0=r.choice(best)
    else: f,k0,j0=max(alt)
    return k0,j0
def P(a,q,z): return (-q*math.sin(a),q*math.cos(a),z)
def muv(R,t=2.): return lambda f,z:(f*TAU*R/t,z/t)                          # metres -> tile units for the photographed metals
def frustum(mb,R0,z0,R1,z1,mat,seg,uvf):
    for k in range(seg):
        f0=k/seg; f1=(k+1)/seg; mb.quad([P(TAU*f0,R0,z0),P(TAU*f1,R0,z0),P(TAU*f1,R1,z1),P(TAU*f0,R1,z1)],mat,[uvf(f0,z0),uvf(f1,z0),uvf(f1,z1),uvf(f0,z1)])
def band(mb,R,Rin,z0,z1,mat,seg):
    """a ring of metal standing proud of the wall behind it (Rin), closed above and below"""
    shell(mb,R,z0,z1,mat,muv(R),seg); annulus(mb,Rin,R,z0,mat,seg); annulus(mb,R,Rin,z1,mat,seg)
def fin(mb,a,r0,r1,z0,z1,w,mat):
    """a thin vertical blade standing off a round wall"""
    d0=w/(2*r0); d1=w/(2*r1); A=[P(a-d0,r0,z0),P(a+d0,r0,z0),P(a+d1,r1,z0),P(a-d1,r1,z0)]; B=[(q[0],q[1],z1) for q in A]
    for i,j in ((3,2),(0,3),(2,1)): mb.quad([A[i],A[j],B[j],B[i]],mat,[(0,z0/2),(w/2,z0/2),(w/2,z1/2),(0,z1/2)])
def led_mat(name,tex,st,nu,nv,cu,cv,gap=.3,seam=.55):
    """LED wall: the picture, the lattice of its diodes (nu x nv) and the faint seams of the cabinets it is assembled from (cu x cv)"""
    m=bpy.data.materials.get(name)
    if m: return m
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; N=nt.nodes; L=nt.links; b=N['Principled BSDF']
    b.inputs['Base Color'].default_value=(.012,.012,.015,1); b.inputs['Roughness'].default_value=.3; b.inputs['Emission Strength'].default_value=st
    t=tex_node(nt,tex,'sRGB'); uv=N.new('ShaderNodeUVMap'); sep=N.new('ShaderNodeSeparateXYZ'); L.new(uv.outputs[0],sep.inputs[0])
    def grid(nx,ny,lo,hi,d0,d1):
        acc=None
        for ax,n in ((0,nx),(1,ny)):
            q=N.new('ShaderNodeMath'); q.operation='MULTIPLY'; q.inputs[1].default_value=n; L.new(sep.outputs[ax],q.inputs[0])
            f=N.new('ShaderNodeMath'); f.operation='FRACT'; L.new(q.outputs[0],f.inputs[0])
            d=N.new('ShaderNodeMath'); d.operation='SUBTRACT'; d.inputs[1].default_value=.5; L.new(f.outputs[0],d.inputs[0])
            ab=N.new('ShaderNodeMath'); ab.operation='ABSOLUTE'; L.new(d.outputs[0],ab.inputs[0])
            mr=N.new('ShaderNodeMapRange'); mr.inputs[1].default_value=d0; mr.inputs[2].default_value=d1; mr.inputs[3].default_value=hi; mr.inputs[4].default_value=lo; L.new(ab.outputs[0],mr.inputs[0])
            if acc is None: acc=mr.outputs[0]
            else:
                mm=N.new('ShaderNodeMath'); mm.operation='MULTIPLY'; L.new(acc,mm.inputs[0]); L.new(mr.outputs[0],mm.inputs[1]); acc=mm.outputs[0]
        return acc
    k=N.new('ShaderNodeMath'); k.operation='MULTIPLY'; L.new(grid(nu,nv,gap,1.12,.34,.48),k.inputs[0]); L.new(grid(cu,cv,seam,1.,.47,.5),k.inputs[1])
    mx=N.new('ShaderNodeMixRGB'); mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; L.new(t.outputs[0],mx.inputs[1]); L.new(k.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],b.inputs['Emission Color'])
    return m
def curtain(mb,r,K,R,z0,n,seg):
    """n floors of photographed curtain wall wrapped round the tower. Slab edges and mullions are real metal standing off the glass, placed where the photograph has them."""
    nb=max(8,round(TAU*R/(TILE/32))); k0,j0=lit_offset(r,nb,n); u0=j0/32; mt=K['metal']
    shell(mb,R,z0,z0+n*FH,K['fac'],lambda f,z:(u0+f*nb/32,(z-z0)/TILE+k0/16),seg)
    for k in range(n+1): band(mb,R+.1,R,z0+k*FH-.16,z0+k*FH+.16,mt,seg)
    for j in range(nb):
        for k in range(n): fin(mb,TAU*j/nb,R,R+.12,z0+k*FH+.16,z0+(k+1)*FH-.16,.06,mt)
def louvre(mb,K,R,z0,h,seg):
    """plant floor behind metal louvres: blades tilted so the rain runs off, dark behind"""
    n=max(3,round(h/.24)); d=h/n; shell(mb,R-.14,z0,z0+h,K['dk'],muv(R),seg)
    for i in range(n): frustum(mb,R+.04,z0+i*d,R-.1,z0+(i+.82)*d,K['metal'],seg,muv(R))
def drum(mb,K,name,R,z0,h,tex,seg,pitch):
    """the water screen: an LED wall between two steel frames"""
    C=TAU*R; fr=.24; za,zb=z0+fr,z0+h-fr
    shell(mb,R,za,zb,led_mat('led_'+name,f'{GEN}/{tex}.png',K['wst']*K['e'],C/pitch,(zb-za)/pitch,round(C/1.2),max(1,round((zb-za)/1.2))),lambda f,z:(f,(z-za)/(zb-za)),seg)
    band(mb,R+.12,R-.3,z0,za,K['metal'],seg); band(mb,R+.12,R-.3,zb,z0+h,K['metal'],seg)
def pring(mb,K,name,R,Rin,z0,h,seg,pitch,tex='ring_s5'):
    """the pink ring: a band of LED in a metal housing that stands out from the tower"""
    C=TAU*R; cap=.26; za,zb=z0+cap,z0+h-cap
    shell(mb,R,za,zb,led_mat('led_ring_'+name,f'{GEN}/{tex}.png',K['rst']*K['e'],C/pitch/2,(zb-za)/pitch,round(C/2.4),1,gap=.45),lambda f,z:(f*2,(z-za)/(zb-za)),seg)
    band(mb,R+.14,Rin,z0,za,K['metal'],seg); band(mb,R+.14,Rin,zb,z0+h,K['metal'],seg)
def roof(mb,r,K,R,z,seg,plants):
    """roof garden: deck, metal coping, a glass balustrade on posts, and the places where trees and shrubs go (planted after the tower is built)"""
    mt=K['metal']; band(mb,R+.16,R,z-.16,z+.2,mt,seg); annulus(mb,R+.16,.01,z+.2,K['deck'],seg)
    rb=R-.12; shell(mb,rb,z+.2,z+1.3,K['glass'],muv(rb),seg); band(mb,rb+.04,rb-.04,z+1.27,z+1.34,mt,seg)
    for j in range(max(12,round(TAU*rb/1.5))): fin(mb,TAU*j/max(12,round(TAU*rb/1.5)),rb,rb+.05,z+.2,z+1.3,.05,mt)
    nt=max(3,round(TAU*(R-1.9)/4.6))
    for j in range(nt):
        a=TAU*(j+r.uniform(-.2,.2))/nt; q=max(.4,R-1.9-r.uniform(0,1.)); plants.append(('tree',q*math.cos(a),q*math.sin(a),z+.2,r.uniform(3.6,5.4),r.uniform(0,TAU)))
    if R>6.5: plants.append(('tree',r.uniform(-.8,.8),r.uniform(-.8,.8),z+.2,r.uniform(5.,6.2),r.uniform(0,TAU)))
    ns=round(TAU*(R-.75)/1.15)
    for j in range(ns):
        a=TAU*(j+r.uniform(-.3,.3))/ns; q=R-.75-r.uniform(0,.5); plants.append(('shrub',q*math.cos(a),q*math.sin(a),z+.2,r.uniform(1.1,1.9),r.uniform(0,TAU)))
def sibling(name,x,y,R,parts,K,C,r,tex='ws_a',seg=128,mast=0.):
    """a small round tower in the hero's language. parts, bottom to top (heights in metres, dR = change of radius):
       ('glass',floors[,dR]) ('louvre',h[,dR]) ('water',h[,dR]) ('ring',h[,dR]) ('line',colour) ('roof',)"""
    mb=MB(name); z=0.; mt=K['metal']; prev=None; rr=R; plants=[]; pitch=max(.14,math.hypot(x,y)/200)        # diodes look the same size on every screen, as on the hero
    for i,p in enumerate(parts):
        k=p[0]
        if k in('glass','louvre','water','ring'):
            rr=R+(p[2] if len(p)>2 else (.9 if k=='ring' else 0.))
            if prev is not None and abs(prev-rr)>.01: annulus(mb,prev,rr,z,mt,seg)                           # close the step between two radii (faces down when the upper part is wider)
            prev=rr
        if k=='glass': curtain(mb,r,K,rr,z,p[1],seg); z+=p[1]*FH
        elif k=='louvre': louvre(mb,K,rr,z,p[1],seg); z+=p[1]
        elif k=='water': drum(mb,K,f's5_{name}_{i}',rr,z,p[1],tex,seg,pitch); z+=p[1]; prev=rr+.12
        elif k=='ring': pring(mb,K,f's5_{name}_{i}',rr,R-1.,z,p[1],seg,pitch*.6); z+=p[1]; prev=rr+.14
        elif k=='line': band(mb,rr+.24,rr,z-.035,z+.035,K['line'][p[1]],seg)
        elif k=='roof': roof(mb,r,K,rr,z,seg,plants)
    if mast: mb.cone((0,0,z+.2),.32,.1,mast,mt,10); mb.sphere((0,0,z+.2+mast+.3),.34,emissive('beacon_red',(1,.05,.03),120),10,6)
    o=smooth(mb.build((x,y,0),face(x,y),C))
    for kind,px,py,pz,h,rot in plants:
        src=K['tree'] if kind=='tree' else r.choice(K['shrubs']); i=inst(src,(px,py,pz),(0,0,rot),h/src.dimensions.z,C,f'{name}_{kind}'); i.parent=o
    if plants: glow(name+'_g',(x,y,z+1.6),(.62,.95,1),float(K['gl'])*(rr/5.6)**2*K['e'],C,.8)
    return o,z
def sk_a(sc,arg,K,C,r):
    UP=float(arg('up','260'))
    K['fac']=pbr('Facade009',emit=float(arg('s5g','.8')),emit_tint=(.72,.9,1),color_mul=.55,rough_mul=.5,wet=.5,name='s5_fac',res='4K')
    K['metal']=pbr('Metal027',wet=.45,color_mul=.9,name='s5_metal'); K['deck']=pbr('Concrete034',wet=.5,color_mul=.5,name='s5_deck'); K['gl']=arg('s5gl','2200')
    try:
        if arg('plants','1')=='0': raise RuntimeError('plants=0')
        K['tree']=append_objs('jacaranda_tree',['jacaranda_tree_LOD1'])['jacaranda_tree_LOD1']; sh=append_objs('shrub_02',[f'shrub_02_{c}_LOD1' for c in 'abcd']); K['shrubs']=[sh[n] for n in sorted(sh)]
    except Exception as e: print('plants fail',e); K['tree']=None
    T=[ # name x y R parts tex mast      (real heights rise toward the hero; on screen the roofs step down toward it)
      ('L1_a',-27,32,6.5,[('glass',2,1.2),('line','w'),('louvre',.8,.2),('water',9.6),('ring',1.3),('glass',1,-.9),('roof',)],'ws_a',0),
      ('L1_b',-27,52,8.,[('glass',3,1.4),('line','w'),('louvre',.9,.2),('water',13.5),('ring',1.5),('glass',2,-1.),('roof',)],'ws_c',0),
      ('L2_a',-36,84,10.5,[('glass',4,1.6),('line','w'),('louvre',1.,.2),('water',19.),('ring',1.8),('glass',3,-1.2),('roof',)],'ws_b',9.),
      ('R1_a',27,32,6.,[('glass',2,1.2),('line','w'),('louvre',.8,.2),('water',7.6),('ring',1.2),('glass',1,-.9),('roof',)],'ws_b',0),
      ('R1_b',33,54,7.5,[('glass',3,1.4),('line','w'),('louvre',.9,.2),('water',11.5),('ring',1.4),('glass',2,-1.),('roof',)],'ws_a',0),
      ('R2_a',47,88,10.,[('glass',4,1.6),('line','w'),('louvre',1.,.2),('water',17.),('ring',1.8),('glass',3,-1.2),('roof',)],'ws_c',8.)]
    for n,x,y,R,parts,tex,mast in T:
        if K['tree'] is None: parts=[q for q in parts if q[0]!='roof']
        o,H=sibling(n,x,y,R,parts,K,C,r,tex,mast=mast); d=math.hypot(x,y); k=(d-R-3.5)/d
        tgt(n+'_up',(x*k,y*k,1.2),(x,y,H*.55),R*.9,(.25,.6,1),UP*(R/6.5)**2*K['e'],C)
# ------------------------------------------------------------------------------------------------ B: terraces
def hill(name,cx,cy,R0,n,K,C,r,fh=3.9,step=(2.,2.6),water=None,tex='ww_b',pink=None,seg=96):
    """a round hill of glass terraces: every level is a smaller circle pushed away from us, so the steps open toward the street"""
    mb=MB(name); d=math.hypot(cx,cy); ax,ay=cx/d,cy/d; R=R0; ox=oy=0.; z=0.; u=lambda a,zz:(a*8,zz/4); sl=K['slab']
    for k in range(n):
        mb.t=(ox,oy,0); zt=z+fh
        if k==water:
            shell(mb,R,z,zt,wrap_mat(K,f's5_{name}',tex,R,fh),lambda a,zz,z0=z:(a*2,(zz-z0)/fh),seg)
        else: floors(mb,r,K,R,z,1,fh,seg)
        shell(mb,R+.75,zt-.16,zt+.2,sl,u,seg); annulus(mb,R,R+.75,zt-.16,sl,seg); annulus(mb,R+.75,.01,zt+.2,sl,seg)          # the slab reaches out over the glass
        if k==pink: shell(mb,R+.78,zt-.5,zt+.3,ring_mat(K,f's5_{name}',R+.78,.8),lambda a,zz,z0=zt-.5:(a*2,(zz-z0)/.8),seg)
        else: shell(mb,R+.78,zt-.08,zt+.2,K['line']['c'],u,seg)                                                               # a thin line of light on every slab edge
        shell(mb,R+.55,zt+.2,zt+1.25,K['glass'],u,seg)
        Rn=R-r.uniform(*step) if k<n-1 else 0.; sh=(R-Rn)*.78 if Rn else 0.; nx,ny=ox+ax*sh,oy+ay*sh
        mb.t=(0,0,0); m=max(5,int(TAU*(R-1.5)/5.6))
        for j in range(m if Rn else max(4,m//2)):
            a=TAU*(j+r.uniform(-.3,.3))/m; q=(R-1.5) if Rn else r.uniform(.5,max(.6,R-1.6)); px,py=ox+q*math.cos(a),oy+q*math.sin(a)
            if not Rn or math.hypot(px-nx,py-ny)>Rn+1.4: tree(mb,r,K,px,py,zt+.2,r.uniform(2.2,3.4) if Rn else r.uniform(3.,4.4))
        ox,oy=nx,ny; R=Rn; z=zt
    o=smooth(mb.build((cx,cy,0),0,C)); glow(name+'_g',(cx+ox,cy+oy,z+1.5),(.45,.95,.9),320*K['e'],C,.6)
    return o,z
def sk_b(sc,arg,K,C,r):
    UP=float(arg('up','260'))
    for n,x,y,R0,lv,wl,pk,tex in (('L1_a',-33,31,17.,7,3,6,'ww_a'),('L2_a',-49,82,24.,10,5,9,'ww_b'),('R1_a',34,30,15.,6,2,5,'ww_c'),('R2_a',58,80,22.,9,4,8,'ww_a')):
        o,H=hill(n,x,y,R0,lv,K,C,r,water=wl,pink=pk,tex=tex); d=math.hypot(x,y); k=(d-R0-4)/d
        tgt(n+'_up',(x*k,y*k,1.2),(x,y,H*.6),R0*.6,(.25,.6,1),UP*(R0/15.)**2*K['e'],C)
# ------------------------------------------------------------------------------------------------ C: lily pads
def pad(name,x,y,z,R,K,C,r,tex='pad_a',tilt=7.,notch=20.,rim='p',stem=.65,drum=None,seg=72):
    """a slim stem carrying a wide round disc. The underside is water; the rim is one line of light. drum=(z0,floors,fh,R): a round glass room around the stem"""
    rz=face(x,y); st=K['stem']; fl=R*.3
    mb=MB(name+'_s'); mb.cyl((0,0,0),'z',stem,z-fl,st,24,2); mb.cone((0,0,z-fl-.01),stem,R*.34,fl,st,36)                       # the stem flares out under the pad
    mb.box(-.05,.05,-stem-.03,-stem+.02,3.,z-fl,K['line']['c'],1)                                                              # one thin line of light up the side that faces us
    if drum:
        z0,n,fh,Rd=drum; floors(mb,r,K,Rd,z0,n,fh,56); annulus(mb,stem,Rd+.22,z0-.16,K['slab'],56); annulus(mb,Rd+.22,stem,z0+n*fh+.16,K['slab'],56)
        shell(mb,Rd+.26,z0+n*fh+.02,z0+n*fh+.14,K['line']['c'],lambda a,zz:(a,zz),56)
    smooth(mb.build((x,y,0),rz,C))
    mb=MB(name); th=max(.45,R*.06); na=r.uniform(-.9,.9); a0=math.radians(notch)/2
    m=emissive('led_'+name,(1,1,1),K['pst']*K['e'],tex=f'{GEN}/{tex}.png',pixel=(2*R/.16,2*R/.16)); dk=K['dk']; ln=K['line'][rim]
    P=lambda a,q,zz:(q*math.sin(a+na),q*math.cos(a+na),zz); uv=lambda p:(.5+p[0]/(2*R),.5+p[1]/(2*R))
    for k in range(seg):
        a=a0+(TAU-2*a0)*k/seg; b=a0+(TAU-2*a0)*(k+1)/seg; A,B=P(a,R,-th),P(b,R,-th); c=(0,0,-th)
        mb.quad([c,A,B],m,[uv(c),uv(A),uv(B)]); mb.quad([(0,0,0),P(b,R,0),P(a,R,0)],dk,[(0,0),(1,0),(1,1)])                   # underside: water. top: dark
        mb.quad([A,B,P(b,R+.05,0),P(a,R+.05,0)],ln,[(0,0),(1,0),(1,1),(0,1)])                                                  # rim
    for a in (a0,TAU-a0): mb.quad([(0,0,-th),P(a,R,-th),P(a,R,0),(0,0,0)],ln,[(0,0),(1,0),(1,1),(0,1)])                        # the two cut edges of the notch
    o=mb.build((x,y,z),rz,C); o.rotation_euler=(-math.radians(tilt),0,rz); return o
def sk_c(sc,arg,K,C,r):
    T=[ # name x y z R tex rim drum
      ('L1_p0',-18,24,15.,6.5,'pad_a','p',None),('L1_p1',-28,41,24.,9.5,'pad_b','c',(8.,2,4.,4.6)),('L1_p2',-17,52,11.,5.,'pad_c','p',None),
      ('L2_p3',-39,68,34.,12.,'pad_a','p',(11.,3,4.,6.)),('L2_p4',-60,100,50.,16.,'pad_b','c',None),
      ('R1_p0',22,22,13.,6.,'pad_b','c',None),('R1_p1',31,39,21.,8.5,'pad_a','p',(7.5,2,4.,4.4)),('R1_p2',24,56,15.,6.,'pad_c','p',None),
      ('R2_p3',46,68,31.,11.,'pad_c','p',(10.,3,4.,5.6)),('R2_p4',66,102,46.,15.,'pad_a','p',None),
      ('L1_p5',-34,30,9.5,4.5,'pad_b','c',None),('L2_p6',-27,90,21.,7.,'pad_c','p',None),('R2_p6',39,94,23.,7.5,'pad_b','c',None)]
    for n,x,y,z,R,tex,rim,drum in T: pad(n,x,y,z,R,K,C,r,tex,tilt=float(arg('tilt','7')),rim=rim,stem=.5+R*.035,drum=drum)
def build(sc,arg,M,C):
    K=kit(M,arg); r=random.Random(int(arg('seed','50'))); {'a':sk_a,'b':sk_b,'c':sk_c}[arg('sk','a')](sc,arg,K,C,r)
