# V6 side layout as plain numbers, shared by sides6.py (builds it in Blender) and plan6v.py (draws it over the far layer).
# A cluster is a clump of SHEER buildings pressed together along the street, each its own height, depth and face. Nothing stands on anything else:
# the first rough stacked shrinking tiers and the user said it looked like a cake.
E=3.5            # depth of the rooms on an end that faces the camera
def S(l,n,dy=0.,d=24,wall=0,conc='c0',style='t',lit=.6,end=True,slot=None,pipes=2,stacks=1,escape=False,scaf=None,dress=(),gable=(),roof=()):
    """one building of a cluster. l = length along the street, n = floors, dy = how far it stands back from the street line, d = depth away from the street.
       style 't' flats with balconies, 's' glazed floors. end: windows on the end that faces us (else a blank gable). slot: a floor left out as a dark recess, the wall carries on above it.
       stacks: runs of rooms pushed out over the street, one above the other. scaf=(floor,floor): scaffolding over that stretch of the front.
       dress / gable / roof: the cyberpunk layer (cyb6.py) on the street front, on the end that faces us, and on the roof. Places along a wall are u = 0..1,
       0 = the end nearest us (street front) or the street corner (gable), 1 = the far end or the back; heights in metres.
         ('blade',u,z,width,picture[,strength,rim colour])   a sign box standing out over the street; the picture decides its height
         ('screen',u0,u1,z0,z1,picture[,strength,pitch])     an advert screen        ('decal',u0,u1,z0,z1,picture)   paint on the wall
         ('brace',panel height)  giant cross bracing         ('pad',u0,u1,z,depth[,rim colour])  a landing platform
         ('vstrip',u,z0,z1 or None,colour[,width])  ('hstrip',z,colour[,u0,u1])   lines of light
         ('jut',z,floors,metres out[,picture])   a block of flats hung out over the street on struts, the picture on the side that looks at us
         ('hero',u0,u1,z0,z1,picture[,strength,(dots across,dots up)])   the big LED wall on its own frame; it may rise over the roof
         roof: ('word',text,size,colour)  ('board',picture,width[,back,along])  ('stacks',n)"""
    return dict(l=l,n=n,dy=dy,d=d,wall=wall,conc=conc,style=style,lit=lit,end=end,slot=slot,pipes=pipes,stacks=stacks,escape=escape,scaf=scaf,dress=dress,gable=gable,roof=roof)
