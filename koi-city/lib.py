import bpy, bmesh, math, os, random
from mathutils import Vector, Matrix
ROOT=os.path.dirname(os.path.abspath(__file__)); TEX=ROOT+'/tex'; GEN=ROOT+'/gen'; MODELS=ROOT+'/models'
def col(name,parent=None):
    c=bpy.data.collections.get(name)
    if not c:
        c=bpy.data.collections.new(name); (parent or bpy.context.scene.collection).children.link(c)
    return c
def link(o,c): c.objects.link(o); return o
def img(path,cs='sRGB'):
    i=bpy.data.images.load(path,check_existing=True); i.colorspace_settings.name=cs; return i
def tex_node(nt,path,cs='sRGB',interp='Linear'):
    n=nt.nodes.new('ShaderNodeTexImage'); n.image=img(path,cs); n.interpolation=interp; return n
def pbr(aid,name=None,emit=0.0,emit_tint=(1,1,1),rough_mul=1.0,color_mul=1.0,normal=1.0,uvmap=None,wet=0.0,res='2K'):
    """ambientCG set -> Principled material driven by mesh UVs (UVs are authored in tile units). res='4K' for sets that also have the 4K maps (things seen from close by)."""
    name=name or f'{aid}_e{emit}_{rough_mul}_{color_mul}_{wet}'
    m=bpy.data.materials.get(name)
    if m: return m
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    p=lambda k:f'{TEX}/{aid}/{aid}_{res}-JPG_{k}.jpg'
    def T(k,cs):
        if not os.path.exists(p(k)): return None
        return tex_node(nt,p(k),cs)
    c=T('Color','sRGB')
    if color_mul!=1.0:
        mx=nt.nodes.new('ShaderNodeMixRGB'); mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; mx.inputs[2].default_value=(tuple(color_mul) if isinstance(color_mul,(tuple,list)) else (color_mul,)*3)+(1,)
        nt.links.new(c.outputs[0],mx.inputs[1]); nt.links.new(mx.outputs[0],b.inputs['Base Color'])
    else: nt.links.new(c.outputs[0],b.inputs['Base Color'])
    r=T('Roughness','Non-Color')
    if r:
        mm=nt.nodes.new('ShaderNodeMath'); mm.operation='MULTIPLY'; mm.use_clamp=True; mm.inputs[1].default_value=rough_mul*(1-.6*wet)
        nt.links.new(r.outputs[0],mm.inputs[0]); nt.links.new(mm.outputs[0],b.inputs['Roughness'])
    me=T('Metalness','Non-Color')
    if me: nt.links.new(me.outputs[0],b.inputs['Metallic'])
    n=T('NormalGL','Non-Color')
    if n:
        nm=nt.nodes.new('ShaderNodeNormalMap'); nm.inputs[0].default_value=normal
        nt.links.new(n.outputs[0],nm.inputs[1]); nt.links.new(nm.outputs[0],b.inputs['Normal'])
    e=T('Emission','sRGB')
    if e and emit>0:
        mx=nt.nodes.new('ShaderNodeMixRGB'); mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; mx.inputs[2].default_value=tuple(emit_tint)+(1,)
        nt.links.new(e.outputs[0],mx.inputs[1]); nt.links.new(mx.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emit
    if wet>0: b.inputs['Coat Weight'].default_value=wet; b.inputs['Coat Roughness'].default_value=.08
    return m
def emissive(name,color=(1,1,1),strength=10.0,tex=None,base=(0.01,0.01,0.01),rough=.4,pixel=None):
    m=bpy.data.materials.get(name)
    if m: return m
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=tuple(base)+(1,); b.inputs['Roughness'].default_value=rough
    b.inputs['Emission Strength'].default_value=strength
    if tex:
        t=tex_node(nt,tex,'sRGB')
        mx=nt.nodes.new('ShaderNodeMixRGB'); mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; mx.inputs[2].default_value=tuple(color)+(1,)
        nt.links.new(t.outputs[0],mx.inputs[1]); src=mx.outputs[0]
        if pixel:
            # LED pixel lattice: dark gaps between diodes, slight per-module brightness drift
            uv=nt.nodes.new('ShaderNodeUVMap'); sep=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(uv.outputs[0],sep.inputs[0])
            acc=None
            for ax,n in ((0,pixel[0]),(1,pixel[1])):
                m1=nt.nodes.new('ShaderNodeMath'); m1.operation='MULTIPLY'; m1.inputs[1].default_value=n; nt.links.new(sep.outputs[ax],m1.inputs[0])
                m2=nt.nodes.new('ShaderNodeMath'); m2.operation='FRACT'; nt.links.new(m1.outputs[0],m2.inputs[0])
                m3=nt.nodes.new('ShaderNodeMath'); m3.operation='SUBTRACT'; m3.inputs[1].default_value=.5; nt.links.new(m2.outputs[0],m3.inputs[0])
                m4=nt.nodes.new('ShaderNodeMath'); m4.operation='ABSOLUTE'; nt.links.new(m3.outputs[0],m4.inputs[0])
                m5=nt.nodes.new('ShaderNodeMapRange'); m5.inputs[1].default_value=.30; m5.inputs[2].default_value=.46; m5.inputs[3].default_value=1.25; m5.inputs[4].default_value=.12; nt.links.new(m4.outputs[0],m5.inputs[0])
                if acc is None: acc=m5.outputs[0]
                else:
                    mm=nt.nodes.new('ShaderNodeMath'); mm.operation='MULTIPLY'; nt.links.new(acc,mm.inputs[0]); nt.links.new(m5.outputs[0],mm.inputs[1]); acc=mm.outputs[0]
            m6=nt.nodes.new('ShaderNodeMixRGB'); m6.blend_type='MULTIPLY'; m6.inputs[0].default_value=1; nt.links.new(src,m6.inputs[1]); nt.links.new(acc,m6.inputs[2]); src=m6.outputs[0]
        nt.links.new(src,b.inputs['Emission Color'])
    else: b.inputs['Emission Color'].default_value=tuple(color)+(1,)
    return m
def plain(name,color=(.05,.05,.05),rough=.6,metal=0.0):
    m=bpy.data.materials.get(name)
    if m: return m
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=tuple(color)+(1,); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    return m
def box_uv(me,tile=1.0,off=(0,0)):
    """box-project UVs in metres/tile from local coords"""
    uv=me.uv_layers.new(name='UVMap') if not me.uv_layers else me.uv_layers[0]
    for p in me.polygons:
        n=p.normal; ax=max(range(3),key=lambda i:abs(n[i]))
        for li in p.loop_indices:
            v=me.vertices[me.loops[li].vertex_index].co
            if ax==2: u,w=v.x,v.y
            elif ax==1: u,w=(v.x if n.y<0 else -v.x),v.z
            else: u,w=(v.y if n.x>0 else -v.y),v.z
            uv.data[li].uv=(u/tile+off[0],w/tile+off[1])
def box(name,size,loc=(0,0,0),rz=0.0,mat=None,tile=1.0,c=None,off=None,origin_base=True):
    """box with base centre at loc"""
    sx,sy,sz=size; me=bpy.data.meshes.new(name); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1.0)
    for v in bm.verts: v.co=Vector((v.co.x*sx,v.co.y*sy,(v.co.z+(.5 if origin_base else 0))*sz))
    bm.normal_update(); bm.to_mesh(me); bm.free(); me.update()
    box_uv(me,tile,off or (random.random(),random.random()))
    o=bpy.data.objects.new(name,me); o.location=loc; o.rotation_euler=(0,0,rz)
    if mat: me.materials.append(mat)
    link(o,c or bpy.context.scene.collection); return o
