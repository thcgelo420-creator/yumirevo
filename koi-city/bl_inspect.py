import bpy,sys,glob,os
for f in sorted(glob.glob(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/models/*/*.blend')):
    bpy.ops.wm.open_mainfile(filepath=f)
    print('==',os.path.basename(f))
    for o in bpy.data.objects:
        if o.type=='MESH':
            d=o.dimensions
            print('   %-45s dim %.2f %.2f %.2f loc %.2f %.2f %.2f tris~%d mats %s'%(o.name,d.x,d.y,d.z,*o.location,len(o.data.polygons),[m.name for m in o.data.materials][:3]))
        else: print('   [%s] %s'%(o.type,o.name))
