# V6b: the cyberpunk layer for the side buildings. Sign boxes over the street, advert screens, lines of light, giant bracing, landing platforms,
# neon words and adverts on the roofs, holograms. Used by sides6.py; what goes where is in layout6.py.
# V6c (the user after 80%: "signs don't light the walls", "flat and pasted"): every sign, screen and line of light now throws its colour on what stands next to it
# (lamp / panel: lights you never see, made after the mesh is built), sign boxes are built like real ones, and there is a hero LED wall on its own frame.
import bpy, math, random
from lib import *
import near as N
import sides5 as S5
TAU=2*math.pi
class Face:
    """a wall seen from outside. o = a point at its foot, n = the way it looks. A place on it is (a, z): a metres to the viewer's right of o, z up; out = metres off the wall"""
    def __init__(s,o,n): s.o=Vector(o); s.n=Vector(n).normalized(); s.r=Vector((-s.n.y,s.n.x,0))
    def p(s,a,z,out=0.): v=s.o+s.r*a+s.n*out; return (v.x,v.y,v.z+z)
    def quad(s,mb,a0,a1,z0,z1,mat,out=0.): mb.quad([s.p(a0,z0,out),s.p(a1,z0,out),s.p(a1,z1,out),s.p(a0,z1,out)],mat,[(0,0),(1,0),(1,1),(0,1)])
    def box(s,mb,a0,a1,z0,z1,o0,o1,mat,tile=3.):
        P=lambda a,z,o:s.p(a,z,o); w=(a1-a0)/tile; h=(z1-z0)/tile; d=(o1-o0)/tile
        for q,(u,v) in (([P(a0,z0,o1),P(a1,z0,o1),P(a1,z1,o1),P(a0,z1,o1)],(w,h)),([P(a1,z0,o0),P(a0,z0,o0),P(a0,z1,o0),P(a1,z1,o0)],(w,h)),([P(a0,z0,o0),P(a0,z0,o1),P(a0,z1,o1),P(a0,z1,o0)],(d,h)),
                        ([P(a1,z0,o1),P(a1,z0,o0),P(a1,z1,o0),P(a1,z1,o1)],(d,h)),([P(a0,z1,o1),P(a1,z1,o1),P(a1,z1,o0),P(a0,z1,o0)],(w,d)),([P(a0,z0,o0),P(a1,z0,o0),P(a1,z0,o1),P(a0,z0,o1)],(w,d))):
            mb.quad(q,mat,[(0,0),(u,0),(u,v),(0,v)])
def tsize(tex): i=img(f'{GEN}/{tex}.png'); return i.size[0],i.size[1]
_COL={}
def tcol(tex,box=None):
    """the colour a picture throws and how bright it is (its lit parts decide). box = (u0,v0,u1,v1): a part of it, v up"""
    k=(tex,box)
    if k not in _COL:
        import numpy as np
        i=img(f'{GEN}/{tex}.png'); w,h=i.size; a=np.empty(w*h*4,np.float32); i.pixels.foreach_get(a); a=a.reshape(h,w,4)
        if box: a=a[int(box[1]*h):max(int(box[3]*h),int(box[1]*h)+1),int(box[0]*w):max(int(box[2]*w),int(box[0]*w)+1)]
        c=(a[...,:3]**2.2*a[...,3:4]).reshape(-1,3).mean(0); m=float(c.max()); _COL[k]=((tuple((float(v)/m)**1.4 for v in c) if m>1e-5 else (1.,1.,1.)),float(c.mean()))
    return _COL[k]
def lcol(K,k): return tuple(K['line'][k].node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value[:3])
def lamp(mb,p,color,power,rad=.5):
    """an unseen point of light, where a sign or a lamp throws its colour on what stands next to it. p in the frame the mesh is being built in"""
    t=mb.t; mb.__dict__.setdefault('lamps',[]).append(('P',(p[0]+t[0],p[1]+t[1],p[2]+t[2]),tuple(color),power,rad))
def panel(mb,p,way,along,sx,sy,color,power):
    """an unseen sheet of light at p, shining along `way`; sx is its size in the direction `along`, sy its size across"""
    t=mb.t; mb.__dict__.setdefault('lamps',[]).append(('A',(p[0]+t[0],p[1]+t[1],p[2]+t[2]),tuple(color),power,tuple(way),tuple(along),sx,sy))
def spot(mb,p,to,color,power,angle=55.,rad=.15):
    """an unseen floodlight at p aimed at `to`"""
    t=mb.t; mb.__dict__.setdefault('lamps',[]).append(('S',(p[0]+t[0],p[1]+t[1],p[2]+t[2]),tuple(color),power,(to[0]+t[0],to[1]+t[1],to[2]+t[2]),angle,rad))
def lamps(mb,o,C):
    """make the lights collected while the mesh was built; they belong to the object"""
    for i,l in enumerate(getattr(mb,'lamps',())):
        if l[0]=='P': d=bpy.data.lights.new(f'{mb.name}_sp{i}','POINT'); d.shadow_soft_size=l[4]; ob=bpy.data.objects.new(d.name,d)
        elif l[0]=='S':
            d=bpy.data.lights.new(f'{mb.name}_sp{i}','SPOT'); d.spot_size=math.radians(l[5]); d.spot_blend=.6; d.shadow_soft_size=l[6]; ob=bpy.data.objects.new(d.name,d)
            ob.rotation_euler=(Vector(l[4])-Vector(l[1])).to_track_quat('-Z','Y').to_euler()
        else:
            d=bpy.data.lights.new(f'{mb.name}_sp{i}','AREA'); d.shape='RECTANGLE'; d.size=l[6]; d.size_y=l[7]; ob=bpy.data.objects.new(d.name,d)
            z=-Vector(l[4]).normalized(); x=Vector(l[5]).normalized(); y=z.cross(x); ob.rotation_euler=Matrix((x,y,z)).transposed().to_euler(); ob.visible_glossy=False
        d.color=l[2]; d.energy=l[3]; ob.location=l[1]; ob.visible_camera=False; ob.parent=o; link(ob,C)
def lbm(tex,st=4.): return emissive('m_'+tex,(1,1,1),st,tex=f'{GEN}/{tex}.png',base=(.02,.02,.02))        # 'm_lb_...': the page lets a few of these flicker
def holo_mat(name,tex=None,color=(1,1,1),st=3.,op=1.):
    """light with nothing behind it: where the picture is empty you see through"""
    m=bpy.data.materials.get(name)
    if m: return m
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); Nn=nt.nodes; L=nt.links
    out=Nn.new('ShaderNodeOutputMaterial'); mix=Nn.new('ShaderNodeMixShader'); tr=Nn.new('ShaderNodeBsdfTransparent'); em=Nn.new('ShaderNodeEmission'); em.inputs['Strength'].default_value=st
    L.new(tr.outputs[0],mix.inputs[1]); L.new(em.outputs[0],mix.inputs[2]); L.new(mix.outputs[0],out.inputs['Surface'])
    if tex:
        t=tex_node(nt,f'{GEN}/{tex}.png','sRGB'); mul=Nn.new('ShaderNodeMixRGB'); mul.blend_type='MULTIPLY'; mul.inputs[0].default_value=1; mul.inputs[2].default_value=tuple(color)+(1,)
        L.new(t.outputs['Color'],mul.inputs[1]); L.new(mul.outputs[0],em.inputs['Color']); k=Nn.new('ShaderNodeMath'); k.operation='MULTIPLY'; k.inputs[1].default_value=op; L.new(t.outputs['Alpha'],k.inputs[0]); L.new(k.outputs[0],mix.inputs['Fac'])
    else: em.inputs['Color'].default_value=tuple(color)+(1,); mix.inputs['Fac'].default_value=op
    return m
def decal_mat(tex):
    """paint on a wall"""
    m=bpy.data.materials.get('dc_'+tex)
    if m: return m
    m=bpy.data.materials.new('dc_'+tex); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; t=tex_node(nt,f'{GEN}/{tex}.png','sRGB'); b.inputs['Roughness'].default_value=.85
    nt.links.new(t.outputs['Color'],b.inputs['Base Color']); nt.links.new(t.outputs['Alpha'],b.inputs['Alpha']); return m
