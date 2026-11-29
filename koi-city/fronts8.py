# V8 fronts of the side buildings. The user after V7 (90%): the side buildings are among the least real things; what gives them away is the WINDOWS ("flat glowing rectangles,
# nothing inside") and REPETITION ("the same balcony, window and box repeated in rows"). Asked for: rooms you can see into, most of them dark, warm and cold mixed.
#   rooms: a lit window has a room behind it: walls and a ceiling that are brightest near the lamp, the lamp itself, a wardrobe, a door, an air conditioner, a fan, washing on a rail;
#          or a drawn curtain with its folds, a blind, frosted glass. Each room has its own lamp colour (half of them warm) and its own brightness.
#   kinds: 'f' concrete frame with balconies let into it, 'p' a flat wall with punched windows of several sizes, 'b' balconies running the whole length of every floor.
#          A building is one kind, and every bay of it is a COLUMN of one sort from top to bottom (living rooms, small bathroom windows, a blank strip, a stair), as in real blocks
#          of flats; single flats then differ: a balcony glazed in or boarded up, a cage on a window, an awning, washing on a pole, an air conditioner.
# segment() takes the same arguments as near.segment(), which it replaces when the scene is built with v8=1.
import bpy, math, random
from lib import *
import near as N
PAL=[(1,.6,.28),(1,.72,.45),(1,.83,.63),(1,.92,.82),(.86,.94,1),(.7,.86,1),(.78,1,.86),(.5,.88,.86),(.42,.6,1),(1,.48,.18)]     # lamp colours: 0-3 warm to neutral, 4-6 cold tubes, 7 teal wall, 8 a television, 9 a dim amber lamp
PW=[15,19,14,12,13,9,6,4,4,4]; LAMPK=[0,0,0,1,2,2,2,2,2,0]
def room_mat(name,kind,base):
    """the surfaces of a lit room, all in one material: a quad's UVs say which lamp colour it has (u = across + 2 x colour number) and how bright it is (v = up + 2 x step).
       wall: brightest under the ceiling; ceil: brightest round the lamp; curt: a drawn curtain and its folds; blind: slats with light between them; frost: frosted glass"""
    m=bpy.data.materials.get(name)
    if m: return m
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; Nn=nt.nodes; L=nt.links; b=Nn['Principled BSDF']; b.inputs['Base Color'].default_value=(.42,.4,.37,1); b.inputs['Roughness'].default_value=.9
    uv=Nn.new('ShaderNodeUVMap'); sep=Nn.new('ShaderNodeSeparateXYZ'); L.new(uv.outputs[0],sep.inputs[0])
    def F(op,*a):
        n=Nn.new('ShaderNodeMath'); n.operation=op
        for i,x in enumerate(a):
            if isinstance(x,(int,float)): n.inputs[i].default_value=x
            else: L.new(x,n.inputs[i])
        return n.outputs[0]
    hu=F('MULTIPLY',sep.outputs[0],.5); hv=F('MULTIPLY',sep.outputs[1],.5); ti=F('FLOOR',hu); bi=F('FLOOR',hv); gx=F('MULTIPLY',F('FRACT',hu),2.); gy=F('MULTIPLY',F('FRACT',hv),2.)
    ramp=Nn.new('ShaderNodeValToRGB'); cr=ramp.color_ramp; cr.interpolation='CONSTANT'
    for i,c in enumerate(PAL):
        e=cr.elements[i] if i<2 else cr.elements.new(i/len(PAL)); e.position=i/len(PAL); e.color=tuple(c)+(1,)
    L.new(F('DIVIDE',F('ADD',ti,.5),float(len(PAL))),ramp.inputs[0]); st=F('MULTIPLY',F('POWER',1.5,bi),base)
    if kind=='wall': g=F('MULTIPLY',F('ADD',.28,F('MULTIPLY',F('POWER',gy,1.5),.72)),F('SUBTRACT',1.,F('MULTIPLY',F('ABSOLUTE',F('SUBTRACT',gx,.5)),.6)))
    elif kind=='ceil':
        d=F('SQRT',F('ADD',F('POWER',F('SUBTRACT',gx,.5),2.),F('POWER',F('SUBTRACT',gy,.5),2.))); g=F('MAXIMUM',.3,F('SUBTRACT',1.6,F('MULTIPLY',d,2.4)))
    elif kind=='curt': g=F('MULTIPLY',F('ADD',.62,F('MULTIPLY',F('SINE',F('ADD',F('MULTIPLY',gx,63.),F('MULTIPLY',F('SINE',F('MULTIPLY',gx,17.)),1.4))),.38)),F('ADD',.55,F('MULTIPLY',gy,.45)))
    elif kind=='blind': g=F('ADD',.2,F('MULTIPLY',F('GREATER_THAN',F('FRACT',F('MULTIPLY',gy,24.)),.76),1.3))
    else: g=F('ADD',.7,F('MULTIPLY',gy,.3))
    L.new(ramp.outputs[0],b.inputs['Emission Color']); L.new(F('MULTIPLY',st,g),b.inputs['Emission Strength']); return m
