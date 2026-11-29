import layout6 as LY
SRC = 'web/assets_t6/far.webp'
COL = [(255, 230, 60), (80, 255, 255), (255, 90, 200), (120, 255, 120), (255, 150, 60)]
VOLS = [(n, x, y, w, d, 0, 0, h, COL[i % 5]) for i, (n, x, y, w, d, h) in enumerate(LY.boxes())]
VOLS += [(d['name'], d['x'], d['y'], d['R'], None, 0, 0, (d['below'] + d['above']) * d['fh'] + d['water'] + 2.4, COL[1]) for d in LY.DRUMS]