def kit(K,arg):
    e=float(arg('s6neon','1'))
    K['tube']=dict(K['tube']); K['tube']['g']=emissive('tube_g',(.08,1,.3),6.)
    K['line']={k:emissive('v6_line_'+k,c,s*e) for k,(c,s) in {'c':((.06,.8,1),3.6),'p':((1,.05,.4),4.),'a':((1,.5,.05),3.6),'w':((.8,.92,1),3.2),'r':((1,.03,.02),4.),'g':((.08,1,.3),3.4),'v':((.45,.14,1),4.5),'b':((.15,.42,1),4.2),'t':((.05,1,.8),3.4)}.items()}
    K['brace']=plain('v6_brace',(.035,.04,.05),.5,.7); K['beacon']=emissive('beacon_red',(1,.05,.03),120)
    K['caps']=[pbr('PaintedPlaster017',wet=.4,color_mul=c,name=f'v6_cap{i}') for i,c in enumerate([(.86,.88,.9),(.7,.74,.8),(.52,.6,.66),(.82,.7,.56),(.42,.46,.52)])]+[pbr('Rust009',color_mul=.9,name='v6_caprust')]; K['capsw']=[5,4,2,2,2,1.]
    K['port']=[emissive(f'room_v6p{i}',c,st*e,base=(.3,.27,.24),rough=.9) for i,(c,st) in enumerate([((1,.72,.42),.75),((.3,.8,1),.7),((1,.25,.55),.7),((.3,1,.75),.6),((.72,.86,1),.85),((1,.5,.2),.7)])]
    K['halo']=emissive('v8_halo',(.2,.85,1),2.2*e); K['halo2']=emissive('v8_halo2',(.82,.93,1),1.8*e)          # V8: dimmer, so the hoops sink into the fog with their tower instead of cutting through it        # V7: pink lives only on the centre
    K['sp']=float(arg('s6spill','1')); K['case']=K['_grime'](pbr('PaintedMetal006',wet=.3,color_mul=.24,name='v6_case'),.8)
    return K
# ------------------------------------------------------------------------------------------------ on a wall
def blade(mb,K,F,a,z,w,tex,st=4.,out=.5,tube=None):
    """a sign box standing out over the street, lit from inside, readable from both ways. Built as they are: a sheet-steel case with a lip round each face and the joints between
       its panels, a raceway on top and the conduit that feeds it, steel arms on wall plates, a stay rod above. Its light falls on the wall either side.
       Returns its height (the picture decides it)"""
    tw,th=tsize(tex); h=w*th/tw; m=lbm(tex,st); t=.26; d=K['dark']; cs=K['case']; F.box(mb,a-t,a+t,z-.14,z+h+.14,out-.12,out+w+.12,cs); pad=.13*w; n=max(1,round((h-2*pad)/(.74*w)))
    mb.quad([F.p(a+t+.02,z,out+w),F.p(a+t+.02,z,out),F.p(a+t+.02,z+h,out),F.p(a+t+.02,z+h,out+w)],m); mb.quad([F.p(a-t-.02,z,out),F.p(a-t-.02,z,out+w),F.p(a-t-.02,z+h,out+w),F.p(a-t-.02,z+h,out)],m)
    for sg in (1,-1):
        b0,b1=sorted((a+sg*t,a+sg*(t+.08)))
        for z0,z1,o0,o1 in ((z-.14,z,out-.12,out+w+.12),(z+h,z+h+.14,out-.12,out+w+.12),(z,z+h,out-.12,out),(z,z+h,out+w,out+w+.12)): F.box(mb,b0,b1,z0,z1,o0,o1,cs)
        c0,c1=sorted((a+sg*t,a+sg*(t+.045)))
        for i in range(1,n): zz=z+pad+(h-2*pad)*i/n; F.box(mb,c0,c1,zz-.03,zz+.03,out,out+w,d)
    k=max(2,round(h/5.)); zs=[z+.3+(h-.6)*i/k for i in range(k+1)]
    for zz in zs: F.box(mb,a-.08,a+.08,zz-.08,zz+.08,-.2,out,d); F.box(mb,a-.32,a+.32,zz-.32,zz+.32,-.05,.04,cs)
    for za,zb in zip(zs,zs[1:]): mb.bar(F.p(a,za,-.1),F.p(a,zb,out),.06,d)
    F.box(mb,a-.13,a+.13,z+h+.14,z+h+.36,-.1,out+w*.92,cs); mb.bar(F.p(a,z+h+.36,out+w*.85),F.p(a,z+h+.36+w*.6,0.),.05,d)
    F.box(mb,a+.36,a+.44,z+h*.4,z+h+.3,0.,.09,d); F.box(mb,a+.22,a+.58,z+h*.4-.5,z+h*.4,0.,.16,cs)
    if tube: F.box(mb,a-t-.06,a+t+.06,z,z+h,out+w+.12,out+w+.24,K['line'][tube])
    col,br=tcol(tex); q=max(1,round(h/4.5))
    for i in range(q):
        for sg in (1,-1): lamp(mb,F.p(a+sg*(t+1.),z+h*(i+.5)/q,out+w*.45),col,K['sp']*50.*br*w*h/q,.5)
    return h
def screen(mb,K,F,name,tex,a0,a1,z0,z1,st=4.,pitch=.3,out=.6):
    """an advert screen bolted to a wall: LED cabinets in a steel frame on brackets"""
    m=S5.led_mat('led_'+name,f'{GEN}/{tex}.png',st,(a1-a0)/pitch,(z1-z0)/pitch,max(1,round((a1-a0)/1.5)),max(1,round((z1-z0)/1.5))); mt=K['metal27']; f=.3
    F.quad(mb,a0,a1,z0,z1,m,out); F.box(mb,a0,a1,z0,z1,out-.32,out-.02,K['dark'])
    for b0,b1,c0,c1 in ((a0-f,a1+f,z0-f,z0),(a0-f,a1+f,z1,z1+f),(a0-f,a0,z0,z1),(a1,a1+f,z0,z1)): F.box(mb,b0,b1,c0,c1,out-.36,out+.08,mt)
    n=max(1,round((z1-z0)/4.))
    for i in range(n+1):
        for a in (a0+.5,a1-.5): zz=z0+.4+(z1-z0-.8)*i/n; F.box(mb,a-.08,a+.08,zz-.08,zz+.08,-.2,out-.3,K['dark'])
    col,br=tcol(tex); panel(mb,F.p((a0+a1)/2,(z0+z1)/2,out+1.6),-F.n,F.r,(a1-a0)+1.,(z1-z0)+1.,col,K['sp']*9.*br*(a1-a0)*(z1-z0))
    if (a1-a0)*(z1-z0)>80.: haze(mb,F,a0-5.,a1+5.,z0-5.,z1+5.,out+.3,out+12.,.02)
# ------------------------------------------------------------------------------------------------ V7: white boxes, cut-out letters, light in the mist
def haze_mat(dens):
    """mist that is thickest in the middle of its box and thins to nothing before the faces, so the box itself is never seen"""
    n=f'haze_{dens}'; m=bpy.data.materials.get(n)
    if m: return m
    m=bpy.data.materials.new(n); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); Nn=nt.nodes; L=nt.links
    out=Nn.new('ShaderNodeOutputMaterial'); v=Nn.new('ShaderNodeVolumePrincipled'); v.inputs['Color'].default_value=(.85,.93,1,1); v.inputs['Anisotropy'].default_value=.2
    tc=Nn.new('ShaderNodeTexCoord'); vm=Nn.new('ShaderNodeVectorMath'); vm.operation='DISTANCE'; vm.inputs[1].default_value=(.5,.5,.5); L.new(tc.outputs['Generated'],vm.inputs[0])
    mr=Nn.new('ShaderNodeMapRange'); mr.clamp=True; mr.inputs[1].default_value=.5; mr.inputs[2].default_value=.14; mr.inputs[3].default_value=0.; mr.inputs[4].default_value=dens; L.new(vm.outputs['Value'],mr.inputs[0])
    L.new(mr.outputs[0],v.inputs['Density']); L.new(v.outputs[0],out.inputs['Volume']); return m
def haze(mb,F,a0,a1,z0,z1,o0,o1,dens=.03):
    """a body of mist in front of a sign or a screen, so that its light soaks the air round it (the user's pick 23). It is its own object, made after the mesh,
       and it is left out of the geometry pass (build.py: objects marked 'haze'), because mist must not write depth"""
    t=Vector(mb.t); P=[tuple(Vector(F.p(a,z,o))+t) for a in (a0,a1) for z in (z0,z1) for o in (o0,o1)]
    def make(root,C):
        me=bpy.data.meshes.new('hz'); me.from_pydata(P,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); me.materials.append(haze_mat(dens))
        o=bpy.data.objects.new(root.name+'_haze',me); o['haze']=1; o.parent=root; link(o,C)
    mb.__dict__.setdefault('late',[]).append(make)
def late(mb,o,C):
    """what could only be made once the mesh existed: letters, mist"""
    for f in getattr(mb,'late',()): f(o,C)
def plate(mb,K,F,a0,a1,z0,z1,tex,st=2.2,out=.34):
    """a wide sign box flat on a wall, lit from inside (the plain white boxes of the user's pick 21): a sheet-steel case with a lip, the joints between its panels, its conduit"""
    m=lbm(tex,st); cs=K['case']; d=K['dark']; F.box(mb,a0-.1,a1+.1,z0-.1,z1+.1,.03,out,cs); F.quad(mb,a0,a1,z0,z1,m,out+.02)
    for b0,b1,c0,c1 in ((a0-.1,a1+.1,z0-.1,z0),(a0-.1,a1+.1,z1,z1+.1),(a0-.1,a0,z0,z1),(a1,a1+.1,z0,z1)): F.box(mb,b0,b1,c0,c1,out,out+.08,cs)
    n=max(1,round((a1-a0)/2.4))
    for i in range(1,n): a=a0+(a1-a0)*i/n; F.box(mb,a-.025,a+.025,z0,z1,out+.02,out+.05,d)
    F.box(mb,a1+.12,a1+.2,z1-.4,z1+1.8,0.,.09,d)
    col,br=tcol(tex); panel(mb,F.p((a0+a1)/2,(z0+z1)/2,out+1.4),-F.n,F.r,(a1-a0)+.6,(z1-z0)+.6,col,K['sp']*7.*br*(a1-a0)*(z1-z0))
