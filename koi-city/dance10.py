# usage:  blender -b --python dance10.py -- do=sim [tag=t periods=3 every=1]      the dance, simulated  -> tex/dance/sim_<tag>.npz
#         blender -b --python dance10.py -- do=render [tag=t frames=a,b,..|all res=640x448 spp=48 out=dir]   -> pictures of the simulated frames (what the projector throws)
#         python dance10.py do=pack [tag=t]      the loop as film cells -> web/assets/dancer_a.webp, dancer_b.webp (+ gen/dancer10_check.jpg)
# V10: the dancer on the mist, rebuilt in 3D (the user after V9: "the holograms are kind of low quality compared to the rest of the city"; the 1890s film had 686x480
# pixels, a dress burnt out to white and blobby edges). A woman (Blender Studio's human base mesh, CC0; fetched into models/human) in a fitted top and a full circle skirt,
# with two wing veils of silk: each a pleated fan that runs along the arm and on along a wand she holds, as in the serpentine dance. Her arms draw slow circles, alternating
# and then together, while she turns from side to side; the silk is simulated as cloth. The dance repeats every P seconds; the cloth is run for three rounds and the
# third is kept, by which time it repeats too (the last cells are faded into what came before the first, as with the film).
# She is lit as on a dark stage (light from behind and from the sides through the silk, a key from the front on her body) and rendered in grey: the page gives the light its
# colour. Her body and costume are white and the silk is sheer, so at any size it is the figure you see first, with the veils as a paler shape round her.
import sys, os, math, random
import numpy as np
try:
    import bpy
    from mathutils import Vector, Matrix
except ImportError: bpy=None
ROOT=os.path.dirname(os.path.abspath(__file__)); TAU=2*math.pi
_a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]; ARG=dict(a.split('=',1) for a in _a if '=' in a); arg=lambda k,d=None: ARG.get(k,d)
P=8.; FPS=27; NCELL=108; SUB=2; PRE=8                  # one round of the dance in seconds; simulated pictures a second; film cells in a round; simulated pictures per cell; cells before the round that close the loop
NPER=int(P*FPS)                                        # pictures in a round (216)
HBM=ROOT+'/models/human/human-base-meshes-bundle-v1.4.1/human_base_meshes_bundle.blend'; SIM=lambda tag: f'{ROOT}/tex/dance/sim_{tag}.npz'
# her joints in the model's own pose (arms hanging a little away from the body), left = +x, she faces -y
SH=(.175,.012,1.325); EL=(.255,.020,1.035); WR=(.345,-.040,.835); WAND=1.25; HAND=.17
E0,A0=.2,-.15                                          # the pose the cloth starts from: arms raised to the side, a little above level and a little back
def smooth(a,b,x): t=min(1.,max(0.,(x-a)/(b-a))); return t*t*(3-2*t)
def armdir(e,a,sx): return Vector((sx*math.cos(e)*math.cos(a),-math.cos(e)*math.sin(a),math.sin(e)))
def choreo(t):
    """the dance at time t (seconds): angles in radians. Everything that is not the start pose is eased in over the first second, so the cloth starts from rest"""
    w=TAU/P; ph=2*w*t; k=smooth(0.,1.2,t); o={}
    phr=ph+math.pi+.8*math.sin(w*t)                                                     # the right arm: opposite the left at first, then nearly with it
    for s,p in (('L',ph),('R',phr)):
        o['e'+s]=E0+k*(.30+.80*math.sin(p)-E0); o['a'+s]=A0+k*(.15+.55*math.cos(p)-A0)          # the arm draws a circle: up to 63 degrees, down to 29 below level, forward and back
        o['el'+s]=k*(.10+.16*math.sin(p+.8)); o['w'+s]=k*.32*math.sin(p-1.); o['w2'+s]=k*.16*math.cos(p-1.)     # elbow gives a little; the wand lags behind the arm like a whip
    o['yaw']=k*(.65*math.sin(w*t)+.15*math.sin(2*w*t+1.)); o['twist']=k*.15*math.sin(w*t+.6)
    o['lean']=-k*.07*(math.sin(o['eL'])+math.sin(o['eR'])); o['sway']=k*.05*math.sin(2*w*t+.5)
    o['hyaw']=k*.25*math.sin(w*t+1.2); o['hpitch']=-k*(.08+.1*max(math.sin(o['eL']),math.sin(o['eR'])))
    return o
