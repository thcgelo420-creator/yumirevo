import bpy, sys, math, random, os, importlib
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import lib; importlib.reload(lib)
from lib import *
from mathutils import Vector
A=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
def arg(k,d=None):
    for a in A:
        if a.startswith(k+'='): return a.split('=',1)[1]
    return d
RES=arg('res','960x540'); SPP=int(arg('spp','48')); OUTP=arg('out',ROOT+'/out/preview.png'); PARTS=arg('parts','all')
random.seed(42)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
# ---------------------------------------------------------------- towers
FAC={ 'Facade008':158,'Facade009':77,'Facade011':144,'Facade010':150,'Facade007':150,'Facade013':100,'Facade016':100,'Facade012':100,'Facade014':100,'Facade015':100,'Facade017':40,
      'Facade001':38,'Facade005':60,'Facade006':32,'Facade018B':20,'Facade019B':20,'Facade020B':20,'Facade018C':20,'Facade020C':20}
C_T=col('towers'); C_H=col('hero'); C_S=col('screens')
M_dark=plain('dark_metal',(.02,.022,.025),.45,.9)
def tower(name,x,y,w,d,h,rz=0.0,fac='Facade011',emit=4.0,tint=(1,1,1),setbacks=0,fins=0,c=C_T,crown=True,edge=None,edge_strength=40):
    root=empty(name,(x,y,0),math.radians(rz),c)
    mat=pbr(fac,emit=emit,emit_tint=tint,name=f'{fac}_{name}')
    z=0; ww,dd=w,d; hh=h/(setbacks+1)*(1.25 if setbacks else 1)
    parts=[]
    for i in range(setbacks+1):
        seg=min(hh,h-z)
        b=box(f'{name}_b{i}',(ww,dd,seg),(0,0,z),0,mat,FAC[fac],c); parent(b,root); parts.append((ww,dd,z,seg))
        z+=seg; ww*=.78; dd*=.78; hh*=.62
        if z>=h: break
    if fins:
        for (ww,dd,z0,seg) in parts:
            for sx,sy,n in ((1,0,int(dd/fins)),(0,1,int(ww/fins))):
                for k in range(n+1):
                    for s in (-1,1):
                        if sx: p=(s*ww/2,-dd/2+k*dd/n,z0); size=(.9,.45,seg)
                        else: p=(-ww/2+k*ww/n,s*dd/2,z0); size=(.45,.9,seg)
                        parent(box(f'{name}_fin',size,p,0,M_dark,4,c),root)
    if crown:
        parent(box(f'{name}_crown',(parts[-1][0]*.5,parts[-1][1]*.5,8),(0,0,z),0,M_dark,4,c),root)
        parent(box(f'{name}_mast',(.8,.8,28),(0,0,z+8),0,M_dark,4,c),root)
        parent(box(f'{name}_beacon',(1.6,1.6,1.6),(0,0,z+36),0,emissive('beacon_red',(1,.05,.03),120),1,c),root)
    if edge:
        me=emissive(f'edge_{name}',edge,edge_strength)
        ww,dd,z0,seg=parts[0]
        for sx,sy in ((-1,-1),(1,-1)):
            parent(box(f'{name}_edge',(.7,.7,seg*.96),(sx*ww/2,sy*dd/2,z0+seg*.02),0,me,1,c),root)
    return root
def screen(name,w,h,x,y,z,rz,tex,strength=18,frame=.6,c=C_S,depth=.5,pitch=.45):
    """framed LED screen facing local -Y after rz; (x,y,z) = centre"""
    root=empty(name,(x,y,z),math.radians(rz),c)
    parent(box(name+'_frame',(w+frame*2,depth,h+frame*2),(0,depth/2+.02,-h/2-frame),0,M_dark,4,c),root)
    q=quad(name+'_led',w,h,(0,0,0),0,emissive('led_'+name,(1,1,1),strength*.4,tex=f'{GEN}/{tex}.png',pixel=(w/pitch,h/pitch)),c); parent(q,root)
    q['screen']=name
    return root