IMPACT='/System/Library/Fonts/Supplemental/Impact.ttf'
def glyphs(txt,f,extrude,fill,offset):
    cu=bpy.data.curves.new('lt','FONT'); cu.body=txt; cu.font=f; cu.size=1.; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.fill_mode=fill; cu.extrude=extrude; cu.offset=offset; cu.resolution_u=3
    o=bpy.data.objects.new('lt',cu); me=bpy.data.meshes.new_from_object(o); bpy.data.objects.remove(o); bpy.data.curves.remove(cu); return me
def extent(me): xs=[v.co.x for v in me.vertices]; ys=[v.co.y for v in me.vertices]; return (min(xs),max(xs),min(ys),max(ys)) if xs else (0,0,0,0)
def solid_text(root,C,K,parts,size,face,st,dead=(),depth=.26):
    """cut-out letters: each a box of sheet metal the shape of its glyph, with a white face that is lit. parts = [(text, where its middle goes)]"""
    import os
    lat=all(t.isascii() for t,_ in parts); f=bpy.data.fonts.load(IMPACT if lat and os.path.exists(IMPACT) else ROOT+'/fonts/NotoSansJP.ttf',check_existing=True); off=0. if lat and os.path.exists(IMPACT) else .028
    ref=glyphs('H' if lat else '国',f,0.,'FRONT',off); x0,x1,y0,y1=extent(ref); bpy.data.meshes.remove(ref); sc=size*(.78 if lat else .9)/max(y1-y0,1e-6)
    n=Vector((math.cos(face),math.sin(face),0)); new=bpy.data.materials.get('m_lb_w7_face') is None; mf=emissive('m_lb_w7_face',(.9,.95,1.),st,base=(.6,.6,.6)); md=emissive('m_lb_w7_dead',(.86,.95,1.),st*.05,base=(.4,.4,.4))
    if new:                                                                                                  # V8: the LEDs behind an acrylic face never light it evenly, and it is dirty
        nt=mf.node_tree; b=nt.nodes['Principled BSDF']; tc=nt.nodes.new('ShaderNodeTexCoord'); nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=.3; nz.inputs['Detail'].default_value=3.
        mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.32; mr.inputs[2].default_value=.68; mr.inputs[3].default_value=st*.6; mr.inputs[4].default_value=st
        nt.links.new(tc.outputs['Object'],nz.inputs['Vector']); nt.links.new(nz.outputs['Fac'],mr.inputs[0]); nt.links.new(mr.outputs[0],b.inputs['Emission Strength'])
    for i,(txt,p) in enumerate(parts):
        for ex,mat,fwd,fill in ((depth/2/sc,K['case'],0.,'BOTH'),(0.,(md if i in dead else mf),depth/2+.02,'FRONT')):
            me=glyphs(txt,f,ex,fill,off); x0,x1,y0,y1=extent(me); me.transform(Matrix.Translation((-(x0+x1)/2,-(y0+y1)/2,0))); me.materials.clear(); me.materials.append(mat)
            q=bpy.data.objects.new(f'{root.name}_lt{i}',me); q.location=Vector(p)+n*fwd; q.rotation_euler=(math.pi/2,0,face+math.pi/2); q.scale=(sc,sc,sc); q.parent=root; link(q,C)
def letters(mb,K,F,a,z,txt,size,way='v',dead=(),out=1.5,st=1.5):
    """a name in solid cut-out letters standing off the wall on steel struts (the user's pick 24). a,z = the middle of the first glyph ('v': one under the other) or of the
       whole word ('h'). Their faces are lit and lamps behind them wash the wall, so they stand in their own light; mist in front of them takes it up."""
    d=K['dark']; cs=K['case']; n=len(txt); gap=1.14; t=Vector(mb.t)
    if way=='v':
        pos=[(a,z-i*size*gap) for i in range(n)]; parts=[(ch,tuple(Vector(F.p(ai,zi,out))+t)) for ch,(ai,zi) in zip(txt,pos)]; za,zb=z+size*.6,z-(n-1)*size*gap-size*.6
        for da in (-.3,.3): mb.bar(F.p(a+da*size,za,out-.3),F.p(a+da*size,zb,out-.3),.1,d)
        box=(a-size*.6,a+size*.6,zb,za)
    else:
        W=n*size*.62; pos=[(a-W/2+W*(i+.5)/n,z) for i in range(n)]; parts=[(txt,tuple(Vector(F.p(a,z,out))+t))]
        for dz in (-.28,.28): mb.bar(F.p(a-W/2-.3,z+dz*size,out-.3),F.p(a+W/2+.3,z+dz*size,out-.3),.1,d)
        box=(a-W/2-.3,a+W/2+.3,z-size*.6,z+size*.6)
    for ai,zi in pos:
        for da,dz in ((-.3,.3),(.3,-.3)) if way=='v' else ((0.,.28),(0.,-.28)):
            mb.bar(F.p(ai+da*size,zi+dz*size,-.1),F.p(ai+da*size,zi+dz*size,out-.3),.08,d); F.box(mb,ai+da*size-.2,ai+da*size+.2,zi+dz*size-.2,zi+dz*size+.2,-.02,.05,cs)
        lamp(mb,F.p(ai,zi,out*.45),(.8,.93,1.),K['sp']*12.*size*size,.5)
    F.box(mb,box[1]+.1,box[1]+.2,box[2],box[3]+1.2,0.,.1,d)
    face=math.atan2(F.n.y,F.n.x); mb.__dict__.setdefault('late',[]).append(lambda o,C:solid_text(o,C,K,parts,size,face,st,dead))
    haze(mb,F,box[0]-5.,box[1]+5.,box[2]-4.,box[3]+4.,.3,out+8.,.012)
def brace(mb,K,F,l,H,ph=27.,out=3.,sec=1.,light='w'):
    """the frame of a megastructure standing outside its walls: columns, belts and giant crosses, a line of light under every belt"""
    mt=K['brace']; n=max(1,round(H/ph)); ph=H/n; q=sec/2
    for a in (0,l): F.box(mb,a-q,a+q,0,H+2.5,out-q,out+q,mt)
    for k in range(n):
        z0=k*ph; z1=z0+ph; zc=(z0+z1)/2; mb.bar(F.p(0,z0,out),F.p(l,z1,out),sec*.8,mt); mb.bar(F.p(l,z0,out),F.p(0,z1,out),sec*.8,mt)
        F.box(mb,l/2-1.3,l/2+1.3,zc-1.3,zc+1.3,out-.55,out+.55,mt); F.box(mb,-q,l+q,z1-q,z1+q,out-q,out+q,mt)
        for a in (0,l): F.box(mb,a-.25,a+.25,z1-.25,z1+.25,-.2,out,mt)
        if light: F.box(mb,.8,l-.8,z1-q-.2,z1-q-.02,out-.12,out+.12,K['line'][light]); F.box(mb,l/2-.22,l/2+.22,zc-.22,zc+.22,out+.55,out+.64,K['line']['c'])
def pad(mb,K,F,a0,a1,z,dep,rim='c'):
    """a landing platform standing out from the wall on struts: lights round its edge and under its deck"""
    d=K['dark']; F.box(mb,a0,a1,z-.6,z,.1,dep,K['pmetal'])
    for b0,b1,o0,o1 in ((a0-.14,a1+.14,dep,dep+.14),(a0-.14,a0,.6,dep),(a1,a1+.14,.6,dep)): F.box(mb,b0,b1,z-.42,z-.18,o0,o1,K['line'][rim])
    for a in (a0+.7,a1-.7): mb.bar(F.p(a,z-9.,0),F.p(a,z-.6,dep*.8),.45,d); F.box(mb,a-.22,a+.22,z-1.1,z-.6,.1,dep,d)
    for i in range(3):
        for j in range(2): aa=a0+(a1-a0)*(i+.5)/3; oo=dep*(j+.7)/2.4; F.box(mb,aa-.6,aa+.6,z-.7,z-.6,oo-.18,oo+.18,K['lampc'])
    for a in (a0,a1): F.box(mb,a-.06,a+.06,z,z+1.7,dep-.12,dep,d); mb.sphere(F.p(a,z+1.9,dep-.06),.25,K['beacon'],8,5)