# ------------------------------------------------------------------------------------------------ meshes
def grid_faces(nu,nv,closed=False):
    """quads of a grid of nu x nv points (index = i*nv+j); closed: the last column joins the first"""
    f=[]
    for i in range(nu if closed else nu-1):
        for j in range(nv-1): a=i*nv+j; b=((i+1)%nu)*nv+j; f.append((a,b,b+1,a+1))
    return f
def wing(sx,J):
    """one wing veil in the start pose: a paper fan. J = joints (shoulder, elbow, wrist, wand tip) in that pose. The fan's lines all leave the shoulder; on the pattern they are DEL apart,
       here they are folded like a paper fan to fit between the arm and the line that hangs from the shoulder (every flat piece between two lines keeps its shape exactly,
       so the cloth starts unstretched). The first line lies along the arm and the wand and is held; the rest is free. Longest along the wand, shorter at the body, so it clears the floor."""
    S,TIP=Vector(J[0]),Vector(J[3]); Lc=(TIP-S).length; c0=(TIP-S).normalized(); NT,NR=int(arg('wnt','64')),int(arg('wnr','34')); TP=math.radians(float(arg('wfull','210'))); rin=.09
    trail=Vector((sx*math.sin(math.radians(12.)),.3,-math.cos(math.radians(12.)))).normalized(); h=(trail-c0*trail.dot(c0)).normalized(); n=c0.cross(h)
    TS=c0.angle(trail); D=TP/NT; Ds=TS/NT; beta=math.acos(min(1.,math.cos(D)/math.cos(Ds))); V=[]; Rr=[]
    for i in range(NT+1):
        b=beta if i%2 else 0.; ph=i*Ds; d=(c0*math.cos(ph)+h*math.sin(ph))*math.cos(b)+n*math.sin(b); Rm=1.12+(Lc-1.12)*(1-i/NT)**1.5
        for j in range(NR+1): r=rin+(Rm-rin)*j/NR; V.append(tuple(S+d*r)); Rr.append((i,j,r))
    return V,grid_faces(NT+1,NR+1),Rr
def skirt():
    """a full circle skirt: on the pattern a flat ring; here it starts as a shallow cone round the waist and falls into its folds"""
    NT,NR=96,20; r0=.108; Ls=.93; a,b=.137,.100; c=(0.,-.05); zw=1.035; V=[]
    for i in range(NT):
        th=TAU*i/NT; re=a*b/math.hypot(b*math.cos(th),a*math.sin(th))
        for j in range(NR+1): s=Ls*j/NR; rad=re+s*.97; V.append((c[0]+rad*math.cos(th),c[1]+rad*math.sin(th),zw-.24*s))
    return V,grid_faces(NT,NR+1,True),NR+1