# the two hero screens: diodes across and up. screens6c.py draws their pictures dot by dot and the builders cut the LED lattice to match
HERO=dict(tank=(76,48),wall=(66,72))
# side 'L': the street front looks toward +X, 'R': toward -X. xf = x of the street line, y0 = the end nearest the camera. Buildings are listed from that end.
# The koi rings the hero at x -72..104, y 66..198, lowest (z 95) in front, z 140 on the left, z 160 on the right; its body is about 15 m thick and the fins hang lower.
CLUSTERS=[
  dict(name='L1_a',side='L',xf=-36,y0=50,fl=3.0,bay=3.2,shafts=[
    S(6.4,7,0.,16,wall=1,conc='c2',lit=.75,stacks=0,dress=[('blade',.8,7.,2.2,'lb_c_bar'),('hstrip',20.6,'r')]),
    S(9.6,13,1.6,26,wall=0,conc='brown',stacks=3,scaf=(2,7),dress=[('blade',.55,24.,2.3,'lb_c_chev'),('vstrip',1.,8.,None,'g')],gable=[('hero',.05,.81,22.,43.5,'hero_wall',4.5,HERO['wall'])]),
    S(6.4,9,.4,18,wall=2,conc='c0',end=False,stacks=1,dress=[('blade',.5,15.,3.,'lb_c_dennou')]),
    S(9.6,17,2.4,30,wall=3,conc='c1',escape=True,stacks=3,dress=[('blade',.3,17.,2.,'lb_c_inv'),('blade',.7,36.,3.2,'lb_c_fuyajo'),('hstrip',50.6,'p')],gable=[('vstrip',.02,27.,None,'c'),('screen',.5,.68,43.,48.4,'ad_cross',4.)],roof=[('word','HOTEL',1.6,'p')]),
    S(6.4,11,0.,20,wall=4,conc='pale',end=False,dress=[('blade',.5,20.,3.,'lb_c_rings'),('vstrip',1.,6.,None,'c')])]),
  dict(name='L2_m',side='L',xf=-62,y0=112,fl=3.2,bay=3.3,shafts=[
    S(10,13,0.,26,wall=3,conc='c0',stacks=2,dress=[('hstrip',41.2,'a')]),
    S(13,22,3.,36,wall=1,conc='c3',slot=16,stacks=3,dress=[('hstrip',52.8,'c')],gable=[('screen',.08,.32,53.5,66.5,'ad_c_scope',4.5,.45),('vstrip',.02,42.,None,'c')]),
    S(9,16,1.,26,wall=0,conc='brown',stacks=1,end=False),
    S(12,25,4.,34,wall=2,conc='c1',stacks=3,dress=[('screen',.15,.8,60.,71.7,'ad_c_glitch',4.5,.45),('hstrip',79.6,'p')],gable=[('vstrip',.02,51.,None,'p')])]),
  dict(name='L2_s',side='L',xf=-104,y0=100,fl=3.0,bay=3.2,shafts=[
    S(13,44,0.,18,wall=1,conc='c3',slot=31,lit=.62,stacks=4,pipes=3,end=False,dress=[('brace',26.4),('pad',.12,.95,97.,9.,'a'),('hstrip',94.6,'c'),('blade',.55,104.,4.6,'lb_c_mark',4.5)],gable=[('decal',.14,.86,99.,112.,'dc_07'),('vstrip',.0,70.,None,'a',.4)]),
    S(16,56,1.5,20,wall=4,conc='c0',lit=.6,stacks=5,pipes=3,dress=[('brace',28.),('jut',117.,10,12.,'ad_corp')],gable=[('vstrip',.0,132.,None,'c',.4)],roof=[('stacks',3)]),
    S(13,38,0.,16,wall=1,conc='c2',lit=.6,stacks=3,dress=[('brace',28.5),('vstrip',1.,40.,None,'p',.4)])]),
  dict(name='R1_a',side='R',xf=37,y0=64.5,fl=3.0,bay=3.3,shafts=[
    S(6.6,8,.5,18,wall=3,conc='brown',stacks=1,end=False,dress=[('blade',.35,12.,2.,'lb_c_eq'),('blade',.78,6.5,1.9,'lb_c_bowl')]),
    S(9.9,12,3.5,26,wall=0,conc='c0',escape=True,stacks=3,scaf=(6,11),dress=[('blade',.7,21.,2.4,'lb_c_bolt'),('blade',.25,17.,3.,'lb_c_ryu'),('hstrip',35.6,'a')],gable=[('vstrip',.02,24.,None,'a')],roof=[('board','ad_bars',6.,3.,4.)]),
    S(6.6,9,0.,20,wall=2,conc='pale',end=False,dress=[('blade',.5,13.,2.,'lb_c_hotel'),('vstrip',1.,6.,None,'p')])]),
  dict(name='R2_t',side='R',xf=124,y0=96,fl=3.0,bay=3.1,shafts=[
    S(10,30,0.,20,wall=4,conc='c1',lit=.6,stacks=3,pipes=3,end=False,dress=[('blade',.5,58.,4.,'lb_c_bits',4.5),('hstrip',89.6,'c')],gable=[('vstrip',.0,40.,None,'p',.4),('decal',.2,.8,74.,86.,'dc_31')]),
    S(9.3,36,.5,18,wall=0,conc='c0',lit=.6,stacks=3,dress=[('hstrip',107.6,'p')]),
    S(14,52,1.,22,wall=2,conc='c3',slot=38,lit=.58,stacks=5,pipes=3,end=False,dress=[('brace',26.),('pad',.15,.85,121.,8.,'c'),('vstrip',0.,60.,None,'c',.4)],gable=[('screen',.2,.75,128.5,146.5,'ad_c_data',4.,.45),('vstrip',.0,108.,None,'p',.4)],roof=[('stacks',2)])]),
]
# a sheer round tower of flats that carries the hero's things: one band of water and a pink ring. below/above = floors under and over the band.
DRUMS=[dict(name='R2_r',x=96,y=124,R=11.,below=23,above=6,water=12.,tex='ws_b',fh=3.3)]
# a capsule tower: a concrete core (half sizes) with living capsules bolted round it. roof = (picture, width) of an advert on its core.
CAPS=[]         # V6b's capsule tower stood on the corner plot front right. The user: "the one with the round windows just looks fake" -> the gas works below
# the gas works: a gasholder in its guide frame with the right side's hero screen strapped round it (at, R of its top lift, lifts, H of the frame; screen: z0..z1, arc and turn in radians,
# turn<0 = toward the street), bullets at its foot (x0,x1,y,z of the axis,R,material; world), and behind it an open process structure (centre, half sizes, deck levels) carrying a
# sphere (x along the structure, R) and a column (x, R, top), with lying drums on its decks (deck index,(x0,x1,y,R,material)). Top of everything about 62 m: far under the koi.
GASWORKS=[dict(name='R1_k',at=(47,53),R=7.4,base=9.,lifts=(10.5,10.),rise=1.7,H=40.,n=12,screen=dict(tex='hero_tank',z0=13.5,z1=27.5,arc=2.3,turn=-.42,dots=HERO['tank'],st=3.2),
  bullets=[],
  struct=dict(at=(48,64.5),half=(8,3.5),levels=(8,16,24,32,40),sphere=dict(x=-3.2,R=5.),column=dict(x=4.9,R=1.5,top=57.),drums=[(3,(-7.,1.8,.4,1.5,'tk_ochre')),(2,(-6.5,-.5,-.6,1.3,'tk_rust')),(2,(.8,3.,.8,1.1,'tk_white'))]))]
# holograms hung in the air (turned toward the camera) and cables slung from roof to roof (never across the street)
HOLO=[dict(name='R2_moon',tex='holo_moon',at=(156,98,172),r=15.,st=5.),dict(name='R2_halo',at=(136,125.8,137),rings=18.)]
CABLES=[('L1_cab',[(-40,56,21.5),(-42,66,39.5),(-40,74,27.5),(-42,82,51.5),(-40,90,33.5),(-66,118,42.)]),('R1_cab',[(41.5,63.,40.5),(41,71,24.5),(44,80,36.5),(41,88,27.5)])]
def boxes():
    """every building as (name, x centre, y centre, size x, size y, height), for planning"""
    out=[]
    for c in CLUSTERS:
        sg=1 if c['side']=='L' else -1; off=0.; ys=c['y0']+E
        for i,s in enumerate(c['shafts']):
            xa=c['xf']-sg*s['dy']; xb=xa-sg*s['d']; out.append((c['name'] if i==0 else '',(xa+xb)/2,ys+off+s['l']/2,abs(xa-xb),s['l'],s['n']*c['fl'])); off+=s['l']
    for t in GASWORKS: q=t['struct']; out.append((t['name'],t['at'][0],t['at'][1],2*t['R']+4.,2*t['R']+4.,t['H'])); out.append(('',q['at'][0],q['at'][1],2*q['half'][0],2*q['half'][1],q['column']['top']+4.))
    return out
