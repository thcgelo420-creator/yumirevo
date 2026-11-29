import bpy, math, random, os
from lib import *
R=random.Random(7)
def mats():
    M={}
    M['conc']=[pbr('Concrete034',wet=.45,color_mul=.82),pbr('Concrete036',wet=.45,color_mul=.78),pbr('Concrete042A',wet=.4,color_mul=.85),pbr('Concrete031',wet=.45,color_mul=.78)]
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
    g2=bpy.data.materials.new('shopglass'); g2.use_nodes=True; nt=g2.node_tree; nt.nodes.clear()
    o=nt.nodes.new('ShaderNodeOutputMaterial'); mx=nt.nodes.new('ShaderNodeMixShader'); tr=nt.nodes.new('ShaderNodeBsdfTransparent'); gl=nt.nodes.new('ShaderNodeBsdfGlossy'); fr=nt.nodes.new('ShaderNodeFresnel')
    tr.inputs[0].default_value=(.86,.9,.9,1); gl.inputs['Roughness'].default_value=.05; fr.inputs[0].default_value=1.18
    nt.links.new(fr.outputs[0],mx.inputs[0]); nt.links.new(tr.outputs[0],mx.inputs[1]); nt.links.new(gl.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0])
    M['glass_s']=g2
    rooms=[((.55,.8,1),5),((.75,.9,1),4.5),((.3,.9,1),3.5),((1,.3,.6),3),((.6,.4,1),3),((1,.72,.45),3),((.2,1,.8),2.5),((1,.15,.3),2.2),((.9,.95,1),5)]
    M['neon']=[emissive('neon_p',(1,.1,.45),20),emissive('neon_c',(.1,.9,1),18),emissive('neon_v',(.5,.25,1),18),emissive('neon_r',(1,.1,.1),18)]
    M['room']=[emissive(f'room{i}',c,s*.7,base=(.3,.25,.2),rough=.9) for i,(c,s) in enumerate(rooms)]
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
    M['wallc']=[pbr('PaintedPlaster017',wet=.35,color_mul=c,name=f'wallc{i}') for i,c in enumerate([(.38,.72,.7),(.88,.48,.44),(.9,.8,.58),(.48,.6,.86),(.78,.78,.78)])]
    M['clad']=[pbr('CorrugatedSteel007A',wet=.3,color_mul=c,name=f'clad{i}') for i,c in enumerate([(.2,.55,.55),(.66,.24,.17),(.68,.54,.2),(.55,.57,.6),(.25,.36,.66)])]+[pbr('PaintedMetal006',wet=.3,color_mul=(.5,.66,.62),name='clad_pm')]
    M['shop']=[emissive(f'room_s{i}',c,s*.42,base=(.3,.25,.2),rough=.9) for i,(c,s) in enumerate([((1,.22,.6),4.2),((.15,.85,1),4),((.55,.3,1),4),((1,.6,.22),3.4),((.7,1,.85),3.4),((1,.1,.16),3.4),((.9,.95,1),4.5)])]
    M['owin']=[emissive(f'room_o{i}',c,s,base=(.3,.25,.2),rough=.9) for i,(c,s) in enumerate([((1,.55,.2),.7),((.25,.75,1),.65),((1,.15,.45),.7),((.15,1,.7),.55),((.6,.75,1),.75)])]
    M['lampc']=emissive('ceil_lampc',(.85,.95,1),40)
    M['lantern']=emissive('lantern',(1,.1,.03),1.9); M['lanternw']=emissive('lanternw',(1,.6,.3),2.2)
    M['tube']={'p':emissive('tube_p',(1,.05,.38),6.5),'c':emissive('tube_c',(.04,.8,1),5.5),'r':emissive('tube_r',(1,.03,.02),6.5),'w':emissive('tube_w',(.8,.9,1),5),'v':emissive('tube_v',(.42,.12,1),7.5),'a':emissive('tube_a',(1,.45,.04),6)}
    M['koi']=[emissive('paperkoi_w',(1,.9,.8),.5,base=(.8,.75,.7),rough=.8),emissive('paperkoi_r',(1,.08,.04),.85,base=(.7,.1,.06),rough=.8),emissive('paperkoi_b',(.1,.35,1),.85,base=(.1,.2,.6),rough=.8),plain('paperkoi_k',(.02,.02,.02),.7),emissive('paperkoi_p',(1,.15,.5),.8,base=(.7,.15,.4),rough=.8)]
    return M
LB=['lb_kissa','lb_shoten','lb_yakkyoku','lb_ramen','lb_hotel','lb_sakaba','lb_mimei','lb_koi','lb_denki','lb_yu','lb_shichi','lb_yakitori','lb_sushi','lb_uranai','lb_seitai','lb_sento','lb_snack','lb_denwa']
LBH=['lb_h_karaoke','lb_h_game','lb_h_izakaya','lb_h_pachinko','lb_h_manga','lb_h_sauna','lb_h_mahjong','lb_h_bar','lb_h_yakiniku','lb_h_24']
DECK={}
def pick(r,L):
    """draw without repeats until the list is used up, so no sign shows twice side by side"""
    d=DECK.setdefault(id(L),[])
    if not d: d[:]=r.sample(L,len(L))
    return d.pop()
