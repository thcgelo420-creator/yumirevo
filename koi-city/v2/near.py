import bpy, math, random, os
from lib import *
R=random.Random(7)
def mats():
    M={}
    M['conc']=[pbr('Concrete034',wet=.45,color_mul=.38),pbr('Concrete036',wet=.45,color_mul=.34),pbr('Concrete042A',wet=.4,color_mul=.4),pbr('Concrete031',wet=.45,color_mul=.34)]
    M['plaster']=[pbr('PaintedPlaster017',wet=.35,color_mul=.42),pbr('Concrete031',wet=.3,color_mul=.5,name='plasterB')]
    M['metal']=pbr('Metal064',wet=.2,color_mul=.6); M['rust']=pbr('Rust009',color_mul=.7); M['corr']=pbr('CorrugatedSteel007A',wet=.3,color_mul=.6)
    M['pmetal']=pbr('PaintedMetal006',wet=.3,color_mul=.6); M['dark']=plain('dark_metal2',(.015,.016,.018),.4,.8)
    M['rubber']=plain('rubber',(.008,.008,.008),.55,0)
    # architectural glass: see-through + sharp reflection
    g=bpy.data.materials.new('winglass'); g.use_nodes=True; nt=g.node_tree; nt.nodes.clear()
    o=nt.nodes.new('ShaderNodeOutputMaterial'); mx=nt.nodes.new('ShaderNodeMixShader'); tr=nt.nodes.new('ShaderNodeBsdfTransparent'); gl=nt.nodes.new('ShaderNodeBsdfGlossy'); fr=nt.nodes.new('ShaderNodeFresnel')
    tr.inputs[0].default_value=(.62,.7,.68,1); gl.inputs['Roughness'].default_value=.04; fr.inputs[0].default_value=1.9
    nt.links.new(fr.outputs[0],mx.inputs[0]); nt.links.new(tr.outputs[0],mx.inputs[1]); nt.links.new(gl.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0])
    M['glass']=g
    rooms=[((.55,.8,1),5),((.75,.9,1),4.5),((.3,.9,1),3.5),((1,.3,.6),3),((.6,.4,1),3),((1,.72,.45),3),((.2,1,.8),2.5),((1,.15,.3),2.2),((.9,.95,1),5)]
    M['neon']=[emissive('neon_p',(1,.1,.45),20),emissive('neon_c',(.1,.9,1),18),emissive('neon_v',(.5,.25,1),18),emissive('neon_r',(1,.1,.1),18)]
    M['room']=[emissive(f'room{i}',c,s*.55,base=(.3,.25,.2),rough=.9) for i,(c,s) in enumerate(rooms)]
    M['roomdark']=plain('roomdark',(.03,.03,.035),.9)
    M['curtain']=[]
    for i,cc in enumerate([(.75,.7,.6),(.8,.8,.78),(.55,.4,.3),(.35,.45,.5),(.7,.5,.5)]):
        m=bpy.data.materials.new(f'curtain{i}'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value=cc+(1,); b.inputs['Roughness'].default_value=.9; b.inputs['Transmission Weight'].default_value=.0
        b.inputs['Subsurface Weight'].default_value=0
        # cheap translucency: diffuse + translucent
        nt.nodes.remove(b); o=nt.nodes['Material Output']; d=nt.nodes.new('ShaderNodeBsdfDiffuse'); t=nt.nodes.new('ShaderNodeBsdfTranslucent'); mx=nt.nodes.new('ShaderNodeMixShader')
        d.inputs[0].default_value=cc+(1,); t.inputs[0].default_value=cc+(1,); mx.inputs[0].default_value=.55
        nt.links.new(d.outputs[0],mx.inputs[1]); nt.links.new(t.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0]); M['curtain'].append(m)
    M['cloth']=[plain(f'cloth{i}',c,.9) for i,c in enumerate([(.6,.6,.62),(.5,.1,.1),(.1,.2,.45),(.7,.65,.5),(.15,.15,.16),(.2,.4,.3)])]
    M['lamp']=emissive('ceil_lamp',(1,.9,.75),60)
    return M
