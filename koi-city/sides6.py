# V6 sides: a family of lived-in buildings, each one different. The user's picks: tall sheer towers of flats whose windows are lit in many colours
# ("New Solace Mega city") and the lived-in clutter of "The FOG city": pipes, dishes, aerials, scaffolding, plants. No words, no signs, no bridge.
# Every building is SHEER: clumps of buildings pressed together, each its own height (layout6.py). The first rough stacked shrinking tiers; the user: "looks like a cake".
# Fronts are real tenement fronts (near.segment: balconies, laundry, curtains, lit rooms, air conditioners).
# Names: L1_*/R1_* = near layer, L2_*/R2_* = middle layer (layer_of in build.py goes by the name).
import os
import bpy, math, random, importlib
from lib import *
import near as N
import sides5 as S5
import layout6 as LY
import cyb6 as CY
import tanks6 as TK
import fronts8 as F8
from cyber import shell, annulus
importlib.reload(LY); importlib.reload(CY); importlib.reload(TK); importlib.reload(F8)
TAU=2*math.pi; E=LY.E
class Kit(dict):
    """the material kit; asking for 'lamp' gives a different ceiling light each time, so no two lit rooms are the same colour"""
    def __getitem__(s,k):
        if k=='lamp': return dict.__getitem__(s,'_r').choice(dict.__getitem__(s,'lamps'))
        return dict.__getitem__(s,k)
def grime(m,amount=.7):
    """rain streaks and stains: the colour darkens in long vertical runs and a few big patches. Worked out from where the wall is, not from its texture, so it never repeats."""
    if m.get('grime'): return m
    m['grime']=1; nt=m.node_tree; Nn=nt.nodes; Lk=nt.links; inp=Nn['Principled BSDF'].inputs['Base Color']
    if inp.links: src=inp.links[0].from_socket
    else: rgb=Nn.new('ShaderNodeRGB'); rgb.outputs[0].default_value=inp.default_value[:]; src=rgb.outputs[0]
    tc=Nn.new('ShaderNodeTexCoord'); mp=Nn.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1.6,1.6,.09); Lk.new(tc.outputs['Object'],mp.inputs['Vector'])
    def noise(vec,scale,detail,lo,hi):
        nz=Nn.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=scale; nz.inputs['Detail'].default_value=detail; nz.inputs['Roughness'].default_value=.6; Lk.new(vec,nz.inputs['Vector'])
        mr=Nn.new('ShaderNodeMapRange'); mr.inputs[1].default_value=lo; mr.inputs[2].default_value=hi; Lk.new(nz.outputs['Fac'],mr.inputs[0]); return mr.outputs[0]
    mx=Nn.new('ShaderNodeMath'); mx.operation='MAXIMUM'; Lk.new(noise(mp.outputs[0],1.,5,.5,.75),mx.inputs[0]); Lk.new(noise(tc.outputs['Object'],.11,3,.52,.72),mx.inputs[1])
    k=Nn.new('ShaderNodeMath'); k.operation='MULTIPLY'; k.inputs[1].default_value=amount; Lk.new(mx.outputs[0],k.inputs[0])
    mix=Nn.new('ShaderNodeMixRGB'); mix.blend_type='MULTIPLY'; mix.inputs[2].default_value=(.3,.27,.25,1); Lk.new(k.outputs[0],mix.inputs[0]); Lk.new(src,mix.inputs[1]); Lk.new(mix.outputs[0],inp)
    return m
def roomlight(m):
    """a lit room is brightest under its lamp and dim in its lower corners, instead of one flat colour"""
    if m.get('rl'): return m
    m['rl']=1; nt=m.node_tree; Nn=nt.nodes; Lk=nt.links; b=Nn['Principled BSDF']; rgb=Nn.new('ShaderNodeRGB'); rgb.outputs[0].default_value=b.inputs['Emission Color'].default_value[:]
    uv=Nn.new('ShaderNodeUVMap'); vm=Nn.new('ShaderNodeVectorMath'); vm.operation='DISTANCE'; vm.inputs[1].default_value=(.5,.95,0); Lk.new(uv.outputs[0],vm.inputs[0])
    mr=Nn.new('ShaderNodeMapRange'); mr.inputs[1].default_value=0; mr.inputs[2].default_value=1.; mr.inputs[3].default_value=1.35; mr.inputs[4].default_value=.3; Lk.new(vm.outputs['Value'],mr.inputs[0])
    mix=Nn.new('ShaderNodeMixRGB'); mix.blend_type='MULTIPLY'; mix.inputs[0].default_value=1; Lk.new(rgb.outputs[0],mix.inputs[1]); Lk.new(mr.outputs[0],mix.inputs[2]); Lk.new(mix.outputs[0],b.inputs['Emission Color'])
    return m