def hair():
    """her hair, pinned up: a cap over the skull and a knot at the back"""
    V=[];F=[]; c=(0.,-.055,1.545); R=(.096,.116,.110); NU,NV=28,16
    for i in range(NU):
        for j in range(NV+1):
            th=TAU*i/NU; ph=math.pi*.5*(1-j/NV)*1.42-.21*math.pi if False else math.pi*(j/NV)*.78; x=R[0]*math.sin(ph)*math.cos(th); y=R[1]*math.sin(ph)*math.sin(th); z=R[2]*math.cos(ph)
            p=(c[0]+x,c[1]+y,c[2]+z); zl=1.555+(.55*(-.05-p[1]) if p[1]<-.05 else -1.2*(p[1]+.05)); V.append((p[0],p[1],max(p[2],zl)))        # the hairline: high over the brow, down to the nape behind
    F+=grid_faces(NU,NV+1,True); o=len(V); cb=(0.,.085,1.60); rb=.058
    for i in range(12):
        for j in range(7): th=TAU*i/12; ph=math.pi*(j+.3)/6.6; V.append((cb[0]+rb*math.sin(ph)*math.cos(th),cb[1]+rb*math.sin(ph)*math.sin(th),cb[2]+rb*math.cos(ph)))
    F+=[tuple(o+k for k in f) for f in grid_faces(12,7,True)]; return V,F
def mesh(name,V,F,smooth_=True):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V],[],[tuple(f) for f in F]); me.update()
    if smooth_: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); return o
def load_body():
    with bpy.data.libraries.load(HBM) as (src,dst): dst.objects=['GEO-body_female_realistic']
    o=dst.objects[0]; bpy.context.scene.collection.objects.link(o); o.location=(0,0,0); o.name='body'
    for m in list(o.modifiers): o.modifiers.remove(m)
    o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons)); return o
# ------------------------------------------------------------------------------------------------ the rig
BONES=lambda J: [('root',None,(0,0,0),(0,0,.4)),('pelvis','root',(0,-.02,.93),(0,-.04,1.06)),('chest','pelvis',(0,-.04,1.06),(0,-.02,1.36)),('head','chest',(0,-.03,1.40),(0,-.05,1.64))]+[
    b for sx,s in ((1,'L'),(-1,'R')) for b in ((f'upper.{s}','chest',J[s][0],J[s][1]),(f'fore.{s}',f'upper.{s}',J[s][1],J[s][2]),(f'wand.{s}',f'fore.{s}',J[s][2],J[s][3]))]
def armature(name,J):
    ad=bpy.data.armatures.new(name); ob=bpy.data.objects.new(name,ad); bpy.context.scene.collection.objects.link(ob); bpy.context.view_layer.objects.active=ob; bpy.ops.object.mode_set(mode='EDIT')
    for n,p,h,t in BONES(J):
        b=ad.edit_bones.new(n); b.head=h; b.tail=t
        if p: b.parent=ad.edit_bones[p]
    bpy.ops.object.mode_set(mode='OBJECT'); return ob
def joints_rest():
    J={}
    for sx,s in ((1,'L'),(-1,'R')):
        m=lambda p:Vector((sx*p[0],p[1],p[2])); sh,el,wr=m(SH),m(EL),m(WR); J[s]=[sh,el,wr,wr+(wr-el).normalized()*(HAND+WAND)]
    return J
def basis(ob,name,Jm):
    """the pose-bone rotation that turns the bone by Jm (a 3x3 rotation in the armature's axes, relative to its parent) about its own head"""
    Rr=ob.data.bones[name].matrix_local.to_3x3(); return (Rr.inverted()@Jm@Rr).to_quaternion()