def kit(K,arg):
    e=float(arg('s8room','1'))
    K['rm']={k:room_mat('room_v8_'+k,k,v*e) for k,v in dict(wall=.07,ceil=.1,curt=.036,blind=.05,frost=.06).items()}
    K['lamp8']=[emissive('room_v8_lamp_w',(1,.7,.4),14*e),emissive('room_v8_lamp_n',(1,.92,.8),14*e),emissive('room_v8_lamp_c',(.8,.92,1),15*e)]
    K['furn']=[plain('v8_wood',(.26,.16,.09),.6),plain('v8_white',(.6,.6,.58),.5),plain('v8_dkwood',(.07,.05,.04),.5),plain('v8_teal',(.2,.32,.34),.6),plain('v8_grey',(.3,.31,.33),.6)]
    K['door8']=plain('v8_door',(.2,.13,.08),.5); K['acin']=plain('v8_acin',(.7,.7,.68),.4)
    K['frame8']=[K['dark'],plain('v8_alu',(.5,.52,.53),.4,.7),plain('v8_bronze',(.13,.09,.06),.4,.7),plain('v8_white_frame',(.62,.62,.6),.5)]
    K['v8lit']=float(arg('s8lit','1')); return K
def rq(mb,p,mat,ti,bi): mb.quad(p,mat,[(.02+2*ti,.02+2*bi),(.98+2*ti,.02+2*bi),(.98+2*ti,.98+2*bi),(.02+2*ti,.98+2*bi)])
def interior(mb,r,M,xa,xb,ya,yb,z0,z1,ti,bi):
    """a lit room seen through its window: walls, ceiling, the lamp, and what people keep in a room"""
    R=M['rm']; yq=yb-.05; zc=z1-.02; F=M['furn']
    rq(mb,[(xa,yq,z0),(xb,yq,z0),(xb,yq,z1),(xa,yq,z1)],R['wall'],ti,bi)
    for x in (xa+.02,xb-.02): rq(mb,[(x,ya,z0),(x,yq,z0),(x,yq,z1),(x,ya,z1)],R['wall'],ti,max(bi-1,0))
    rq(mb,[(xa,ya,zc),(xb,ya,zc),(xb,yq,zc),(xa,yq,zc)],R['ceil'],ti,bi)
    xm=(xa+xb)/2; ym=(ya+yq)/2; lm=M['lamp8'][LAMPK[ti]]; q=r.random()
    if q<.45: mb.box(xm-.6,xm+.6,ym-.04,ym+.04,zc-.07,zc-.02,lm,1)                                        # a tube
    elif q<.8: mb.box(xm-.16,xm+.16,ym-.16,ym+.16,zc-.09,zc-.02,lm,1)                                     # a ceiling lamp
    else: mb.box(xm-.01,xm+.01,ym-.01,ym+.01,zc-.5,zc,M['dark'],1); mb.sphere((xm,ym,zc-.56),.09,lm,8,5)  # a bulb on its flex
    w=xb-xa
    if r.random()<.7:                                                                                     # a wardrobe or shelves against the back wall
        a=xa+r.uniform(.05,max(.06,w-1.9)); bw=r.uniform(.8,min(1.8,w-.2)); mb.box(a,a+bw,yq-.55,yq,z0,z0+r.uniform(1.5,2.1),r.choice(F),2)
    if r.random()<.5: a=xa+r.uniform(.1,max(.11,w-1.)); mb.quad([(a,yq-.02,z0),(a+.85,yq-.02,z0),(a+.85,yq-.02,z0+2.),(a,yq-.02,z0+2.)],M['door8'])
    if r.random()<.35: a=xa+r.uniform(.2,max(.21,w-1.1)); mb.box(a,a+.82,yq-.2,yq,z1-.5,z1-.22,M['acin'],1)   # the indoor half of an air conditioner
    if r.random()<.18:                                                                                    # a ceiling fan
        for s,c in ((.55,.05),(.05,.55)): mb.box(xm-s,xm+s,ym+.5-c,ym+.5+c,zc-.22,zc-.2,M['dark'],1)
        mb.box(xm-.03,xm+.03,ym+.47,ym+.53,zc-.22,zc,M['dark'],1)
    if r.random()<.25:                                                                                    # washing drying indoors, on a rail near the window
        zz=z1-.28; yy=ya+r.uniform(.4,.8); xx=xa+.2; mb.box(xa+.05,xb-.05,yy-.01,yy+.01,zz,zz+.02,M['dark'],1)
        while xx<xb-.6:
            cw=r.uniform(.3,.55); mb.quad([(xx,yy,zz-r.uniform(.5,1.)),(xx+cw,yy,zz-r.uniform(.5,1.)),(xx+cw,yy,zz),(xx,yy,zz)],r.choice(M['cloth'])); xx+=cw+r.uniform(.05,.4)
