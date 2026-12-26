# V6c: the two products on the hero screens, modelled here and lit the way an advert would shoot them. The user dropped faces and people ("lets ditch the faces"):
# the big screens are fake adverts for pills and implants, as "glossy 3D product shots", with small faults; nothing on them is a photograph or a generated picture.
#   blender -b --python ads6c.py -- [spp=128] [dev=gpu]   ->  gen/shot_pill.png, gen/shot_chip.png  (RGBA: the product on nothing)
# screens6c.py puts them on their backgrounds and breaks them up for the LED walls.
import bpy, bmesh, sys, math, os, random
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
A=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
def arg(k,d=None):
    for a in A:
        if a.startswith(k+'='): return a.split('=',1)[1]
    return d
def setup(w,h):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine='CYCLES'; c=sc.cycles
    if arg('dev','gpu')=='gpu':
        p=bpy.context.preferences.addons['cycles'].preferences
        for t in ('METAL','OPTIX','CUDA','HIP','ONEAPI'):
            try: p.compute_device_type=t
            except TypeError: continue
            p.get_devices()
            if any(d.type==t for d in p.devices):
                for d in p.devices: d.use=(d.type==t)
                c.device='GPU'; break
    c.samples=int(arg('spp','128')); c.use_denoising=True; c.max_bounces=12; c.transmission_bounces=12; c.glossy_bounces=8; c.caustics_reflective=False; c.caustics_refractive=False; c.film_transparent_glass=False
    sc.render.resolution_x=w; sc.render.resolution_y=h; sc.render.film_transparent=True; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
    sc.view_settings.view_transform='Standard'; sc.view_settings.look='Medium High Contrast'
    wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[0].default_value=(.01,.012,.02,1); return sc
def put(o): bpy.context.scene.collection.objects.link(o); return o
def aim(o,to): o.rotation_euler=(Vector(to)-o.location).to_track_quat('-Z','Y').to_euler(); return o
def light(loc,to,sx,sy,col,power):
    l=bpy.data.lights.new('l','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.color=col; l.energy=power; o=put(bpy.data.objects.new('l',l)); o.location=loc; return aim(o,to)
def camera(loc,to,lens):
    c=bpy.data.cameras.new('cam'); c.lens=lens; o=put(bpy.data.objects.new('cam',c)); o.location=loc; bpy.context.scene.camera=aim(o,to); return o
def gloss(name,col,rough=.12,coat=1.,metal=0.):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=tuple(col)+(1,); b.inputs['Roughness'].default_value=rough
    b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.04; return m
def glass(name,col=(.9,1,1)):
    m=gloss(name,col,.02,0.); b=m.node_tree.nodes['Principled BSDF']; b.inputs['Transmission Weight'].default_value=1.; b.inputs['IOR'].default_value=1.45; return m
def lathe(name,prof,mat,seg=72):
    """turn [(distance along X, radius), ...] into a smooth solid"""
    vs=[(s,max(r,1e-3)*math.cos(2*math.pi*k/seg),max(r,1e-3)*math.sin(2*math.pi*k/seg)) for s,r in prof for k in range(seg)]
    fs=[(i*seg+k,i*seg+(k+1)%seg,(i+1)*seg+(k+1)%seg,(i+1)*seg+k) for i in range(len(prof)-1) for k in range(seg)]
    me=bpy.data.meshes.new(name); me.from_pydata(vs,[],fs); me.update(); me.materials.append(mat)
    for p in me.polygons: p.use_smooth=True
    return put(bpy.data.objects.new(name,me))
def dome(x0,R,sg,n=16): return [(x0+sg*R*math.sin(math.pi/2*i/n),R*math.cos(math.pi/2*i/n)) for i in range(n+1)]       # half a ball, from its rim to its pole
def balls(name,pts,mat,sub=2):
    """many small balls as one mesh: pts = [(x,y,z,r), ...]"""
    bm=bmesh.new()
    for x,y,z,r in pts: bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=r,matrix=Matrix.Translation((x,y,z)))
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(mat)
    for p in me.polygons: p.use_smooth=True
    return put(bpy.data.objects.new(name,me))