def weights_by_hand(body,J):
    """fallback if Blender's automatic weights fail: every vertex follows the nearest bones of its own part"""
    V=np.array([v.co[:] for v in body.data.vertices]); G={n:body.vertex_groups.new(name=n) for n in ('root','pelvis','chest','head','upper.L','fore.L','wand.L','upper.R','fore.R','wand.R')}
    def segd(p,a,b):
        a=np.array(a);b=np.array(b); ab=b-a; t=np.clip(((p-a)@ab)/(ab@ab),0,1); return np.linalg.norm(p-(a+np.outer(t,ab)),axis=1),t
    W={n:np.zeros(len(V)) for n in G}
    z=V[:,2]; W['head']=np.clip((z-1.40)/.06,0,1); W['chest']=np.clip((z-1.02)/.1,0,1)*(1-W['head']); W['pelvis']=1-W['chest']-W['head']
    for s in 'LR':
        sh,el,wr,tp=[np.array(v) for v in J[s]]; d1,t1=segd(V,sh,el); d2,t2=segd(V,el,wr); d3,t3=segd(V,wr,wr+(tp-wr)*.16)
        arm=np.clip((.085-np.minimum(np.minimum(d1,d2),d3))/.035,0,1)*np.clip((np.abs(V[:,0])-.15)/.06,0,1); arm=np.where((d1<=d2)&(d1<=d3),arm*np.clip(t1/.18,0,1),arm)
        w3=np.clip((.06-d3)/.03+.5,0,1)*(d3<d2); w2=(1-w3)*np.clip((d1-d2)/.04+.5,0,1); w1=1-w2-w3
        for n,w in ((f'upper.{s}',w1),(f'fore.{s}',w2),(f'wand.{s}',w3)): W[n]=w*arm
        for n in ('pelvis','chest','head'): W[n]*=1-arm
    for n,g in G.items():
        for i in np.nonzero(W[n]>1e-3)[0]: g.add([int(i)],float(W[n][i]),'REPLACE')
def rig():
    """the body bound to bones, then put into the start pose and made the new rest: returns body, armature, joints in the start pose"""
    body=load_body(); J0=joints_rest(); A=armature('rig0',J0)
    bpy.ops.object.select_all(action='DESELECT'); body.select_set(True); A.select_set(True); bpy.context.view_layer.objects.active=A
    try: bpy.ops.object.parent_set(type='ARMATURE_AUTO')
    except Exception as ex: print('auto weights:',ex)
    ok=len(body.vertex_groups)>=8 and any(g.weight>0 for i in range(0,len(body.data.vertices),50) for g in body.data.vertices[i].groups)
    if not ok:
        print('WEIGHTS BY HAND'); body.vertex_groups.clear(); weights_by_hand(body,J0)
        if not any(m.type=='ARMATURE' for m in body.modifiers): body.modifiers.new('Armature','ARMATURE').object=A
    else: print('automatic weights ok:',[g.name for g in body.vertex_groups])
    J={}
    for sx,s in ((1,'L'),(-1,'R')):
        u0=(J0[s][1]-J0[s][0]).normalized(); Jm=u0.rotation_difference(armdir(E0,A0,sx)).to_matrix(); pb=A.pose.bones[f'upper.{s}']; pb.rotation_mode='QUATERNION'; pb.rotation_quaternion=basis(A,f'upper.{s}',Jm)
        J[s]=[J0[s][0]]+[J0[s][0]+Jm@(p-J0[s][0]) for p in J0[s][1:]]
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); ev=body.evaluated_get(dg); co=np.empty(len(body.data.vertices)*3,np.float32); ev.data.vertices.foreach_get('co',co)
    for m in list(body.modifiers): body.modifiers.remove(m)
    body.parent=None; body.matrix_world=Matrix.Identity(4); body.data.vertices.foreach_set('co',co); body.data.update(); bpy.data.objects.remove(A)
    A2=armature('rig',J); body.modifiers.new('Armature','ARMATURE').object=A2; return body,A2,J
