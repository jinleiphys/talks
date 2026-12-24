"""Chinese font with only the characters of the slides.  ~/anaconda3/bin/python fonts.py   (Noto Sans SC, OFL, in ~/.cache/talk-build/fonts)"""
import glob, os, subprocess, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
t = "".join(open(f, encoding="utf8").read() for f in ["slides.md", "film/stage.ts", "film/shots.ts", *glob.glob("components/*.vue")]); c = sorted({x for x in t if ord(x) > 0x2e7f} | set("αβγ⁶⁷“”‘’…·÷"))
subprocess.run([sys.executable, "-m", "fontTools.subset", os.path.expanduser("~/.cache/talk-build/fonts/NotoSansSC%5Bwght%5D.ttf"), "--text=" + "".join(c), "--flavor=woff2", "--output-file=public/fonts/hei.woff2"], check=True); print(len(c), "characters")