def vstrip(mb,K,F,a,z0,z1,col,w=.2,out=.14): F.box(mb,a-w/2,a+w/2,z0,z1,out,out+.1,K['line'][col]); panel(mb,F.p(a,(z0+z1)/2,out+.7),-F.n,F.r,1.2,z1-z0,lcol(K,col),K['sp']*5.*(z1-z0))
def hstrip(mb,K,F,a0,a1,z,col,w=.2,out=.14): F.box(mb,a0,a1,z-w/2,z+w/2,out,out+.1,K['line'][col]); panel(mb,F.p((a0+a1)/2,z,out+.7),-F.n,F.r,a1-a0,1.2,lcol(K,col),K['sp']*5.*(a1-a0))
def hero(mb,K,F,name,tex,a0,a1,z0,z1,H,st=4.5,dots=None,out=1.1):
    """the big one: an LED wall on its own steel frame, standing off the end wall and rising over the roof, where raking stays hold it. A service gallery runs under it.
       What it shows falls on the roofs in front of it, part by part in that part's colour."""
    W=a1-a0; Hh=z1-z0; nu,nv=dots or (round(W/.3),round(Hh/.3)); m=S5.led_mat('led_'+name,f'{GEN}/{tex}.png',st,nu,nv,max(1,round(W/1.6)),max(1,round(Hh/1.6))); mt=K['metal27']; d=K['dark']; br_=K['brace']; f=.4
    F.quad(mb,a0,a1,z0,z1,m,out); F.box(mb,a0,a1,z0,z1,out-.34,out-.02,d)
    for b0,b1,c0,c1 in ((a0-f,a1+f,z0-f,z0),(a0-f,a1+f,z1,z1+f),(a0-f,a0,z0,z1),(a1,a1+f,z0,z1)): F.box(mb,b0,b1,c0,c1,out-.4,out+.1,mt)
    n=max(2,round(W/3.2))
    for i in range(n+1):
        a=a0+W*i/n; F.box(mb,a-.14,a+.14,z0-1.6,z1+f,out-.75,out-.4,br_); zz=z0
        while zz<min(H,z1)-.5: F.box(mb,a-.1,a+.1,zz-.1,zz+.1,-.2,out-.4,d); zz+=3.6
        if z1>H+1.5: mb.bar(F.p(a,z1-.5,out-.6),F.p(a,H+.3,-5.5),.16,br_); mb.bar(F.p(a,(H+z1)/2,out-.6),F.p(a,H+.3,-2.5),.12,br_)
    k=max(2,round(Hh/3.4))
    for j in range(k+1): zz=z0+Hh*j/k; F.box(mb,a0-f,a1+f,zz-.09,zz+.09,out-.6,out-.42,br_)
    zg=z0-1.; F.box(mb,a0-f,a1+f,zg-.08,zg,out-.5,out+1.2,d); q=max(2,round(W/1.5))
    for i in range(q+1): a=a0-f+(W+2*f)*i/q; mb.bar(F.p(a,zg,out+1.15),F.p(a,zg+1.1,out+1.15),.045,d)
    for zz in (zg+1.1,zg+.57): mb.bar(F.p(a0-f,zz,out+1.15),F.p(a1+f,zz,out+1.15),.04,d)
    for i in range(0,n+1): a=a0+W*i/n; mb.bar(F.p(a,zg-1.3,out-.6),F.p(a,zg-.08,out+1.1),.08,d)
    for u in (.12,.5,.83): a=a0+W*u; mb.bar(F.p(a,z1+f,out-.5),F.p(a,z1+f+r_(name,u)*3.+1.5,out-.5),.05,d)
    for i in range(4):
        for j in range(3): col,br=tcol(tex,(i/4,j/3,(i+1)/4,(j+1)/3)); lamp(mb,F.p(a0+W*(i+.5)/4,z0+Hh*(j+.5)/3,out+3.),col,K['sp']*26.*br*W*Hh/12,1.2)
    col,br=tcol(tex); panel(mb,F.p((a0+a1)/2,(z0+z1)/2,out+2.),-F.n,F.r,W+3.,Hh+3.,col,K['sp']*5.*br*W*Hh)
def r_(name,u): return random.Random(f'{name}{u}').random()
def dress(mb,K,r,F,items,ax,l,H,name):
    """what layout6 asks for on one wall. ax(u) turns u (0 = the end nearest us or the street corner, 1 = the far end or the back) into metres along the wall"""
    lo=lambda u0,u1:(min(ax(u0),ax(u1)),max(ax(u0),ax(u1)))
    for i,it in enumerate(items):
        k=it[0]
        if k=='blade': blade(mb,K,F,ax(it[1]),it[2],it[3],it[4],*(it[5:6] or (4.,)),tube=(it[6] if len(it)>6 else None))
        elif k=='screen': a0,a1=lo(it[1],it[2]); screen(mb,K,F,f'{name}_{i}',it[5],a0,a1,it[3],it[4],*(it[6:7] or (4.,)),pitch=(it[7] if len(it)>7 else .3))
        elif k=='hero': a0,a1=lo(it[1],it[2]); hero(mb,K,F,f'{name}_{i}',it[5],a0,a1,it[3],it[4],H,*(it[6:7] or (4.5,)),dots=(it[7] if len(it)>7 else None))
        elif k=='decal': a0,a1=lo(it[1],it[2]); F.quad(mb,a0,a1,it[3],it[4],decal_mat(it[5]),.04)
        elif k=='plate': a0,a1=lo(it[1],it[2]); plate(mb,K,F,a0,a1,it[3],it[4],it[5],*(it[6:7] or (2.2,)))
        elif k=='letters': letters(mb,K,F,ax(it[1]),it[2],it[3],it[4],*(it[5:6] or ('v',)),dead=(it[6] if len(it)>6 else ()))
        elif k=='brace': brace(mb,K,F,l,H,*it[1:])
        elif k=='pad': a0,a1=lo(it[1],it[2]); pad(mb,K,F,a0,a1,it[3],it[4],*(it[5:6] or ('c',)))
        elif k=='vstrip': vstrip(mb,K,F,ax(it[1]),it[2],(it[3] or H),it[4],*(it[5:6] or (.2,)))
        elif k=='hstrip': a0,a1=lo(*(it[3:5] or (0.,1.))); hstrip(mb,K,F,a0,a1,it[1],it[2])
# ------------------------------------------------------------------------------------------------ on a roof
def roofword(md,K,late,x,y,z,txt,size,col,gap=1.75):
    """a word in neon tube on a steel frame along the roof edge that looks at us (from the street you only see what stands on an edge). x,y = the middle of that edge"""
    n=Vector((0,-1,0)); face=-math.pi/2; u=Vector((1,0,0)); W=len(txt)*size*gap; c=Vector((x,y,z)); d=K['dark']; h=size*2.3; lift=.9
    P=lambda a,b,e=0.:c+u*a+Vector((0,0,b))-n*e; k=max(2,round(W/3.5))
    for i in range(k+1): a=-W/2+i*W/k; md.bar(P(a,0,.3),P(a,lift+h+.3,.3),.16,d); md.bar(P(a,0,2.6),P(a,lift+h*.7,.3),.1,d)
    for b in (lift-.15,lift+h/2,lift+h+.15): md.bar(P(-W/2-.3,b,.3),P(W/2+.3,b,.3),.1,d)
    start=P(-W/2+size*gap/2,lift+h/2); m=emissive('tube_roof_'+col,K['line'][col].node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value[:3],9.)
    late.append(lambda o,cc:N.neon_text(o,'w',txt,size,start,face,m,cc,vertical=False,tube=max(.09,size*.06),gap=gap))
def roofboard(md,K,name,x,y,z,tex,w,st=4.,pitch=.3,phi=None):
    """an advert on a scaffold on the roof, turned toward us"""
    tw,th=tsize(tex); h=w*th/tw; m=S5.led_mat('led_'+name,f'{GEN}/{tex}.png',st,w/pitch,h/pitch,max(1,round(w/1.5)),max(1,round(h/1.5))); ph=(math.atan2(-y,-x) if phi is None else phi); N.billboard(md,K,(x,y,z),w,h,ph,m,lift=2.4,deep=min(3.,h*.4)); col,br=tcol(tex); lamp(md,(x+math.cos(ph)*2.5,y+math.sin(ph)*2.5,z+2.4+h*.4),col,K['sp']*22.*br*w*h,.8)
def stacks(md,K,r,x,y,z,n,dx,dy):
    """cooling stacks in a row, a ring of red light near each rim"""
    for i in range(n):
        hh=r.uniform(8,14); rr=r.uniform(1.1,1.8); xx,yy=x+dx*i*4.2,y+dy*i*4.2; md.cyl((xx,yy,z),'z',rr,hh,K['corr'],16,3); md.cyl((xx,yy,z+hh),'z',rr+.14,.4,K['dark'],16); md.cyl((xx,yy,z+hh-1.6),'z',rr+.05,.25,K['line']['c'],16)
def roof(md,K,r,late,name,items,at,z,l,d):
    """what layout6 asks for on one roof. at(u,v) = the point u metres back from the street edge and v metres from the end nearest us"""
    for i,it in enumerate(items):
        k=it[0]
        if k=='word': W=len(it[1])*it[2]*1.75; x,y=at(min(d/2,W/2+1.2),-.2); roofword(md,K,late,x,y,z,it[1],it[2],it[3])
        elif k=='board': x,y=at(*(it[3:5] or (3.,l/2))); roofboard(md,K,f'{name}_rb{i}',x,y,z,it[1],it[2])
        elif k=='stacks': x,y=at(d*.55,2.5); x1,y1=at(d*.55+1,2.5); stacks(md,K,r,x,y,z,it[1],0,1)