def lightbox_mat(n,strength=9): return emissive('m_'+n,(1,1,1),strength,tex=f'{GEN}/{n}.png',base=(.02,.02,.02))
def led(n,tex,w,h,st=22,pitch=.1): return emissive('led_'+n,(1,1,1),st*.4,tex=f'{GEN}/{tex}.png',pixel=(w/pitch,h/pitch))
# ------------------------------------------------------------------ a block is a row of SEGMENTS: each its own height, setback, bay rhythm and character
def segment(mb,r,M,x0,nb,nf,dy=0.,bay=3.2,fl=3.0,depth=14,style='t',lit=.55,wall=None,conc=None,props=None,ac=False,bands=.7,k0=1,zbase=0.):
    """style 't': tenement (balconies, laundry, curtains). style 's': zakkyo - glazed tenant floors, one loud colour each, sign band on every slab"""
    mb.t=(x0,dy,zbase); T=mb.t; L=nb*bay; H=nf*fl; RD=3.2; D=depth-dy      # zbase: stand this segment on top of another (terraces)
    conc=conc or r.choice(M['conc']); wall=wall or r.choice(M['wallc'])
    mb.box(0,L,RD,D,0,H,conc,6)
    mb.box(-.25,0,-.3,D,0,H+.9,conc,6); mb.box(L,L+.25,-.3,D,0,H+.9,conc,6)
    for i in range(nb+1): mb.box(i*bay-.22,i*bay+.22,-.28,RD,0,H,conc,5)
    for k in range(nf+1): mb.box(0,L,-.36,RD,k*fl-.42,k*fl+.3,conc,5)
    mb.box(-.25,L+.25,-.36,.1,H+.3,H+1.1,conc,5)
    for k in range(k0,nf):
        z0=k*fl+.3; z1=(k+1)*fl-.42; shopc=r.choice(M['shop']); on=r.random()<.88
        for i in range(nb):
            x0b=i*bay+.22; x1b=(i+1)*bay-.22
            if style=='s':
                gy=.1; mb.quad([(x0b,gy,z0),(x1b,gy,z0),(x1b,gy,z1),(x0b,gy,z1)],M['glass_s'])
                nm=r.choice([2,3,3,4])
                for j in range(nm+1): xm=x0b+j*(x1b-x0b)/nm; mb.box(xm-.025,xm+.025,gy-.06,gy+.02,z0,z1,M['dark'],1)
                mb.box(x0b,x1b,gy-.06,gy+.02,z1-.62,z1-.57,M['dark'],1)
                if on and r.random()<.92:
                    mb.quad([(x0b,RD-.05,z0),(x1b,RD-.05,z0),(x1b,RD-.05,z1),(x0b,RD-.05,z1)],shopc)
                    mb.box(x0b+.3,x1b-.3,1.0,1.18,z1-.07,z1-.03,M['lampc'],1)
                    for _ in range(r.randint(1,3)): xs=r.uniform(x0b,x1b-.9); mb.box(xs,xs+r.uniform(.5,.9),RD-1.0,RD-.3,z0,z0+r.uniform(1.0,2.0),M['roomdark'],2)
                elif r.random()<.5:
                    cm=r.choice(M['curtain']); mb.quad([(x0b,.3,z0),(x1b,.3,z0),(x1b,.3,z1),(x0b,.3,z1)],cm)
                continue
            t=r.random(); is_lit=r.random()<lit; sill=z0+(0 if t<.22 else .85)
            if t<.22:   # balcony
                mb.box(x0b-.1,x1b+.1,-1.25,-.3,z0-.42,z0-.26,conc,4)
                if r.random()<.5: mb.box(x0b-.1,x1b+.1,-1.25,-1.2,z0-.26,z0+.75,r.choice([M['corr'],M['pmetal'],wall]+M['clad']),2)
                else:
                    mb.box(x0b-.1,x1b+.1,-1.25,-1.2,z0+.72,z0+.78,M['dark'],1); n=int((x1b-x0b)/.14)
                    for j in range(n+1): mb.box(x0b-.1+j*(x1b-x0b+.2)/n-.012,x0b-.1+j*(x1b-x0b+.2)/n+.012,-1.24,-1.21,z0-.26,z0+.72,M['dark'],1)
                for xs in (x0b-.1,x1b+.05): mb.box(xs,xs+.05,-1.25,-.3,z0-.26,z0+.78,M['dark'],1)
                if r.random()<.6:   # laundry
                    zz=z1-.25; mb.cyl((x0b,-.95,zz),'x',.015,x1b-x0b,M['dark'],6); xx=x0b+.15
                    while xx<x1b-.5:
                        w=r.uniform(.35,.6); h=r.uniform(.5,.9); cm=r.choice(M['cloth'])
                        mb.quad([(xx,-.95,zz-h),(xx+w,-.95,zz-h),(xx+w,-.95,zz),(xx,-.95,zz)],cm); xx+=w+r.uniform(.05,.3)
                if ac and props is not None and r.random()<.45: props.append((r.uniform(x0b+.5,x1b-.5)+T[0],-.8+T[1],z0-.26+zbase))
            else:
                mb.box(x0b,x1b,-.12,.22,z0,sill,wall,3)
                if ac and props is not None and r.random()<.3: props.append((r.uniform(x0b+.5,x1b-.5)+T[0],-.42+T[1],sill-.95+zbase)); mb.box(x0b+.2,x1b-.2,-.75,-.12,sill-1.0,sill-.95,M['dark'],1)
            gy=.12; mb.quad([(x0b,gy,sill),(x1b,gy,sill),(x1b,gy,z1),(x0b,gy,z1)],M['glass'])
            nm=r.choice([1,2,2,3])
            for j in range(nm+1): xm=x0b+j*(x1b-x0b)/nm; mb.box(xm-.03,xm+.03,gy-.06,gy+.02,sill,z1,M['dark'],1)
            mb.box(x0b,x1b,gy-.06,gy+.02,sill,sill+.06,M['dark'],1); mb.box(x0b,x1b,gy-.06,gy+.02,z1-.06,z1,M['dark'],1)
            if r.random()<.5: mb.box(x0b,x1b,gy-.06,gy+.02,z1-.75,z1-.69,M['dark'],1)
            if is_lit:
                rm=r.choice(M['room']); mb.quad([(x0b,RD-.05,z0),(x1b,RD-.05,z0),(x1b,RD-.05,z1),(x0b,RD-.05,z1)],rm)
                if r.random()<.6: mb.box((x0b+x1b)/2-.5,(x0b+x1b)/2+.5,1.2,1.5,z1-.08,z1-.03,M['lamp'],1)
                if r.random()<.7: mb.box(x0b+r.uniform(0,.8),x0b+r.uniform(1.2,2.2),RD-.7,RD-.1,z0,z0+r.uniform(.8,1.9),M['roomdark'],2)
            if r.random()<.5:
                cm=r.choice(M['curtain']); frac=r.choice([.3,.5,.5,1,.7]); a,b=(x0b,x0b+(x1b-x0b)*frac) if r.random()<.5 else (x1b-(x1b-x0b)*frac,x1b)
                mb.quad([(a,.3,sill),(b,.3,sill),(b,.3,z1),(a,.3,z1)],cm)
        if style=='s' and r.random()<bands:      # tenant sign band on the slab edge above this floor
            za=(k+1)*fl-.52; zb=za+.94; w=min(L-.2,.94*5.33); xs=r.uniform(.1,max(.11,L-w-.1)); m=lightbox_mat(pick(r,LBH),4.5)
            mb.box(0,L,-.5,-.36,za-.04,zb+.04,M['dark'],1); mb.quad([(xs,-.52,za),(xs+w,-.52,za),(xs+w,-.52,zb),(xs,-.52,zb)],m)
            if L-w>1.5:
                tm=r.choice(list(M['tube'].values())); xa,xb=(xs+w+.3,L-.2) if xs<L-w-xs else (.2,xs-.3)
                for zz in (za+.2,za+.47,za+.74): mb.box(xa,xb,-.54,-.5,zz-.03,zz+.03,tm,1)
    return L,H