def pane(mb,r,M,fr,xa,xb,za,zb,yg,nm=None,transom=None):
    """glass in its frame: the frame, uprights, perhaps a transom"""
    mb.quad([(xa,yg,za),(xb,yg,za),(xb,yg,zb),(xa,yg,zb)],M['glass']); nm=nm or max(1,round((xb-xa)/r.choice([.7,.9,1.2]))); t=.035
    for j in range(nm+1): xm=xa+j*(xb-xa)/nm; mb.box(xm-t,xm+t,yg-.06,yg+.02,za,zb,fr,1)
    for zz in (za+t,zb-t)+((zb-transom,) if transom else ()): mb.box(xa,xb,yg-.06,yg+.02,zz-t,zz+t,fr,1)
def dressing(mb,r,M,xa,xb,za,zb,yi,cell,lit,small=False):
    """what is behind the glass. cell = (x0,x1,y0,y1,z0,z1) of the room. Returns nothing; a lit room gets its own lamp colour and brightness"""
    ti=r.choices(range(len(PAL)),PW)[0]; bi=min(6,max(0,int(r.triangular(.5,6.9,3.6)))); R=M['rm']; Q=lambda a,b:[(a,yi,za),(b,yi,za),(b,yi,zb),(a,yi,zb)]
    if lit:
        q=r.random()
        if small: rq(mb,Q(xa,xb),R['frost'],ti,bi); return
        if q<.24: rq(mb,Q(xa,xb),R['curt'],ti,bi); return                                                 # the curtain is drawn: the whole window glows
        if q<.33: rq(mb,Q(xa,xb),R['blind'],ti,bi); return
        interior(mb,r,M,cell[0],cell[1],cell[2],cell[3],cell[4],cell[5],ti,bi)
        if q<.62:                                                                                         # half drawn
            f=r.uniform(.25,.6); a,b=(xa,xa+(xb-xa)*f) if r.random()<.5 else (xb-(xb-xa)*f,xb); rq(mb,Q(a,b),R['curt'],ti,max(bi-1,0))
        return
    q=r.random()
    if q<.34:                                                                                             # dark, a curtain or a blind catching the light of the street
        f=r.choice([1,1,.5,.7,.35]); a,b=(xa,xa+(xb-xa)*f) if r.random()<.5 else (xb-(xb-xa)*f,xb); mb.quad(Q(a,b),r.choice(M['curtain']))
    elif q<.44 and not small:                                                                             # nobody in the room but something is on: a television, a night light
        t2=r.choice([8,8,9,5]); rq(mb,[(cell[0],cell[3]-.05,cell[4]),(cell[1],cell[3]-.05,cell[4]),(cell[1],cell[3]-.05,cell[5]),(cell[0],cell[3]-.05,cell[5])],R['wall'],t2,0)
        rq(mb,[(cell[0],cell[2],cell[5]-.02),(cell[1],cell[2],cell[5]-.02),(cell[1],cell[3],cell[5]-.02),(cell[0],cell[3],cell[5]-.02)],R['ceil'],t2,0)