# ------------------------------------------------------------------------------------------------ shapes
def jut(mb,r,K,x0,l,dy,z0,nf,out,s,ps,fl,bay,L_,name,pic=None,st=4.):
    """a block of flats hung out over the street high on a megastructure, on giant struts: its underside glows, and the side that looks at us carries the owner's screen.
       Not a setback: it overhangs, and from the street you look up into it."""
    nb=max(1,round(l/bay)); K.get('seg',N.segment)(mb,r,K,x0,nb,nf,dy=dy-out,bay=l/nb,fl=fl,depth=dy+1.,style='t',lit=s['lit'],wall=K['wallc'][s['wall']],conc=K['cmap'][s['conc']],props=ps,ac=True,bands=0.,k0=0,zbase=z0)
    mb.t=(x0,dy,0); F=Face((0,-.38,0),(0,-1,0)); bt=K['brace']; H=nf*fl
    F.box(mb,-.3,l+.3,z0-1.3,z0,-.3,out+.5,bt)
    for i in range(4):
        for j in range(3): a=l*(i+.5)/4; o=out*(j+.6)/3.2; F.box(mb,a-1.,a+1.,z0-1.38,z0-1.3,o-.35,o+.35,K['lampc'])
    F.box(mb,-.3,l+.3,z0-1.1,z0-.8,out+.5,out+.62,K['line']['c'])
    for a in (.8,l/2,l-.8): mb.bar(F.p(a,z0-out*1.5,0),F.p(a,z0-1.3,out*.9),1.2,bt); F.box(mb,a-.5,a+.5,z0-1.9,z0-1.3,0,out,bt)
    if pic:
        G=Face((-.34,0,0),(-1,0,0)) if L_ else Face((l+.34,-out,0),(1,0,0)); tw,th=tsize(pic); w=min(out-2.4,(H-5.)*tw/th); h=w*th/tw; a0=(out-w)/2+.2
        screen(mb,K,G,name+'_j',pic,a0,a0+w,z0+(H-h)/2,z0+(H+h)/2,st,pitch=.45,out=.3)
def disc(mb,F,a,z,out,R,mat,seg=16):
    c=Vector(F.p(a,z,out)); P=[c+F.r*(R*math.cos(TAU*i/seg))+Vector((0,0,R*math.sin(TAU*i/seg))) for i in range(seg+1)]
    for i in range(seg): mb.quad([c,P[i],P[i+1]],mat,[(.5,.95),(.5+.5*math.cos(TAU*i/seg),.5+.5*math.sin(TAU*i/seg)),(.5+.5*math.cos(TAU*(i+1)/seg),.5+.5*math.sin(TAU*(i+1)/seg))])
def capsule_tower(t,K,C,r):
    """a concrete core with living capsules bolted round it, each a steel box with one round window, no two levels lined up (Kurokawa's Nakagin tower, where cyberpunk got the idea).
       Capsules on the side that looks at us, on the street side and on the far end. A few are missing, a few have rusted. roof=picture: an advert on a scaffold on the core."""
    name=t['name']; cx,cy=t['at']; hx,hy=t['core']; n=t['levels']; ch,cw,cd,g=2.8,3.6,3.,.26; H=n*ch; L_=t['side']=='L'; mb=MB(name); dk=K['dark']
    mb.box(-hx,hx,-hy,hy,0,H+3.4,K['conc'][3],5); mb.box(-hx-.2,hx+.2,-hy-.2,hy+.2,H+3.4,H+3.7,dk,2)
    FS=[Face((-hx,-hy,0),(0,-1,0)),(Face((hx,-hy,0),(1,0,0)) if L_ else Face((-hx,hy,0),(-1,0,0))),Face((hx,hy,0),(0,1,0))]; LN=[2*hx,2*hy,2*hx]
    for F,Lf in zip(FS,LN):
        m=max(1,round((Lf+cd)/(cw+g))); span=m*(cw+g)
        for k in range(n):
            st=(Lf-span)/2+((k%2)-.5)*cw*.5; z0=k*ch+1.2; z1=z0+ch-.2
            for i in range(m):
                a=st+i*(cw+g)
                if k and r.random()<.07:                                                    # an empty berth: the brackets and the service pipes are left
                    for zz in (z0+.5,z1-.5): F.box(mb,a+.6,a+cw-.6,zz-.08,zz+.08,0,1.,dk)
                    continue
                p=cd+r.uniform(-.2,.4); mat=r.choices(K['caps'],K['capsw'])[0]; F.box(mb,a,a+cw,z0,z1,0,p,mat,2.); zc=(z0+z1)/2+.1; lit=r.random()<.62
                disc(mb,F,a+cw/2,zc,p+.03,.8,(r.choice(K['port']) if lit else K['roomdark'])); mb.ring(F.p(a+cw/2,zc,p+.04),F.n,.88,.1,dk,18)
                for zz in (z0+.12,z1-.12): F.box(mb,a+.1,a+cw-.1,zz-.04,zz+.04,p,p+.03,dk)                 # the seams of its steel shell
                if r.random()<.3: F.box(mb,a+.3,a+1.2,z1,z1+.5,p-1.3,p-.4,K['pmetal'])            # a box of plant on its back
                if r.random()<.18: F.box(mb,a+.2,a+cw-.2,z0-.07,z0,p-.05,p+.03,K['line'][r.choice('cpaw')])
    for q in (-hx*.5,hx*.4): mb.cyl((q,-hy-.25,0),'z',.14,H+3.,K['pmetal'],8,2)
    mb.cone((hx*.6,0,H+3.7),.3,.08,9.,dk,8); mb.sphere((hx*.6,0,H+12.9),.25,K['beacon'],8,5)
    if t.get('roof'): roofboard(mb,K,name+'_rb',-hx*.25,0,H+3.7,t['roof'][0],t['roof'][1],phi=math.atan2(-cy,-(cx-hx*.25)))
    o=mb.build((cx,cy,0),0,C); return o
# ------------------------------------------------------------------------------------------------ in the air
def hologram(h,K,C):
    """light hung in the air. 'r': a round one turned toward us (the moon of points in the user's pick 'New Solace'); 'w': an upright sheet of glyphs turned toward us, the picture decides its height;
       'rings': three hoops of light tilted round the head of a tower"""
    if h.get('kind')=='jelly': return jelly(h,K,C)
    if h.get('kind')=='veil': return veil(h,K,C)
    if h.get('kind')=='willow': return (willow10 if K.get('v10') else willow)(h,K,C)
    c=Vector(h['at']); mb=MB(h['name'])
    if 'rings' in h:
        R=h['rings']
        for q,nrm,m,tb in ((1.,(.22,.1,1),K['halo'],.26),(1.28,(-.3,.16,1),K['halo'],.2),(1.13,(.05,-.34,1),K['halo2'],.17)): mb.ring(c,nrm,R*q,tb,m,72)
        return mb.build((0,0,0),0,C)
    m=holo_mat('holo_m_'+h['tex'],h['tex'],h.get('col',(1,1,1)),h.get('st',5.),.95)
    if 'r' in h or h.get('cam'):
        n=(Vector((0,0,2.2))-c).normalized(); u=Vector((-n.y,n.x,0)).normalized(); v=n.cross(u); tl=h.get('tilt',0.); u,v=u*math.cos(tl)+v*math.sin(tl),v*math.cos(tl)-u*math.sin(tl)
        if 'r' in h: a=b=h['r']
        else: tw,th=tsize(h['tex']); a=h['w']/2; b=a*th/tw
    else: n=Vector((-c.x,-c.y,0)).normalized(); u=Vector((-n.y,n.x,0)); v=Vector((0,0,1)); tw,th=tsize(h['tex']); a=h['w']/2; b=a*th/tw
    mb.quad([c-u*a-v*b,c+u*a-v*b,c+u*a+v*b,c-u*a+v*b],m,[(0,0),(1,0),(1,1),(0,1)]); return mb.build((0,0,0),0,C)
