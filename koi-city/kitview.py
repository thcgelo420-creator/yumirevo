import bpy,sys,math
from mathutils import Vector
f=sys.argv[sys.argv.index('--')+1]; out=sys.argv[sys.argv.index('--')+2]
bpy.ops.wm.open_mainfile(filepath=f)
sc=bpy.context.scene
mn=Vector((1e9,)*3);mx=Vector((-1e9,)*3)
for o in sc.objects:
    if o.type!='MESH': continue
    for c in o.bound_box:
        w=o.matrix_world@Vector(c)
        for i in range(3): mn[i]=min(mn[i],w[i]);mx[i]=max(mx[i],w[i])
print('BBOX',tuple(round(v,2) for v in mn),tuple(round(v,2) for v in mx))
for n in ['wall_standard_standard_01','wall_window_centered_large_01','window_centered_large_01','base_standard_01','crown_standard_standard_01','cornice_standard_standard_01','dado_standard_standard_01','wall_pier_standard_01','wall_standard_corner_large_01','door_window_small_01','wall_door_window_small_01']:
    o=bpy.data.objects.get(n)
    if not o: continue
    bb=[o.matrix_world@Vector(c) for c in o.bound_box]
    lo=[round(min(b[i] for b in bb)-o.location[i],2) for i in range(3)];hi=[round(max(b[i] for b in bb)-o.location[i],2) for i in range(3)]
    nrm=sum((p.normal*p.area for p in o.data.polygons),Vector())
    print(n,'rel',lo,hi,'nrm',tuple(round(v,1) for v in nrm.normalized()),'parent',o.parent.name if o.parent else None,[m.name for m in o.data.materials])
c=(mn+mx)/2; size=mx-mn
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co)
cam.type='ORTHO';cam.ortho_scale=max(size.x,size.z*1.9)*1.05
co.location=(c.x, mn.y-60, c.z+25);
d=Vector((c.x,c.y,c.z))-co.location; co.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
sc.camera=co
sun=bpy.data.lights.new('s','SUN');so=bpy.data.objects.new('s',sun);sc.collection.objects.link(so);so.rotation_euler=(math.radians(60),0,math.radians(-30));sun.energy=4
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[1].default_value=0.6
sc.render.engine='CYCLES';sc.cycles.samples=24;sc.cycles.use_denoising=True
sc.render.resolution_x=1800;sc.render.resolution_y=1000;sc.render.filepath=out
bpy.ops.render.render(write_still=True)