def animate(A,J,n):
    """keys on every frame 1..n for every bone that moves"""
    ks={b:np.zeros((n,4)) for b in ('root','chest','head','upper.L','fore.L','wand.L','upper.R','fore.R','wand.R')}; ax={}
    for sx,s in ((1,'L'),(-1,'R')):
        u=(J[s][1]-J[s][0]).normalized(); f=(J[s][2]-J[s][1]).normalized(); k=u.cross(f); k=(k.normalized() if k.length>1e-3 else Vector((0,-1,0))); ax[s]=(u,f,k,f.cross(k).normalized())
    for i in range(n):
        o=choreo(i/FPS); Q={}
        Q['root']=Matrix.Rotation(o['yaw'],3,'Z'); Q['chest']=Matrix.Rotation(o['twist'],3,'Z')@Matrix.Rotation(o['lean'],3,'X')@Matrix.Rotation(o['sway'],3,'Y'); Q['head']=Matrix.Rotation(o['hyaw'],3,'Z')@Matrix.Rotation(o['hpitch'],3,'X')
        for sx,s in ((1,'L'),(-1,'R')):
            u,f,k,k2=ax[s]; Q[f'upper.{s}']=u.rotation_difference(armdir(o['e'+s],o['a'+s],sx)).to_matrix(); Q[f'fore.{s}']=Matrix.Rotation(o['el'+s],3,k)
            Q[f'wand.{s}']=Matrix.Rotation(o['w'+s],3,k)@Matrix.Rotation(o['w2'+s],3,k2)
        for b,m in Q.items():
            q=basis(A,b,m); q=np.array(q[:])
            if i and q@ks[b][i-1]<0: q=-q
            ks[b][i]=q
    A.animation_data_create(); act=bpy.data.actions.new('dance'); A.animation_data.action=act; fr=np.arange(1,n+1,dtype=float)
    for b,q in ks.items():
        A.pose.bones[b].rotation_mode='QUATERNION'
        for c in range(4):
            fc=act.fcurves.new(f'pose.bones["{b}"].rotation_quaternion',index=c,action_group=b); fc.keyframe_points.add(n); fc.keyframe_points.foreach_set('co',np.stack([fr,q[:,c]],1).ravel())
            for kp in fc.keyframe_points: kp.interpolation='LINEAR'
            fc.update()
def cloth(ob,A,pin,groups,q=12,mass=.1,air=2.,bend=.03,tens=9.):
    for n,idx in groups.items():
        g=ob.vertex_groups.new(name=n)
        if len(idx): g.add([int(i) for i in idx],1.,'REPLACE')
    g=ob.vertex_groups.new(name='pin'); g.add([int(i) for i in pin],1.,'REPLACE'); ob.modifiers.new('Armature','ARMATURE').object=A
    m=ob.modifiers.new('Cloth','CLOTH'); s=m.settings; s.quality=q; s.mass=mass; s.air_damping=air; s.tension_stiffness=tens; s.compression_stiffness=tens; s.shear_stiffness=tens*.4; s.bending_stiffness=bend
    s.tension_damping=3.; s.compression_damping=3.; s.shear_damping=3.; s.bending_damping=.5; s.vertex_group_mass='pin'; s.pin_stiffness=1.; s.effector_weights.gravity=float(arg('grav','.7'))
    c=m.collision_settings; c.use_collision=True; c.distance_min=.012; c.collision_quality=3; c.use_self_collision=False; m.point_cache.frame_start=1; m.point_cache.frame_end=100000; return m