V2=arg('v','2')=='2'
if V2: import cyber; importlib.reload(cyber)
def build_hero():
    if V2: return cyber.hero(C_H)
    X,Y,W,D,H,RZ=16,132,62,54,340,22
    root=tower('hero',X,Y,W,D,H,RZ,'Facade011',emit=5.0,tint=(.8,.95,1.0),fins=5.75,c=C_H,crown=False)
    # podium
    parent(box('hero_podium',(86,80,22),(0,0,0),0,pbr('Facade006',emit=0),32,C_H),root)
    # mechanical bands
    for z in (95,180,265):
        parent(box('hero_mech',(W+1.6,D+1.6,7),(0,0,z),0,M_dark,4,C_H),root)
        parent(box('hero_mechline',(W+1.9,D+1.9,.35),(0,0,z+7),0,emissive('mechline',(.55,.9,1),25),1,C_H),root)
    # media wall on the front (-Y local) face, inset between fins
    q=quad('hero_media',W-3,300,(0,-D/2-1.1,24+150),0,emissive('led_hero',(1,1,1),float(arg('hero','4.5')),tex=f'{GEN}/hero_media.png',pixel=((W-3)/.5,300/.5)),C_S); parent(q,root); q['screen']='hero'
    # narrower strip on the left (-X local) face
    q=quad('hero_side',10,300,(-W/2-1.1,6,24+150),math.radians(-90),emissive('led_heroside',(1,1,1),5,tex=f'{GEN}/hero_side.png',pixel=(10/.5,300/.5)),C_S); parent(q,root); q['screen']='heroside'
    # white corner light strip
    parent(box('hero_cornerlight',(.9,.9,318),(-W/2-.6,-D/2-.6,20),0,emissive('cornerlight',(.85,.95,1),30),1,C_H),root)
    return root
def build_towers():
    if arg('v6'):       # V6: the square office towers and flat screens are gone; the round towers stay, quiet shapes in fog stand behind them
        cyber.others(C_T); import back6; importlib.reload(back6); back6.build(arg,C_T); return
    T=[ # name x y w d h rz fac emit tint setbacks edge
      ('t_l1',-95,235,58,44,270,-12,'Facade008',4,(1,.95,.85),1,(1,.15,.5)),
      ('t_l2',-175,190,50,50,210,8,'Facade013',3,(1,.85,.7),0,None),
      ('t_bl',-38,330,64,50,400,5,'Facade010',3,(.8,.9,1),2,(.2,.9,1)),
      ('t_r1',118,250,52,46,300,-18,'Facade009',4,(.9,1,.95),1,(.2,.9,1)),
      ('t_r2',185,170,44,60,190,15,'Facade016',3,(1,.85,.7),0,None),
      ('t_r3',95,400,70,60,430,0,'Facade007',3,(1,1,1),2,(1,.2,.6)),
      ('t_far1',-250,420,80,60,330,10,'Facade012',2.5,(1,.9,.8),1,None),
      ('t_far2',250,430,70,70,360,-8,'Facade014',2.5,(1,.9,.8),1,(1,.6,.1)),
      ('t_far3',-120,520,60,60,470,20,'Facade008',2.5,(1,1,1),2,None),
      ('t_far4',20,560,90,60,380,0,'Facade011',2.5,(1,1,1),1,None),
      ('t_far5',330,300,60,50,250,25,'Facade015',2.5,(1,.9,.8),0,None),
      ('t_far6',-330,290,60,60,280,-20,'Facade009',2.5,(.9,1,1),1,(.5,.3,1)),
    ]
    for n,x,y,w,d,h,rz,f,e,t,sb,edge in T:
        if V2:
            if n in('t_l1','t_r1','t_far1','t_far2'): continue
            tower(n,x,y,w,d,h,rz,f,e*.8,(t[0]*.7,t[1]*.93,min(1.,t[2]*1.3)),sb,edge=edge if n in('t_bl','t_r3','t_far6') else None,edge_strength=22)
        else: tower(n,x,y,w,d,h,rz,f,e,t,sb,edge=None)
    if V2: cyber.others(C_T); cyber.beams(col('atmo'),float(arg('beame','6e6'))) if arg('beams','1')=='1' else None
    midrise()
    # big screens on neighbours (facing roughly back to camera)
    tower('cL',-52,128,30,30,100,12,'Facade013',3,(.8,.95,1),0,crown=False)
    screen('s_cL',21,47,-52+3.2,128-15.6,62,12,'bb_teal',34)
    tower('cR',86,104,26,26,88,-15,'Facade016',3,(1,.85,.7),0,crown=False)
    screen('s_cR',15,43,86-3.5,104-13.6,58,-15,'bb_red',30)
    if not V2: screen('s_l1',30,54,-95+8,235-24,150,-12,'bb_mag',20)
    if not V2: screen('s_r1',38,22,118-6,250-25,120,-18,'bb_cyan',20)
    if not V2: screen('s_r1b',20,36,118-10,250-25,205,-18,'bb_vio',18)
    screen('s_r2',26,15,185-24,170-8,95,15-90,'bb_koi',20)
    screen('s_l2',30,17,-175+27,190-4,120,8+90,'bb_amb',18)
    screen('s_bl',36,64,-38-6,330-27,250,5,'bb_vio',16)
