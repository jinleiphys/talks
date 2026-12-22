#!/usr/bin/env python3
"""Rebuild speaker-notes.md from the <!-- --> notes in slides.md. Run after every slide change."""
import re
from pathlib import Path
H=Path(__file__).resolve().parent; t=(H/"slides.md").read_text()
t=re.sub(r"\A---\n.*?\n---\n","",t,count=1,flags=re.S)
S=re.split(r"\n---\n(?=(?:class|layout|shot):)","\n"+t); out=[]
for i,s in enumerate(S,1):
    h=re.search(r"^(?:# (.+)|<h1[^>]*>(.+?)</h1>)$",s,flags=re.M); subs=re.findall(r"^  - '(.*)'$",s,flags=re.M)
    n="\n\n".join(x.strip() for x in re.findall(r"<!--(.*?)-->",s,flags=re.S))
    for lab in ("中心信息：","画面：","讲：","时间：","转场：","说明：","数字来源："): n=re.sub(rf"^{lab}",f"**{lab}**",n,flags=re.M)
    n=re.sub(r"^(如果问：|可能的问题：)",r"**\1**",n,flags=re.M).replace("[按一下]","**[按]**")
    c="\n".join(f"{k}. {re.sub('<[^>]+>','',x.replace('<br>',' '))}" for k,x in enumerate(subs) if x)
    out.append(f"## {i}. {h.group(1) or h.group(2)}\n\n"+(f"字幕（数字是第几次点击后出现）：\n\n{c}\n\n" if c else "")+n+"\n")
(H/"speaker-notes.md").write_text("# 讲稿：Doing Nuclear Physics with AI Agents, Lessons from FUSION\n\n金磊 · 上海粒子物理与核物理研讨会 · 2026-12-26 15:45，15 分钟（讲 12 分钟，留 3 分钟提问）\n\n由 `slides.md` 生成：`python3 make_speaker_notes.py`\n\n---\n\n"+"\n---\n\n".join(out))
print(len(out),"slides")
