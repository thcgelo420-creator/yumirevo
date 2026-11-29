# usage: python clipcheck.py [--keep] dir | picture ...   — the browser now and then hands back a frame with a black block in it (a stalled graphics tile). Lists such frames and deletes them,
# so that running clip.mjs again makes them anew (it skips the frames that exist). Exit code 1 if any were found. --keep: only look, delete nothing (verify.sh); pictures can be named one by one instead of a directory.
import sys, glob, os
import numpy as np
from PIL import Image
keep='--keep' in sys.argv; args=[a for a in sys.argv[1:] if a!='--keep']
bad=[]
for f in (sorted(glob.glob(args[0]+'/f*.jpg')) if os.path.isdir(args[0]) else args):
    a=np.asarray(Image.open(f).convert('L').resize((96,54)),np.int16); blk=(a<4)
    if blk.mean()>.04 and max(blk.sum(0).max()/54,blk.sum(1).max()/96)>.3: bad.append(f)          # the picture itself has no black at all (fog everywhere): a run of black is a fault
if not keep:
    for f in bad: os.remove(f)
print('broken frames:',len(bad),[os.path.basename(f) for f in bad][:12]); sys.exit(1 if bad else 0)