def simulate():
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.fps=FPS; sc.frame_start=1; periods=int(arg('periods','3')); n=NPER*periods; sc.frame_end=n
    body,A,J=rig(); animate(A,J,n); col=body.modifiers.new('Collision','COLLISION'); body.collision.thickness_outer=.012; body.collision.cloth_friction=4.; body.collision.damping=.6
    hv,hf=hair(); H=mesh('hair',hv,hf); g=H.vertex_groups.new(name='head'); g.add(list(range(len(hv))),1.,'REPLACE'); H.modifiers.new('Armature','ARMATURE').object=A
    obs={'body':body,'hair':H}
    for sx,s in ((1,'L'),(-1,'R')):
        V,F,Rr=wing(sx,J[s]); W=mesh('wing'+s,V,F); la=(J[s][1]-J[s][0]).length; lf=(J[s][2]-J[s][1]).length
        gr={f'upper.{s}':[k for k,(i,j,r) in enumerate(Rr) if r<=la],f'fore.{s}':[k for k,(i,j,r) in enumerate(Rr) if la<r<=la+lf],f'wand.{s}':[k for k,(i,j,r) in enumerate(Rr) if r>la+lf]}
        cloth(W,A,[k for k,(i,j,r) in enumerate(Rr) if i==0 or (j==0 and i<8)],gr,mass=float(arg('wmass','.06')),air=float(arg('wair','3.')),bend=float(arg('wbend','.008')),tens=float(arg('wtens','5.'))); obs['wing'+s]=W
    V,F,nr=skirt(); S=mesh('skirt',V,F); cloth(S,A,[k for k in range(len(V)) if k%nr==0],{'pelvis':list(range(len(V)))},q=10,mass=.14,air=1.2,bend=.05); obs['skirt']=S
    if float(arg('turb','1.'))>0:
        bpy.ops.object.effector_add(type='TURBULENCE',location=(0,0,1.5)); e=bpy.context.object; e.field.strength=float(arg('turb','1.')); e.field.size=1.2; e.field.flow=.5; e.field.noise=1.; e.field.seed=7      # the air is never quite still
    every=int(arg('every','1')); first=int(arg('first',str(n-NPER-PRE*SUB+1))); keep=[f for f in range(max(1,first),n+1) if (f-first)%every==0]; out={k:[] for k in obs}; dg=bpy.context.evaluated_depsgraph_get(); import time; t0=time.time()
    for f in range(1,n+1):
        sc.frame_set(f)
        if f in keep:
            for k,o in obs.items():
                ev=o.evaluated_get(dg); co=np.empty(len(o.data.vertices)*3,np.float32); ev.data.vertices.foreach_get('co',co); out[k].append(co.reshape(-1,3).copy())
        if f%54==0: print('SIM frame',f,'/',n,round(time.time()-t0),'s',flush=True)
    sv={'frames':np.array(keep)}
    for k,o in obs.items():
        sv[k]=np.array(out[k]); ff=[tuple(p.vertices) for p in o.data.polygons]; sv[k+'_fl']=np.array([len(x) for x in ff]); sv[k+'_ff']=np.array([i for x in ff for i in x])
    zc=np.array([p.center.z for p in body.data.polygons]); xc=np.array([abs(p.center.x) for p in body.data.polygons]); sv['body_top']=(zc>.9)&(zc<1.33)&(xc<.19)          # the faces of her fitted top (taken in the start pose)
    os.makedirs(os.path.dirname(SIM('x')),exist_ok=True); np.savez_compressed(SIM(arg('tag','t')),**sv); print('SIM saved',SIM(arg('tag','t')),len(keep),'frames; wing z range',float(sv['wingL'][...,2].min()),float(sv['wingL'][...,2].max()),'skirt z min',float(sv['skirt'][...,2].min()))
# ------------------------------------------------------------------------------------------------ the pictures
def mat_silk():
    m=bpy.data.materials.new('silk'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); N=nt.nodes; L=nt.links; out=N.new('ShaderNodeOutputMaterial')
    tr=N.new('ShaderNodeBsdfTranslucent'); tr.inputs['Color'].default_value=(.9,.9,.9,1); df=N.new('ShaderNodeBsdfDiffuse'); df.inputs['Color'].default_value=(.85,.85,.85,1); gl=N.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.38
    m1=N.new('ShaderNodeMixShader'); m1.inputs['Fac'].default_value=float(arg('transl','.3')); L.new(df.outputs[0],m1.inputs[1]); L.new(tr.outputs[0],m1.inputs[2]); m2=N.new('ShaderNodeMixShader'); m2.inputs['Fac'].default_value=.12; L.new(m1.outputs[0],m2.inputs[1]); L.new(gl.outputs[0],m2.inputs[2])
    sh=float(arg('sheer','.55'))          # sheer silk: part of the light from behind goes straight through, so one layer is dim, folds and overlaps are brighter, and her body shows through her veils
    if sh>0: tp=N.new('ShaderNodeBsdfTransparent'); m3=N.new('ShaderNodeMixShader'); m3.inputs['Fac'].default_value=sh; L.new(m2.outputs[0],m3.inputs[1]); L.new(tp.outputs[0],m3.inputs[2]); L.new(m3.outputs[0],out.inputs['Surface']); return m
    L.new(m2.outputs[0],out.inputs['Surface']); return m