def kit(M,arg):
    K=Kit(S5.kit(M,arg)); e=K['e']; K['_r']=random.Random(5)
    L=[((1,.92,.8),40),((.85,.95,1),45),((.85,.95,1),45),((.85,.95,1),45),((.85,.95,1),45),((.5,.9,1),36),((.5,.9,1),36),((.55,.75,1),32),((.5,1,.85),30)]      # V7: cold; one warm white in nine, no pink
    K['lamps']=[emissive('v6_lamp_%d_%d_%d'%tuple(int(v*9) for v in c),c,st) for c,st in L]
    K['metal27']=pbr('Metal027',wet=.45,color_mul=.9,name='s5_metal'); K['deck']=pbr('Concrete034',wet=.55,color_mul=.42,name='s6_deck')
    K['brown']=pbr('Concrete036',wet=.45,color_mul=(.62,.44,.36),name='s6_brown'); K['pale']=pbr('Concrete042A',wet=.4,color_mul=(.7,.74,.8),name='s6_pale')
    K['slab']=plain('s6_slab',(.045,.05,.065),.5); K['spine']=plain('s6_spine',(.085,.09,.1),.6); K['plank']=plain('s6_plank',(.16,.12,.08),.8)
    rooms=[((.55,.85,1),.75),((.8,.92,1),.85),((.3,.9,.85),.65),((1,.88,.72),.6),((.45,.7,1),.6),((.72,.95,.95),.6)]
    K['ceil']=[emissive(f'room_s6_{i}',c,s*e,base=(.3,.3,.32),rough=.9) for i,(c,s) in enumerate(rooms)]; K['ceilw']=[4,3,2,2,1,.8]
    # the tenement kit of near.py, restyled: concrete, dark metal and glass instead of painted tin, and rooms lit in the centre's colours with a few warm ones
    g=float(arg('s6room','1'))
    K['room']=[emissive(f'room_v6_{i}',c,st*g,base=(.3,.27,.24),rough=.9) for i,(c,st) in enumerate(
        [((.45,1,.85),3.6),((.4,.8,1),3.8),((.8,.92,1),4.6),((.7,.86,1),4.2),((.55,.9,1),3.4),((1,.88,.74),3.),((.5,.75,1),3.4),((.35,.6,1),3.),((.2,.6,.6),1.4)])]
    K['owin']=[emissive(f'room_v6o{i}',c,st*g,base=(.3,.25,.2),rough=.9) for i,(c,st) in enumerate([((1,.88,.72),.75),((.3,.8,1),.8),((.55,.75,1),.8),((.3,1,.85),.7),((.7,.82,1),.9)])]
    K['shop']=[emissive(f'room_v6s{i}',c,st*.42*g,base=(.3,.25,.2),rough=.9) for i,(c,st) in enumerate([((.3,.8,1),4),((.75,.9,1),4.5),((.4,1,.85),3.4),((.85,.95,1),4.2),((1,.9,.78),3.2),((.4,.65,1),3.4)])]
    K['wallc']=[pbr('PaintedPlaster017',wet=.35,color_mul=c,name=f'v6_wall{i}') for i,c in enumerate([(.42,.47,.55),(.56,.56,.55),(.34,.4,.44),(.6,.52,.46),(.3,.33,.4)])]
    K['clad']=[pbr('CorrugatedSteel007A',wet=.3,color_mul=c,name=f'v6_clad{i}') for i,c in enumerate([(.3,.33,.36),(.2,.22,.25),(.42,.4,.38),(.22,.34,.38)])]+[pbr('PaintedMetal006',wet=.3,color_mul=(.32,.36,.4),name='v6_clad_pm')]
    K['corr']=pbr('CorrugatedSteel007A',wet=.3,color_mul=.38,name='v6_corr'); K['pmetal']=pbr('PaintedMetal006',wet=.3,color_mul=.42,name='v6_pmetal')
    K['cmap']={'c0':K['conc'][0],'c1':K['conc'][1],'c2':K['conc'][2],'c3':K['conc'][3],'brown':K['brown'],'pale':K['pale']}
    for m in K['wallc']+K['clad']+K['conc']+[K['brown'],K['pale'],K['corr'],K['pmetal'],K['spine']]: grime(m,float(arg('s6grime','.7')))
    if arg('v8','1')=='1':          # V8: the other lit windows (round tower, stair slits, corner piers) take the same mix of warm and cold lamps, and are less bright
        K['room']=[emissive(f'room_v8r_{i}',c,st*g,base=(.3,.27,.24),rough=.9) for i,(c,st) in enumerate([((1,.72,.45),2.2),((1,.84,.62),2.6),((1,.9,.78),2.8),((.86,.94,1),2.8),((.7,.86,1),2.4),((1,.62,.3),1.8),((.6,.9,.86),1.8),((.78,1,.86),2.),((.25,.5,.6),1.)])]
        K['owin']=[emissive(f'room_v8o{i}',c,st*g,base=(.3,.25,.2),rough=.9) for i,(c,st) in enumerate([((1,.62,.3),.7),((1,.82,.6),.7),((.8,.92,1),.75),((.75,1,.86),.6),((1,.72,.45),.65)])]
        K['ceil']=[emissive(f'room_v8c_{i}',c,s*e,base=(.3,.3,.32),rough=.9) for i,(c,s) in enumerate([((1,.8,.55),.6),((.8,.92,1),.75),((1,.7,.42),.55),((.7,.86,1),.6),((1,.9,.78),.65),((.6,.9,.86),.5)])]
        K['cloth']=[plain(f'v8_cloth{i}',c,.9) for i,c in enumerate([(.62,.62,.6),(.5,.52,.55),(.36,.2,.18),(.2,.26,.36),(.55,.5,.4),(.14,.14,.15),(.3,.38,.34),(.66,.6,.56)])]          # washing: mostly white, grey and faded
    for m in K['room']+K['owin']+K['shop']: roomlight(m)
    try:
        if arg('plants','1')=='0': raise RuntimeError('plants=0')
        sh=append_objs('shrub_02',[f'shrub_02_{c}_LOD1' for c in 'abcd']); K['shrubs']=[sh[n] for n in sorted(sh)]
    except Exception as ex: print('plants fail',ex); K['shrubs']=[]
    try: d=append_objs('exterior_aircon_unit'); K['acs']=[d['exterior_aircon_unit'],d['exterior_aircon_unit_rusted']]
    except Exception as ex: print('AC fail',ex); K['acs']=None
    K['_grime']=grime; CY.kit(K,arg); TK.kit(K,arg); F8.kit(K,arg); K['v8on']=arg('v8','1')=='1'; K['seg']=F8.segment if K['v8on'] else N.segment          # V8: fronts with rooms behind the windows (fronts8.py)
    for m in K['caps']: grime(m,.8)
    return K