def midrise():
    r=random.Random(11); fs=['Facade017','Facade018B','Facade019B','Facade020B','Facade018C','Facade020C','Facade013','Facade016']
    spots=[(-84,116,26,30,70),(-110,150,34,30,95),(-60,175,30,26,120),(85,150,30,30,105),(60,200,36,28,140),(130,120,34,40,80),(-140,110,40,34,75),
           (-20,235,40,30,150),(55,300,44,36,190),(-150,300,50,40,170),(170,300,44,44,160),(-215,150,40,50,110),(230,200,46,40,130),(0,430,60,50,220),(-60,420,40,40,260),(150,480,60,50,240)]
    for i,(x,y,w,d,h) in enumerate(spots):
        f=r.choice(fs); root=tower(f'm{i}',x,y,w,d,h,r.uniform(-25,25),f,emit=r.uniform(2,4),tint=r.choice([(.6,.8,1),(.8,.9,1),(.85,.95,1),(1,.6,.8)] if V2 else [(1,.85,.7),(1,.95,.85),(.85,.95,1)]),setbacks=r.choice([0,0,1]),crown=False)
        # roof clutter: plant rooms, tanks, masts
        for k in range(r.randint(2,5)):
            bw=r.uniform(4,w*.4); bd=r.uniform(4,d*.4); bh=r.uniform(3,10)
            parent(box(f'm{i}_roof{k}',(bw,bd,bh),(r.uniform(-w*.25,w*.25),r.uniform(-d*.25,d*.25),h if True else 0),0,M_dark,4,C_T),root)
        if r.random()<.6:
            parent(box(f'm{i}_mast',(.5,.5,r.uniform(12,30)),(r.uniform(-w*.3,w*.3),r.uniform(-d*.3,d*.3),h),0,M_dark,4,C_T),root)