def boxes(name,B,mat,bevel=0.):
    """boxes as one mesh: B = [(x0,x1,y0,y1,z0,z1), ...]"""
    bm=bmesh.new()
    for x0,x1,y0,y1,z0,z1 in B: bmesh.ops.create_cube(bm,size=1.,matrix=Matrix.Translation(((x0+x1)/2,(y0+y1)/2,(z0+z1)/2))@Matrix.Diagonal((x1-x0,y1-y0,z1-z0,1)))
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(mat); o=put(bpy.data.objects.new(name,me))
    if bevel: md=o.modifiers.new('b','BEVEL'); md.width=bevel; md.segments=3
    return o
def group(objs,rot=(0,0,0),loc=(0,0,0),scale=1.):
    e=put(bpy.data.objects.new('g',None)); e.rotation_euler=rot; e.location=loc; e.scale=(scale,)*3
    for o in objs: o.parent=e
    return e
def capsule(cap,band,bead,r,scale=1.,n=320):
    """a capsule: a glossy cap with a painted band, and a clear half full of beads, most of them alight"""
    R=1.; L=1.6; Rc=1.045
    o=[lathe('cap',dome(-L,Rc,-1)[::-1]+[(.14,Rc),(.14,Rc-.05)],gloss('cap',cap,.1)),lathe('band',[(-.62,Rc),(-.62,Rc+.012),(-.2,Rc+.012),(-.2,Rc)],gloss('band',band,.1)),
       lathe('body',[(0,0),(0,R)]+dome(L,R,1),glass('body'))]
    P=[]
    while len(P)<n:
        x=r.uniform(.2,L+R-.15); y=r.uniform(-.85,.85); z=r.uniform(-.85,.85); q=r.uniform(.1,.19)
        if math.hypot(y,z)+q<.9 and (x<L or math.sqrt((x-L)**2+y*y+z*z)+q<.9): P.append((x,y,z,q))
    k=int(n*.6); o+=[balls('lit',P[:k],emissive('bead_lit',bead,2.4)),balls('hot',P[k:k+n//7],emissive('bead_hot',(1,1,1),5.)),balls('dull',P[k+n//7:],gloss('bead_dull',(.9,.95,1),.2))]
    return o
def pill(out):
    """the advert on the gasholder: one capsule the size of a house, two more falling behind it"""
    sc=setup(608,384); r=random.Random(3)
    group(capsule((.62,.63,.67),(1,.06,.34),(.1,.85,1),r),rot=(math.radians(-8),math.radians(-21),math.radians(16)),loc=(.45,0,-.1),scale=.94)
    group(capsule((1,.5,.08),(.93,.94,.96),(1,.3,.6),r,n=90),rot=(.5,1.1,-.4),loc=(-3.3,5.,1.25),scale=.3); group(capsule((.1,.8,1),(.93,.94,.96),(1,.75,.2),r,n=90),rot=(-.3,-.8,1.2),loc=(3.5,6.,-1.45),scale=.26)
    camera((0,-18,-1.6),(0,0,0),85); light((-6,-8,7),(0,0,0),7,7,(1,1,1),1000); light((0,-5,6),(0,0,.4),9,.7,(1,1,1),800)
    light((7,7,2),(0,0,0),5,5,(.2,.85,1),2600); light((0,-3,-7),(0,0,0),6,6,(1,.2,.5),800)
    sc.render.filepath=out; bpy.ops.render.render(write_still=True)
def chip(out):
    """the advert over the left roofs: an implant, black and gold, its core alight, hanging over its own glow"""
    sc=setup(528,576); r=random.Random(5); gold=gloss('gold',(1,.74,.3),.18,0.,1.); o=[boxes('pack',[(-1.5,1.5,-1.5,1.5,-.18,.18)],gloss('pack',(.012,.013,.016),.14),.07)]
    o.append(boxes('lid',[(-1.15,1.15,-1.15,-.9,.18,.24),(-1.15,1.15,.9,1.15,.18,.24),(-1.15,-.9,-.9,.9,.18,.24),(.9,1.15,-.9,.9,.18,.24)],gold,.015)); T=[]; H=[]; D=[]
    for i in range(5):
        for j in range(5):
            b=(-.8+i*.33,-.8+i*.33+.28,-.8+j*.33,-.8+j*.33+.28,.18,.215); (H if (i,j)==(2,2) else D if r.random()<.16 else T).append(b)
    o+=[boxes('die',T,emissive('die',(.06,.8,1),2.6)),boxes('core',H,emissive('core',(1,.12,.45),6.)),boxes('off',D,gloss('off',(.02,.03,.05),.2))]
    Pn=[]
    for k in range(11):
        u=-1.25+k*.25
        for sx,sy in ((1,0),(-1,0),(0,1),(0,-1)):
            for a0,a1,z0,z1 in ((1.5,1.95,-.06,0.),(1.9,1.96,-.42,0.),(1.9,2.2,-.42,-.36)):
                Pn.append((sx*a0,sx*a1,u-.06,u+.06,z0,z1) if sx else (u-.06,u+.06,sy*a0,sy*a1,z0,z1))
    Pn=[(min(b[0],b[1]),max(b[0],b[1]),min(b[2],b[3]),max(b[2],b[3]),b[4],b[5]) for b in Pn]; o.append(boxes('pins',Pn,gold)); o.append(boxes('dot',[(-1.3,-1.12,1.12,1.3,.18,.2)],gold))
    group(o,rot=(math.radians(14),math.radians(-6),math.radians(24)))
    me=bpy.data.meshes.new('glow'); me.from_pydata([(-6,-6,-1.3),(6,-6,-1.3),(6,6,-1.3),(-6,6,-1.3)],[],[(0,1,2,3)]); me.update(); g=put(bpy.data.objects.new('glow',me))      # the glow it hangs over: light that fades to nothing
    m=bpy.data.materials.new('glow'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); N=nt.nodes; L=nt.links; out_=N.new('ShaderNodeOutputMaterial'); mix=N.new('ShaderNodeMixShader'); tr=N.new('ShaderNodeBsdfTransparent')
    em=N.new('ShaderNodeEmission'); em.inputs['Color'].default_value=(1,.08,.4,1); em.inputs['Strength'].default_value=2.2; tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.2,.2,.2)
    gr=N.new('ShaderNodeTexGradient'); gr.gradient_type='SPHERICAL'; pw=N.new('ShaderNodeMath'); pw.operation='POWER'; pw.inputs[1].default_value=1.6
    L.new(tc.outputs['Object'],mp.inputs['Vector']); L.new(mp.outputs[0],gr.inputs['Vector']); L.new(gr.outputs['Fac'],pw.inputs[0]); L.new(pw.outputs[0],mix.inputs['Fac']); L.new(tr.outputs[0],mix.inputs[1]); L.new(em.outputs[0],mix.inputs[2]); L.new(mix.outputs[0],out_.inputs['Surface']); me.materials.append(m)
    camera((-5.9,-8.4,7.7),(0,0,-.3),70); light((-7,-5,9),(0,0,0),7,7,(1,1,1),2600); light((7,8,3),(0,0,0),5,5,(.2,.85,1),3400); light((2,-9,1.5),(0,0,0),8,.8,(1,.9,.8),700)
    sc.render.filepath=out; bpy.ops.render.render(write_still=True)
pill(GEN+'/shot_pill.png'); chip(GEN+'/shot_chip.png'); print('SHOTS DONE')