# ------------------------------------------------------------------------------------------------ sheer clusters
def front(mb,r,K,x0,l,dy,depth,ka,kb,s,ps,k0,fl,bay):
    """one sheer front from floor ka up to floor kb, standing in the plane dy. A slot floor is left out: a dark recess with louvres, and the wall carries on above it
       in the same plane. Leaves mb.t at the foot of this front, so pipes and pushed-out rooms can be added in its own coordinates."""
    nb=max(1,round(l/bay)); b=l/nb; q=s['slot']; rng=[(ka,q),(q+1,kb)] if (q and ka<q<kb-1) else [(ka,kb)]
    for a,c in rng:
        K['seg'](mb,r,K,x0,nb,c-a,dy=dy,bay=b,fl=fl,depth=depth,style=s['style'],lit=s['lit'],wall=K['wallc'][s['wall']],conc=K['cmap'][s['conc']],props=ps,ac=True,bands=0.,k0=(k0 if a==0 else 0),zbase=a*fl,**({'kind':s.get('kind')} if K['seg'] is F8.segment else {}))
    mb.t=(x0,dy,0)
    if len(rng)==2:
        z=q*fl; mb.box(-.25,l+.25,1.1,depth-dy,z+.3,z+fl,K['dark'],4)
        for i in range(4): mb.box(0,l,.5,.58,z+1.25+i*.3,z+1.33+i*.3,K['metal'],1)
    return nb,b
