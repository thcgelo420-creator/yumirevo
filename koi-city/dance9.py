# usage: python dance9.py   — the dancer for the picture on mist (V9): cuts her out of a film of Annabelle Whitford's serpentine dance (1894-97, W.K.L. Dickson and others;
# public domain) and lays a loop of her out as a sheet of film cells for the page -> web/assets/dancer.webp (COLS x ROWS cells, white = light) + gen/dancer_check.jpg (to look at).
# The film comes from the compilation "Annabelle Dances and Dances (1894-1897)" on Wikimedia Commons (37 MB, fetched into tex/dance/ if it is not there; not in the repo):
# the black-and-white dance on a black stage, 97 to 110.5 seconds in. Needs ffmpeg and the python with numpy, scipy, pillow.
#   Cut-out: she is bright, the stage behind her is black; dust on the print goes (small bright specks away from her); the patterned carpet is cut off at its edge, so her feet
#   fade out (on the page the mist thins there anyway). A cell is one frame of the file with a trace of its two neighbours, one cell every three frames (8 cells = one second of the file); she is
#   followed slowly as she moves over the stage, and the last cells fade into what came just before the first, so the loop has no jump.
#   (A first try used the Lumiere "Danse serpentine" of 1897: there the dancer is so small inside her veils that on the page she read as a white flower, not as a figure.)
import os, subprocess, sys, glob, json
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
R=os.path.dirname(os.path.abspath(__file__)); D=R+'/tex/dance'; F=D+'/annabelle.webm'; FR=D+'/frames_ann'; os.makedirs(D,exist_ok=True)
URL='https://commons.wikimedia.org/wiki/Special:FilePath/Annabelle%20Dances%20and%20Dances%20(1894-1897).webm'
N,COLS,ROWS,CW,CH=108,8,14,480,280     # cells in the loop, the sheet's grid, a cell's size in pixels (the sheet stays under 4096 px, the limit of small graphics chips)
T0,K0,STEP,PRE=81.,384,3,10            # the frames are taken from T0 seconds on; the loop starts at frame K0 of those; frames per cell; cells before the start used to close the loop
WW,WH,FLOOR=686,400,378                # the window that follows her (as wide as the frame, so only the film's own edge ever cuts her veils; beyond it is black), and the row where the carpet begins (the window's bottom edge is 8 rows below it)
if not os.path.exists(F): subprocess.run(['curl','-s','-L','-m','600','-A','koi-city/1.0 (personal art project)','-o',F,URL],check=True)
if len(glob.glob(FR+'/*.jpg'))<760:
    os.makedirs(FR,exist_ok=True); subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(T0),'-t','32','-i',F,'-fps_mode','passthrough','-q:v','1',FR+'/f%04d.jpg'],check=True)
fs=sorted(glob.glob(FR+'/*.jpg')); a0=K0-PRE*STEP-1; a1=K0+N*STEP+2; assert a1<=716,'the dance ends at frame 716'
def cut(f):
    """the light of one frame, 0..1, with everything that is not her gone"""
    a=np.asarray(Image.open(f).convert('RGB'),np.float32)/255; l=a.max(-1); L=np.clip((l-.15)/.7,0,1)
    core=ndi.binary_opening(L>.12,iterations=1); core[FLOOR+2:]=False; lab,n=ndi.label(core)
    if n==0: return L*0
    sz=ndi.sum(core,lab,range(1,n+1)); keep=np.isin(lab,[j+1 for j in range(n) if sz[j]>.03*sz.max()])            # dust and scratches on the print go
    al=ndi.gaussian_filter(ndi.binary_dilation(keep,iterations=3).astype(np.float32),1.6); y=np.arange(L.shape[0])[:,None]
    L=np.clip(L**.95*.86+1.1*(L-ndi.gaussian_filter(L,6.)),0,1)                                                      # the dress is nearly burnt out on the print: bring its folds forward (her face and arms are mid-grey and must stay visible)
    return L*np.clip(al*1.3,0,1)*np.clip((FLOOR+2-y)/26.,0,1)
L=[cut(f) for f in fs[a0:a1]]; CX=[]
for l in L:
    xs=l.sum(0); CX.append((xs*np.arange(l.shape[1])).sum()/max(xs.sum(),1e-3))
CX=ndi.gaussian_filter1d(np.array(CX),22.,mode='nearest')          # she wanders over the stage: follow her slowly, so she sways but stays on the veil
def cell(i):
    """cell i of the loop: frames K0+3i-1 .. K0+3i+1 averaged, the window round her scaled to the cell (what falls outside the frame is black)"""
    out=np.zeros((CH,CW),np.float32)
    for o,w in ((-1,.14),(0,.72),(1,.14)):
        j=K0+i*STEP+o-a0; x0=int(round(CX[j]-WW/2)); y1=FLOOR+8; im=Image.fromarray((np.clip(L[j],0,1)*255).astype(np.uint8)).crop((x0,y1-WH,x0+WW,y1)).resize((CW,CH),Image.LANCZOS)
        out+=w*np.asarray(im,np.float32)/255
    return out
cells=[cell(i) for i in range(-PRE,N)]; pre=cells[:PRE]; cells=cells[PRE:]
for q in range(PRE):                                            # the last cells fade into what came just before the first
    w=(q+1)/(PRE+1); w=w*w*(3-2*w); cells[N-PRE+q]=cells[N-PRE+q]*(1-w)+pre[q]*w
yy,xx=np.mgrid[0:CH,0:CW]; xx=xx/(CW-1.); yy=yy/(CH-1.); edge=np.clip(np.minimum(np.minimum(xx,1-xx)/.04,np.minimum(yy/.03,(1-yy)/.02)),0,1)       # nothing touches a cell's border (the page blurs across it)
sheet=np.zeros((ROWS*CH,COLS*CW),np.float32)
for i,c in enumerate(cells): sheet[(i//COLS)*CH:(i//COLS+1)*CH,(i%COLS)*CW:(i%COLS+1)*CW]=c*edge
os.makedirs(R+'/gen',exist_ok=True); Image.fromarray((np.clip(sheet,0,1)*255).astype(np.uint8)).save(R+'/web/assets/dancer.webp',quality=84,method=6)
from PIL import ImageDraw
chk=Image.fromarray((np.clip(sheet,0,1)*255).astype(np.uint8)).resize((COLS*192,ROWS*112),Image.LANCZOS).convert('RGB'); d=ImageDraw.Draw(chk)
for i in range(N): d.text(((i%COLS)*192+4,(i//COLS)*112+2),str(i),fill=(255,220,60))
chk.save(R+'/gen/dancer_check.jpg',quality=88)
json.dump(dict(film="Annabelle Whitford (Moore), serpentine dance, 1894-97, filmed by W.K.L. Dickson and others for Edison and the American Mutoscope Co.; from the compilation 'Annabelle Dances and Dances (1894-1897)', 97 to 110.5 s",
               licence='public domain',source='https://commons.wikimedia.org/wiki/File:Annabelle_Dances_and_Dances_(1894-1897).webm',cells=N,cols=COLS,rows=ROWS,cell=[CW,CH],frames_per_cell=STEP),open(D+'/CREDITS.json','w'),indent=1)
print('dancer.webp',sheet.shape,round(os.path.getsize(R+'/web/assets/dancer.webp')/1e3),'kB; mean light',round(float(sheet.mean()),3))
