# V6 side layout as plain numbers, shared by sides6.py (builds it in Blender) and plan6v.py (draws it over the far layer).
# A cluster is a clump of SHEER buildings pressed together along the street, each its own height, depth and face. Nothing stands on anything else:
# the first rough stacked shrinking tiers and the user said it looked like a cake.
E=3.5            # depth of the rooms on an end that faces the camera
def S(l,n,dy=0.,d=24,wall=0,conc='c0',style='t',lit=.34,end=True,slot=None,pipes=2,stacks=1,escape=False,scaf=None,dress=(),gable=(),roof=(),kind=None):
    """one building of a cluster. l = length along the street, n = floors, dy = how far it stands back from the street line, d = depth away from the street.
       style 't' flats, 's' glazed floors. kind (V8, fronts8.py): 'f' concrete frame with balconies, 'p' flat wall with punched windows, 'b' balconies along every floor (None = any).
       lit = the share of windows with a light on (V8: about a third, 'most of them dark'). end: windows on the end that faces us (else a blank gable). slot: a floor left out as a dark recess, the wall carries on above it.
       stacks: runs of rooms pushed out over the street, one above the other. scaf=(floor,floor): scaffolding over that stretch of the front.
       dress / gable / roof: the cyberpunk layer (cyb6.py) on the street front, on the end that faces us, and on the roof. Places along a wall are u = 0..1,
       0 = the end nearest us (street front) or the street corner (gable), 1 = the far end or the back; heights in metres.
         ('blade',u,z,width,picture[,strength,rim colour])   a sign box standing out over the street; the picture decides its height
         ('screen',u0,u1,z0,z1,picture[,strength,pitch])     an advert screen        ('decal',u0,u1,z0,z1,picture)   paint on the wall
         ('brace',panel height)  giant cross bracing         ('pad',u0,u1,z,depth[,rim colour])  a landing platform
         ('vstrip',u,z0,z1 or None,colour[,width])  ('hstrip',z,colour[,u0,u1])   lines of light
         ('jut',z,floors,metres out[,picture])   a block of flats hung out over the street on struts, the picture on the side that looks at us
         ('hero',u0,u1,z0,z1,picture[,strength,(dots across,dots up)])   the big LED wall on its own frame; it may rise over the roof
         ('plate',u0,u1,z0,z1,picture[,strength])   a wide sign box flat on the wall (V7: plain white)
         ('letters',u,z,text,size[,'v' or 'h',dead glyphs])   a name in solid cut-out letters on struts; u,z = the middle of the first glyph ('v') or of the word ('h')
         kind / ekind (V8): the sort of front on the street side / on the end (an end with a sign or a screen is always 'p')
         roof: ('word',text,size,colour)  ('board',picture,width[,back,along])  ('stacks',n)"""
    return dict(l=l,n=n,dy=dy,d=d,wall=wall,conc=conc,style=style,lit=lit,end=end,slot=slot,pipes=pipes,stacks=stacks,escape=escape,scaf=scaf,dress=dress,gable=gable,roof=roof,kind=kind)
import math, os
def at(px,py,y):
    """the world point that lands on pixel (px,py) of the 1920x1080 frame when it stands y metres up the street (camera 2.2 m up, tilted 123 degrees, turned -3, lens 18 mm)"""
    rx=math.radians(123); rz=math.radians(-3); sx=px/960-1; sy=(1-py/540)*9/16; a=(sx,sy*math.cos(rx)+math.sin(rx),sy*math.sin(rx)-math.cos(rx))
    d=(a[0]*math.cos(rz)-a[1]*math.sin(rz),a[0]*math.sin(rz)+a[1]*math.cos(rz),a[2]); t=y/d[1]; return (round(t*d[0],1),y,round(2.2+t*d[2],1))
