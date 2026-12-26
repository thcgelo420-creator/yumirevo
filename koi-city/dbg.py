import sys; sys.argv+=['--','norender=1']
import os; exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'build.py')).read())
import bpy
from mathutils import Vector
bpy.context.view_layer.update()
for o in bpy.data.objects:
    if o.type=='MESH' and ('_gb' in o.name or '_cl' in o.name or '_rs' in o.name):
        bb=[o.matrix_world@Vector(c) for c in o.bound_box]
        mn=[round(min(b[i] for b in bb),1) for i in range(3)]; mx=[round(max(b[i] for b in bb),1) for i in range(3)]
        print('NT',o.name,mn,mx,len(o.data.vertices))