def quad(name,w,h,loc,rz=0.0,mat=None,c=None,tilt=0.0,uvrect=(0,0,1,1)):
    """vertical quad facing local -Y, centred at loc; UV 0..1"""
    me=bpy.data.meshes.new(name); x=w/2; z=h/2
    me.from_pydata([(-x,0,-z),(x,0,-z),(x,0,z),(-x,0,z)],[],[(0,1,2,3)]); me.update()
    uv=me.uv_layers.new(name='UVMap'); u0,v0,u1,v1=uvrect
    for li,(u,v) in zip(me.polygons[0].loop_indices,[(u0,v0),(u1,v0),(u1,v1),(u0,v1)]): uv.data[li].uv=(u,v)
    o=bpy.data.objects.new(name,me); o.location=loc; o.rotation_euler=(tilt,0,rz)
    if mat: me.materials.append(mat)
    link(o,c or bpy.context.scene.collection); return o
def parent(ch,p):
    ch.parent=p; return ch
def empty(name,loc=(0,0,0),rz=0,c=None):
    o=bpy.data.objects.new(name,None); o.location=loc; o.rotation_euler=(0,0,rz); link(o,c or bpy.context.scene.collection); return o
_appended={}
def append_objs(model,names=None):
    """append objects from a Poly Haven blend once; returns dict name->object (kept in hidden library collection)"""
    if model in _appended: return _appended[model]
    path=f'{MODELS}/{model}/{model}.blend'
    with bpy.data.libraries.load(path,link=False) as (src,dst):
        dst.objects=[n for n in src.objects if (names is None or n in names)]
    lib=col('_library'); lib.hide_render=True; lib.hide_viewport=True
    d={}
    for o in dst.objects:
        if o is None: continue
        lib.objects.link(o); d[o.name]=o
    _appended[model]=d; return d