def blade(mb,M,xs,z,w,h,name,st=4.5,y0=-.5):
    """lightbox standing out from the wall, readable from both ways along the street"""
    m=lightbox_mat(name,st); y1=y0-w
    mb.box(xs-.16,xs+.16,y1-.06,y0+.06,z-.06,z+h+.06,M['dark'],1)
    mb.quad([(xs-.17,y0,z),(xs-.17,y1,z),(xs-.17,y1,z+h),(xs-.17,y0,z+h)],m); mb.quad([(xs+.17,y1,z),(xs+.17,y0,z),(xs+.17,y0,z+h),(xs+.17,y1,z+h)],m)
    for zz in (z+.3,z+h-.3): mb.box(xs-.03,xs+.03,y0,y0+.3,zz-.03,zz+.03,M['dark'],1)
def dress(mb,r,M,L,H,fl,signs=6,neon=4,pipes=3,zmin=4.5,wmax=1.5):
    for _ in range(pipes):
        xs=r.uniform(.3,L-.3); mb.cyl((xs,-.46,0),'z',r.choice([.05,.07,.09,.14]),H*r.uniform(.6,1.0),r.choice([M['rust'],M['metal'],M['pmetal']]),8)
    for _ in range(signs):
        w=min(wmax,r.choice([.8,.9,1.1,1.3,1.5])); h=w*r.choice([3.4,4,4]); blade(mb,M,r.uniform(.6,L-.6),r.uniform(zmin,max(zmin+1,H-h-1)),w,h,pick(r,LB))
    for _ in range(neon):
        k=r.randrange(1,int(H/fl)+1); xa=r.uniform(0,L*.5); xb=min(L,xa+r.uniform(L*.25,L*.7)); mb.box(xa,xb,-.42,-.37,k*fl-.14,k*fl-.05,r.choice(M['neon']),1)
def totem(mb,r,M,xs,z,n,w=1.25):
    for i in range(n): blade(mb,M,xs,z+i*(w*4+.12),w,w*4,pick(r,LB),y0=-.6)
    mb.box(xs-.2,xs+.2,-.6-w-.12,-.6+.1,z-.3,z-.1,M['dark'],1); mb.box(xs-.2,xs+.2,-.6-w-.12,-.6+.1,z+n*(w*4+.12),z+n*(w*4+.12)+.2,M['dark'],1)
def oriel(mb,r,M,xa,xb,za,zb,proj):
    """room pushed out over the street in tin and glass, the way people add space where there is none"""
    clad=r.choice(M['clad']); y1=-.36; y0=y1-proj; h=zb-za; d=M['dark']; wa=za+h*.44; wb=za+h*.82
    rm=M.get('rm') if M.get('v8on') else None; lit=r.random()<(.36 if rm else .75); win=r.choice(M['owin']) if lit else M['roomdark']
    if rm and lit: ti=r.choice([0,1,1,2,3,4,5,6]); bi=r.randint(2,5); win=rm[r.choice(['curt','curt','frost','blind'])]; wuv=[(.02+2*ti,.02+2*bi),(.98+2*ti,.02+2*bi),(.98+2*ti,.98+2*bi),(.02+2*ti,.98+2*bi)]     # V8: a drawn curtain, a blind or frosted glass with the room's own lamp behind it (fronts8.room_mat)
    else: wuv=((0,0),(1,0),(1,1),(0,1))
    mb.box(xa,xb,y0,y1,za-.1,za,d,1); mb.box(xa-.1,xb+.1,y0-.15,y1,zb,zb+.08,clad,2)
    mb.box(xa,xb,y0,y0+.05,za,wa,clad,2); mb.box(xa,xb,y0,y0+.05,wb,zb,clad,2)
    mb.quad([(xa,y0+.03,wa),(xb,y0+.03,wa),(xb,y0+.03,wb),(xa,y0+.03,wb)],win,wuv)
    n=max(2,int((xb-xa)/.95))
    for j in range(n+1): xm=xa+j*(xb-xa)/n; mb.box(xm-.03,xm+.03,y0-.02,y0+.03,wa,wb,d,1)
    for xs,sg in ((xa,-1),(xb,1)):
        X0,X1=(xs,xs+.05) if sg<0 else (xs-.05,xs)
        mb.box(X0,X1,y0,y1,za,wa,clad,2); mb.box(X0,X1,y0,y1,wb,zb,clad,2)
        mb.quad([(xs,y0+.1,wa),(xs,y1-.1,wa),(xs,y1-.1,wb),(xs,y0+.1,wb)],win,wuv)
        mb.bar((xs-sg*.1,y0+.1,za-.1),(xs-sg*.1,y1,za-1.1),.07,d)
    if r.random()<.6: mb.box(xa+.1,xb-.1,y0-.55,y0,zb+.08,zb+.12,clad,2)