# ---------------------------------------------------------------- atmosphere / world / camera
def build_atmo(density=.0045):
    b=box('fog',(1500,1500,900),(0,300,-50),0,None,1,col('atmo'))
    m=bpy.data.materials.new('fog'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear()
    out=nt.nodes.new('ShaderNodeOutputMaterial'); v=nt.nodes.new('ShaderNodeVolumePrincipled')
    v.inputs['Color'].default_value=(.82,.9,1,1); v.inputs['Anisotropy'].default_value=.35
    if arg('foggrad','0')=='1':
        # thicker with height, so tower tops dissolve; thin at street level so the foreground keeps its blacks
        tc=nt.nodes.new('ShaderNodeNewGeometry'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Position'],sp.inputs[0])
        mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=0; mr.inputs[2].default_value=380; mr.inputs[3].default_value=density*.55; mr.inputs[4].default_value=density*2.4
        nt.links.new(sp.outputs[2],mr.inputs[0]); nt.links.new(mr.outputs[0],v.inputs['Density'])
    elif V2 and arg('foggrad','2')=='2': cyber.fog_density(nt,v,density)
    else: v.inputs['Density'].default_value=density
    nt.links.new(v.outputs[0],out.inputs['Volume']); b.data.materials.append(m)
    w=bpy.data.worlds.new('world'); sc.world=w; w.use_nodes=True
    bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.012,.075,.1,1); bg.inputs[1].default_value=float(arg('world','.12'))
    if V2: cyber.sky(w,float(arg('world','.6')))
def build_comp():
    sc.use_nodes=True; nt=sc.node_tree; nt.nodes.clear()
    rl=nt.nodes.new('CompositorNodeRLayers'); gl=nt.nodes.new('CompositorNodeGlare'); gl.glare_type='FOG_GLOW'; gl.quality='HIGH'; gl.threshold=1.5; gl.size=8; gl.mix=-.72
    ld=nt.nodes.new('CompositorNodeLensdist'); ld.inputs[1].default_value=.012; ld.inputs[2].default_value=.012; ld.use_fit=True
    co=nt.nodes.new('CompositorNodeComposite')
    nt.links.new(rl.outputs['Image'],gl.inputs[0]); nt.links.new(gl.outputs[0],ld.inputs[0]); nt.links.new(ld.outputs[0],co.inputs[0])
CAM=[float(v) for v in arg('cam','0,0,2.2,33,-3,18').split(',')]       # cam=x,y,z,pitch (degrees above level),yaw,lens mm. V11 camera tests; the default is the camera of V1-V10
def build_camera():
    cam=bpy.data.cameras.new('cam'); o=bpy.data.objects.new('cam',cam); sc.collection.objects.link(o); sc.camera=o
    cam.lens=CAM[5]; cam.sensor_width=36; cam.clip_start=.3; cam.clip_end=3000
    o.location=CAM[:3]; o.rotation_euler=(math.radians(90+CAM[3]),0,math.radians(CAM[4]))
    return o
def device():
    """dev=gpu: render on the graphics card if Cycles finds one (Metal on a Mac, OptiX/CUDA/HIP/oneAPI elsewhere); default stays CPU"""
    if arg('dev','cpu')!='gpu': return 'CPU'
    p=bpy.context.preferences.addons['cycles'].preferences
    for t in ('METAL','OPTIX','CUDA','HIP','ONEAPI'):
        try: p.compute_device_type=t
        except TypeError: continue
        p.get_devices()
        if any(d.type==t for d in p.devices):
            for d in p.devices: d.use=(d.type==t)
            print('GPU',t,[d.name for d in p.devices if d.use],flush=True); return 'GPU'
    print('GPU not found, using CPU',flush=True); return 'CPU'
def setup_render():
    sc.render.engine='CYCLES'; c=sc.cycles; c.device=device(); c.samples=SPP; c.use_adaptive_sampling=True; c.adaptive_threshold=.02
    c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.denoising_input_passes='RGB_ALBEDO_NORMAL'
    c.max_bounces=5; c.diffuse_bounces=2; c.glossy_bounces=3; c.transmission_bounces=4; c.volume_bounces=1; c.transparent_max_bounces=8
    c.volume_step_rate=1.0; c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=6; c.sample_clamp_direct=0
    c.use_light_tree=True
    w,h=map(int,RES.split('x')); sc.render.resolution_x=w; sc.render.resolution_y=h; sc.render.resolution_percentage=100
    sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=float(arg('exp','0'))
    sc.render.image_settings.file_format='PNG'; sc.render.filepath=OUTP; sc.render.threads_mode='AUTO'
build_hero(); build_towers(); build_atmo(float(arg('fog','.003'))); build_camera(); setup_render()
if arg('comp','1')=='1': build_comp()
if os.path.exists(ROOT+'/near.py') and PARTS in('all','near'):
    import near; importlib.reload(near); near.build(sc,arg)
    if arg('sides','4')!='4':
        screen('s_L2a',7,24,-36+1.7,66,40,90,'bb_pink',26,frame=.3,depth=.4,pitch=.12)
        screen('s_L2b',5,16,-36+1.7,84,30,90,'bb_blu',22,frame=.3,depth=.4,pitch=.12)
        screen('s_R2a',8,22,42-1.7,64,33,-90,'bb_teal',24,frame=.3,depth=.4,pitch=.12)
        screen('s_R2b',5.5,15,42-1.7,80,24,-90,'bb_red',24,frame=.3,depth=.4,pitch=.12)
        screen('s_L1',4.2,12,-20+3.9,37.5,27,90,'bb_blu',20,frame=.2,depth=.3,pitch=.08)
        screen('s_R1',4.5,13,24-1.9,20.5,20,-90,'bb_pink',20,frame=.2,depth=.3,pitch=.08)
if arg('v6')=='1' and arg('v8','1')=='1':
    # V8: the centre's pink and blue light stays off the side buildings and the wires (the user: pink only on the centre; warm windows are wanted on the sides now, so the page
    # can no longer simply take the red out of them). The centre itself and the fog still receive it.
    def _root(o):
        while o.parent: o=o.parent
        return o.name
    _far=[o for o in bpy.data.objects if o.type in('MESH','CURVE') and not _root(o).startswith(('L1','R1','L2','R2','s_L','s_R','viaduct','ground'))]          # (the wires and poles do take it: a little light catching them)
    _rc=bpy.data.collections.new('centre_receivers')
    for o in _far: _rc.objects.link(o)
    try:
        for o in _far: o.light_linking.receiver_collection=_rc
    except Exception as ex: print('light linking',ex)
if arg('border'):
    x0,x1,y0,y1=map(float,arg('border').split(','))
    sc.render.use_border=True; sc.render.use_crop_to_border=True; sc.render.border_min_x=x0; sc.render.border_max_x=x1; sc.render.border_min_y=y0; sc.render.border_max_y=y1
for m in bpy.data.materials:
    n=m.name; m.pass_index=1 if n=='led_hero' else 2 if n in('led_heroside','bg6_body') else 3 if (n=='ticker' or n.startswith('wl9_')) else 7 if n.startswith('led_ring') else 4 if n.startswith('led_') else 5 if n.startswith('m_lb_') else 6 if n.startswith('room') else 0
for m in bpy.data.materials:        # flat boards and shop lightboxes clip to white at full strength; pull them down so their colour and type survive
    k=float(arg('bscale','.5')) if (m.pass_index==4 and not m.name.startswith(('led_rt','led_hero'))) else float(arg('lbscale','.55')) if m.pass_index==5 else 1
    if k!=1 and m.use_nodes and 'Principled BSDF' in m.node_tree.nodes: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value*=k
if arg('save'):      # save=<file.blend>: keep the built scene; texture paths are stored relative to the .blend so the folder can move
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(arg('save'))); bpy.ops.file.make_paths_relative(); bpy.ops.wm.save_mainfile()
import time, numpy as np
def layer_of(o):
    n=o.name
    while o.parent: o=o.parent; n=o.name
    if n.startswith(('L2','R2','viaduct','s_L2','s_R2','ground')): return 'mid'
    if n.startswith(('L1','R1','s_L1','s_R1')): return 'near'
    if n.startswith(('pole','line','drop')): return 'fg'
    return 'far'