def scaffold(mb,K,r,xa,xb,za,zb):
    """tube scaffolding standing in front of a wall: two rows of standards, ledgers every two metres, a few braces and boards"""
    d=K['dark']; ya,yb=-1.6,-2.6; n=max(2,round((xb-xa)/2.1)); m=max(1,round((zb-za)/2.)); dx=(xb-xa)/n; dz=(zb-za)/m
    for i in range(n+1):
        x=xa+i*dx
        for y in (ya,yb): mb.box(x-.03,x+.03,y-.03,y+.03,za-.4,zb+1.,d,1)
        for k in range(m+1): mb.box(x-.025,x+.025,yb,ya,za+k*dz-.025,za+k*dz+.025,d,1)
    for k in range(m+1):
        z=za+k*dz
        for y in (ya,yb): mb.box(xa,xb,y-.025,y+.025,z-.025,z+.025,d,1)
        mb.box(xa,xb,yb-.02,yb+.02,z+1.,z+1.04,d,1)                                                    # guard rail
        for i in range(n):
            if r.random()<.7: mb.box(xa+i*dx+.05,xa+(i+1)*dx-.05,yb+.06,ya-.06,z+.03,z+.07,K['plank'],2)   # boards
            if k<m and r.random()<.3: mb.bar((xa+i*dx,yb,z),(xa+(i+1)*dx,yb,z+dz),.04,d)                   # brace
    for i in range(0,n+1,2): mb.box(xa+i*dx-.025,xa+i*dx+.025,ya,-.3,za+dz-.025,za+dz+.025,d,1)           # ties back to the wall
def finish6(mb,ox,oy,rz,C,props,K,r,green=.4):
    """build the mesh and put what people keep on their balconies and window shelves: an air conditioner, or a plant"""
    mb.t=(0,0,0); o=mb.build((ox,oy,0),math.radians(rz),C); CY.lamps(mb,o,C); CY.late(mb,o,C)
    for p in props:
        if K['shrubs'] and r.random()<green: s=r.choice(K['shrubs']); i=inst(s,p,(0,0,r.uniform(0,TAU)),r.uniform(.8,1.5)/s.dimensions.z,C)
        elif K['acs']: i=inst(r.choice(K['acs']),p,(0,0,math.pi),1.0,C)
        else: continue
        i.parent=o
    return o
def cluster(c,K,C,r):
    """a clump of sheer buildings pressed together along the street (layout6.CLUSTERS). Each gets its street front; its end shows windows where it faces us
       above its lower neighbour; and whatever people have put on its roof."""
    name=c['name']; L_=c['side']=='L'; xf=c['xf']; fl=c['fl']; bay=c['bay']; k0=c.get('k0',1); SH=c['shafts']; ys=c['y0']+E
    Ls=sum(s['l'] for s in SH); Dm=max(s['dy']+s['d'] for s in SH); ms=MB(name); me=MB(name+'_e'); ps=[]; pe=[]; T=[]; off=0.; prev=0
    for i,s in enumerate(SH):
        l,n,dy,d=s['l'],s['n'],s['dy'],s['d']; x0=off if L_ else Ls-off-l; H=n*fl
        nb,b=front(ms,r,K,x0,l,dy,dy+d,0,n,s,ps,k0,fl,bay)
        if s['pipes']: N.dress(ms,r,K,l,H,fl,signs=0,neon=0,pipes=s['pipes'])
        for _ in range(s['stacks'] if (n>6 and s['style']=='t') else 0):                                  # a run of rooms pushed out over the street, one above the other
            j=r.randrange(nb); m=r.randint(3,min(9,n-3)); k=r.randrange(max(k0,1),n-m); pr=r.uniform(1.2,1.8)
            for q in range(k,k+m):
                if q!=s['slot']: N.oriel(ms,r,K,j*b+.25,(j+1)*b-.25,q*fl+.3,(q+1)*fl-.45,pr)
        if s['escape']: N.fire_escape(ms,K,(.1 if L_ else l-3.1),n,fl,w=3.0,k0=max(k0,1))
        if s['scaf']: scaffold(ms,K,r,0,l,s['scaf'][0]*fl,s['scaf'][1]*fl)
        ax=(lambda u,l=l:u*l) if L_ else (lambda u,l=l:(1-u)*l); av=(lambda v,d=d:(1-v)*d) if L_ else (lambda v,d=d:v*d)
        ms.t=(x0,dy,0); CY.dress(ms,K,r,CY.Face((0,-.38,0),(0,-1,0)),s['dress'],ax,l,H,f'{name}_{i}')      # the cyberpunk layer on the street front
        for it in s['dress']:
            if it[0]=='jut': CY.jut(ms,r,K,x0,l,dy,it[1],it[2],it[3],s,ps,fl,bay,L_,f'{name}_{i}',*it[4:])
        shows=s['end'] and (i==0 or n>prev)
        ka=0 if i==0 else prev
        if shows:
            front(me,r,K,((Dm-dy-d) if L_ else dy),d,off-E,off+.1,ka,n,dict(s,kind=(s.get('ekind') or ('p' if s['gable'] else s.get('kind')))),pe,k0,fl,bay)          # an end that carries a sign or a screen is a flat wall with punched windows, so nothing stands in front of it
            xo=(d+.27) if L_ else -.27; q=1 if L_ else -1                                                # the pier at the street corner: a small window to each floor, a downpipe
            for k in range(max(ka,k0),n):
                if k==s['slot'] or r.random()<.25: continue
                za=k*fl+1.45; me.quad([(xo,1.,za),(xo,2.,za),(xo,2.,za+.75),(xo,1.,za+.75)],(r.choice(K['owin']) if r.random()<(.24 if K['v8on'] else .45) else K['roomdark']))
                me.box(min(xo,xo+q*.07),max(xo,xo+q*.07),.95,2.05,za-.07,za,K['dark'],1)
            me.cyl((xo+q*.08,2.75,ka*fl),'z',.07,(n-ka)*fl+.6,K['pmetal'],8,2)
            CY.dress(me,K,r,CY.Face((0,-.38,0),(0,-1,0)),s['gable'],av,d,H,f'{name}_{i}g')
        elif i==0 or n>prev:                                                                             # a blank gable looks at us: ducts and flues run up it
            ms.t=(0,0,0); xg=(x0-.57) if L_ else (x0+l+.57)
            for _ in range(r.randint(1,3)): N.duct(ms,K,xg,dy+r.uniform(1.5,d-1.5),ka*fl+r.uniform(.3,2.),H+r.uniform(.6,2.4),r.choice([.2,.26,.34]))
            ms.t=(x0,dy,0); CY.dress(ms,K,r,(CY.Face((-.3,d,0),(-1,0,0)) if L_ else CY.Face((l+.3,0,0),(1,0,0))),s['gable'],av,d,H,f'{name}_{i}g')
        xa,xb=(xf-dy-d,xf-dy) if L_ else (xf+dy,xf+dy+d); T.append((xa,xb,ys+off-(E if shows else 0),ys+off+l,H,s)); off+=l; prev=n
    finish6(ms,xf,(ys if L_ else ys+Ls),(90 if L_ else -90),C,ps,K,r); finish6(me,(xf-Dm if L_ else xf),ys,0,C,pe,K,r)
    crowns(name,T,c['side'],K,C,r); return T