def fire_escape(mb,M,xa,nf,fl,w=3.0,proj=1.35,k0=1):
    d=M['dark']; y1=-.36; y0=y1-proj
    for k in range(k0,nf+1):
        z=k*fl; mb.box(xa,xa+w,y0,y1,z-.06,z,d,1)
        for zz in (z+.5,z+1.0):
            mb.box(xa,xa+w,y0,y0+.03,zz-.015,zz+.015,d,1)
            for xs in (xa,xa+w-.03): mb.box(xs,xs+.03,y0,y1,zz-.015,zz+.015,d,1)
        for j in range(9): xs=xa+j*(w-.03)/8; mb.box(xs,xs+.03,y0,y0+.03,z,z+1.0,d,1)
        if k<nf:
            a,b=(xa+.25,xa+w-.25) if k%2 else (xa+w-.25,xa+.25)
            for yy in (y0+.18,y0+.8): mb.bar((a,yy,z),(b,yy,z+fl),.05,d,h=.2)
            for j in range(1,13): t=j/13; xs=a+(b-a)*t; mb.box(xs-.12,xs+.12,y0+.18,y0+.8,z+fl*t-.02,z+fl*t+.02,d,1)
def duct(mb,M,x,y,z0,z1,rad=.32,mat=None):
    mat=mat or M['metal']; mb.cyl((x,y,z0),'z',rad,z1-z0,mat,12,2); z=z0+1.2
    while z<z1: mb.cyl((x,y,z),'z',rad+.035,.09,M['dark'],12); z+=2.4
def tank(mb,r,M,x,y,z):
    rr=r.uniform(1.0,1.6); hh=r.uniform(2.2,3.2); m=r.choice([M['rust'],M['pmetal'],M['corr']])
    for dx,dy in ((-1,-1),(1,-1),(1,1),(-1,1)): mb.box(x+dx*rr*.7-.06,x+dx*rr*.7+.06,y+dy*rr*.7-.06,y+dy*rr*.7+.06,z,z+1.7,M['rust'],1)
    for a,b in (((-1,-1),(1,1)),((1,-1),(-1,1))): mb.bar((x+a[0]*rr*.7,y+a[1]*rr*.7,z+.1),(x+b[0]*rr*.7,y+b[1]*rr*.7,z+1.6),.04,M['rust'])
    mb.cyl((x,y,z+1.7),'z',rr,hh,m,16,3); mb.cone((x,y,z+1.7+hh),rr+.08,.15,.7,m,16)
def antenna(mb,r,M,x,y,z):
    hh=r.uniform(3,9); mb.box(x-.03,x+.03,y-.03,y+.03,z,z+hh,M['dark'],1)
    for q in range(r.randint(2,5)): zz=z+hh-q*.45-.2; wv=r.uniform(.4,1.2); mb.box(x-wv,x+wv,y-.015,y+.015,zz-.015,zz+.015,M['dark'],1)
def shanty(mb,r,M,xa,xb,ya,yb,z,h,cam):
    """rooftop hut: tin walls, a lit window to the street and one toward us"""
    clad=r.choice(M['clad']); win=r.choice(M['room']); d=M['dark']; mb.box(xa,xb,ya,yb,z,z+h,clad,2)
    mb.quad([(xa-.3,ya-.5,z+h+.05),(xb+.3,ya-.5,z+h+.05),(xb+.3,yb+.2,z+h+.7),(xa-.3,yb+.2,z+h+.7)],M['corr'],[(0,0),((xb-xa)/2,0),((xb-xa)/2,(yb-ya)/2),(0,(yb-ya)/2)])
    mb.quad([(xa+.4,ya-.02,z+.9),(xb-.4,ya-.02,z+.9),(xb-.4,ya-.02,z+h-.3),(xa+.4,ya-.02,z+h-.3)],win)
    n=max(2,int((xb-xa-.8)/.7))
    for j in range(n+1): xm=xa+.4+j*(xb-xa-.8)/n; mb.box(xm-.02,xm+.02,ya-.05,ya,z+.9,z+h-.3,d,1)
    xs=(xa-.02) if cam<0 else (xb+.02)
    mb.quad([(xs,ya+.4,z+.9),(xs,yb-.4,z+.9),(xs,yb-.4,z+h-.3),(xs,ya+.4,z+h-.3)],win)
def billboard(mb,M,c,w,h,phi,mat,lift=2.2,deep=2.4):
    """screen on a scaffold; phi = direction its face looks, in the block's own XY"""
    n=Vector((math.cos(phi),math.sin(phi),0)); u=Vector((-n.y,n.x,0)); z=Vector((0,0,1)); c=Vector(c); d=M['dark']
    P=lambda a,b,e=0.:c+u*a+z*b-n*e
    mb.quad([P(-w/2,lift,-.12),P(w/2,lift,-.12),P(w/2,lift+h,-.12),P(-w/2,lift+h,-.12)],mat)
    mb.quad([P(w/2,lift,-.04),P(-w/2,lift,-.04),P(-w/2,lift+h,-.04),P(w/2,lift+h,-.04)],d)
    for a0,b0,a1,b1 in ((-w/2,lift,w/2,lift),(-w/2,lift+h,w/2,lift+h),(-w/2,lift,-w/2,lift+h),(w/2,lift,w/2,lift+h)): mb.bar(P(a0,b0,-.08),P(a1,b1,-.08),.22,d)
    nv=max(2,int(w/3))
    for i in range(nv+1):
        a=-w/2+i*w/nv
        mb.bar(P(a,0,.1),P(a,lift+h,.1),.12,d); mb.bar(P(a,0,deep),P(a,lift+h*.75,.1),.1,d); mb.bar(P(a,0,deep),P(a,lift*.5,.1),.08,d)
        if i<nv:
            a2=a+w/nv
            for b in (lift*.5,lift+h*.33,lift+h*.66): mb.bar(P(a,b,.1),P(a2,b,.1),.07,d)
            mb.bar(P(a,0,.1),P(a2,lift,.1),.06,d); mb.bar(P(a,0,deep),P(a2,0,deep),.08,d)
    mb.bar(P(-w/2,lift-.15,-.6),P(w/2,lift-.15,-.6),.5,d,h=.06)