def washing(mb,r,M,x,y,z,out=1.5):
    """a pole pushed out of the window with washing on it"""
    mb.cyl((x,y-out,z),'y',.015,out,M['dark'],6); yy=y-out+.1
    while yy<y-.35:
        w=r.uniform(.3,.5); h=r.uniform(.45,.9); mb.quad([(x,yy,z-h),(x,yy+w,z-h),(x,yy+w,z),(x,yy,z)],r.choice(M['cloth'])); yy+=w+r.uniform(.04,.2)
def cage(mb,M,xa,xb,za,zb,yw,dep=.42):
    """a cage of bars bolted over a window, as people fit them"""
    d=M['dark']; n=max(2,round((xb-xa)/.16))
    for zz in (za,(za+zb)/2,zb): mb.box(xa,xb,yw-dep,yw-dep+.02,zz-.012,zz+.012,d,1)
    for j in range(n+1): x=xa+j*(xb-xa)/n; mb.box(x-.008,x+.008,yw-dep,yw-dep+.016,za,zb,d,1)
    for x in (xa,xb):
        for zz in (za,zb): mb.box(x-.012,x+.012,yw-dep,yw,zz-.012,zz+.012,d,1)
    mb.box(xa,xb,yw-dep,yw,za-.02,za,d,1)