def mat_plain(name,c,rough=.5,spec=.5):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(c,c,c,1); b.inputs['Roughness'].default_value=rough; b.inputs['Specular IOR Level'].default_value=spec; return m
def light(name,kind,loc,to,energy,size=1.,spot=None):
    d=bpy.data.lights.new(name,kind); d.energy=energy
    if kind=='AREA': d.size=size
    else: d.shadow_soft_size=size
    if spot: d.spot_size=math.radians(spot); d.spot_blend=.5
    o=bpy.data.objects.new(name,d); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.collection.objects.link(o); return o
def render():
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; D=np.load(SIM(arg('tag','t'))); fr=list(D['frames']); res=[int(v) for v in arg('res','640x448').split('x')]
    sc.render.engine='CYCLES'; c=sc.cycles; c.samples=int(arg('spp','48')); c.use_adaptive_sampling=False; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=6; c.transmission_bounces=6; c.diffuse_bounces=3
    p=bpy.context.preferences.addons['cycles'].preferences
    for t in ('METAL','OPTIX','CUDA','HIP','ONEAPI'):
        try:
            p.compute_device_type=t; p.get_devices()
            if any(d.type==t for d in p.devices):
                for d in p.devices: d.use=(d.type==t)
                c.device='GPU'; break
        except Exception: pass
    sc.render.resolution_x,sc.render.resolution_y=res; sc.render.resolution_percentage=100; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='BW'; sc.render.image_settings.color_depth='8'
    sc.view_settings.view_transform='Standard'; sc.view_settings.look='None'; sc.view_settings.exposure=float(arg('exp','0')); sc.render.film_transparent=False
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)
    obs={}; silk=mat_silk(); skin=mat_plain('skin',float(arg('skin','.9')),.45); top=mat_plain('top',float(arg('top','.95')),.35,.6); hairm=mat_plain('hair',.06,.3,.8)
    for k in ('body','hair','wingL','wingR','skirt'):
        fl=D[k+'_fl']; ff=D[k+'_ff']; F=[]; i=0
        for l in fl: F.append(tuple(int(v) for v in ff[i:i+l])); i+=l
        o=mesh(k,D[k][0],F); obs[k]=o
        if k=='body':
            o.data.materials.append(skin); o.data.materials.append(top); o.data.polygons.foreach_set('material_index',D['body_top'].astype(np.int32))
        else: o.data.materials.append(hairm if k=='hair' else silk)
        if k!='hair': o.modifiers.new('Sub','SUBSURF').render_levels=(1 if k=='body' else 2)
    cam=bpy.data.cameras.new('cam'); cam.type='ORTHO'; cam.ortho_scale=float(arg('wide','5.4')); co=bpy.data.objects.new('cam',cam); co.location=(0,-12,float(arg('camz','1.72'))); co.rotation_euler=(math.pi/2,0,0); sc.collection.objects.link(co); sc.camera=co
    k=float(arg('lk','1.'))          # the stage: she stands in the dark; light comes through the silk from behind and from the sides, a soft key from the front left
    LE=[float(v) for v in arg('le','200,70,160,60,380,200').split(',')]          # back, low back, key, fill, rim left, rim right (watts)
    light('back','AREA',(0,6.5,2.6),(0,0,1.5),LE[0]*k,5.); light('backlow','AREA',(0,5.,.2),(0,0,1.6),LE[1]*k,4.)
    light('key','AREA',(-3.5,-6.,3.6),(0,0,1.4),LE[2]*k,3.); light('fill','AREA',(3.,-6.,.6),(0,0,1.3),LE[3]*k,4.); light('rimL','AREA',(-6,1.5,2.),(0,0,1.5),LE[4]*k,2.5); light('rimR','AREA',(6,1.5,2.),(0,0,1.5),LE[5]*k,2.5)
    want=fr if arg('frames','all')=='all' else [int(v) for v in arg('frames').split(',')]; out=arg('out',ROOT+'/tex/dance/r_'+arg('tag','t')); os.makedirs(out,exist_ok=True); import time; t0=time.time()
    for n_,f in enumerate(want):
        i=fr.index(f)
        for k,o in obs.items(): o.data.vertices.foreach_set('co',D[k][i].ravel()); o.data.update()
        sc.render.filepath=f'{out}/f{f:04d}.png'; bpy.ops.render.render(write_still=True)
        if n_%20==0: print('RENDER',n_,'/',len(want),round(time.time()-t0),'s',flush=True)