def lanterns(mb,M,p0,p1,n,sag=.5,rad=.3,mat=None):
    """string of paper lanterns on a wire"""
    mat=mat or M['lantern']; d=M['dark']; pts=[cat_pt(p0,p1,sag,i/(n*2)) for i in range(n*2+1)]
    for a,b in zip(pts,pts[1:]): mb.bar(a,b,.025,d)
    for i in range(n):
        p=pts[i*2+1]; c=(p[0],p[1],p[2]-rad*1.45); mb.sphere(c,rad,mat,10,6,1.25)
        mb.cyl((c[0],c[1],c[2]+rad*1.12),'z',rad*.45,rad*.25,d,8); mb.cyl((c[0],c[1],c[2]-rad*1.37),'z',rad*.45,rad*.25,d,8)
def koinobori(mb,r,M,x,y,z,hh,wind,n=3):
    """a pole of paper carp on the roof: the small cousins of the big one overhead"""
    d=M['dark']; mb.cyl((x,y,z),'z',.06,hh,d,8); mb.sphere((x,y,z+hh+.12),.14,M['lanternw'],8,5)
    w=Vector((math.cos(wind),math.sin(wind),0))
    for i in range(n):
        ln=(3.4-i*.55)*1.55; zz=z+hh-.7-i*2.3; cols=[M['koi'][1],M['koi'][0]] if i==0 else [M['koi'][2],M['koi'][0]] if i==1 else [M['koi'][4],M['koi'][0]]
        prof=[.34,.42,.44,.4,.33,.25,.17,.24]; pts=[]
        for k,rr in enumerate(prof):
            t=k/(len(prof)-1); pts.append((Vector((x,y,zz))+w*(.25+t*ln)+Vector((0,0,-1))*(t*t*ln*.3-.12*math.sin(t*7.)),rr*ln/3.4*1.25))
        side=w.cross(Vector((0,0,1)))
        for k in range(len(pts)-1):
            (pa,ra),(pb,rb)=pts[k],pts[k+1]; m=cols[1] if k in (0,3) else cols[0]
            for s in range(10):
                a0=2*math.pi*s/10; a1=2*math.pi*(s+1)/10
                f=lambda p,rr,a:p+side*math.cos(a)*rr+Vector((0,0,1))*math.sin(a)*rr
                mb.quad([f(pa,ra,a0),f(pa,ra,a1),f(pb,rb,a1),f(pb,rb,a0)],m)
        mb.bar((x,y,zz),pts[0][0],.02,d)
def neon_text(root,name,txt,size,loc,face,mat,c,vertical=True,tube=.045,gap=1.14,serif=False):
    """real tube lettering: glyph outlines swept with a round section. loc = centre of the first glyph (block frame); face = which way the sign looks"""
    fs=[bpy.data.fonts.load(ROOT+p,check_existing=True) for p in (('/fonts/NotoSerifJP.ttf','/fonts/NotoSansJP.ttf') if serif else ('/fonts/NotoSansJP.ttf','/fonts/NotoSerifJP.ttf'))]
    n=Vector((math.cos(face),math.sin(face),0)); u=Vector((-n.y,n.x,0))
    for i,ch in enumerate(txt):
        if ch==' ': continue
        me=None
        for f in fs:
            cu=bpy.data.curves.new('nt','FONT'); cu.body=ch; cu.font=f; cu.size=size*2.45; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.fill_mode='NONE'; cu.bevel_depth=tube; cu.bevel_resolution=1; cu.resolution_u=2
            o=bpy.data.objects.new('nt',cu); me=bpy.data.meshes.new_from_object(o); bpy.data.objects.remove(o); bpy.data.curves.remove(cu)
            if me.vertices and max(max(abs(v.co.x),abs(v.co.y)) for v in me.vertices)<size*1.2: break
            bpy.data.meshes.remove(me); me=None
        if me is None: print('GLYPH FAIL',ch); continue
        me.materials.clear(); me.materials.append(mat)
        q=bpy.data.objects.new(f'{root.name}_{name}',me); q.location=Vector(loc)+(Vector((0,0,-i*size*gap)) if vertical else u*(i*size*gap)); q.rotation_euler=(math.pi/2,0,face+math.pi/2); q.parent=root; link(q,c)
def neon_frame(mb,M,loc,face,w,h,mat,back=True,tube=.04):
    """tube border (and a dark slatted back) for a neon sign whose top-left glyph centre is handled by the caller; loc = centre of the frame"""
    n=Vector((math.cos(face),math.sin(face),0)); u=Vector((-n.y,n.x,0)); z=Vector((0,0,1)); c=Vector(loc); P=lambda a,b,e=0.:c+u*a+z*b-n*e
    for a0,b0,a1,b1 in ((-w/2,-h/2,w/2,-h/2),(-w/2,h/2,w/2,h/2),(-w/2,-h/2,-w/2,h/2),(w/2,-h/2,w/2,h/2)): mb.bar(P(a0,b0),P(a1,b1),tube*2,mat)
    if back:
        d=M['dark']
        for a in (-w/2,w/2): mb.bar(P(a,-h/2-.2,.14),P(a,h/2+.2,.14),.1,d)
        k=max(2,int(h/.9))
        for i in range(k+1): b=-h/2+i*h/k; mb.bar(P(-w/2,b,.14),P(w/2,b,.14),.05,d)