# ------------------------------------------------------------------------------------------------ roofs
def dish(mb,K,p,rad,az,el=38.):
    """satellite dish on a short mast, looking toward az (radians, world) and up"""
    d=K['dark']; mt=K['pmetal']; h=rad+.5; mb.cyl((p[0],p[1],p[2]),'z',.05,h,d,8); c=Vector((p[0],p[1],p[2]+h)); e=math.radians(el)
    n=Vector((math.cos(e)*math.cos(az),math.cos(e)*math.sin(az),math.sin(e))); u=n.cross(Vector((0,0,1))).normalized(); v=n.cross(u).normalized()
    P=lambda a,q:c+(u*math.cos(a)+v*math.sin(a))*(rad*q)+n*(rad*.3*q*q-.1)
    for k in range(14):
        a0=TAU*k/14; a1=TAU*(k+1)/14; mb.quad([P(a0,0),P(a1,.5),P(a0,.5)],mt); mb.quad([P(a0,.5),P(a1,.5),P(a1,1),P(a0,1)],mt)
    f=c+n*(rad*.8)
    for a in (0,TAU/3,2*TAU/3): mb.bar(P(a,1),f,.03,d)
    mb.bar(f-n*.12,f+n*.08,.12,d)
def mast(mb,K,r,x,y,z,h):
    """lattice aerial mast: four legs leaning in, rings and braces, dishes on its sides, a red light on top"""
    d=K['dark']; a0,a1=.9,.22; n=max(3,round(h/2.2)); c=lambda k,sx,sy:(x+sx*(a0+(a1-a0)*k/n),y+sy*(a0+(a1-a0)*k/n),z+h*k/n); Q=((-1,-1),(1,-1),(1,1),(-1,1))
    for k in range(n):
        for i in range(4):
            sx,sy=Q[i]; tx,ty=Q[(i+1)%4]; mb.bar(c(k,sx,sy),c(k+1,sx,sy),.07,d); mb.bar(c(k+1,sx,sy),c(k+1,tx,ty),.045,d); mb.bar(c(k,sx,sy),c(k+1,tx,ty),.035,d)
    mb.box(x-.04,x+.04,y-.04,y+.04,z+h,z+h+2.6,d,1); mb.sphere((x,y,z+h+2.7),.16,emissive('beacon_red',(1,.05,.03),120),8,5)
    for _ in range(r.randint(2,4)): k=r.uniform(.45,.95); dish(mb,K,(x+r.choice([-1,1])*.5,y+r.choice([-1,1])*.5,z+h*k-1.),r.uniform(.5,1.),r.uniform(0,TAU),el=r.uniform(5,25))