LB=['lb_kissa','lb_shoten','lb_yakkyoku','lb_ramen','lb_hotel','lb_sakaba','lb_mimei','lb_koi','lb_denki','lb_yu']
def lightbox_mat(n,strength=9): return emissive('m_'+n,(1,1,1),strength,tex=f'{GEN}/{n}.png',base=(.02,.02,.02))
def block(name,ox,oy,rz,nb,nf,M,c,bay=3.2,fl=3.0,depth=14,lit=.42,signs=4,seed=0,ac=None,roofstuff=True,endscreen=None,endfac=None,neon=0):
    r=random.Random(seed); mb=MB(name); L=nb*bay; H=nf*fl
    conc=r.choice(M['conc']); wall=r.choice(M['plaster']); RD=3.2   # room depth
    mb.box(0,L,RD,depth,0,H,conc,6)                      # solid core behind rooms
    mb.box(-.25,0,-.3,depth,0,H+.9,conc,6); mb.box(L,L+.25,-.3,depth,0,H+.9,conc,6)   # end walls
    if endfac:   # gable ends carry photographed window facades instead of blank concrete
        fm=pbr(endfac,emit=3.0,emit_tint=(.7,.9,1),name=f'{endfac}_end_{name}',color_mul=.5,wet=.3)
        for xa,xb in ((-.33,-.25),(L+.25,L+.33)):
            i=len(mb.v); mb.box(xa,xb,RD+.4,depth-.4,fl,H-.2,fm,20)
    for i in range(nb+1): mb.box(i*bay-.22,i*bay+.22,-.28,RD,0,H,conc,5)                  # columns + partitions
    for k in range(nf+1): mb.box(0,L,-.36 if k%1==0 else 0,RD,k*fl-.42,k*fl+.3,conc,5)    # beams + slabs
    mb.box(-.25,L+.25,-.36,.1,H+.3,H+1.1,conc,5)                                         # parapet
    props=[]
    for k in range(1,nf):
        z0=k*fl+.3; z1=(k+1)*fl-.42
        for i in range(nb):
            x0=i*bay+.22; x1=(i+1)*bay-.22; t=r.random(); is_lit=r.random()<lit
            sill=z0+ (0 if t<.22 else .85)
            if t<.22:   # balcony
                mb.box(x0-.1,x1+.1,-1.25,-.3,z0-.42,z0-.26,conc,4)
                if r.random()<.5:
                    mb.box(x0-.1,x1+.1,-1.25,-1.2,z0-.26,z0+.75,r.choice([M['corr'],M['pmetal'],wall]),2)
                else:
                    mb.box(x0-.1,x1+.1,-1.25,-1.2,z0+.72,z0+.78,M['dark'],1)
                    n=int((x1-x0)/.14)
                    for j in range(n+1): mb.box(x0-.1+j*(x1-x0+.2)/n-.012,x0-.1+j*(x1-x0+.2)/n+.012,-1.24,-1.21,z0-.26,z0+.72,M['dark'],1)
                for xs in (x0-.1,x1+.05): mb.box(xs,xs+.05,-1.25,-.3,z0-.26,z0+.78,M['dark'],1)
                if r.random()<.6:   # laundry
                    zz=z1-.25; mb.cyl((x0,-.95,zz),'x',.015,x1-x0,M['dark'],6)
                    xx=x0+.15
                    while xx<x1-.5:
                        w=r.uniform(.35,.6); h=r.uniform(.5,.9); cm=r.choice(M['cloth'])
                        mb.quad([(xx,-.95,zz-h),(xx+w,-.95,zz-h),(xx+w,-.95,zz),(xx,-.95,zz)],cm); mb.quad([(xx+w,-.95,zz-h),(xx,-.95,zz-h),(xx,-.95,zz),(xx+w,-.95,zz)],cm)
                        xx+=w+r.uniform(.05,.3)
                if ac and r.random()<.45: props.append(('ac',(r.uniform(x0+.5,x1-.5),-.8,z0-.26),0))
            else:
                mb.box(x0,x1,-.12,.22,z0,sill,wall,3)               # spandrel under window
                if ac and r.random()<.3: props.append(('ac',(r.uniform(x0+.5,x1-.5),-.42,sill-.95),0)); mb.box(x0+.2,x1-.2,-.75,-.12,sill-1.0,sill-.95,M['dark'],1)
            # window: frame, mullions, glass
            gy=.12
            mb.quad([(x0,gy,sill),(x1,gy,sill),(x1,gy,z1),(x0,gy,z1)],M['glass'])
            nm=r.choice([1,2,2,3]); 
            for j in range(nm+1):
                xm=x0+j*(x1-x0)/nm; mb.box(xm-.03,xm+.03,gy-.06,gy+.02,sill,z1,M['dark'],1)
            mb.box(x0,x1,gy-.06,gy+.02,sill,sill+.06,M['dark'],1); mb.box(x0,x1,gy-.06,gy+.02,z1-.06,z1,M['dark'],1)
            if r.random()<.5: mb.box(x0,x1,gy-.06,gy+.02,z1-.75,z1-.69,M['dark'],1)
            # room
            if is_lit:
                rm=r.choice(M['room']); mb.quad([(x0,RD-.05,z0),(x1,RD-.05,z0),(x1,RD-.05,z1),(x0,RD-.05,z1)],rm)
                if r.random()<.6: mb.box((x0+x1)/2-.5,(x0+x1)/2+.5,1.2,1.5,z1-.08,z1-.03,M['lamp'],1)
                # furniture silhouettes
                if r.random()<.7: mb.box(x0+r.uniform(0,.8),x0+r.uniform(1.2,2.2),RD-.7,RD-.1,z0,z0+r.uniform(.8,1.9),M['roomdark'],2)
            cu=r.random()
            if cu<.55:
                cm=r.choice(M['curtain']); frac=r.choice([.3,.5,.5,1,1,.7]); y=.3
                if r.random()<.5: a,b=x0,x0+(x1-x0)*frac
                else: a,b=x1-(x1-x0)*frac,x1
                mb.quad([(a,y,sill),(b,y,sill),(b,y,z1),(a,y,z1)],cm)
    # ground floor shopfronts: awnings + lit interiors
    for i in range(nb):
        x0=i*bay+.22; x1=(i+1)*bay-.22
        mb.quad([(x0,RD-.05,0),(x1,RD-.05,0),(x1,RD-.05,fl-.42)], r.choice(M['room'])) if False else None
    # pipes
    for _ in range(max(2,nb//2)):
        xs=r.randrange(0,nb+1)*bay+r.choice([-.35,.35]); mb.cyl((xs,-.42,0),'z',r.choice([.05,.07,.09]),H*r.uniform(.6,1.0),r.choice([M['rust'],M['metal'],M['pmetal']]),8)
    for _ in range(2):
        k=r.randrange(2,nf); mb.cyl((r.uniform(0,L*.3),-.44,k*fl-.5),'x',.04,L*r.uniform(.3,.7),M['metal'],6)
    # blade signs (lightboxes) sticking out over the street
    sg=[]
    for _ in range(signs):
        xs=r.randrange(1,nb)*bay; w=r.choice([.7,.8,.9,1.1,1.3]); h=w*r.choice([3,3.5,4]); z=r.uniform(4.5,max(6,H*.7)); n=r.choice(LB); m=lightbox_mat(n,r.choice([3,4,5,6]))
        y0=-.5; y1=-.5-w
        mb.box(xs-.16,xs+.16,y1-.06,y0+.06,z-.06,z+h+.06,M['dark'],1)
        mb.quad([(xs-.17,y0,z),(xs-.17,y1,z),(xs-.17,y1,z+h),(xs-.17,y0,z+h)],m)      # faces -X
        mb.quad([(xs+.17,y1,z),(xs+.17,y0,z),(xs+.17,y0,z+h),(xs+.17,y1,z+h)],m)      # faces +X
        for zz in (z+.3,z+h-.3): mb.box(xs-.03,xs+.03,-.5,-.2,zz-.03,zz+.03,M['dark'],1)
    # neon tube runs along some slab edges
    for _ in range(neon):
        k=r.randrange(1,nf+1); xa=r.uniform(0,L*.55); xb=min(L,xa+r.uniform(L*.2,L*.6)); mb.box(xa,xb,-.42,-.37,k*fl-.14,k*fl-.05,r.choice(M['neon']),1)
    # roof
    if roofstuff:
        for _ in range(r.randint(1,3)):
            x=r.uniform(2,L-2); y=r.uniform(3,depth-3); rr=r.uniform(1.0,1.6); hh=r.uniform(2.2,3.4)
            for dx,dy in ((-1,-1),(1,-1),(1,1),(-1,1)): mb.box(x+dx*rr*.7-.06,x+dx*rr*.7+.06,y+dy*rr*.7-.06,y+dy*rr*.7+.06,H+.3,H+2.0,M['rust'],1)
            mb.cyl((x,y,H+2.0),'z',rr,hh,r.choice([M['rust'],M['pmetal'],M['corr']]),16,3)
        for _ in range(r.randint(2,5)):
            x=r.uniform(1,L-1); y=r.uniform(1,depth-1); hh=r.uniform(3,9); mb.box(x-.03,x+.03,y-.03,y+.03,H+.3,H+.3+hh,M['dark'],1)
            for q in range(r.randint(2,5)): zz=H+.3+hh-q*.45-.2; wv=r.uniform(.4,1.2); mb.box(x-wv,x+wv,y-.015,y+.015,zz-.015,zz+.015,M['dark'],1)
        mb.box(r.uniform(0,L-5),r.uniform(5,L),depth*.4,depth*.8,H+.3,H+r.uniform(2.5,3.5),M['corr'],2)   # rooftop shed
    o=mb.build((ox,oy,0),math.radians(rz),c)
    if ac:
        for kind,p,rot in props:
            src=r.choice(ac); i=inst(src,p,(0,0,math.pi),1.0,c); i.parent=o
    return o,L,H
def catenary(name,p0,p1,sag,r=.02,mat=None,c=None,n=24):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='3D'; sp=cu.splines.new('POLY'); sp.points.add(n)
    for i in range(n+1):
        t=i/n; x=p0[0]+(p1[0]-p0[0])*t; y=p0[1]+(p1[1]-p0[1])*t; z=p0[2]+(p1[2]-p0[2])*t-sag*4*t*(1-t)
        sp.points[i].co=(x,y,z,1)
    cu.bevel_depth=r; cu.bevel_resolution=1
    o=bpy.data.objects.new(name,cu); 
    if mat: cu.materials.append(mat)
    link(o,c); return o
def cat_pt(p0,p1,sag,t): return (p0[0]+(p1[0]-p0[0])*t,p0[1]+(p1[1]-p0[1])*t,p0[2]+(p1[2]-p0[2])*t-sag*4*t*(1-t))
def pole(name,x,y,M,c,h=11.5,rz=0.0,transformers=2,lamp=True,seed=0):
    r=random.Random(seed); mb=MB(name); conc=M['conc'][0]
    mb.cyl((0,0,0),'z',.17,h,conc,12,2)
    arms=[]
    for k,(z,w) in enumerate(((h-.5,2.6),(h-1.5,2.2),(h-3.2,1.6))):
        mb.box(-w/2,w/2,-.06,.06,z-.05,z+.05,M['metal'],1); arms.append((z,w))
        for xx in (-w/2+.12,-w/4,w/4,w/2-.12):
            mb.cyl((xx,0,z+.05),'z',.05,.16,plain('ceramic',(.5,.5,.48),.3),8)
    for i in range(transformers):
        xx=(-.55 if i==0 else .55); mb.cyl((xx,-.1,h-5.6),'z',.33,1.05,M['pmetal'],14,2); mb.cyl((xx,-.1,h-4.55),'z',.07,.25,plain('ceramic',(.5,.5,.48),.3),8)
        mb.box(xx-.05,xx+.05,-.1,.0,h-5.2,h-4.9,M['dark'],1)
    mb.box(-.8,.8,-.05,.05,h-5.7,h-5.62,M['metal'],1)
    mb.box(-.14,.14,-.32,-.17,1.6,2.3,M['pmetal'],1)                     # meter box
    if lamp:
        mb.box(-.03,.03,-1.5,0,h-2.35,h-2.29,M['metal'],1); mb.box(-.11,.11,-1.75,-1.3,h-2.42,h-2.34,M['dark'],1)
        mb.quad([(-.09,-1.72,h-2.425),(-.09,-1.33,h-2.425),(.09,-1.33,h-2.425),(.09,-1.72,h-2.425)],emissive('polelamp',(1,.75,.45),220))
    o=mb.build((x,y,0),math.radians(rz),c); return o,arms
def viaduct(M,c,y0=46,y1=55,z=12.0):
    mb=MB('viaduct'); conc=M['conc'][1]; r=random.Random(5)
    mb.box(-260,260,y0,y1,z,z+1.3,conc,6)                               # deck
    mb.box(-260,260,y0-.3,y0,z+1.3,z+2.5,conc,4); mb.box(-260,260,y1,y1+.3,z+1.3,z+2.5,conc,4)   # parapets
    for x in range(-240,241,24):
        mb.box(x-1.2,x+1.2,(y0+y1)/2-1.6,(y0+y1)/2+1.6,0,z-1.0,conc,5); mb.box(x-1.6,x+1.6,y0+.4,y1-.4,z-1.0,z,conc,5)   # pier + crosshead
    for x in range(-246,247,12):                                        # catenary masts and portal beams
        mb.box(x-.1,x+.1,y0+.1,y0+.3,z+1.3,z+8.2,M['metal'],1); mb.box(x-.1,x+.1,y1-.3,y1-.1,z+1.3,z+8.2,M['metal'],1)
        mb.box(x-.08,x+.08,y0+.1,y1-.1,z+7.6,z+7.8,M['metal'],1)
    for yy in (y0+2.2,y1-2.2):
        mb.cyl((-260,yy,z+6.9),'x',.015,520,M['dark'],5); mb.cyl((-260,yy,z+7.5),'x',.015,520,M['dark'],5)
    mb.cyl((-260,y0-.45,z+.9),'x',.11,520,M['pmetal'],8,3); mb.cyl((-260,y0-.45,z+.55),'x',.06,520,M['rust'],8,3)   # service pipes on the side
    tk=emissive('ticker',(1,1,1),7,tex=f'{GEN}/ticker.png'); zt=z+1.42
    for k in range(-3,3):
        x0=k*44.0+6; mb.box(x0-.2,x0+40.2,y0-.42,y0-.3,zt-.12,zt+1.1,M['dark'],1)
        mb.quad([(x0,y0-.43,zt),(x0+40,y0-.43,zt),(x0+40,y0-.43,zt+.98),(x0,y0-.43,zt+.98)],tk)
    lm=emissive('underlamp',(.75,.92,1),90)
    for x in range(-228,229,24): mb.box(x-.6,x+.6,y0+1.2,y0+1.35,z-.08,z-.02,lm,1)
    return mb.build((0,0,0),0,c)
def build(sc,arg):
    M=mats(); C=col('near')
    acs=None
    try:
        d=append_objs('exterior_aircon_unit'); acs=[d['exterior_aircon_unit'],d['exterior_aircon_unit_rusted']]
    except Exception as e: print('AC fail',e)
    block('L1',-20,10,90,10,14,M,C,seed=1,signs=15,ac=acs,neon=6)
    block('L2',-36,60,90,12,22,M,C,seed=2,signs=10,ac=acs,neon=7,depth=18,endfac='Facade018B')
    block('R1',24,36,-90,9,9,M,C,seed=3,signs=14,ac=acs,neon=5)
    block('R2',42,93.2,-90,11,17,M,C,seed=4,signs=9,ac=acs,neon=6,depth=18,endfac='Facade020B')
    viaduct(M,C)
    g=box('ground',(900,900,.5),(0,250,-.5),0,pbr('Asphalt033',wet=.9,color_mul=.5,rough_mul=.5),8,C)
    cab=M['rubber']
    # utility poles down the street, lines strung between them and off to the buildings
    P=[(-8.5,15),(-10.5,41),(15,27),(-9,-12)]; arms={}
    for i,(x,y) in enumerate(P): o,a=pole(f'pole{i}',x,y,M,C,h=[11.5,12.5,10.5,11.5][i],rz=90+R.uniform(-6,6),seed=i,transformers=[2,1,0,2][i],lamp=i!=3); arms[i]=([11.5,12.5,10.5,11.5][i],a)
    def run(i,j,sag=.5):
        for k in range(3):
            zi=arms[i][1][k][0]+.2; zj=arms[j][1][k][0]+.2; w=arms[i][1][k][1]
            for off in (-w/2+.12,-w/4,w/4,w/2-.12):
                if k==2 and abs(off)<.5: continue
                catenary(f'line{i}{j}',(P[i][0]+off,P[i][1],zi),(P[j][0]+off,P[j][1],zj),sag+R.uniform(0,.35),.014 if k<2 else .022,cab,C)
    run(3,0); run(0,1)
    for (i,q,sag) in ((0,(24,22,9.5),.9),(0,(-20,24,13.5),.5),(1,(24,30,17.0),1.6),(2,(-20,36,8.5),1.4),(2,(24,20,7),.3),(1,(-36,62,15),.6),(0,(15,27,9.6),.8),(2,(8,-12,13),1.2),(1,(42,60,20),2.2)):
        for k in range(R.randint(1,3)):
            catenary('drop',(P[i][0]+R.uniform(-.6,.6),P[i][1],arms[i][0]-R.uniform(1.4,3.4)),(q[0],q[1]+R.uniform(-1,1),q[2]+R.uniform(-.5,.5)),sag*R.uniform(.7,1.3),R.choice([.012,.018,.03]),cab,C)