# the two hero screens of V6c (products; the user: 40-50%, gone in V7). Kept so screens6c.py still runs.
HERO=dict(tank=(76,48),wall=(66,72))
# V7 (the second board + the sixth interview). Base = V6b. Pink lives only on the centre: everything here is teal, blue or white light.
#   signs   = plain white sign boxes (lb_w_*, pl_w_*), and one name in cut-out letters on struts on each side
#   screens = two, abstract colour, one high on each megaslab, which is otherwise dark (lit=.4: fewer windows on than the flats)
#   right corner = flats like the left side (the capsule tower and the gas works are gone)
# side 'L': the street front looks toward +X, 'R': toward -X. xf = x of the street line, y0 = the end nearest the camera. Buildings are listed from that end.
# The koi rings the hero at x -72..104, y 66..198, lowest (z 95) in front, z 140 on the left, z 160 on the right; its body is about 15 m thick and the fins hang lower.
CLUSTERS=[
  dict(name='L1_a',side='L',xf=-36,y0=50,fl=3.0,bay=3.2,shafts=[
    S(6.4,7,0.,16,wall=1,conc='c2',lit=.42,stacks=0,dress=[('blade',.8,7.,2.2,'lb8_sakaba',2.2),('hstrip',20.6,'w')]),
    S(9.6,13,1.6,26,wall=0,conc='brown',stacks=3,scaf=(2,7),dress=[('blade',.55,24.,2.3,'lb8_bar',2.2),('vstrip',1.,8.,None,'c')],gable=[('letters',.3,35.4,'不夜城',4.4,'v',(2,))]),
    S(6.4,9,.4,18,wall=2,conc='c0',end=False,stacks=1,dress=[('blade',.5,15.,3.,'lb8_dennou',2.2)]),
    S(9.6,17,2.4,30,wall=3,conc='c1',escape=True,stacks=3,dress=[('blade',.3,17.,2.,'lb8_men',2.2),('blade',.7,36.,3.2,'lb8_ryokan',2.2),('hstrip',50.6,'c')],gable=[('vstrip',.02,27.,None,'c'),('plate',.3,.62,43.,45.6,'pl8_denki',2.)]),
    S(6.4,11,0.,20,wall=4,conc='pale',end=False,dress=[('blade',.5,20.,3.,'lb8_kohi',2.2),('vstrip',1.,6.,None,'w')])]),
  dict(name='L2_m',side='L',xf=-62,y0=112,fl=3.2,bay=3.3,shafts=[
    S(10,13,0.,26,wall=3,conc='c0',stacks=2,dress=[('hstrip',41.2,'w')]),
    S(13,22,3.,36,wall=1,conc='c3',slot=16,stacks=3,dress=[('hstrip',52.8,'c')],gable=[('vstrip',.02,42.,None,'c')]),
    S(9,16,1.,26,wall=0,conc='brown',stacks=1,end=False),
    S(12,25,4.,34,wall=2,conc='c1',stacks=3,dress=[('blade',.45,62.,3.6,'lb8_yu',2.4),('hstrip',79.6,'w')],gable=[('vstrip',.02,51.,None,'w')])]),
  dict(name='L2_s',side='L',xf=-104,y0=100,fl=3.0,bay=3.2,shafts=[
    S(13,44,0.,18,wall=1,conc='c3',slot=31,lit=.3,stacks=4,pipes=3,end=False,dress=[('brace',26.4),('pad',.12,.95,97.,9.,'c'),('hstrip',94.6,'c')],gable=[('screen',.12,.88,97.,121.,'ab8_a',6.5,.45),('vstrip',.0,60.,None,'w',.4)]),
    S(16,56,1.5,20,wall=4,conc='c0',lit=.3,stacks=5,pipes=3,dress=[('brace',28.),('jut',117.,10,12.)],gable=[('vstrip',.0,132.,None,'c',.4)],roof=[('stacks',3)]),
    S(13,38,0.,16,wall=1,conc='c2',lit=.3,stacks=3,dress=[('brace',28.5),('vstrip',1.,40.,None,'c',.4)])]),
  dict(name='R1_a',side='R',xf=37,y0=48,fl=3.0,bay=3.3,shafts=[
    S(6.6,9,0.,18,wall=1,conc='c2',lit=.42,stacks=1,dress=[('blade',.7,9.,2.2,'lb8_yakkyoku',2.2),('hstrip',26.6,'c')]),
    S(9.9,15,2.,26,wall=4,conc='c1',stacks=3,dress=[('blade',.45,27.,2.6,'lb8_hotel',2.2),('vstrip',1.,8.,None,'w')],gable=[('plate',.1,.56,31.,33.8,'pl8_shokudo',2.),('plate',.12,.4,35.,36.8,'pl8_sakaba',2.),('vstrip',.02,28.,None,'c')]),
    S(6.6,8,.5,18,wall=3,conc='brown',stacks=1,end=False,dress=[('blade',.35,12.,2.,'lb8_ryu',2.2)]),
    S(9.9,12,3.5,26,wall=0,conc='c0',escape=True,stacks=3,scaf=(6,11),dress=[('blade',.7,21.,2.4,'lb8_shichi',2.2),('hstrip',35.6,'w')],gable=[('vstrip',.02,24.,None,'c')]),
    S(6.6,9,0.,20,wall=2,conc='pale',end=False,dress=[('blade',.5,13.,2.,'lb8_fuyajo',2.2),('vstrip',1.,6.,None,'c')])]),
  dict(name='R2_t',side='R',xf=124,y0=96,fl=3.0,bay=3.1,shafts=[
    S(10,30,0.,20,wall=4,conc='c1',lit=.3,stacks=3,pipes=3,end=False,dress=[('blade',.5,58.,4.,'lb8_dennou',2.4),('hstrip',89.6,'c')],gable=[('vstrip',.0,40.,None,'w',.4),('decal',.2,.8,74.,86.,'dc_31')]),
    S(9.3,36,.5,18,wall=0,conc='c0',lit=.3,stacks=3,dress=[('hstrip',107.6,'w')]),
    S(14,52,1.,22,wall=2,conc='c3',slot=38,lit=.3,stacks=5,pipes=3,end=False,dress=[('brace',26.),('pad',.15,.85,121.,8.,'c'),('vstrip',0.,60.,None,'c',.4)],gable=[('screen',.14,.86,119.,146.,'ab8_b',6.5,.45),('vstrip',.0,108.,None,'w',.4)],roof=[('stacks',2)])]),
]
# a sheer round tower of flats that carries the hero's things, turned cold in V7: one band of water (blue) and a ring (azure, not pink). below/above = floors under and over the band.
DRUMS=[dict(name='R2_r',x=96,y=124,R=11.,below=23,above=6,water=12.,tex='ws_c7',ring='ring_c7',fh=3.3)]
CAPS=[]         # V6b's capsule tower ("the one with the round windows just looks fake")
GASWORKS=[]     # V6c's gas works on the same plot (tanks6.py; part of the 40-50%). V7: flats like the left side
# holograms hung in the air and cables slung from roof to roof (never across the street). V7: jellyfish drawn in light (the user's pick 16), turned fully toward the camera.
# They drift over the first roofs, NEARER than the koi's ring (it would swim through anything hung further up the street; `python holo7.py` gives the clearances).
# at(px,py,y) puts their middle on a pixel of the frame.
# (V6b's moon of points, R2_moon at (156,98,172), is gone: "i dont like the holo or fake moon". The page draws a real moon in the sky with tone=2.)
# (V6b's three hoops of light round the right megaslab's head, R2_halo at (136,125.8,137), are gone in V8: thin perfect lines of light, the same giveaway as the drawn jellyfish)
# V9 (the user after the full-quality V8: "remove or replace the jellyfishes hologram with something better and more unique"; board refs/v9, three rounds, interview 8):
#   the jellyfish are gone. In their place: a DANCER thrown on a veil of mist (the star; the page draws her, the mist, the beam and the lamp's glare: app.js, the same numbers as VEIL here;
#   cyb6.veil builds the frame the mist falls from and the projector), a WILLOW OF LIGHT on a roof on the right (cyb6.willow), and a SHOAL of small fish of light (all on the page).
VEIL=dict(name='L1_veil',kind='veil',at=(-50.6,64.7,43.),w=(26. if os.environ.get('V10') else 23.),hgt=31.,ang=18.,roof=39.,back=4.2,lens=((-47.,79.,58.) if os.environ.get('V10') else (-55.,79.,60.)),proof=51.)          # over the 13-floor block of the left row (roof 39 m), turned 18 degrees toward the camera; the projector on the 17-floor block behind it. V10 (t6.sh / final6.sh with V10=1): 26 m wide, so the dancer's veils fit, and the lamp further right: from the street it shows low beside her, not on her body
WILLOW=dict(name='R1_willow',kind='willow',at=(46.,62.8,45.),R=11.5,ht=10.5,zmin=27.,lean=(-2.6,-1.8),wind=(-.5,.25),roofbox=(39.,65.,58.1,68.))          # on the 15-floor block of the right row (roof 45 m)
HOLO=[VEIL,WILLOW]
# V8's four jellyfish, each thrown by a projector on a roof (cyb6.jelly; the files as they were are in v8/):
HOLO8=[
  # V8: real-looking holograms: a jellyfish with a body (cyb6.jelly), each thrown by a projector on a roof (proj), its beam showing in the fog
  dict(name='L1_jelly_a',kind='jelly',at=at(400,300,52),w=12.,tilt=.3,lean=.45,col=(.1,.75,1.),proj=(-41.,61.5,40.6)),dict(name='L1_jelly_b',kind='jelly',at=at(520,120,50),w=6.5,tilt=-.6,lean=.6,col=(.05,1.,.8),proj=(-41.,77.,52.6)),
  dict(name='R1_jelly_c',kind='jelly',at=at(1470,285,50),w=9.5,tilt=-.4,lean=.5,col=(.3,.6,1.),proj=(42.,60.,46.6)),dict(name='R1_jelly_d',kind='jelly',at=at(1800,265,50),w=6.,tilt=.5,lean=.55,col=(.05,1.,.8),proj=(60.,61.,46.6))]
CABLES=[('L1_cab',[(-40,56,21.5),(-42,66,39.5),(-40,74,27.5),(-42,82,51.5),(-40,90,33.5),(-66,118,42.)]),('R1_cab',[(41,55,27.5),(43,63,45.5),(41,71,24.5),(44,80,36.5),(41,88,27.5)])]
def boxes():
    """every building as (name, x centre, y centre, size x, size y, height), for planning"""
    out=[]
    for c in CLUSTERS:
        sg=1 if c['side']=='L' else -1; off=0.; ys=c['y0']+E
        for i,s in enumerate(c['shafts']):
            xa=c['xf']-sg*s['dy']; xb=xa-sg*s['d']; out.append((c['name'] if i==0 else '',(xa+xb)/2,ys+off+s['l']/2,abs(xa-xb),s['l'],s['n']*c['fl'])); off+=s['l']
    return out