def frame(mb,K,r,xs,sg,y0,z,nj,levels):
    """floors somebody started on the roof and never closed: bare columns and beams two bays deep along the street edge, tin over part of it"""
    cc=K['conc'][0]; X=[xs-sg*.3,xs-sg*3.5,xs-sg*6.7]; Y=[y0+.3+j*3.2 for j in range(nj+1)]
    for lv in range(levels):
        za=z+lv*3.; zb=za+3.; ny=len(Y) if lv==0 else max(2,len(Y)-r.randint(1,2))
        for x in X[:3 if lv==0 else 2]:
            for y in Y[:ny]: mb.box(x-.14,x+.14,y-.14,y+.14,za,zb,cc,3)
            mb.box(x-.14,x+.14,Y[0],Y[ny-1],zb-.32,zb,cc,3)
        for y in Y[:ny]: mb.box(min(X[0],X[1 if lv else 2]),max(X[0],X[1 if lv else 2]),y-.14,y+.14,zb-.32,zb,cc,3)
        for j in range(ny-1):
            if r.random()<.5: mb.quad([(X[0]+sg*.4,Y[j],zb+.05),(X[1],Y[j],zb+.45),(X[1],Y[j+1],zb+.45),(X[0]+sg*.4,Y[j+1],zb+.05)],K['corr'],[(0,0),(1.6,0),(1.6,1.6),(0,1.6)])
            if r.random()<.35: mb.box(min(X[0],X[0]-sg*.1),max(X[0],X[0]-sg*.1),Y[j]+.14,Y[j+1]-.14,za,za+r.uniform(1.,2.4),r.choice(K['clad']),2)
def crowns(name,T,side,K,C,r):
    """what stands on the roofs. From the street you only see what is tall and near the two edges that look at you, so that is where it goes."""
    md=MB(name+'_c'); sg=1 if side=='L' else -1; late=[]
    for i,(x0,x1,y0,y1,H,s) in enumerate(T):
        z=H+.3; w=x1-x0; l=y1-y0; xs=x1 if sg>0 else x0; at=lambda u,v:(xs-sg*u,y0+v); tall=H>95; big=w>6 and l>6
        if big and r.random()<(.45 if not tall else .3): frame(md,K,r,xs,sg,y0+r.uniform(0,max(0,l-7.)),z,min(3,int((l-.6)/3.2)),r.choice([1,1,2]))
        elif big and r.random()<.6:
            u=r.uniform(.6,1.6); v=r.uniform(.6,max(.7,l-4.6)); xa,ya=at(u,v); xb,yb=at(u+3.6,v+3.8); N.shanty(md,r,K,min(xa,xb),max(xa,xb),ya,yb,z,2.6,sg)
        if tall or r.random()<.3: x,y=at(r.uniform(1.6,2.6),r.uniform(1.6,max(1.7,min(l-1.6,5.)))); mast(md,K,r,x,y,z,r.uniform(12,19) if tall else r.uniform(6,9))
        if big and r.random()<.75: x,y=at(r.uniform(2.,3.),r.uniform(2.2,l-2.2)); N.tank(md,r,K,x,y,z)
        if big and tall and r.random()<.6: x,y=at(r.uniform(2.,3.),r.uniform(2.2,l-2.2)); N.tank(md,r,K,x,y,z)
        for _ in range(r.randint(0,2)): x,y=at(r.uniform(.8,2.),r.uniform(.8,l-.8)); dish(md,K,(x,y,z),r.uniform(.6,1.3),r.choice([0. if sg>0 else math.pi,-math.pi/2])+r.uniform(-.5,.5))
        for _ in range(r.randint(1,3)): x,y=at(r.uniform(.6,3.),r.uniform(.6,l-.6)); N.antenna(md,r,K,x,y,z)
        for _ in range(r.randint(0,2)): x,y=at(r.uniform(.7,2.5),r.uniform(.7,l-.7)); N.duct(md,K,x,y,z,z+r.uniform(1.5,3.2),r.choice([.2,.28]))
        CY.roof(md,K,r,late,f'{name}_{i}',s['roof'],at,z,l,w)                                               # neon words, adverts on scaffolds, cooling stacks
    o=md.build((0,0,0),0,C); CY.lamps(md,o,C)
    for f in late: f(o,C)
    return o
