# V4 sides: few big dark towers in the centre's language. No signs, no words, no bridge.
# Refs: dark tower of big glass rooms each lit its own colour; blue monolith with stepped/cantilevered blocks, large screens and thin light bands; quiet rainy fog.
import bpy, math, random
from lib import *
ROOMC=[((1,.55,.12),.9),((.15,.7,1),.8),((1,.18,.55),.8),((.1,.9,.75),.6),((.5,.25,1),.8),((1,.8,.6),.7),((1,.3,.1),.7)]
def kit(M,arg):
    K=dict(M)
    K['dk']=pbr('Metal027',wet=.55,color_mul=.62,name='v4_dk'); K['fr']=pbr('Concrete034',wet=.4,color_mul=.5,name='v4_fr')
    K['gla']=pbr('Facade002',emit=float(arg('gle','.8')),emit_tint=(.4,.75,1),color_mul=.36,rough_mul=.4,wet=.6,name='v4_gla')
    K['glb']=pbr('Facade001',color_mul=.8,rough_mul=.4,wet=.6,name='v4_glb')
    K['band']={k:emissive('v4_band_'+k,c,s) for k,(c,s) in {'p':((1,.06,.38),2.6),'o':((1,.28,.04),2.6),'c':((.04,.75,1),2.4)}.items()}
    K['rw']=[emissive(f'room_v4_{k}',c,s*.6,base=(.25,.22,.2),rough=.9) for k,(c,s) in enumerate(ROOMC)]
    K['rl']=[emissive(f'room_v4l_{k}',c,s*6) for k,(c,s) in enumerate(ROOMC)]
    K['tv']=emissive('room_v4tv',(.6,.8,1),3.); K['leaf']=plain('v4_leaf',(.06,.22,.09),.7)
    K['slit']=emissive('room_v4slit',(.4,.75,1),.9)
    return K
def roomgrid(mb,r,K,x0,x1,z0,z1,y,cols,rows,depth=5.,lit=.7,balc=.45):
    """wall of big glass rooms facing local -Y: each one its own colour, with someone's life in it"""
    cw=(x1-x0)/cols; ch=(z1-z0)/rows; fr=K['fr']; dk=K['dark']; rd=K['roomdark']
    for j in range(rows+1): mb.box(x0-.3,x1+.3,y-.5,y+depth,z0+j*ch-.22,z0+j*ch+.22,fr,4)
    for i in range(cols+1): mb.box(x0+i*cw-.3,x0+i*cw+.3,y-.5,y+depth,z0,z1,fr,4)
    mb.box(x0,x1,y+depth,y+depth+.3,z0,z1,fr,4)
    for j in range(rows):
        for i in range(cols):
            xa=x0+i*cw+.3; xb=x0+(i+1)*cw-.3; za=z0+j*ch+.22; zb=z0+(j+1)*ch-.22; w=xb-xa; gy=y+.25; by=y+depth-.03
            mb.quad([(xa,gy,za),(xb,gy,za),(xb,gy,zb),(xa,gy,zb)],K['glass_s'])
            xm=xa+w*r.choice([.33,.5,.4,.66]); mb.box(xm-.03,xm+.03,gy-.05,gy+.03,za,zb,dk,1)
            if r.random()<lit:
                k=r.randrange(len(ROOMC)); mb.quad([(xa,by,za),(xb,by,za),(xb,by,zb),(xa,by,zb)],K['rw'][k])
                if r.random()<.6: mb.box(xa+.2,xb-.2,by-.3,by-.12,zb-.12,zb-.06,K['rl'][k],1)
                else:
                    lx=r.uniform(xa+.5,xb-.5); mb.sphere((lx,y+depth*.6,za+1.55),.2,K['rl'][k],8,5); mb.box(lx-.02,lx+.02,y+depth*.6-.02,y+depth*.6+.02,za,za+1.4,rd,1)
                xs=r.uniform(xa+.2,max(xa+.21,xb-2.4)); mb.box(xs,xs+2.1,y+depth-1.6,y+depth-.7,za,za+.75,rd,2)
                if r.random()<.5: mb.box(xb-.5,xb-.1,y+1.5,y+depth-.2,za,za+r.uniform(1.6,2.4),rd,2)
                if r.random()<.45:
                    px=r.uniform(xa+.6,xb-.6); py=y+r.uniform(.8,2.2); mb.box(px-.2,px+.2,py-.12,py+.12,za,za+1.45,rd,1); mb.sphere((px,py,za+1.62),.13,rd,8,5)
                if r.random()<.5:
                    tx=r.uniform(xa+.3,xb-1.6); mb.quad([(tx,by-.06,za+1.1),(tx+1.3,by-.06,za+1.1),(tx+1.3,by-.06,za+1.85),(tx,by-.06,za+1.85)],K['tv'])
                if r.random()<.6:
                    px=r.uniform(xa+.5,xb-.5); py=y+r.uniform(.7,1.3); mb.cyl((px,py,za),'z',.18,.4,dk,8); mb.sphere((px,py,za+1.0),.5,K['leaf'],8,6,1.3)
            elif r.random()<.5:
                cm=r.choice(K['curtain']); mb.quad([(xa,gy+.15,za),(xb,gy+.15,za),(xb,gy+.15,zb),(xa,gy+.15,zb)],cm)
            if r.random()<balc:
                mb.box(xa-.3,xb+.3,y-1.9,y-.5,za-.22,za-.08,fr,4)
                mb.quad([(xa-.3,y-1.88,za-.08),(xb+.3,y-1.88,za-.08),(xb+.3,y-1.88,za+1.0),(xa-.3,y-1.88,za+1.0)],K['glass']); mb.box(xa-.3,xb+.3,y-1.92,y-1.86,za+1.,za+1.05,dk,1)
                for _ in range(r.randint(1,3)):
                    px=r.uniform(xa+.2,xb-.2); mb.box(px-.35,px+.35,y-1.75,y-1.35,za-.08,za+.35,dk,1); mb.sphere((px,y-1.55,za+.75),.45,K['leaf'],8,6,1.1)