def segment(mb,r,M,x0,nb,nf,dy=0.,bay=3.2,fl=3.0,depth=14,style='t',lit=.55,wall=None,conc=None,props=None,ac=False,bands=.7,k0=1,zbase=0.,kind=None):
    if style!='t': return N.segment(mb,r,M,x0,nb,nf,dy,bay,fl,depth,style,lit,wall,conc,props,ac,bands,k0,zbase)
    mb.t=(x0,dy,zbase); T=mb.t; L=nb*bay; H=nf*fl; RD=3.2; D=depth-dy; lit*=M.get('v8lit',1.)
    conc=conc or r.choice(M['conc']); wall=wall or r.choice(M['wallc']); rb=random.Random(r.random()); kind=kind or rb.choice('fpb'); fr=rb.choice(M['frame8']); rail=rb.choice(['bars','solid','sheet'])
    sill=rb.choice([.8,.9,1.05]); head=rb.choice([.0,.15,.3]); bdep=rb.choice([1.05,1.25,1.45]); yw=-.12 if kind!='f' else -.12
    cols=[rb.choice({'f':'BWWBWSW','p':'MWMTWSWM','b':'BBBBBS'}[kind]) for _ in range(nb)]
    if nb>=3 and kind!='b' and rb.random()<.6: cols[rb.randrange(nb)]='C'
    mb.box(0,L,RD,D,0,H,conc,6); mb.box(-.25,0,-.3,D,0,H+.9,conc,6); mb.box(L,L+.25,-.3,D,0,H+.9,conc,6); mb.box(-.25,L+.25,-.36,.1,H+.3,H+1.1,conc,5)
    if kind=='f':
        for i in range(nb+1): mb.box(i*bay-.22,i*bay+.22,-.28,RD,0,H,conc,5)
        for k in range(nf+1): mb.box(0,L,-.36,RD,k*fl-.42,k*fl+.3,conc,5)
    else:
        for i in range(nb+1): mb.box(i*bay-.1,i*bay+.1,.18,RD,0,H,conc,5)
        for k in range(nf+1): mb.box(0,L,(-bdep-.1 if kind=='b' else .18),RD,k*fl-.42,k*fl+(.3 if kind!='b' else -.24),conc,5)
        if kind=='b':
            for k in range(nf+1): mb.box(0,L,.18,RD,k*fl-.24,k*fl+.3,conc,5)
        for k in range(k0): mb.box(0,L,yw,yw+.3,k*fl+.3,(k+1)*fl-.42,wall,3)
    for k in range(k0,nf):
        z0=k*fl+.3; z1=(k+1)*fl-.42
        for i in range(nb):
            xa=i*bay+(.22 if kind=='f' else .1); xb=(i+1)*bay-(.22 if kind=='f' else .1); c=cols[i]; q=r.random(); is_lit=r.random()<lit; small=False; W=xb-xa; cell=(xa,xb,.3,RD,z0,z1)
            if c=='W' and q<.12: c='M'
            elif c=='M' and q<.1: c='W'
            if c=='X' or (q>.97 and c!='B'):                                                             # no window here: wall, and what gets fixed to walls
                mb.box(xa,xb,yw,yw+.3,z0,z1,(wall if q<.9 else r.choice(M['clad'])),3)
                if ac and props is not None and r.random()<.35: props.append((r.uniform(xa+.5,xb-.5)+T[0],yw-.42+T[1],z0+.5+zbase)); mb.box(xa+.3,xb-.3,yw-.75,yw,z0+.45,z0+.5,M['dark'],1)
                continue
            if c=='B':                                                                                    # a balcony; the room opens on it through glass doors
                ya=-bdep; oa,ob,os,ot=xa+(.0 if kind=='f' else .15),xb-(.0 if kind=='f' else .15),z0,z1-head*.5
                if kind!='b': mb.box(xa-.1,xb+.1,ya,-.3,z0-.42,z0-.26,conc,4)
                rl=rail if r.random()<.75 else r.choice(['bars','solid','sheet']); zt=z0+r.choice([.72,.78,.95])
                if rl=='bars':
                    mb.box(xa-.1,xb+.1,ya,ya+.05,zt,zt+.06,M['dark'],1); n=max(2,int((W+.2)/.14))
                    for j in range(n+1): xx=xa-.1+j*(W+.2)/n; mb.box(xx-.012,xx+.012,ya+.01,ya+.04,z0-.26,zt,M['dark'],1)
                else: mb.box(xa-.1,xb+.1,ya,ya+.06,z0-.26,zt,(r.choice([wall,conc]) if rl=='solid' else r.choice([M['corr'],M['pmetal']]+M['clad'])),2)
                if kind!='b' or r.random()<.5:
                    for xs in (xa-.1,xb+.04): mb.box(xs,xs+.06,ya,-.3,z0-.26,(z1 if (kind=='b' and r.random()<.5) else zt+.06),(M['dark'] if kind!='b' else conc),1)
                e=r.random()
                if e<.16:                                                                                 # glazed in, to make one more room of it
                    pane(mb,r,M,r.choice(M['frame8']),xa-.04,xb+.04,zt+.06,z1+.2,ya+.04,transom=.5)
                    if is_lit and r.random()<.5: rq(mb,[(xa,ya+.12,zt+.06),(xb,ya+.12,zt+.06),(xb,ya+.12,z1+.2),(xa,ya+.12,z1+.2)],M['rm'][r.choice(['curt','blind'])],r.choices(range(len(PAL)),PW)[0],r.randint(2,5))
                elif e<.24: mb.box(xa-.1,xb+.1,ya,ya+.05,zt,z1+.2,r.choice([M['corr'],M['pmetal']]+M['clad']),2)       # boarded up with sheet
                elif e<.65:                                                                               # washing
                    zz=z1-.2; yy=ya+.3; mb.cyl((xa,yy,zz),'x',.015,W,M['dark'],6); xx=xa+.15
                    while xx<xb-.5: cw=r.uniform(.35,.6); ch=r.uniform(.5,.9); mb.quad([(xx,yy,zz-ch),(xx+cw,yy,zz-ch),(xx+cw,yy,zz),(xx,yy,zz)],r.choice(M['cloth'])); xx+=cw+r.uniform(.05,.3)
                if e>.5 and r.random()<.5: bx=r.uniform(xa,xb-.7); mb.box(bx,bx+r.uniform(.4,.7),ya+.15,ya+.6,z0-.26,z0-.26+r.uniform(.3,.9),r.choice(M['furn']+M['clad']),2)   # things kept out there
                if ac and props is not None and r.random()<.45: props.append((r.uniform(xa+.5,xb-.5)+T[0],ya+.45+T[1],z0-.26+zbase))
            else:
                if c=='W': oa,ob,os,ot=(xa,xb,z0+sill,z1) if kind=='f' else (xa+r.choice([.35,.5]),xb-r.choice([.35,.5]),z0+sill,z1-head)
                elif c=='M': w=min(W-.3,r.choice([1.2,1.4,1.6])); a=xa+r.choice([.15,(W-w)/2,W-w-.15]); oa,ob,os,ot=a,a+w,z0+sill+.1,z1-head
                elif c=='T': oa,ob,os,ot=xa+.3,xb-.3,z0+sill,z1-head
                elif c=='C': oa,ob,os,ot=xa+W*.36,xb-W*.36,z0+.5,z1-.1; is_lit=r.random()<.8; small=True
                else: w=r.choice([.6,.75]); a=xa+r.uniform(.3,W-w-.3); oa,ob,os,ot=a,a+w,z0+1.35,z0+1.35+r.choice([.5,.65]); small=True
                wm=wall if q<.93 else r.choice(M['clad'])
                if os>z0: mb.box(xa,xb,yw,yw+.3,z0,os,wm,3)
                if ot<z1: mb.box(xa,xb,yw,yw+.3,ot,z1,wm,3)
                if oa>xa: mb.box(xa,oa,yw,yw+.3,os,ot,wm,3)
                if ob<xb: mb.box(ob,xb,yw,yw+.3,os,ot,wm,3)
                if kind!='f' or c!='W': mb.box(oa-.06,ob+.06,yw-.1,yw+.02,os-.07,os,conc,2)                # the sill
                if c=='T':                                                                                # two narrow windows with a pier between
                    xm=(oa+ob)/2; mb.box(xm-.16,xm+.16,yw,yw+.3,os,ot,wm,3); ob2=ob; ob=xm-.16; pane(mb,r,M,fr,xm+.16,ob2,os,ot,yw+.2,nm=1)
                    dressing(mb,r,M,xm+.16,ob2,os,ot,.3,cell,is_lit and r.random()<.7)
                x8=r.random()
                if x8<.1 and not small: cage(mb,M,oa-.05,ob+.05,os-.1,ot+.05,yw)
                elif x8<.2 and not small: mb.quad([(oa-.12,yw-.75,ot+.02),(ob+.12,yw-.75,ot+.02),(ob+.12,yw,ot+.34),(oa-.12,yw,ot+.34)],r.choice([M['corr'],M['pmetal']]+M['cloth'][:2]))   # an awning
                elif x8<.3 and not small: washing(mb,r,M,r.uniform(oa+.2,ob-.2),yw,os-.05)
                if ac and props is not None and not small and r.random()<.32: props.append((r.uniform(xa+.5,xb-.5)+T[0],yw-.42+T[1],os-.95+zbase)); mb.box(xa+.2,xb-.2,yw-.75,yw,os-1.0,os-.95,M['dark'],1)
            pane(mb,r,M,fr,oa,ob,os,ot,yw+.2,transom=(.62 if (c in 'WB' and r.random()<.5) else None)); dressing(mb,r,M,oa,ob,os,ot,.3,cell,is_lit,small)
    return L,H