# ------------------------------------------------------------------------------------------------ the round tower
def drum_tower(d,K,C,r,seg=96):
    """a sheer round tower of flats: concrete bands and ribbon windows, every room its own light, two stair spines and stacks of balconies running up its side.
       Two thirds up it carries the hero's things: one band of water between steel frames and a pink ring. The radius never changes."""
    name,x,y,R,fh=d['name'],d['x'],d['y'],d['R'],d['fh']; mb=MB(name); dk=K['dk']; cc=K['conc'][1]; uv=S5.muv(R,6.); pitch=max(.14,math.hypot(x,y)/200); Rg=R-.14; Rc=R-3.4; z=0.
    nm=max(24,round(TAU*R/1.6)); nm+=nm%2; nc=nm//2; P=S5.P
    stacks=[(math.pi+a,w,ka,kb,ro) for a,w,ka,kb,ro in ((-.75,.42,2,d['below']-1,1.4),(.35,.36,5,d['below']-3,1.3),(1.45,.42,1,d['below']-6,1.5),(-1.9,.4,3,d['below']-2,1.4))]
    def flats(n,k_):
        nonlocal z
        for k in range(k_,k_+n):
            za,zb=z+1.05,z+fh-.3; shell(mb,R,z,za,cc,uv,seg); shell(mb,R,zb,z+fh,cc,uv,seg); shell(mb,Rg,za,zb,K['glass'],uv,seg); annulus(mb,Rg,R,zb,cc,seg)
            for j in range(nm): S5.fin(mb,TAU*j/nm,Rg,R+.03,za,zb,.07,dk)
            for j in range(nc):
                a0=TAU*j/nc; a1=TAU*(j+1)/nc; lit=r.random()<(.36 if K['v8on'] else .6); S5.arc(mb,Rc,z+.05,z+fh-.05,(r.choice(K['room']) if lit else K['roomdark']),a0,a1,2)
                S5.sector(mb,Rc,Rg,z+fh-.33,(r.choices(K['ceil'],K['ceilw'])[0] if lit else K['roomdark']),a0,a1,2)
                mb.quad([P(a0,Rc,z+.05),P(a0,Rg,z+.05),P(a0,Rg,z+fh-.33),P(a0,Rc,z+fh-.33)],K['roomdark'])
            for a,w,ka,kb,ro in stacks:                                                                   # balconies: a slab and a rail
                if ka<=k<kb:
                    Ro=R+ro; n=4; S5.sector(mb,R,Ro,z-.12,K['slab'],a,a+w,n); S5.sector(mb,R,Ro,z+.16,K['slab'],a+w,a,n); S5.arc(mb,Ro,z-.12,z+.16,K['slab'],a,a+w,n); S5.arc(mb,Ro-.04,z+1.1,z+1.17,dk,a,a+w,n)
                    for j in range(n*3+1): b=a+w*j/(n*3); mb.bar(P(b,Ro-.04,z+.16),P(b,Ro-.04,z+1.1),.035,dk)
            z+=fh
    flats(d['below'],0); zw=z
    for a,w,ka,kb,ro in stacks:                                                                           # the two walls each stack of balconies hangs between
        for b in (a,a+w): mb.quad([P(b,R,ka*fh-.4),P(b,R+ro,ka*fh-.4),P(b,R+ro,kb*fh-1.6),P(b,R,kb*fh-1.6)],K['spine'])
    for am,w in ((math.pi-1.3,.2),(math.pi+.95,.2)):                                                      # stair spines, a slit of light at every landing
        a0,a1=am-w/2,am+w/2; Rs=R+1.5; S5.arc(mb,Rs,0,zw+.6,K['spine'],a0,a1,3)
        for b in (a0,a1): mb.quad([P(b,R,0),P(b,Rs,0),P(b,Rs,zw+.6),P(b,R,zw+.6)],K['spine'])
        mb.quad([P(a0,R,zw+.6),P(a0,Rs,zw+.6),P(a1,Rs,zw+.6),P(a1,R,zw+.6)],K['spine'])
        for k in range(1,d['below']):
            if r.random()<.75: S5.arc(mb,Rs+.02,k*fh+1.3,k*fh+2.5,r.choice(K['room'][:5]),am-.03,am+.03,1)
    S5.louvre(mb,K,R+.1,z,.9,seg); z+=.9; S5.drum(mb,K,f's6_{name}',R+.3,z,d['water'],d['tex'],seg,pitch); z+=d['water']; S5.pring(mb,K,f's6_{name}',R+1.1,R-.5,z,1.5,seg,pitch*.6,d.get('ring','ring_s5')); z+=1.5
    flats(d['above'],d['below'])
    S5.band(mb,R+.25,R,z-.1,z+1.,K['metal27'],seg); annulus(mb,R+.25,.01,z+1.,K['deck'],seg)
    N.tank(mb,r,K,2.6,-R+3.4,z+1.); N.tank(mb,r,K,-5.2,-R+5.4,z+1.); mast(mb,K,r,-1.6,-R+3.,z+1.,11.); N.antenna(mb,r,K,5.5,-R+2.2,z+1.)
    return S5.smooth(mb.build((x,y,0),S5.face(x,y),C)),z
