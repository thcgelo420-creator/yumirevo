# V2: round screen-wrapped towers, neon, beams, storm sky. Imported by build.py (v=2).
import bpy, bmesh, math, random
from lib import *
GEN='/home/ubuntu/city3d/gen'
def shell(mb,R,z0,z1,mat,uvf,seg=96):
    p=lambda a,z:(-R*math.sin(a),R*math.cos(a),z)       # a=0 is the back (+Y); u=.5 faces the camera; u grows to the viewer's right
    for k in range(seg):
        a0=2*math.pi*k/seg; a1=2*math.pi*(k+1)/seg
        mb.quad([p(a0,z0),p(a1,z0),p(a1,z1),p(a0,z1)],mat,[uvf(k/seg,z0),uvf((k+1)/seg,z0),uvf((k+1)/seg,z1),uvf(k/seg,z1)])
def annulus(mb,R0,R1,z,mat,seg=96):
    p=lambda a,R:(-R*math.sin(a),R*math.cos(a),z)
    for k in range(seg):
        a0=2*math.pi*k/seg; a1=2*math.pi*(k+1)/seg
        mb.quad([p(a0,R0),p(a1,R0),p(a1,R1),p(a0,R1)],mat,[(0,0),(1,0),(1,1),(0,1)])
def rtower(name,x,y,R,H,parts,c,tex,strength=4.0,ledname=None,fac='Facade011',factile=144,glass_emit=2.5,tint=(.7,.9,1),neon=(.35,.9,1),ringtex='ring_pink',ringstr=14,mast=True,rz=0):
    """parts: (kind,z0,z1[,dR]) kind in led|ring|glass|mech. One mesh; LED UV = (angle/2pi, z/H) so one tall image wraps the whole tower."""
    mb=MB(name); circ=2*math.pi*R; dark=plain('dark_metal',(.02,.022,.025),.45,.9)
    led=emissive(ledname or 'led_'+name,(1,1,1),strength,tex=f'{GEN}/{tex}.png',pixel=(circ/.6,H/.6))
    glass=pbr(fac,emit=glass_emit,emit_tint=tint,name=f'{fac}_{name}',color_mul=.45,rough_mul=.5)
    nl=emissive('neonline_%d_%d_%d'%tuple(int(v*9) for v in neon),neon,32)
    prevR=None
    for i,pt in enumerate(parts):
        kind,z0,z1=pt[:3]; r=R+(pt[3] if len(pt)>3 else 0)
        if kind=='led': shell(mb,r,z0,z1,led,lambda u,z:(u,z/H))
        elif kind=='ring':
            rm=emissive(f'led_ring_{name}_{i}',(1,1,1),ringstr,tex=f'{GEN}/{ringtex}.png',pixel=(circ/.5,(z1-z0)/.5)); r+=1.3
            shell(mb,r,z0,z1,rm,lambda u,z,z0=z0,z1=z1:(u*2,(z-z0)/(z1-z0))); shell(mb,r+.25,z0-.5,z0,dark,lambda u,z:(u,z)); shell(mb,r+.25,z1,z1+.5,dark,lambda u,z:(u,z))
        elif kind=='glass':
            shell(mb,r,z0,z1,glass,lambda u,z,r=r:(u*2*math.pi*r/factile,z/factile))
            shell(mb,r+.15,z0+.6,z0+1.0,nl,lambda u,z:(u,z)); shell(mb,r+.15,z1-1.0,z1-.6,nl,lambda u,z:(u,z))
        else: shell(mb,r,z0,z1,dark,lambda u,z:(u*8,z/4))
        annulus(mb,r,max(R-12,2),z1,dark); prevR=r
    zt=parts[-1][2]; annulus(mb,parts[-1][0]=='x' or prevR,0.01,zt,dark)
    shell(mb,max(R-12,2)+.01,0,zt,dark,lambda u,z:(u,z))
    if mast:
        mb.box(-.5,.5,-.5,.5,zt,zt+34,dark,4); mb.box(-.9,.9,-.9,.9,zt+34,zt+35.8,emissive('beacon_red',(1,.05,.03),120),1)
    o=mb.build((x,y,0),math.radians(rz),c)
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4); bm.to_mesh(o.data); bm.free()
    for p in o.data.polygons: p.use_smooth=True
    try: o.data.set_sharp_from_angle(angle=math.radians(35))
    except Exception as e: print('sharp',e)
    return o
def hero(c):
    return rtower('hero',16,132,33,372,[('glass',0,26,6),('mech',26,34,1.5),('led',34,132),('ring',132,141),('glass',141,166,-1.5),('led',166,296),('ring',296,306,0),('glass',306,348,-2),('mech',348,352,0),('glass',352,372,-9)],
                  c,'w_hero',float(4.2),ledname='led_hero',ringstr=16)