def jelly_mat(name,col,st=2.4,op=.9):
    """a hologram with a body: brightest where its surface turns away from you (the outline, the ribs, the folds), nearly clear where you look straight through it, scan lines across it"""
    m=bpy.data.materials.get(name)
    if m: return m
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); Nn=nt.nodes; L=nt.links
    out=Nn.new('ShaderNodeOutputMaterial'); mix=Nn.new('ShaderNodeMixShader'); tr=Nn.new('ShaderNodeBsdfTransparent'); em=Nn.new('ShaderNodeEmission'); em.inputs['Strength'].default_value=st
    L.new(tr.outputs[0],mix.inputs[1]); L.new(em.outputs[0],mix.inputs[2]); L.new(mix.outputs[0],out.inputs['Surface'])
    def F(op_,*a):
        n=Nn.new('ShaderNodeMath'); n.operation=op_
        for i,x in enumerate(a):
            if isinstance(x,(int,float)): n.inputs[i].default_value=x
            else: L.new(x,n.inputs[i])
        return n.outputs[0]
    lw=Nn.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value=.42; edge=lw.outputs['Facing']          # Facing is 1 where the surface turns away from you
    sep=Nn.new('ShaderNodeSeparateXYZ'); gm=Nn.new('ShaderNodeNewGeometry'); L.new(gm.outputs['Position'],sep.inputs[0])
    scan=F('ADD',.72,F('MULTIPLY',F('SINE',F('MULTIPLY',sep.outputs[2],17.)),.28))
    a=F('MULTIPLY',F('MULTIPLY',F('ADD',.2,F('MULTIPLY',F('POWER',edge,1.4),.85)),scan),op); a2=Nn.new('ShaderNodeClamp'); L.new(a,a2.inputs[0]); L.new(a2.outputs[0],mix.inputs['Fac'])
    cm=Nn.new('ShaderNodeMixRGB'); cm.inputs[1].default_value=tuple(col)+(1,); cm.inputs[2].default_value=(.82,1.,1.,1); L.new(F('MULTIPLY',F('POWER',edge,3.),.45),cm.inputs[0]); L.new(cm.outputs[0],em.inputs['Color']); return m
def beam_mat(name,col,op=.3):
    """the light of a projector in the fog: strongest at the lens, gone before it reaches what it draws, soft at its edges. UV v runs from the lens (0) to the far end (1)"""
    m=bpy.data.materials.get(name)
    if m: return m
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); Nn=nt.nodes; L=nt.links
    out=Nn.new('ShaderNodeOutputMaterial'); mix=Nn.new('ShaderNodeMixShader'); tr=Nn.new('ShaderNodeBsdfTransparent'); em=Nn.new('ShaderNodeEmission'); em.inputs['Strength'].default_value=3.; em.inputs['Color'].default_value=tuple(col)+(1,)
    L.new(tr.outputs[0],mix.inputs[1]); L.new(em.outputs[0],mix.inputs[2]); L.new(mix.outputs[0],out.inputs['Surface'])
    uv=Nn.new('ShaderNodeUVMap'); sep=Nn.new('ShaderNodeSeparateXYZ'); L.new(uv.outputs[0],sep.inputs[0]); lw=Nn.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value=.5
    def F(op_,*a):
        n=Nn.new('ShaderNodeMath'); n.operation=op_
        for i,x in enumerate(a):
            if isinstance(x,(int,float)): n.inputs[i].default_value=x
            else: L.new(x,n.inputs[i])
        return n.outputs[0]
    a=F('MULTIPLY',F('MULTIPLY',F('SUBTRACT',1.,F('MULTIPLY',sep.outputs[1],.72)),F('POWER',F('SUBTRACT',1.,lw.outputs['Facing']),1.5)),op); L.new(a,mix.inputs['Fac']); return m          # (from the street the roof hides the lens, so the beam must still show high up)
def jelly(h,K,C):
    """a jellyfish thrown into the air by a projector on a roof (the user: real-looking holograms, "a soft glowing body with scan lines and a visible beam from a projector").
       A real body: the bell and a second skin inside it, four frilled arms, a fringe of tentacles; h['proj'] = where the projector stands"""
    r=random.Random(h['name']); R=h['w']/2; c=Vector(h['at']); mb=MB(h['name']); m=jelly_mat('holo_jelly8_%d_%d_%d'%tuple(int(v*9) for v in h.get('col',(.1,.75,1.))),h.get('col',(.1,.75,1.)),h.get('st',2.4)); seg=28; rings=12
    def shell_(s,zs):
        P=lambda i,k:(lambda t,a:(s*R*math.sin(t)**.85*(1+.05*math.cos(a*8)*(i/rings)**3)*math.cos(a),s*R*math.sin(t)**.85*(1+.05*math.cos(a*8)*(i/rings)**3)*math.sin(a),zs+s*R*.8*math.cos(t)))(i/rings*math.pi*.56+1e-3,TAU*k/seg)
        for i in range(rings):
            for k in range(seg): mb.quad([P(i+1,k),P(i+1,k+1),P(i,k+1),P(i,k)],m)
    shell_(1.,0.); shell_(.74,-.06*R)
    for q in range(4):                                                                                       # the frilled arms
        a0=TAU*q/4+.4; L=R*r.uniform(1.7,2.5); n=22; ph=r.uniform(0,TAU); pts=[]
        for i in range(n+1):
            t=i/n; ww=R*(.26*(1-t)+.04); cx=R*.18*math.cos(a0)*(1-t*.5)+R*.12*math.sin(ph+t*5.); cy=R*.18*math.sin(a0)*(1-t*.5)+R*.1*math.cos(ph+t*4.); z=-R*.1-t*L; tw=a0+t*3.+.5*math.sin(t*22.+ph)
            pts.append(((cx-ww*math.cos(tw),cy-ww*math.sin(tw),z),(cx+ww*math.cos(tw),cy+ww*math.sin(tw),z)))
        for i in range(n): mb.quad([pts[i][0],pts[i][1],pts[i+1][1],pts[i+1][0]],m)
    for q in range(22):                                                                                      # the tentacles
        a=TAU*q/22+r.uniform(-.1,.1); L=R*r.uniform(1.6,3.2); n=12; ph=r.uniform(0,TAU); fq=r.uniform(3,6); p0=None
        for i in range(n+1):
            t=i/n; rr=R*(.97-.25*t)+R*.1*t*math.sin(ph+t*fq); p=(rr*math.cos(a+.2*t*math.sin(ph)),rr*math.sin(a+.2*t*math.sin(ph)),R*.14-t*L)
            if p0: mb.bar(p0,p,R*.035*(1-.6*t),m)
            p0=p
    o=S5.smooth(mb.build(tuple(c),0,C)); n=(Vector((0,0,2.2))-c).normalized(); ax=Vector((-n.y,n.x,0)).normalized()
    o.rotation_mode='AXIS_ANGLE'; lean=h.get('lean',.5); tl=h.get('tilt',0.); a2=(ax*math.cos(tl)+n*math.sin(tl)); o.rotation_axis_angle=(lean,a2.x,a2.y,a2.z)          # the bell leans the way it swims
    if h.get('proj'):
        p=Vector(h['proj']); pm=MB(h['name']+'_proj'); d=K['dark']; pm.box(p.x-.5,p.x+.5,p.y-.4,p.y+.4,p.z-1.3,p.z-.5,d,1); pm.cyl((p.x,p.y,p.z-.5),'z',.28,.5,d,12); pm.cyl((p.x,p.y,p.z-.02),'z',.2,.03,emissive('holo_lens',h.get('col',(.1,.75,1.)),30.),12)
        for sx in (-.4,.4): pm.bar((p.x+sx,p.y,p.z-1.3),(p.x+sx*1.6,p.y,p.z-2.2),.06,d)
        bm=beam_mat('holo_beam8',(.35,.85,1.)); axv=(c-p); Lb=axv.length; axv.normalize(); u=axv.cross(Vector((0,0,1))).normalized(); v=axv.cross(u); nb=24; Rb=R*.95
        Q=lambda t,k:p+axv*(Lb*t)+(u*math.cos(TAU*k/nb)+v*math.sin(TAU*k/nb))*(.2+(Rb-.2)*t)
        for i in range(6):
            for k in range(nb): pm.quad([Q(i/6,k),Q(i/6,k+1),Q((i+1)/6,k+1),Q((i+1)/6,k)],bm,[(k/nb,i/6),((k+1)/nb,i/6),((k+1)/nb,(i+1)/6),(k/nb,(i+1)/6)])
        S5.smooth(pm.build((0,0,0),0,C))
    return o
def cables(name,pts,K,C,r,rad=.06):
    """thick cables slung from roof to roof"""
    for a,b in zip(pts,pts[1:]):
        L=(Vector(a)-Vector(b)).length
        for _ in range(r.randint(1,3)): N.catenary(name,(a[0]+r.uniform(-.8,.8),a[1]+r.uniform(-.8,.8),a[2]),(b[0]+r.uniform(-.8,.8),b[1]+r.uniform(-.8,.8),b[2]),L*r.uniform(.04,.1),r.choice([rad,rad*.7,rad*1.4]),K['rubber'],C)
# ------------------------------------------------------------------------------------------------ V9: what replaced the jellyfish (the page draws the dancer, the mist and the shoal; here is what is solid)
def lattice(mb,p0,p1,w,mat,step=2.2,chord=.16,web=.08,up=(0,0,1)):
    """a square lattice member from p0 to p1 (a mast, a truss): four chords, a ring of struts every `step` metres and a diagonal in every bay"""
    a=Vector(p0); b=Vector(p1); d=(b-a); L=d.length; d.normalize(); u=d.cross(Vector(up)); u=(Vector((1,0,0)) if u.length<1e-3 else u.normalized()); v=d.cross(u).normalized()
    cn=[(-1,-1),(1,-1),(1,1),(-1,1)]; n=max(1,round(L/step)); P=lambda k,i:a+d*(L*k/n)+u*(cn[i][0]*w/2)+v*(cn[i][1]*w/2)
    for i in range(4): mb.bar(P(0,i),P(n,i),chord,mat)
    for k in range(n+1):
        for i in range(4):
            mb.bar(P(k,i),P(k,(i+1)%4),web,mat)
            if k<n: mb.bar(P(k,i),P(k+1,(i+1)%4),web,mat) if (k+i)%2 else mb.bar(P(k,(i+1)%4),P(k+1,i),web,mat)