# ------------------------------------------------------------------------------------------------ light
def fill(name,way,color,strength,C):
    """the glow of the city on the walls: a soft light from far away that only the side buildings receive (it leaves the fog and the centre alone). way = the direction it travels"""
    l=bpy.data.lights.new(name,'SUN'); l.energy=strength; l.color=color; l.angle=math.radians(30)
    o=bpy.data.objects.new(name,l); o.rotation_euler=Vector(way).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; link(o,C)
    try: o.light_linking.receiver_collection=C
    except Exception as ex: print('light linking',ex)
def street(c,color,power,C,pe=None):
    """light from the street, never seen itself: what shop fronts and lamps would throw up the front of a cluster, and up the end that faces us"""
    L_=c['side']=='L'; Ls=sum(s['l'] for s in c['shafts']); Dm=max(s['dy']+s['d'] for s in c['shafts']); xf=c['xf']; y0=c['y0']; n=c['name'][:2]+'_up_'+c['name'][3:]
    N.wash(n,(xf+(9 if L_ else -9),y0+E+Ls/2,1.2),(0,math.radians(150 if L_ else -150),0),2.5,Ls*.8,color,power,C)
    N.wash(n+'e',((xf-Dm/2) if L_ else (xf+Dm/2),y0-8,1.2),(math.radians(150),0,0),Dm*.8,2.5,color,pe or power,C)
def build(sc,arg,M,C):
    # V7 (after the second board): the sides are cold. Teal, blue and white light only: pink lives on the centre. Brightness sits between V6b ("lit too evenly") and V6c ("too dark"):
    # the fill suns and the street washes are a little over half of V6b's, and the light still comes in pools from the signs, the screens and the windows
    K=kit(M,arg); r=random.Random(int(arg('seed','61'))); UP=float(arg('up','950')); cy=(.3,.7,1); tl=(.32,.8,.88); bl=(.55,.72,1); wh=(.7,.86,1)
    F=float(arg('s6fill','.45')); fill('fillA',(-.8,.35,-.25),(.5,.66,1),F,C); fill('fillB',(.8,.35,-.25),(.45,.82,.9),F,C)
    LT={'L1_a':(bl,2.2,2.2),'L2_m':(tl,6,6),'L2_s':((.5,.6,1),14,30),'R1_a':(wh,2.,2.2),'R2_t':(cy,10,14)}
    for c in LY.CLUSTERS:
        cluster(c,K,C,r); col,a,b=LT[c['name']]; street(c,col,UP*a,C,UP*b)
    for t in LY.GASWORKS:
        TK.build(t,K,C,r); x,y=t['at']; N.wash(t['name'][:2]+'_up_k',(x-14,y-4,1.2),(0,math.radians(-150),0),2.5,14,wh,UP*1.2,C); N.wash(t['name'][:2]+'_up_ke',(x-4,y-16,1.2),(math.radians(150),0,0),14,2.5,bl,UP*1.2,C)
    K['v10']=arg('v10','1' if os.environ.get('V10') else '0')=='1'                       # V10 (t6.sh / final6.sh run with V10=1, as for layout6.VEIL): the willow's lamps are drawn by the page; else V9's willow, its strings built as geometry
    for h in (LY.HOLO if arg('v9','1')=='1' else LY.HOLO8): CY.hologram(h,K,C)          # v9=0: V8's jellyfish
    for n,pts in LY.CABLES: CY.cables(n,pts,K,C,r)
    for d in LY.DRUMS:
        drum_tower(d,K,C,r); N.wash(d['name'][:2]+'_up_'+d['name'][3:],(d['x']-18,d['y']-6,1.2),(0,math.radians(-150),0),2.5,26,cy,UP*6,C)
    if arg('v11')=='1':                                                                   # V11 redesign: packed blocks, an expressway into the main tower, a rail line through blocks (dense11.py)
        import importlib, dense11; importlib.reload(dense11); dense11.build(arg,K,C,r,UP,cluster,street)