def others(c):
    rtower('rt_l',-95,235,27,290,[('glass',0,60,3),('led',60,238),('ring',238,246),('glass',246,290,-3)],c,'w_a',3.6,fac='Facade008',factile=158,rz=20)
    rtower('rt_r',118,250,24,330,[('glass',0,70,3),('led',70,170),('ring',170,177),('glass',177,200,-1.5),('led',200,300),('ring',300,307),('glass',307,330,-4)],c,'w_b',3.6,fac='Facade009',factile=77,ringtex='ring_red',rz=-25)
    rtower('rt_f1',-250,420,36,380,[('glass',0,80,3),('led',80,330),('ring',330,340),('glass',340,380,-4)],c,'w_c',3.2,fac='Facade012',factile=100,rz=40)
    rtower('rt_f2',250,430,32,400,[('glass',0,90,3),('led',90,200),('ring',200,208),('glass',208,240,-2),('led',240,350),('ring',350,358),('glass',358,400,-5)],c,'w_a',3.2,fac='Facade014',factile=100,ringtex='ring_red',rz=-60)
def beams(c,arg_e=6e6):
    """searchlights from the rooftops; they only exist as shafts in the fog"""
    L=[((-60,175,124),(-.42,.1,1),(.6,.85,1),float(arg_e)),((85,150,110),(.5,.15,1),(1,.3,.6),float(arg_e)),((60,200,146),(.12,.3,1),(.5,.8,1),float(arg_e)*.8),((-110,150,100),(.2,.25,1),(1,.35,.7),float(arg_e)*.8)]
    for i,(p,d,colr,e) in enumerate(L):
        l=bpy.data.lights.new(f'beam{i}','SPOT'); l.energy=e; l.color=colr; l.spot_size=math.radians(2.6); l.spot_blend=.5; l.shadow_soft_size=1.2
        o=bpy.data.objects.new(f'beam{i}',l); c.objects.link(o); o.location=p
        v=mathutils.Vector(d).normalized(); o.rotation_euler=v.to_track_quat('-Z','Y').to_euler()
import mathutils
def fog_density(nt,v,density):
    """ground mist that swallows the bases + ragged cloud up high; thin in between so the screens stay readable"""
    N=nt.nodes; Lk=nt.links
    geo=N.new('ShaderNodeNewGeometry'); sp=N.new('ShaderNodeSeparateXYZ'); Lk.new(geo.outputs['Position'],sp.inputs[0])
    def mr(a,b,c,d,src):
        m=N.new('ShaderNodeMapRange'); m.inputs[1].default_value=a; m.inputs[2].default_value=b; m.inputs[3].default_value=c; m.inputs[4].default_value=d; Lk.new(src,m.inputs[0]); return m.outputs[0]
    def math_(op,a,b):
        m=N.new('ShaderNodeMath'); m.operation=op
        for i,x in enumerate((a,b)):
            if isinstance(x,(int,float)): m.inputs[i].default_value=x
            else: Lk.new(x,m.inputs[i])
        return m.outputs[0]
    ground=mr(0,110,2.4,0,sp.outputs[2]); farm=mr(85,190,0,1,sp.outputs[1])            # no ground mist in the street we stand in
    nz=N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=.0075; nz.inputs['Detail'].default_value=4; nz.inputs['Roughness'].default_value=.6; Lk.new(geo.outputs['Position'],nz.inputs['Vector'])
    patch=mr(.3,.72,.25,1.5,nz.outputs['Fac'])
    cloud=math_('MULTIPLY',mr(.46,.7,0,3.4,nz.outputs['Fac']),mr(300,470,0,1,sp.outputs[2]))
    tot=math_('ADD',math_('ADD',.85,math_('MULTIPLY',math_('MULTIPLY',ground,farm),patch)),cloud)
    Lk.new(math_('MULTIPLY',tot,density),v.inputs['Density'])
def sky(w,strength):
    nt=w.node_tree; bg=nt.nodes['Background']; tc=nt.nodes.new('ShaderNodeTexCoord'); nz=nt.nodes.new('ShaderNodeTexNoise')
    nz.inputs['Scale'].default_value=2.4; nz.inputs['Detail'].default_value=8; nz.inputs['Roughness'].default_value=.62; nz.inputs['Distortion'].default_value=.7
    rp=nt.nodes.new('ShaderNodeValToRGB'); e=rp.color_ramp.elements; e[0].position=.36; e[0].color=(.004,.012,.035,1); e[1].position=.72; e[1].color=(.06,.1,.24,1)
    nt.links.new(tc.outputs['Generated'],nz.inputs['Vector']); nt.links.new(nz.outputs['Fac'],rp.inputs[0]); nt.links.new(rp.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=strength