def fins(mb,K,axis,face,a0,a1,z0,z1,step=2.4,d=.6,out=1):
    """vertical ribs standing off a face; axis 'y': face is a plane x=face, ribs spaced along y. out = +1/-1 direction the face looks"""
    a=a0+step/2
    while a<a1:
        if axis=='y': mb.box(face,face+out*d,a-.1,a+.1,z0,z1,K['dk'],4)
        else: mb.box(a-.1,a+.1,face,face+out*d,z0,z1,K['dk'],4)
        a+=step
def slits(mb,r,K,axis,face,a0,a1,z0,z1,n,out=1):
    """a few thin lit window slots in a dark wall"""
    for _ in range(n):
        z=r.uniform(z0,z1); L=r.uniform(3,9); a=r.uniform(a0,a1-L)
        if axis=='y': mb.box(face,face+out*.04,a,a+L,z,z+.35,K['slit'],1)
        else: mb.box(a,a+L,face,face+out*.04,z,z+.35,K['slit'],1)
def led(n,tex,w,h,st=22,pitch=.12): return emissive('led_'+n,(1,1,1),st*.4,tex=f'{GEN}/{tex}.png',pixel=(w/pitch,h/pitch))
def wash(name,loc,rot,sx,sy,color,power,c):
    l=bpy.data.lights.new(name,'AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.color=color; l.energy=power
    o=bpy.data.objects.new(name,l); o.location=loc; o.rotation_euler=rot; o.visible_camera=False; link(o,c); return o
def tgt(name,loc,aim,size,color,power,c):
    """soft light standing in the street, aimed at a wall from below; never seen itself"""
    from mathutils import Vector
    l=bpy.data.lights.new(name,'AREA'); l.shape='SQUARE'; l.size=size; l.color=color; l.energy=power
    o=bpy.data.objects.new(name,l); o.location=loc; o.rotation_euler=(Vector(aim)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; link(o,c); return o
TH=43.4
def build(sc,arg,M,C):
    """Towers stand at an angle to the street so each shows us a whole face instead of a sliver. Heights stay inside the old outline: the centre keeps its sky and its three round towers."""
    K=kit(M,arg); r=random.Random(int(arg('seed','40'))); B=K['band']; UP=float(arg('up','700')); rad=math.radians; dk=K['dk']
    # ---- LEFT, near: a wall of rooms turned toward us (local x along the face, face at y=0 looking -Y)
    mb=MB('L1_a')
    mb.box(0,17,5.3,18,0,46,K['fr'],6); roomgrid(mb,r,K,0,17,5,46,0,3,11,balc=.5)
    mb.box(-.3,17.3,-.5,5.3,0,5,K['fr'],6); mb.box(-.3,17.3,-.62,-.5,4.2,4.4,B['c'],1)
    mb.box(1,16,1,17,46.2,50,dk,4); mb.box(1,16,.9,1,49.6,49.8,B['c'],1)
    mb.box(17.3,17.7,-.5,18,0,46.2,dk,4)
    mb.build((-33.4,29.3,0),rad(TH),C)
    # ---- LEFT, behind it: slim dark monolith, one tall strip of water, heavy head
    mb=MB('L2_a')
    mb.box(0,14,0,14,0,76,K['glb'],38); fins(mb,K,'x',0,0,14,8,76,step=2.33,out=-1)
    S=led('v4_l','bw_c',4.6,21.5); mb.box(7.5,12.5,-.75,-.3,52,74,dk,1); mb.quad([(7.7,-.78,52.25),(12.3,-.78,52.25),(12.3,-.78,73.75),(7.7,-.78,73.75)],S)
    mb.box(3.,3.3,-.72,-.6,8,76,B['p'],1)
    mb.box(1.5,12.5,1.5,12.5,76,79,dk,4); mb.box(-2,16,-2.5,16,79,90,K['glb'],38); mb.box(-2,16,-2.6,-2.5,79,79.25,B['c'],1)
    slits(mb,r,K,'x',-2.5,-2,16,81,89,3,out=-1)
    mb.build((-41.,56.4,0),rad(TH),C)
    # ---- RIGHT, near: the monolith. One large screen, two thin seams, a head that hangs over.
    mb=MB('R1_a')
    mb.box(0,18,0,16,0,30,K['glb'],38); fins(mb,K,'x',0,12.2,18,10,30,step=1.45,out=-1)
    S=led('v4_r','bw_a',10.,16.25); mb.box(1.3,11.7,-.7,0,12.6,29.4,dk,1); mb.quad([(1.5,-.74,12.9),(11.5,-.74,12.9),(11.5,-.74,29.15),(1.5,-.74,29.15)],S)
    mb.box(13.55,13.8,-.72,-.6,10,30,B['o'],1); mb.box(16.45,16.7,-.72,-.6,10,30,B['p'],1)
    mb.box(-.5,18.5,-3.1,0,9.2,10,K['fr'],6); mb.box(-.5,18.5,-3.2,-3.1,9.5,9.7,B['c'],1)
    mb.box(1,17,1,15,30,31.2,dk,4); mb.box(-1.6,19.6,-2.2,16.5,31.2,40,K['glb'],38); mb.box(-1.6,19.6,-2.3,-2.2,31.2,31.45,B['c'],1)
    slits(mb,r,K,'x',-2.2,-1.6,19.6,33,39,3,out=-1)
    mb.build((27,36,0),rad(-TH),C)
    mb=MB('R1_lobby'); roomgrid(mb,r,K,0,18,4.6,9.2,-2.6,4,1,depth=4.,lit=1.,balc=0.); mb.build((27,36,0),rad(-TH),C)
    # ---- RIGHT, behind it: dark tower, a pink seam and a few lit slots
    mb=MB('R2_a')
    mb.box(0,16,0,16,0,58,K['glb'],38); fins(mb,K,'x',0,0,16,8,58,step=2.,out=-1); mb.box(1.6,1.9,-.72,-.6,8,58,B['p'],1)
    mb.box(1.5,14.5,1.5,14.5,58,60.5,dk,4); mb.box(-2,18,-2.4,18,60.5,68,K['glb'],38); mb.box(-2,18,-2.5,-2.4,60.5,60.75,B['c'],1)
    slits(mb,r,K,'x',-2.4,-2,18,62,67,3,out=-1)
    mb.build((34,62,0),rad(-TH),C)
    tgt('L1_up',(-22.,27.,1.2),(-28.,35.,26.),7,(.3,.55,1),UP*.6,C); tgt('L2_up',(-30.,52.,1.2),(-37.,62.,50.),8,(.15,.6,1),UP*3,C)
    tgt('R1_up',(25.,24.,1.2),(34.,31.,22.),8,(.12,.55,1),UP*3,C); tgt('R2_up',(31.,50.,1.2),(39.,58.,40.),8,(.2,.5,1),UP*3,C)