# ------------------------------------------------------------------------------------------------ the film cells
def pack():
    from PIL import Image, ImageDraw
    tag=arg('tag','t'); src=arg('out',ROOT+'/tex/dance/r_'+tag); D=np.load(SIM(tag)); fr=list(D['frames']); first=fr[0]; assert len(fr)>=(NCELL+PRE)*SUB,(len(fr),'frames: needs a full round')
    def cell(i): return np.mean([np.asarray(Image.open(f'{src}/f{first+(i+PRE)*SUB+s:04d}.png').convert('L'),np.float32)/255 for s in range(SUB)],0)          # two simulated pictures make one cell: a little motion blur
    cells=[cell(i) for i in range(-PRE,NCELL)]; pre=cells[:PRE]; cells=cells[PRE:]
    for q in range(PRE):
        w=(q+1)/(PRE+1); w=w*w*(3-2*w); cells[NCELL-PRE+q]=cells[NCELL-PRE+q]*(1-w)+pre[q]*w
    hi=float(np.percentile(np.concatenate([c[c>.02][::7] for c in cells]),99.6)); cells=[np.clip(c*(.96/hi),0,1) for c in cells]; print('brightest silk',round(hi,3),'-> .96')          # the stage light is set by eye: use the whole range
    CH,CW=cells[0].shape; COLS,ROWS=6,9; assert NCELL==2*COLS*ROWS; yy,xx=np.mgrid[0:CH,0:CW]; xx=xx/(CW-1.); yy=yy/(CH-1.); edge=np.clip(np.minimum(np.minimum(xx,1-xx)/.03,np.minimum(yy,1-yy)/.03),0,1)
    for h,name in enumerate(('dancer_a','dancer_b')):
        sheet=np.zeros((ROWS*CH,COLS*CW),np.float32)
        for k in range(COLS*ROWS): sheet[(k//COLS)*CH:(k//COLS+1)*CH,(k%COLS)*CW:(k%COLS+1)*CW]=cells[h*COLS*ROWS+k]*edge
        Image.fromarray((np.clip(sheet,0,1)*255).astype(np.uint8)).save(f'{ROOT}/web/assets/{name}.webp',quality=88,method=6); print(name,sheet.shape,round(os.path.getsize(f'{ROOT}/web/assets/{name}.webp')/1e3),'kB')
    chk=Image.new('L',(12*160,9*112))
    for k in range(NCELL): chk.paste(Image.fromarray((np.clip(cells[k]*edge,0,1)*255).astype(np.uint8)).resize((160,112),Image.LANCZOS),((k%12)*160,(k//12)*112))
    chk.save(ROOT+'/gen/dancer10_check.jpg',quality=88); print('edge light (should be 0):',float(max(c[:, :3].max() for c in cells)),float(max(c[:, -3:].max() for c in cells)),float(max(c[:3].max() for c in cells)))
if __name__=='__main__':
    {'sim':simulate,'render':render,'pack':pack}[arg('do','sim')]()