def round_sign(mb,M,late,loc,face,R,ch,ring1,ring2,txtm):
    n=Vector((math.cos(face),math.sin(face),0)); u=Vector((-n.y,n.x,0)); z=Vector((0,0,1)); c=Vector(loc)
    mb.quad([c-n*.16+(u*math.cos(2*math.pi*k/28)+z*math.sin(2*math.pi*k/28))*(R+.15) for k in range(28)],M['dark'],[(0,0)]*28)
    mb.ring(c,n,R,.05,ring1,32); mb.ring(c,n,R*.86,.04,ring2,32)
    T=mb.t; p=(c.x+T[0],c.y+T[1],c.z+T[2]); late.append(lambda o,cc: neon_text(o,'rs',ch,R*1.15,p,face,txtm,cc,tube=.045))
def cantilever(mb,M,late,xs,z,reach,hgt,cam,txt,tm,bm,size=None):
    """Hong Kong style sign hung far out over the street on a steel frame, facing down the street toward us"""
    d=M['dark']; y1=-.36; y0=y1-reach; face=0. if cam>0 else math.pi
    for zz in (z,z+hgt): mb.bar((xs,y1,zz),(xs,y0,zz),.1,d)
    k=max(2,int(reach/1.6))
    for i in range(k+1):
        yy=y1+(y0-y1)*i/k; mb.bar((xs,yy,z),(xs,yy,z+hgt),.06,d)
        if i<k: mb.bar((xs,yy,z if i%2 else z+hgt),(xs,y1+(y0-y1)*(i+1)/k,z+hgt if i%2 else z),.04,d)
    for f in (.55,1.): mb.bar((xs,y1,z+hgt+reach*.45),(xs,y1+(y0-y1)*f,z+hgt),.03,d)
    neon_frame(mb,M,(xs+cam*.12,(y0+y1)/2,z+hgt/2),face,reach-.5,hgt-.4,bm,back=False)
    size=size or min(hgt*.62,(reach-1.2)/(len(txt)*1.14)); n=len(txt); T=mb.t; yc=(y0+y1)/2
    u_y=-1. if cam<0 else 1.                       # reading direction along the frame
    start=yc-u_y*(n-1)*size*1.14/2
    p=(xs+cam*.14+T[0],start+T[1],z+hgt/2+T[2]); late.append(lambda o,cc: neon_text(o,'cl',txt,size,p,face,tm,cc,vertical=False,tube=.04))
def gable(mb,r,M,xs,cam,ya,yb,za,zb,fl=3.0,keep=None):
    """the end wall that faces us: small windows, a duct or two"""
    x=xs+cam*.012
    k=int(za/fl)+1
    while (k+1)*fl<zb:
        y=ya+1.2
        while y<yb-2.2:
            if (keep is None or not (keep[0]<y+.6<keep[1])) and r.random()<.75:
                z0=k*fl+.95; m=r.choice(M['room']) if r.random()<.6 else M['roomdark']
                mb.quad([(x,y,z0),(x,y+1.2,z0),(x,y+1.2,z0+1.35),(x,y,z0+1.35)],m); mb.box(x-.02,x+.02,y+.57,y+.63,z0,z0+1.35,M['dark'],1); mb.box(x-.04,x+.04,y-.08,y+1.28,z0-.1,z0-.04,M['dark'],1)
            y+=r.choice([2.6,3.1,3.6])
        k+=1
    for _ in range(2): duct(mb,M,xs+cam*.4,r.uniform(yb-3.5,yb-.6),za-r.uniform(0,6),zb+r.uniform(.5,1.8),r.choice([.22,.3,.36]),r.choice([M['metal'],M['pmetal'],M['rust']]))