def inst(src,loc,rot=(0,0,0),scale=1.0,c=None,name=None):
    o=bpy.data.objects.new(name or src.name+'_i',src.data); o.location=loc; o.rotation_euler=rot
    o.scale=(scale,)*3 if not isinstance(scale,(tuple,list)) else scale
    link(o,c or bpy.context.scene.collection); return o
class MB:
    """accumulates boxes/quads/cylinders into one mesh with several materials (coords in the object's local frame)"""
    def __init__(s,name): s.name=name; s.v=[]; s.f=[]; s.uv=[]; s.mi=[]; s.mats=[]; s.off=(random.random(),random.random()); s.t=(0,0,0)
    def _m(s,mat):
        if mat not in s.mats: s.mats.append(mat)
        return s.mats.index(mat)
    def quad(s,p,mat,uv=((0,0),(1,0),(1,1),(0,1))):
        i=len(s.v); t=s.t; n=len(p); s.v+= [(q[0]+t[0],q[1]+t[1],q[2]+t[2]) for q in p]; s.f.append(tuple(range(i,i+n))); s.uv+=list(uv)[:n]; s.mi.append(s._m(mat))
    def box(s,x0,x1,y0,y1,z0,z1,mat,tile=3.0):
        if x1<x0: x0,x1=x1,x0
        if y1<y0: y0,y1=y1,y0
        if z1<z0: z0,z1=z1,z0
        t=tile; o=s.off
        F=[ # verts ccw seen from outside, uv fn
          ([(x0,y0,z0),(x1,y0,z0),(x1,y0,z1),(x0,y0,z1)],lambda p:(p[0]/t+o[0],p[2]/t+o[1])),   # -Y
          ([(x1,y1,z0),(x0,y1,z0),(x0,y1,z1),(x1,y1,z1)],lambda p:(-p[0]/t+o[0],p[2]/t+o[1])),  # +Y
          ([(x0,y1,z0),(x0,y0,z0),(x0,y0,z1),(x0,y1,z1)],lambda p:(-p[1]/t+o[0],p[2]/t+o[1])),  # -X
          ([(x1,y0,z0),(x1,y1,z0),(x1,y1,z1),(x1,y0,z1)],lambda p:(p[1]/t+o[0],p[2]/t+o[1])),   # +X
          ([(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)],lambda p:(p[0]/t+o[0],p[1]/t+o[1])),   # +Z
          ([(x0,y1,z0),(x1,y1,z0),(x1,y0,z0),(x0,y0,z0)],lambda p:(p[0]/t+o[0],p[1]/t+o[1]))]   # -Z
        for vs,fn in F: s.quad(vs,mat,[fn(p) for p in vs])
    def cyl(s,base,axis,r,length,mat,seg=10,tile=1.0):
        ax={'x':0,'y':1,'z':2}[axis]; a1,a2=[i for i in range(3) if i!=ax]
        ring=[]
        for k in range(seg+1):
            a=2*math.pi*k/seg; ring.append((math.cos(a)*r,math.sin(a)*r))
        for k in range(seg):
            ps=[]
            for (c,e) in ((ring[k],0),(ring[k+1],0),(ring[k+1],length),(ring[k],length)):
                p=[0,0,0]; p[ax]=base[ax]+e; p[a1]=base[a1]+c[0]; p[a2]=base[a2]+c[1]; ps.append(tuple(p))
            if ax==1: ps=ps[::-1]
            s.quad(ps,mat,[(k/seg,0),((k+1)/seg,0),((k+1)/seg,length/tile),(k/seg,length/tile)] if ax!=1 else [(k/seg,length/tile),((k+1)/seg,length/tile),((k+1)/seg,0),(k/seg,0)])
    def bar(s,p0,p1,w,mat,h=None):
        """square prism between two points (struts, braces, stair stringers)"""
        a=Vector(p0); b=Vector(p1); d=b-a; L=d.length
        if L<1e-6: return
        d.normalize(); up=Vector((0,0,1)) if abs(d.z)<.95 else Vector((1,0,0))
        u=d.cross(up).normalized()*(w/2); v=d.cross(u).normalized()*((h or w)/2); cn=[(-1,-1),(1,-1),(1,1),(-1,1)]
        for k in range(4):
            (s0,t0),(s1,t1)=cn[k],cn[(k+1)%4]
            s.quad([a+u*s0+v*t0,a+u*s1+v*t1,b+u*s1+v*t1,b+u*s0+v*t0],mat,[(0,0),(w,0),(w,L),(0,L)])
    def sphere(s,c,r,mat,seg=10,rings=6,sz=1.0):
        P=lambda a,b:(c[0]+r*math.sin(a)*math.cos(b),c[1]+r*math.sin(a)*math.sin(b),c[2]+r*sz*math.cos(a))
        for i in range(rings):
            a0=math.pi*i/rings; a1=math.pi*(i+1)/rings
            for k in range(seg):
                b0=2*math.pi*k/seg; b1=2*math.pi*(k+1)/seg
                s.quad([P(a1,b0),P(a1,b1),P(a0,b1),P(a0,b0)],mat,[(k/seg,1-(i+1)/rings),((k+1)/seg,1-(i+1)/rings),((k+1)/seg,1-i/rings),(k/seg,1-i/rings)])
    def cone(s,base,r0,r1,h,mat,seg=12):
        """vertical frustum (tank lids, lamp shades, koinobori)"""
        for k in range(seg):
            a0=2*math.pi*k/seg; a1=2*math.pi*(k+1)/seg
            s.quad([(base[0]+math.cos(a0)*r0,base[1]+math.sin(a0)*r0,base[2]),(base[0]+math.cos(a1)*r0,base[1]+math.sin(a1)*r0,base[2]),
                    (base[0]+math.cos(a1)*r1,base[1]+math.sin(a1)*r1,base[2]+h),(base[0]+math.cos(a0)*r1,base[1]+math.sin(a0)*r1,base[2]+h)],mat,[(k/seg,0),((k+1)/seg,0),((k+1)/seg,1),(k/seg,1)])
    def ring(s,c,n,R,r,mat,seg=28):
        """torus of straight tube pieces in the plane with normal n (round neon signs)"""
        n=Vector(n).normalized(); a=n.cross(Vector((0,0,1))).normalized(); b=n.cross(a).normalized(); c=Vector(c)
        pts=[c+(a*math.cos(2*math.pi*k/seg)+b*math.sin(2*math.pi*k/seg))*R for k in range(seg+1)]
        for k in range(seg): s.bar(pts[k],pts[k+1],r*2,mat)
    def build(s,loc=(0,0,0),rz=0.0,c=None,smooth=False):
        me=bpy.data.meshes.new(s.name); me.from_pydata(s.v,[],s.f); me.update()
        uv=me.uv_layers.new(name='UVMap'); flat=[]
        for u in s.uv: flat+=[u[0],u[1]]
        uv.data.foreach_set('uv',flat)
        for m in s.mats: me.materials.append(m)
        me.polygons.foreach_set('material_index',s.mi); me.update()
        o=bpy.data.objects.new(s.name,me); o.location=loc; o.rotation_euler=(0,0,rz); link(o,c or bpy.context.scene.collection); return o
