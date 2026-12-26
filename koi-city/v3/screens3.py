# V3 sign artwork: horizontal tenant bands, extra vertical lightboxes, wide water boards for rooftop billboards
import screens as S, screens2 as S2
H=[('lb_h_karaoke','カラオケ',(150,20,110),(255,225,245)),('lb_h_game','ゲームセンター',(10,30,60),(60,235,255)),('lb_h_izakaya','居酒屋',(200,35,25),(255,235,190)),
   ('lb_h_pachinko','パチンコ',(245,205,40),(190,20,30)),('lb_h_manga','漫画喫茶',(235,240,245),(20,60,170)),('lb_h_sauna','サウナ',(20,120,140),(240,255,255)),
   ('lb_h_mahjong','麻雀',(15,90,50),(250,240,200)),('lb_h_bar','BAR 未明',(12,10,24),(255,70,160)),('lb_h_yakiniku','焼肉',(120,15,15),(255,210,90)),('lb_h_24','24時間',(240,240,235),(220,30,30))]
V=[('lb_shichi','質',(245,210,50),(20,20,20)),('lb_yakitori','焼鳥',(190,30,25),(255,240,210)),('lb_sushi','寿司',(245,245,240),(15,40,120)),('lb_uranai','占い',(90,30,150),(255,230,120)),
   ('lb_seitai','整体',(20,140,120),(255,255,255)),('lb_sento','銭湯',(25,70,170),(255,255,255)),('lb_snack','スナック',(230,60,140),(255,245,250)),('lb_denwa','電話',(20,25,30),(60,235,160))]
if __name__=='__main__':
    for n,t,bg,fg in H: S.lightbox(n,t,bg,fg,w=1024,h=192,vertical=False)
    for n,t,bg,fg in V: S.lightbox(n,t,bg,fg)
    S2.board('bb_roofL',1280,640,31,'未明',False,pink=(1,.1,.45)); S2.board('bb_roofR',1408,576,32,'金魚',False,tint=(.7,1.1,1.2))
    S2.board('bb_sideL',448,1536,33,'水の都',True,tint=(.8,1.,1.25),pink=(1,.12,.4))