def wash(name,loc,rot,sx,sy,color,power,c):
    l=bpy.data.lights.new(name,'AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.color=color; l.energy=power
    o=bpy.data.objects.new(name,l); o.location=loc; o.rotation_euler=rot; o.visible_camera=False; link(o,c); return o
def glow(name,loc,color,power,c,rad=.4):
    l=bpy.data.lights.new(name,'POINT'); l.color=color; l.energy=power; l.shadow_soft_size=rad
    o=bpy.data.objects.new(name,l); o.location=loc; o.visible_camera=False; link(o,c); return o
def finish(mb,ox,oy,rz,c,props,acs,r,late=()):
    mb.t=(0,0,0); o=mb.build((ox,oy,0),math.radians(rz),c)
    for f in late: f(o,c)
    if acs:
        for p in props: i=inst(r.choice(acs),p,(0,0,math.pi),1.0,c); i.parent=o
    return o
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
    V4=arg('sides','4')=='4'
    if V4:
        import importlib; S=importlib.import_module('sides6' if arg('v6') else 'sides5' if arg('sk') else 'sides'); importlib.reload(S); S.build(sc,arg,M,C)      # v6=1: V6 lived-in sides; sk=a|b|c: V5 sketches
    else:
        UP=float(arg('up','1500')); rad=math.radians; T=M['tube']
        # ---- L1, left: a low tenant building with a lived-on roof, then a tall tenement (未明荘) stepping out, its end wall turned to us
        r=random.Random(1); mb=MB('L1'); props=[]; late=[]; cam=-1
        L,H=segment(mb,r,M,0,3,14,style='t',props=props,ac=True,wall=M['wallc'][1],lit=.6)
        dress(mb,r,M,L,H,3.0,signs=4,neon=4,pipes=2,zmin=8,wmax=.9)
        for i,k,nbay,nfl in ((2,5,1,1),(1,7,2,1),(2,9,1,2),(1,11,1,1),(2,12,1,1)): oriel(mb,r,M,i*3.2+.25,(i+nbay)*3.2-.25,k*3.0+.3,(k+nfl)*3.0-.45,r.uniform(1.3,2.1))
        L,H=segment(mb,r,M,9.6,3,6,dy=-.6,bay=3.4,fl=3.3,style='s',conc=M['conc'][2]); HB=H; zr=H+.3
        dress(mb,r,M,L,H,3.3,signs=4,neon=0,pipes=2,zmin=5,wmax=1.1)
        shanty(mb,r,M,5.6,9.8,6.,10.,zr,2.7,cam); tank(mb,r,M,2.2,10.5,zr); antenna(mb,r,M,1.,6.,zr); antenna(mb,r,M,8.5,12.,zr)
        billboard(mb,M,(4.4,3.0,zr),8.4,4.2,rad(222),led('roofL','bb_roofL',8.4,4.2,22,.09))
        for xs in (.3,10.): mb.box(xs-.04,xs+.04,-.34,-.26,zr,zr+3.4,M['dark'],1)
        lanterns(mb,M,(.3,-.3,zr+3.3),(10.,-.3,zr+3.3),11,sag=.55)
        cantilever(mb,M,late,6.8,10.6,6.6,2.7,cam,'酒場未明',T['r'],T['c'])
        mb.box(0,L,-2.0,-.36,6.55,6.67,M['clad'][1],2); lanterns(mb,M,(.2,-1.8,6.5),(L-.2,-1.8,6.5),12,sag=.12,rad=.26)
        L,H=segment(mb,r,M,19.8,4,15,dy=-2.0,bay=3.0,fl=3.0,style='t',wall=M['wallc'][0],conc=M['conc'][0],props=props,ac=True,lit=.62); zr=H+.3
        dress(mb,r,M,L,H,3.0,signs=7,neon=5,pipes=3,zmin=6)
        for i,k,nbay,nfl in ((1,4,1,1),(2,7,2,1),(1,10,1,2),(3,5,1,1),(2,12,1,1),(1,13,2,1),(3,9,1,1)): oriel(mb,r,M,i*3.0+.25,(i+nbay)*3.0-.25,k*3.0+.3,(k+nfl)*3.0-.45,r.uniform(1.3,2.1))
        fire_escape(mb,M,.05,14,3.0,w=2.9,k0=2)
        gable(mb,r,M,-.25,cam,.4,15.5,HB+2.,H-.6,keep=(4.2,9.4))
        neon_frame(mb,M,(-.62,6.8,37.76),math.pi,4.3,11.,T['c'],back=True,tube=.06)
        late.append(lambda o,cc: neon_text(o,'gb','未明荘',2.7,(19.8-.72,6.8-2.0,41.),math.pi,T['p'],cc,tube=.085,gap=1.2))
        tank(mb,r,M,3.,6.,zr); tank(mb,r,M,8.5,10.,zr)
        for _ in range(4): antenna(mb,r,M,r.uniform(1,11),r.uniform(1,13),zr)
        mb.box(5.9,6.1,3.9,4.1,zr,zr+7,M['dark'],1); mb.sphere((6.,4.,zr+7.2),.3,emissive('beacon_red',(1,.05,.03),120),8,5)
        finish(mb,-20,10,90,C,props,acs,r,late)
        wash('L1_up',(-12.5,31,1.2),(0,rad(150),0),2.5,24,(1,.18,.62),UP*.85,C); glow('L1_roof',(-25.,27.,25.),(.5,.8,1),UP*.5,C,1.)
        # ---- R1, right: a low arcade with a billboard, paper carp and a bathhouse ring, then a taller tenement behind it toward us
        r=random.Random(3); mb=MB('R1'); props=[]; late=[]; cam=1
        L,H=segment(mb,r,M,0,3,5,dy=-1.2,bay=3.4,fl=3.6,style='s',conc=M['conc'][1],bands=.95); zr=H+.3
        dress(mb,r,M,L,H,3.6,signs=3,neon=0,pipes=1,zmin=5)
        billboard(mb,M,(5.8,3.6,zr),9.0,3.7,rad(-42),led('roofR','bb_roofR',9.,3.7,22,.09))
        koinobori(mb,r,M,.9,.5,zr,10.5,rad(250)); tank(mb,r,M,8.6,10.5,zr); shanty(mb,r,M,1.2,4.8,8.,12.,zr,2.6,cam); antenna(mb,r,M,6.,12.,zr)
        round_sign(mb,M,late,(3.6,-3.1,11.6),0.,1.9,'湯',T['r'],T['w'],T['c'])
        for zz in (10.6,12.6): mb.bar((3.4,-.36,zz),(3.4,-3.1,11.6),.07,M['dark'])
        mb.bar((3.4,-.36,15.5),(3.4,-3.1,13.4),.03,M['dark'])
        mb.box(0,L,-2.0,-.36,7.15,7.27,M['clad'][0],2); lanterns(mb,M,(.2,-1.8,7.1),(L-.2,-1.8,7.1),12,sag=.12,rad=.26)
        L,H=segment(mb,r,M,10.2,3,10,bay=3.2,fl=3.0,style='t',wall=M['wallc'][1],props=props,ac=True,lit=.62); zr=H+.3
        dress(mb,r,M,L,H,3.0,signs=6,neon=4,pipes=2,zmin=5)
        for i,k,nbay,nfl in ((1,3,1,1),(1,6,2,1),(2,8,1,1),(1,4,1,1),(2,5,1,2)): oriel(mb,r,M,i*3.2+.25,(i+nbay)*3.2-.25,k*3.0+.3,(k+nfl)*3.0-.45,r.uniform(1.3,2.0))
        fire_escape(mb,M,.1,9,3.0,w=3.0,k0=2)
        cantilever(mb,M,late,3.3,24.6,6.2,2.5,cam,'カラオケ',T['p'],T['c'])
        tank(mb,r,M,4.,8.,zr); antenna(mb,r,M,2.,3.,zr); antenna(mb,r,M,7.,10.,zr)
        L,H=segment(mb,r,M,19.8,3,12,dy=.4,bay=3.0,style='t',props=props,ac=True,wall=M['wallc'][3],lit=.6)
        dress(mb,r,M,L,H,3.0,signs=4,neon=4,pipes=2,zmin=8,wmax=.9)
        for i,k,nbay,nfl in ((0,5,1,1),(0,8,2,1),(1,10,1,1),(0,6,1,1)): oriel(mb,r,M,i*3.0+.25,(i+nbay)*3.0-.25,k*3.0+.3,(k+nfl)*3.0-.45,r.uniform(1.3,2.1))
        finish(mb,24,36,-90,C,props,acs,r,late)
        wash('R1_up',(16.5,22,1.2),(0,rad(-150),0),2.5,26,(.12,.75,1),UP,C); glow('R1_roof',(27.5,31,21.5),(1,.6,.4),UP*.25,C,1.)
        # ---- L2 / R2: the taller blocks behind them
        r=random.Random(2); mb=MB('L2'); props=[]; late=[]; cam=-1
        L,H=segment(mb,r,M,0,6,18,depth=18,style='t',props=props,ac=True,wall=M['wallc'][3]); H1=H
        dress(mb,r,M,L,H,3.0,signs=5,neon=4,pipes=3,zmin=8)
        for i,k in ((1,6),(3,9),(4,13),(2,15)): oriel(mb,r,M,i*3.2+.25,(i+1)*3.2-.25,k*3.0+.3,(k+1)*3.0-.45,r.uniform(1.3,2.0))
        tank(mb,r,M,6.,9.,H+.3); antenna(mb,r,M,12.,5.,H+.3)
        L,H=segment(mb,r,M,19.2,6,23,depth=18,style='t',props=props,ac=True,wall=M['wallc'][2],lit=.6)
        dress(mb,r,M,L,H,3.0,signs=5,neon=5,pipes=3,zmin=8)
        gable(mb,r,M,-.25,cam,.4,17.5,H1+1.5,H-.6)
        tank(mb,r,M,5.,8.,H+.3); mb.box(9.9,10.1,5.9,6.1,H+.3,H+9,M['dark'],1); mb.sphere((10.,6.,H+9.2),.35,emissive('beacon_red',(1,.05,.03),120),8,5)
        finish(mb,-36,60,90,C,props,acs,r,late)
        wash('L2_up',(-28.5,79,1.2),(0,rad(150),0),2.5,36,(.42,.3,1),UP*1.3,C)
        r=random.Random(4); mb=MB('R2'); props=[]; late=[]; cam=1
        L,H=segment(mb,r,M,0,5,14,depth=18,style='t',props=props,ac=True,wall=M['wallc'][4])
        dress(mb,r,M,L,H,3.0,signs=5,neon=4,pipes=3,zmin=8); tank(mb,r,M,6.,9.,H+.3)
        L,H=segment(mb,r,M,16.,6,19,depth=18,style='t',props=props,ac=True,wall=M['wallc'][1],lit=.6)
        dress(mb,r,M,L,H,3.0,signs=5,neon=5,pipes=3,zmin=8)
        for i,k in ((4,8),(2,11),(5,14),(3,16)): oriel(mb,r,M,i*3.2+.25,(i+1)*3.2-.25,k*3.0+.3,(k+1)*3.0-.45,r.uniform(1.3,2.0))
        gable(mb,r,M,L+.25,cam,.4,17.5,20.,H-.6,keep=(3.2,8.8))
        neon_frame(mb,M,(L+.62,6.,47.4),0.,4.6,17.6,T['c'],back=True,tube=.06)
        late.append(lambda o,cc: neon_text(o,'gb','夜明け前',3.3,(16.+19.2+.72,6.,53.4),0.,T['p'],cc,tube=.1,gap=1.2))
        tank(mb,r,M,6.,7.,H+.3); antenna(mb,r,M,12.,5.,H+.3); antenna(mb,r,M,15.,12.,H+.3)
        finish(mb,42,93.2,-90,C,props,acs,r,late)
        wash('R2_up',(34.5,76,1.2),(0,rad(-150),0),2.5,34,(1,.2,.42),UP*1.3,C)
        viaduct(M,C)
    g=box('ground',(900,900,.5),(0,250,-.5),0,pbr('Asphalt033',wet=.9,color_mul=.5,rough_mul=.5),8,C)
    cab=M['rubber']
    # utility poles down the street, lines strung between them and off to the buildings
    if arg('v6')=='1' and arg('v8','1')=='1':
        import poles8, importlib; importlib.reload(poles8); poles8.build(M,C,R)          # V8: poles and wires built as they are (poles8.py)
        return
    P=[(-8.5,15),(-10.5,41),(15,27),(-9,-12)]; arms={}
    for i,(x,y) in enumerate(P): o,a=pole(f'pole{i}',x,y,M,C,h=[11.5,12.5,10.5,11.5][i],rz=90+R.uniform(-6,6),seed=i,transformers=[2,1,0,2][i],lamp=i!=3); arms[i]=([11.5,12.5,10.5,11.5][i],a)
    def run(i,j,sag=.5):
        for k in range(3):
            zi=arms[i][1][k][0]+.2; zj=arms[j][1][k][0]+.2; w=arms[i][1][k][1]
            for off in (-w/2+.12,-w/4,w/4,w/2-.12):
                if k==2 and abs(off)<.5: continue
                catenary(f'line{i}{j}',(P[i][0]+off,P[i][1],zi),(P[j][0]+off,P[j][1],zj),sag+R.uniform(0,.35),.014 if k<2 else .022,cab,C)
    run(3,0); run(0,1)
    for (i,q,sag) in ((0,(24,22,9.5),.9),(0,(-20,24,13.5),.5),(1,(24,30,17.0),1.6),(2,(-20,24.5 if V4 else 36,8.5),1.4),(2,(24,20,7),.3),(1,(-36,62,15),.6),(0,(15,27,9.6),.8),(2,(8,-12,13),1.2),(1,(42,60,20),2.2)):
        for k in range(0 if V4 else R.randint(1,3)):
            catenary('drop',(P[i][0]+R.uniform(-.6,.6),P[i][1],arms[i][0]-R.uniform(1.4,3.4)),(q[0],q[1]+R.uniform(-1,1),q[2]+R.uniform(-.5,.5)),sag*R.uniform(.7,1.3),R.choice([.012,.018,.03]),cab,C)