if arg('layers'):
    # separate depth layers for the live page: each rendered with the others invisible to the camera but still lighting/shadowing
    OUT=arg('outdir',ROOT+'/layers'); os.makedirs(OUT,exist_ok=True)
    over=float(arg('over','1.2')); sc.camera.data.lens=CAM[5]/over
    vl=sc.view_layers[0]; vl.use_pass_z=True; vl.use_pass_normal=True; vl.use_pass_material_index=True; vl.use_pass_uv=True
    sc.use_nodes=True; nt=sc.node_tree; nt.nodes.clear()
    rl=nt.nodes.new('CompositorNodeRLayers'); co=nt.nodes.new('CompositorNodeComposite'); nt.links.new(rl.outputs['Image'],co.inputs[0]); nt.links.new(rl.outputs['Alpha'],co.inputs[1])
    fo=nt.nodes.new('CompositorNodeOutputFile'); fo.base_path=OUT; fo.format.file_format='OPEN_EXR'; fo.format.color_depth='32'; fo.format.exr_codec='ZIP'
    fo.file_slots.clear()
    for s,p in (('z','Depth'),('n','Normal'),('m','IndexMA'),('a','Alpha'),('u','UV')):
        fo.file_slots.new(s); nt.links.new(rl.outputs[p],fo.inputs[s])
    sc.render.image_settings.color_mode='RGBA'
    DATA=arg('dataonly')=='1'   # geometry passes must be rendered without the fog volume (volume scatter leaves holes in Z/normal/index)
    if DATA: bpy.data.objects['fog'].hide_render=True; sc.cycles.samples=1; sc.cycles.use_adaptive_sampling=False; sc.cycles.use_denoising=False
    if DATA:
        for o in bpy.data.objects:
            if o.get('haze'): o.hide_render=True                 # V7: the mist round signs and screens is a volume too
    objs=[o for o in bpy.data.objects if o.type in('MESH','CURVE')]
    for L in arg('layers').split(','):
        for o in objs: o.visible_camera=(layer_of(o)==L)
        sc.render.film_transparent=(L!='far')
        for s in fo.file_slots: s.path=f'{L}_{s.path[-1] if len(s.path)==1 else s.path.split("_")[1][0]}_'
        sc.render.filepath=f'{OUT}/{L}.png'; t=time.time(); bpy.ops.render.render(write_still=not DATA); print('LAYER',L,'RENDER_SECONDS',round(time.time()-t,1),flush=True)
        for k in 'znmau':
            f=f'{OUT}/{L}_{k}_0001.exr'
            if DATA and k=='a': os.remove(f); continue
            im=bpy.data.images.load(f); w,h=im.size; px=np.empty(w*h*4,np.float32); im.pixels.foreach_get(px); px=px.reshape(h,w,4)[::-1]
            np.save(f'{OUT}/{L}_{k}.npy',px[:,:,:3] if k=='n' else px[:,:,:2] if k=='u' else px[:,:,0]); bpy.data.images.remove(im); os.remove(f)
elif arg('norender')!='1':
    t=time.time(); bpy.ops.render.render(write_still=True); print('RENDER_SECONDS',round(time.time()-t,1))