def veil(h,K,C):
    """the frame that carries the picture on mist (the user's pick 14, the star of V9): two lattice masts on a roof with a truss between their heads, under it the bar the mist falls from
       (the page draws the mist and the dancer, app.js: the same numbers), its pump on the roof, a ladder, stays and guys; and behind it, on the next roof, the projector on its own short tower.
       h: at = middle of the veil's foot, w, hgt = the sheet of mist, ang = how far it is turned toward the camera (degrees, about the vertical), roof = the roof the masts stand on,
          back = how far behind the veil that roof ends, lens = where the projector's lamp is, proof = the roof under the projector.
       Built in the veil's own frame: x along the sheet, y behind it (the side the projector is on), then turned and put in place."""
    x0,y0,z=h['at']; W=h['w']; H=h['hgt']; zr=h['roof']; ang=math.radians(h.get('ang',0.)); mb=MB(h['name']); d=K['dark']; st=K['brace']; pm=K['pmetal']; top=z+H; ym=.9; back=h.get('back',4.2)
    ca,sa=math.cos(ang),math.sin(ang); lx,ly,lz=h['lens']; zp=h['proof']; lv=((lx-x0)*ca+(ly-y0)*sa,-(lx-x0)*sa+(ly-y0)*ca)                  # the lamp, in the veil's frame
    xs=(-W/2-.6,W/2+.6)
    for xm in xs:
        lattice(mb,(xm,ym,zr),(xm,ym,top+1.6),.9,st,2.,.12,.06); mb.box(xm-.7,xm+.7,ym-.7,ym+.7,zr,zr+.35,K['conc'][1],2)                     # mast on a concrete pad
        mb.bar((xm,ym+.45,zr+(top-zr)*.4),(xm,back,zr+.3),.16,st)                                                                              # one raking stay to the back of the roof
        mb.box(xm-.2,xm+.2,ym-.2,ym+.2,top+1.6,top+2.5,d,1); mb.box(xm-.09,xm+.09,ym-.09,ym+.09,top+2.5,top+2.75,emissive('v9_mark',(.75,.92,1.),14.),1)       # a small lamp on each head
    lattice(mb,(xs[0],ym,top+.8),(xs[1],ym,top+.8),1.,st,2.,.12,.06,up=(0,1,0))                                                              # the truss
    mb.box(-W/2,W/2,-.28,.28,top-.45,top+.05,pm,2)                                                                                           # the bar: a long duct with a nozzle every 80 cm
    for i in range(int(W/.8)+1): mb.cyl((-W/2+.2+i*.8,0,top-.7),'z',.06,.25,d,6)
    for i in range(int(W/3.)+1): mb.bar((-W/2+.4+i*3.,0,top+.05),(-W/2+.4+i*3.,ym,top+.1),.07,d)
    mb.cyl((xs[0]+.45,ym+.75,zr+1.5),'z',.11,top-zr-1.2,pm,8,2); mb.bar((xs[0]+.45,ym+.75,top+.25),(-W/2+.3,0,top+.05),.2,pm)                # the feed pipe up the left mast
    mb.box(xs[0]+1.2,xs[0]+3.6,ym+.6,ym+2.,zr,zr+1.5,pm,2); mb.cyl((xs[0]+3.9,ym+1.3,zr+.95),'x',.75,2.6,K['corr'],14,2); mb.bar((xs[0]+.45,ym+.75,zr+1.5),(xs[0]+1.3,ym+1.2,zr+1.2),.2,pm)    # pump and tank
    xl=xs[1]-.9                                                                                                                              # a ladder up the right mast, a landing halfway
    for sx in (-.25,.25): mb.bar((xl,ym+sx,zr+.3),(xl,ym+sx,top+1.2),.05,d)
    for i in range(int((top+.9-zr)/.34)): mb.bar((xl,ym-.25,zr+.5+i*.34),(xl,ym+.25,zr+.5+i*.34),.03,d)
    zl=zr+(top-zr)*.5; mb.box(xl-1.1,xl+.1,ym-.8,ym+.8,zl-.06,zl,pm,1)
    for (ax,ay,bx,by) in ((xl-1.1,ym-.8,xl-1.1,ym+.8),(xl-1.1,ym-.8,xl+.1,ym-.8),(xl-1.1,ym+.8,xl+.1,ym+.8)):
        for zz in (zl+.55,zl+1.05): mb.bar((ax,ay,zz),(bx,by,zz),.035,d)
    for xm,sg in zip(xs,(-1,1)):                                                                                                             # guy wires: to the back of this roof and to the roof behind
        mb.bar((xm,ym,top+1.5),(xm-sg*1.5,back,zr+.3),.035,d); mb.bar((xm,ym,top+1.5),(lv[0]+sg*4.,lv[1]-2.,zp+.3),.035,d)
    # the light of the picture on what stands near it (the mist glows both ways), and the projector's own light on the frame
    cw=(.62,.9,1.); pw=K['sp']*float(h.get('spill',1500.)); panel(mb,(0,-1.2,z+H*.5),(0,-1,0),(1,0,0),W*.8,H*.7,cw,pw); panel(mb,(0,1.2,z+H*.5),(0,1,0),(1,0,0),W*.8,H*.7,cw,pw*.6)
    spot(mb,(lv[0],lv[1]-.9,lz),(0,0,z+H*.55),(.75,.93,1.),K['sp']*float(h.get('throw',9000.)),100.,.2)
    o=mb.build((x0,y0,0),ang,C); lamps(mb,o,C)
    mp=MB(h['name']+'_proj'); ty=1.2                                                                                                         # the projector, in its own frame (it looks along -y): a short lattice tower, a head with its lamp, a cabinet, cables
    lattice(mp,(0,ty,zp),(0,ty,lz-.7),1.1,st,1.8,.13,.07); mp.box(-1.,1.,ty-1.,ty+1.,zp,zp+.3,K['conc'][1],2); mp.box(-1.1,1.1,ty-1.1,ty+1.1,lz-.75,lz-.65,pm,1)
    if lz-zp>10.:                                                                                                                            # V10: the lamp stands high, on a mast: guys to the roof, a ladder, a red lamp on its head
        for (gx,gy) in ((-9.,ty+4.),(9.,ty+4.),(0.,ty-3.2)):
            for zz in (zp+(lz-zp)*.55,lz-1.2): mp.bar((0,ty,zz),(gx,gy,zp+.3),.035,d)
        for sx in (-.22,.22): mp.bar((.62,ty+sx,zp+.3),(.62,ty+sx,lz-.8),.045,d)
        for i in range(int((lz-zp-1.2)/.34)): mp.bar((.62,ty-.22,zp+.5+i*.34),(.62,ty+.22,zp+.5+i*.34),.03,d)
        mp.cyl((0,ty,lz+.55),'z',.05,1.3,d,6); mp.sphere((0,ty,lz+1.95),.14,K['beacon'],8,5)
    mp.box(-.8,.8,-.2,1.9,lz-.65,lz+.55,d,2); mp.cyl((0,-.75,lz),'y',.34,.6,d,14); mp.cyl((0,-.78,lz),'y',.24,.04,emissive('v9_lens',(.8,.95,1.),60.),14)
    for sx in (-.95,.95): mp.box(sx-.04,sx+.04,.1,1.6,lz-.4,lz+.3,pm,1)                                                                      # cooling fins
    mp.box(1.6,2.8,ty-.5,ty+.5,zp,zp+1.7,pm,2); mp.bar((.5,ty,lz-.7),(2.2,ty,zp+1.7),.09,K['rubber'])
    mp.build((lx,ly,0),math.atan2(x0-lx,-(y0-ly)),C); return o
