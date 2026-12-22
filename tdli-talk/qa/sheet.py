import sys; from PIL import Image; from pathlib import Path
d=Path(sys.argv[1]); f=sorted(d.glob('*.jpg')); f=[x for x in f if len(sys.argv)<3 or x.stem in sys.argv[2:]]
w,h=960,540; c=2; im=Image.new('RGB',(w*c,h*-(-len(f)//c)))
for i,x in enumerate(f): im.paste(Image.open(x).resize((w,h)),((i%c)*w,(i//c)*h))
im.save(d/'sheet.png')