def willow(h,K,C):
    """a willow of light on a roof (the user's pick 6): a leaning trunk, limbs that rise, arch over and droop, and from them hundreds of strings of small cold lamps that hang
       down to the roof and, past its edge, down the front of the building. A made thing: steel wound with strings of lamps. Each string is one colour (white, teal or blue), a
       glowing cord with brighter lamps on it, some strings dimmer, a few dead; the wind holds them all a little to one side. The materials are named wl9_*: the page lets those
       shimmer (material id 3). It stands still.
       h: at = foot of the trunk on the roof, R = how far the crown reaches, ht = the trunk's height, lean = where the trunk leans (dx,dy), wind = (dx,dy) the way the strings drift,
          roofbox = (x0,x1,y0,y1) of the roof it stands on: over it the strings stop just above the roof; beside it they hang down to zmin"""
    r=random.Random(h['name']); bx,by,bz=h['at']; R=h['R']; Ht=h['ht']; zmin=h['zmin']; lean=h.get('lean',(-1.6,-1.2)); st=float(h.get('st',1.)); rb=h['roofbox']; wind=h.get('wind',(-.5,.2)); mb=MB(h['name']); bark=plain('wl_bark',(.02,.022,.024),.7,.2)
    COL=[(.62,.85,1.),(.12,.9,.8),(.2,.45,1.)]; CW=[5,3,3]
    CORD=[[emissive(f'wl9_c{i}{j}',c,v*st) for j,v in enumerate((.62,.3))] for i,c in enumerate(COL)]; LAMP=[[emissive(f'wl9_l{i}{j}',c,v*st) for j,v in enumerate((1.5,.8))] for i,c in enumerate(COL)]; off=plain('wl_off',(.03,.035,.04),.6,0.)
    def bulb(p,m,a=.065): mb.box(p[0]-a,p[0]+a,p[1]-a,p[1]+a,p[2]-a*1.5,p[2]+a*1.5,m,1)
    def limb(pts,r0,r1,pitch,gap):
        """a branch through pts, tapering, wound with a string of lamps"""
        n=len(pts)-1; s=0.; k=r.choices(range(3),CW)[0]
        for i in range(n):
            a=Vector(pts[i]); b=Vector(pts[i+1]); ra=r0+(r1-r0)*i/n; mb.bar(a,b,ra*2,bark); d=(b-a); L=d.length; d.normalize(); u=d.cross(Vector((0,0,1))); u=(Vector((1,0,0)) if u.length<1e-3 else u.normalized()); v=d.cross(u)
            t=(gap-s%gap)%gap
            while t<L:
                ph=(s+t)/pitch*TAU; bulb(a+d*t+(u*math.cos(ph)+v*math.sin(ph))*(ra+.06),LAMP[k][0],.06); t+=gap
            s+=L
    def strand(p,L,out):
        """a string of lamps hanging from p: it falls, the wind holds it a little to one side, and it swings out further the lower it gets"""
        over=rb[0]<p[0]<rb[1] and rb[2]<p[1]<rb[3]; L=min(L,p[2]-((bz+.5+r.uniform(0,1.5)) if over else zmin+r.uniform(0,5.)))
        if L<1.2: return
        n=max(3,int(L/1.)); kx=(out[0]*.35+wind[0]*r.uniform(.6,1.4))*.085; ky=(out[1]*.35+wind[1]*r.uniform(.6,1.4))*.085; ph=r.uniform(0,TAU); am=r.uniform(.05,.22)
        q=[(p[0]+kx*(L*i/n)**1.6+am*math.sin(ph+i*.7)*(i/n),p[1]+ky*(L*i/n)**1.6+am*math.cos(ph+i*.9)*(i/n),p[2]-L*i/n) for i in range(n+1)]
        k=r.choices(range(3),CW)[0]; j=int(r.random()<.38); dead=r.random()<.05; cm=off if dead else CORD[k][j]
        for i in range(n): mb.bar(q[i],q[i+1],.075*(1.-.45*i/n),cm)
        g=r.uniform(.5,.75); t=r.uniform(.1,.4)
        while t<L and not dead:
            f=t/L*n; i=min(n-1,int(f)); e=f-i
            if r.random()>.07: bulb((q[i][0]+(q[i+1][0]-q[i][0])*e,q[i][1]+(q[i+1][1]-q[i][1])*e,q[i][2]+(q[i+1][2]-q[i][2])*e),LAMP[k][j],.065*r.uniform(.85,1.2))
            t+=g*r.uniform(.8,1.2)
    T=[(bx+lean[0]*(i/6)**1.6+.3*math.sin(i*1.3),by+lean[1]*(i/6)**1.6+.3*math.cos(i*1.7),bz+Ht*i/6) for i in range(7)]; limb(T,.6,.34,.55,.2)
    mb.box(bx-1.3,bx+1.3,by-1.3,by+1.3,bz,bz+.5,K['conc'][1],2)                                                                              # its footing
    nl=int(h.get('limbs',9)); hang=[]
    for k in range(nl):
        az=TAU*k/nl+r.uniform(-.22,.22); Rk=R*r.uniform(.62,1.); A=R*r.uniform(.5,.85); t0=r.choice([3,4,5,5,6,6]); s0=Vector(T[t0]); P=[]; bend=.3*math.sin(k*2.1)
        for i in range(11):
            s=i/10; P.append((s0.x+math.cos(az+bend*s)*Rk*s**.9,s0.y+math.sin(az+bend*s)*Rk*s**.9,s0.z+A*(2.5*s-2.9*s*s)))                   # up, over, and down again past where it began
        limb(P,.3,.07,.45,.24); hang+=[(P[i],az,i/10) for i in range(3,11)]
        for j in range(int(h.get('twigs',3))):                                                                                              # smaller branches off it
            i0=r.randint(2,8); a2=az+r.choice([-1,1])*r.uniform(.4,1.); L2=Rk*r.uniform(.28,.5); q0=Vector(P[i0]); Q=[]
            for i in range(7):
                s=i/6; Q.append((q0.x+math.cos(a2)*L2*s,q0.y+math.sin(a2)*L2*s,q0.z+L2*(.7*s-1.25*s*s)))
            limb(Q,.1,.04,.4,.3); hang+=[(Q[i],a2,i/6) for i in range(2,7)]
    for (p,az,s) in hang:                                                                                                                      # the strings: one or two from every point of a branch, longest at the tips
        for _ in range(1+(r.random()<float(h.get('per',.3)))):
            q=(p[0]+r.uniform(-.6,.6),p[1]+r.uniform(-.6,.6),p[2]-.05); strand(q,(.45*R+1.25*R*s)*r.uniform(.45,1.3),(math.cos(az),math.sin(az)))
    cx,cy,cz=T[-1][0],T[-1][1],T[-1][2]; cw=(.6,.88,1.); pw=K['sp']*float(h.get('spill',700.))                                             # its light on the roof, the walls and the air
    for (dx,dy,dz,k) in ((0,0,1.5,1.),(-R*.6,-R*.3,-2.,.8),(R*.3,-R*.6,-2.,.8),(-R*.2,R*.5,-1.,.6),(-R*.75,-R*.5,-9.,.7)): lamp(mb,(cx+dx,cy+dy,cz+dz),cw,pw*k,1.2)
    o=mb.build((0,0,0),0,C); lamps(mb,o,C)
    me=bpy.data.meshes.new('hz'); a=R+5.; Pz=[(cx+sx*a,cy+sy*a,z_) for sx in (-1,1) for sy in (-1,1) for z_ in (zmin-4.,cz+R)]; me.from_pydata(Pz,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); me.materials.append(haze_mat(float(h.get('haze',.012))))
    hz=bpy.data.objects.new(h['name']+'_haze',me); hz['haze']=1; hz.parent=o; link(hz,C); return o
def willow10(h,K,C):
    """V10: the willow of light as the page needs it: only what is solid. The trunk, the limbs and the twigs (dark steel, as planned by willow10.plan), its footing, the light
       it throws on the roof, the walls and the air. Every lamp and every hanging string is drawn by the page from the same plan (web/assets/willow.json), as points of light
       that never get thinner than a pixel, and there the strings swing in the wind."""
    import willow10 as W10
    p=W10.plan(h); mb=MB(h['name']); bark=plain('wl_bark10',(.035,.04,.045),.55,.4); bx,by,bz=h['at']; R=h['R']
    for lb in p['limbs']:
        P=lb['pts']; n=len(P)-1
        for i in range(n): ra=lb['r0']+(lb['r1']-lb['r0'])*i/n; mb.bar(P[i],P[i+1],ra*2,bark)
    mb.box(bx-1.3,bx+1.3,by-1.3,by+1.3,bz,bz+.5,K['conc'][1],2)                                                                              # its footing
    cx,cy,cz=p['crown']; cw=(.6,.88,1.); pw=K['sp']*float(h.get('spill',1000.)); rb=h['roofbox']                                             # its light: over the roof, and down the front where the strings hang
    for (dx,dy,dz,k) in ((0,0,1.5,1.),(-R*.6,-R*.3,-2.,.8),(R*.3,-R*.6,-2.,.8),(-R*.2,R*.5,-1.,.6),(R*.5,R*.2,-3.,.6)): lamp(mb,(cx+dx,cy+dy,cz+dz),cw,pw*k,1.2)
    for (x,y,z,k) in ((rb[0]-2.2,cy-2.,bz-4.,.7),(rb[0]-2.2,cy+3.,bz-9.,.5),(cx-2.,rb[2]-2.2,bz-5.,.6)): lamp(mb,(x,y,z),cw,pw*k,1.)
    o=mb.build((0,0,0),0,C); lamps(mb,o,C)
    me=bpy.data.meshes.new('hz'); a=R+5.; Pz=[(cx+sx*a,cy+sy*a,z_) for sx in (-1,1) for sy in (-1,1) for z_ in (p['zmin']-4.,cz+R)]; me.from_pydata(Pz,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); me.materials.append(haze_mat(float(h.get('haze',.012))))
    hz=bpy.data.objects.new(h['name']+'_haze',me); hz['haze']=1; hz.parent=o; link(hz,C); return o
