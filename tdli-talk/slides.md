---
theme: seriph
title: 'Doing Nuclear Physics with AI Agents: Lessons from FUSION'
titleTemplate: '%s · 金磊'
info: '上海粒子物理与核物理研讨会，2026-12-26，15 分钟（讲 12 分钟，留 3 分钟提问）。'
author: '金磊 Jin Lei'
lang: zh-CN
background: none
transition: fade
comark: true
duration: 15min
timer: countdown
exportFilename: backup
fonts:
  provider: none
  sans: 'Inter, PingFang SC'
  serif: 'Newsreader, Source Serif 4, Songti SC, Georgia'
  mono: 'SF Mono, Menlo, Consolas'
drawings:
  persist: false
layout: cover
---

<div class="cover-main">
<div class="kicker">上海粒子物理与核物理研讨会 · 2026.12.26</div>
<h1>Doing Nuclear Physics with AI Agents:<span class="h1-sub">Lessons from FUSION</span></h1>
<div class="cover-tagline">Be the forward deployed engineer<br>of your own research</div>
<div class="byline">金磊 · Jin Lei</div>
<div class="affiliation">同济大学物理系</div>
</div>
<div class="cover-side">
<LiveOnly><HeroNucleus /></LiveOnly>
<div class="signoff"><div class="ui-label">TODAY</div><div class="slip-title">今天的安排</div><div class="row"><span>给自己的课题当 FDE</span><span>①</span></div><div class="row"><span>一句话，算一个弹性散射</span><span>②</span></div><div class="row"><span>结果凭什么可信</span><span>③</span></div></div>
</div>

<!--
Central message: 讲我怎么用 agent 做核物理，重点是它算出来的东西怎么验收。
讲述：各位老师下午好，我是同济大学的金磊。今天讲我怎么用 AI 智能体做核物理。三件事：我在自己的课题里扮演什么角色，一句话让它算一个弹性散射会得到什么，还有结果凭什么可信。
Timing target: 0:00–0:20。
Transition: 先说一个新岗位。
-->

---
class: dense
---

# FDE：派到用户身边，把 AI 用起来
<div class="subtitle">Forward deployed engineer: fit a general AI tool into someone's real work</div>

<div class="fde-top">
<div>
<div class="fde-steps">
<div><span>看懂</span><b>坐到用户旁边</b><small>每天怎么干活，用什么数据和程序</small></div>
<div><span>接上</span><b>让 AI 碰得到这些</b><small>能读他们的文件，能跑他们的程序</small></div>
<div><span>验收</span><b>说好怎样才算做对</b><small>拿已知的结果核对，不能只听它说“做完了”</small></div>
</div>
<div class="fde-pay"><b>薪资：</b>美国招聘启事上的底薪约每年 20 万到 30 万美元，股票另算。</div>
</div>
<FdeScene :height="345" />
</div>
<div class="bottom-line">今天就讲怎么给自己的课题当 FDE。</div>
<div class="source">薪资：OpenAI、Anthropic 2025–2026 年公开招聘启事（如 Anthropic Applied AI FDE 20–30 万美元，OpenAI NYC FDE 20–31 万美元加股票）；以官网为准。</div>

<style>
.fde-top { display: grid; grid-template-columns: 1fr 1.35fr; gap: 14px; align-items: center; margin-top: -10px; }
.fde-steps > div { display: grid; grid-template-columns: 52px 1fr; column-gap: 8px; align-items: baseline; padding: 5px 12px; margin: 5px 0; border-radius: 8px; border: 1px solid #e0ddd2; background: #fcfbf7; }
.fde-steps span { grid-row: span 2; font-size: 18px; color: #1B365D; font-weight: 600; }
.fde-steps b { font-size: 17px; font-weight: 600; color: #141413; }
.fde-steps small { font-size: 13.5px; color: #3d3d3a; }
.fde-pay { margin-top: 10px; padding: 8px 12px; border-left: 4px solid #4a6b3a; background: #eef0e4; border-radius: 6px; font-size: 15.5px; color: #3d3d3a; line-height: 1.5; }
.fde-pay b { color: #4a6b3a; }
</style>

<!--
Central message: FDE 的活就是三步：看懂用户怎么干活，把 AI 接进去，定好怎么验收。我在自己课题里做的就是这三步。
讲述：这两年 AI 公司有个热门岗位，叫 forward deployed engineer，简称 FDE，派到前线的工程师。公司把你派到用户那里，做三件事。先看懂他们每天怎么干活：数据放在哪，用什么程序。然后把 AI 接上去，让它能读这些文件、跑这些程序。最后定好怎么算做对了，拿已知的结果来检查，不能只听 AI 说“做完了”。右边这张图画的就是这件事。没有公司会派一个 FDE 到我们课题组来，但是 FDE 最难的是学会别人的行当，我们自己的行当自己最懂。所以我这一年，就是给自己的课题当 FDE。
如果问：这个岗位最早是 Palantir 设的，现在 OpenAI、Anthropic 都在招。薪资来自 2025–2026 年招聘平台转载的公开启事。
Timing target: 0:20–1:40。
Transition: 接上去的 AI，和网页聊天不一样，它叫 agent。
-->

---
clicks: 4
class: scene-slide
---

# agent：让模型自己读文件、跑程序、看结果
<div class="subtitle">Agent = a model working with tools and feedback</div>

<div class="scene-definitions">agent（智能体）：能用工具做事、看结果，再决定下一步的 AI。常见的有 Claude Code、Codex、OpenCode。</div>

<DeskScene mode="agent" :step="$clicks" :height="300" cols="1.2fr 1fr">
<div class="agent-term">
<div class="agent-row you"><span class="who">你</span><code>运行 plot_xs.py，把 runs/ 里的截面画成一张图。出错就修好。</code></div>
<div class="agent-row"><span class="act">读</span><code>plot_xs.py（32 行）、runs/ 下 6 个 .out 文件</code></div>
<div v-click="1" class="agent-row"><span class="act">跑</span><code>$ python plot_xs.py</code></div>
<div v-click="1" class="agent-row out"><span class="act"></span><code class="err">ValueError: could not convert string to float: 'E(MeV)'　（第 14 行）</code></div>
<div v-click="2" class="agent-row"><span class="act">看</span><code>每个 .out 第一行是表头，被当成数字读了</code></div>
<div v-click="2" class="agent-row"><span class="act">改</span><code>第 14 行：np.loadtxt(f) → np.loadtxt(f, skiprows=1)</code></div>
<div v-click="3" class="agent-row"><span class="act">再跑</span><code>$ python plot_xs.py　→　写出 xs.png，6 条曲线</code></div>
<div v-click="3" class="agent-row"><span class="act">留下</span><code>改动的那一行 + xs.png，等你检查</code></div>
</div>
</DeskScene>

<div v-click="4" class="bottom-line">你只写第一行。读、跑、看报错、改，它自己做；做完你打开图检查。</div>

<style>
.agent-term { padding: 7px 12px; background: #faf9f5; border-radius: 10px; box-shadow: 0 0 0 1px #e0ddd2; font-size: 13px; }
.agent-row { display: grid; grid-template-columns: 40px 1fr; align-items: baseline; padding: 1px 0; }
.agent-row code { background: none; padding: 0; font-size: 12px; line-height: 1.3; color: #3d3d3a; }
.agent-row .act { font-size: 13.5px; color: #1B365D; font-weight: 600; }
.agent-row.you { padding-bottom: 10px; margin-bottom: 6px; border-bottom: 1px solid #e0ddd2; }
.agent-row.you .who { font-size: 13.5px; color: #87867f; font-weight: 600; }
.agent-row.you code { font-family: Inter, 'PingFang SC', sans-serif; color: #141413; }
.agent-row .err { color: #b53333; }
</style>

<!--
Central message: agent 能自己读文件、跑程序、看结果，再决定下一步。
图：点击推进时，云端的模型连到终端；终端读主机、运行、改 plot_xs.py 第 14 行，再跑后 xs.png 从打印机里出来。第 4 次点击显示 agent 能看到的范围。这页是示意。
讲述：agent 就是能用工具的模型。我只写第一行。它先读脚本和数据；［点］自己运行，看到报错；［点］找到原因，改了一行；［点］再跑，图出来了。［点］以前这些来回复制的活，现在它自己做，我来检查。
Timing target: 1:40–2:40。
Transition: 用了一年，做出了什么？
-->

---
class: dense
---

# 今年和 agent 一起做的文章
<div class="subtitle">2026: 16 published, 2 accepted, 4 under review</div>

<div class="pubs">
<div><b>PRC 113, 024614</b><span>boundary matching</span></div>
<div><b>PRC 113, 044610</b><span>fast CDCC emulator</span></div>
<div><b>PRC 113, 054601</b><span>coherent absorption</span></div>
<div><b>PRC 113, 064618</b><span>neural-network solver</span></div>
<div><b>PRC 113, 064621</b> *<span>⁶Li alpha production</span></div>
<div><b>PLB 877, 140479</b><span>fusion and peripheral loss</span></div>
<div><b>PLB 880, 140716</b><span>continuum couplings</span></div>
<div><b>PRC 114, 014620</b><span>neural optical model</span></div>
<div><b>PRC 114, 014623</b><span>Green’s function</span></div>
<div><b>PRC 114, 014632</b><span>breakup sum rules</span></div>
<div><b>PRC 114, 024605</b><span>channel importance</span></div>
<div><b>PRC 114, 034606</b><span>Trojan-horse method</span></div>
<div><b>PRC 114, 044618</b><span>three-body projectiles</span></div>
<div><b>PRC 114, 044620</b><span>nonlocality in transfer</span></div>
<div><b>PRC 114, 054614</b><span>Bayesian calibration</span></div>
<div><b>CPC 329, 110379</b><span>GPU R-matrix solver</span></div>
<div><b>PRC, accepted</b><span>optical-model information</span></div>
<div><b>PRC, accepted</b> *<span>⁷Li on tin</span></div>
<div class="rev"><b>arXiv:2602.12690</b><span>spectroscopic quenching</span></div>
<div class="rev"><b>arXiv:2605.23541</b><span>Coulomb bridge</span></div>
<div class="rev"><b>arXiv:2610.16472</b><span>n-p kinetic energy in (d,p)</span></div>
<div class="rev"><b>arXiv:2612.12783</b><span>surrogate reactions</span></div>
</div>
<div class="pub-key"><span>* 合作者主导</span><span class="rev">浅色：在审</span></div>

<style>
.pubs { display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(6, auto); grid-auto-flow: column; gap: 9px 16px; margin-top: -8px; }
.pubs > div { padding: 5px 0 5px 10px; border-left: 3px solid #1B365D; line-height: 1.3; font-size: 15px; color: #1B365D; }
.pubs b { font-size: 15px; font-weight: 700; color: #1B365D; }
.pubs span { display: block; font-size: 15px; color: #3d3d3a; }
.pubs > .rev { border-left-color: #b9c6d8; } .pubs > .rev b { color: #6b7f99; }
.pub-key { display: flex; gap: 24px; margin-top: 12px; font-size: 13px; color: #6b6a63; } .pub-key .rev { color: #6b7f99; }
</style>

<!--
Central message: 今年组里的文章，查文献、跑程序、核对校样，都有 agent 参与。
讲述：这是今年的产出。正式发表 16 篇，接收 2 篇，在审 4 篇，大部分是 PRC，也有 PLB 和 CPC。查文献、写程序、跑计算到核对校样，都有 agent 参与。文章多不说明 AI 就可靠。恰恰是因为用得多，我天天要面对一个问题：它做的，我凭什么信？
来源：个人 wiki 的 title 和 venue 字段，2026-12-24 读取，只算期刊文章；FUSION 那篇（arXiv:2609.04742）不计入。
Timing target: 2:40–3:20。
Transition: 先看一件小事。
-->

---
class: dense
---

# 校样里，<sup>16</sup>O 变成了 <sup>6</sup>O
<div class="subtitle">Checking an APS page proof against my source</div>
<div class="case-tag">2026-10-13 · PRC 114, 044620 校样 · 真实记录</div>

<div class="case">
<div class="kami-card steps-num"><h3>我只做了三件事</h3><p>在论文目录里打开 Claude Code。</p><p>把 APS 发来的校样 PDF 拖进去。</p><p>问一句：“校样有什么问题吗？”</p></div>
<div class="kami-card steps-dot"><h3>它自己做的</h3><p>在目录里找到投稿的 .tex 和 .bib，逐处对照。</p><p>可疑的地方放大到 300 dpi 截图确认。</p><p>整理成一份能直接回给编辑的文档。只改排版错误，APS 体例的改动不碰。</p></div>
<div class="box-evidence"><h3>它找到的</h3><p>源文件全是 ¹⁶O、⁹³Nb；校样只有首次出现时对，之后质量数都少了第一位：</p><p><span class="hit">⁶O(d,p)¹⁷O</span> → <span class="fix">¹⁶O(d,p)¹⁷O</span></p><p><span class="hit">³Nb(d,pX)</span> → <span class="fix">⁹³Nb(d,pX)</span></p><p>共改 11 处，包括 2 处 “+n” 被排成下标；公式 (1)–(18) 没变。</p></div>
</div>
<div class="why-chat"><b>网页聊天怎么做？</b> 文件能上传，但它读不到源文件目录；你得把结果逐处放回去，再核对原文。</div>


<!--
Central message: 我丢进一个 PDF、问一句，它自己找源文件、逐处对照，交回带证据的结果。
讲述：10 月我收到一篇 PRC 的校样。我在论文目录里打开 Claude Code，把 PDF 拖进去，问一句“校样有什么问题吗”。它自己找到我投稿的源文件，一处处对照，可疑的地方放大截图。它发现排版把氧 16 印成了氧 6，铌 93 印成了铌 3，第一次出现是对的，后面全错。这种错人眼很容易漏，因为脑子里自动补成了 16。但是它说“检查过了”不算数，我要看证据：哪一行，截图是什么样。给编辑回什么，由我来定。
Timing target: 3:20–4:40。
Transition: 对照文字容易。算物理呢？这就要用到 FUSION。
-->

---
class: dense
---

# FUSION 是什么
<div class="subtitle">vibeinscience.com · beta v0.7.0 · arXiv:2609.04742</div>

<div class="fusion-intro">
<div class="layers">
<div class="acro"><b>F</b>ramework for <b>U</b>nified <b>S</b>cientific <b>I</b>ntelligence in <b>O</b>pen <b>N</b>uclear physics</div>
<div class="layer l2"><span>插件里有什么</span><b>32 个技能，24 个驱动程序</b><small>FRESCO、TALYS、SKY3D……加上 EXFOR 取数据；离线知识库 63,165 页</small></div>
<div class="layer l1"><span>怎么用</span><b>做成插件，哪个 agent 都能装</b><small>Claude Code、Codex、Gemini CLI、opencode 等都装过、跑过</small></div>
</div>
<div class="web-shot"><a href="https://vibeinscience.com/" target="_blank"><img src="./figures/fusion-web-home.png" alt="FUSION 网站首页截图" /></a><div class="fusion-cite"><b>Jin Lei</b>, FUSION: a skill-based research agent for publicly obtainable nuclear-physics codes, <a href="https://arxiv.org/abs/2609.04742" target="_blank">arXiv:2609.04742</a></div></div>
</div>
<div class="bottom-line">今年 22 篇核物理论文，边做边改，我当 FDE 凝练出来的工具。</div>

<style>
.fusion-intro { display: grid; grid-template-columns: 1fr 1.1fr; gap: 22px; align-items: center; margin-top: -4px; }
.layers { display: flex; flex-direction: column; gap: 8px; }
.layer { display: grid; grid-template-columns: 92px 1fr; column-gap: 10px; align-items: baseline; padding: 7px 14px; border-radius: 8px; border: 1px solid #e0ddd2; background: #fcfbf7; }
.layer span { grid-row: span 2; font-size: 14px; font-weight: 700; color: #1B365D; }
.layer b { font-size: 16.5px; font-weight: 600; color: #141413; }
.layer small { font-size: 13.5px; color: #3d3d3a; line-height: 1.45; margin-top: 2px; }
.layer.l2 { border-color: #1B365D; background: #eef2f8; }
.acro { font-family: var(--f-title); font-size: 21px; line-height: 1.4; color: #3d3d3a; margin-bottom: 8px; }
.acro b { color: #b53333; font-size: 1.25em; font-weight: 700; }
.web-shot { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.fusion-cite { font-size: 12.5px; max-width: 88%; margin: 0 auto; line-height: 1.4; color: #3d3d3a; text-align: center; }
.fusion-cite b { color: #1B365D; }
.fusion-cite a { color: #1B365D; font-weight: 600; }
.web-shot img { width: 88%; margin: 0 auto; display: block; border-radius: 10px; box-shadow: 0 0 0 1px #e0ddd2, 0 6px 18px rgba(0,0,0,.12); }
</style>

<!--
Central message: FUSION 是装进你现有 agent 的核物理插件：程序技能加离线知识库。
讲述：FUSION 不是一个新的 AI，它是一个插件，装进你已经在用的 agent，Claude Code、Codex 都行。里面有 32 个技能，其中 24 个各管一个程序，FRESCO、TALYS 这些；还有从 EXFOR 取实验数据的，再加一个离线知识库，六万多篇核理论论文。它是从今年这些文章里长出来的：每做一篇，就发现它哪里会出错，回头改技能、改规矩。现在是测试版，我自己天天在用，欢迎大家来试、来挑毛病。
来源：FUSION README 与 vibeinscience.com（2026-12-24 读取和截图）：v0.7.0，32 个技能，24 个程序技能，63,165 页（63,057 篇论文 + 108 个主题页）。
Timing target: 4:40–5:40。
Transition: 看它跑一次。
-->

---
class: dense
---

# 一句话，算一个弹性散射
<div class="subtitle">One sentence, an empty folder, no input file</div>

<div class="kami-card task-brief lesson-prompt" data-label="这一句话，原样发给 Claude Code">
用 KD02 光学势算 p + ²⁰⁸Pb 30 MeV 的弹性散射角分布（对卢瑟福之比），和 EXFOR 里的实验数据画在一张图上，用 Python 画图，存成 results/p208pb_30MeV.png。告诉我用了哪组实验数据，以及你做了哪些检查。
</div>

<div class="watch-steps">
<div><span>①</span><b>读 FRESCO 技能</b><small>用脚本算 KD02 参数，在核对过的输入上改，不凭记忆写。</small></div>
<div><span>②</span><b>去 EXFOR 找数据</b><small>查能量、单位、是不是从图上扫描的。</small></div>
<div><span>③</span><b>跑 FRESCO，查收敛</b><small>改步长、匹配半径、分波数，结果不变才算数。</small></div>
<div><span>④</span><b>画图，写报告</b><small>用了哪组数据，排除了什么，做了哪些检查。</small></div>
</div>

<style>
.watch-steps { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 16px; margin-top: 18px; }
.watch-steps > div { display: grid; grid-template-columns: 34px 1fr; column-gap: 8px; align-items: baseline; padding: 10px 16px; border-radius: 8px; border: 1px solid #e0ddd2; background: #fcfbf7; }
.watch-steps span { grid-row: span 2; font-size: 19px; color: #1B365D; font-weight: 600; }
.watch-steps b { font-size: 20px; font-weight: 600; color: #141413; }
.watch-steps small { font-size: 15px; color: #3d3d3a; line-height: 1.5; }
</style>

<!--
Central message: 一句物理问题，交给装了 FUSION 的 agent，从空文件夹开始。
讲述：这是一句很普通的话，做核反应的人都会这样问。文件夹是空的，没有输入，也没有数据。它做四步：读 FRESCO 技能，从核对过的输入改起；去 EXFOR 找数据；跑程序，查收敛；最后画图、写报告。今天时间短，不现场跑，直接看它交回来的。
来源：2026 年 10 月的两次预演，记录在 ../fusion-ml2026-1030/demo/fusion-live/runs/。
Timing target: 5:40–6:40。
Transition: 不到四分钟以后，它交回来这张图。
-->

---

# 它交回来的
<div class="subtitle">What it delivered in 3 min 43 s</div>

<div class="two">
<div><img src="./figures/fusion-live-p208pb.png" class="kami-img" /></div>
<div class="kami-card steps-dot"><h3>它的报告</h3><p>没有 30.0 MeV 的数据，测量在 <b>30.3 MeV</b>；两个能量都算了。</p><p>用 van Oers 1974 的表格数据；同条目里从图扫描的那组，<b>只拿来交叉检查</b>。</p><p>KD02：前角吻合，60° 以后偏高 20–50%。</p></div>
</div>
<div class="source">图：它自己画的，用时 3 分 43 秒。同一句话再跑一次用了 11 分钟，选的数据和做的检查不完全一样。</div>

<!--
Central message: 它交回图，也说明了为什么选这组数据；符合得好不好，要用物理判断。
讲述：看三处。第一，EXFOR 里没有正好 30 MeV 的数据，测量在 30.3 MeV，它两个能量都算了。第二，它区分了文章里的表格数据和从图上扫描的数据，后者只拿来交叉检查。第三看物理：KD02 是整体势，前角符合得很好，60 度以后偏高 20% 到 50%。程序跑对了，和这个势适不适合铅的后角，是两个问题。第二个问题它不能替我回答。还要说一句，同一句话再跑一次，选的数据和做的检查不完全一样，所以规矩要写下来。
Timing target: 6:40–8:20。
Transition: 规矩写在哪？写在技能里。
-->

---

# 规矩写在技能里
<div class="subtitle">Edit a verified input, reproduce a known benchmark · github.com/jinleiphys/FUSION</div>

<div class="kami-card"><h3>每个程序技能，带一份核对过的输入和一个已知结果。</h3><p>技能（skill）就是一个文本文件加几个脚本，agent 用程序之前先读它。</p></div>
<div class="two">
<div class="kami-card steps-dot"><h3>它怎么做</h3><p>在核对过的输入上<b>改</b>，不凭记忆<b>写</b>。</p><p>先复现已知结果，达到指定精度。</p></div>
<div class="kami-card steps-dot"><h3>你来判断</h3><p>复现已知结果，只说明程序跑对了。</p><p>模型合不合适，要自己判断。</p></div>
</div>

<!--
Central message: 两条规矩：从核对过的输入改起，先复现已知结果。它们只保证程序用对了。
讲述：技能就是一个文本文件加几个脚本，agent 用程序之前先读它。里面主要是两条规矩。第一，从核对过的输入改起，不能凭记忆从零写。第二，先复现一个已知结果，达到指定精度，再算新的。但是复现了已知结果，只说明程序装对了、跑对了。研究什么，模型合不合适，结果怎么解释，还是要自己判断。
Timing target: 8:20–9:40。
Transition: 验收认真做，有时候会查出意外的东西。
-->

---

# 两个程序对不上，查出了公开代码的 bug
<div class="subtitle">The verify step: disagreement is information</div>
<div class="case-tag">2026-09 · 核反应程序对照 · 真实记录，暂不公开程序名</div>

<div class="three">
<div class="kami-card"><h3>做了什么</h3><p>同一个 (p,n) 反应、同一组输入，用公开的散射程序和 FRESCO 各算一遍。</p></div>
<div class="kami-card"><h3>发现什么</h3><p>对不上。逐项查，发现那个程序漏了自旋翻转项。</p></div>
<div class="kami-card"><h3>后来</h3><p>联系作者，作者独立确认并修好了。</p></div>
</div>
<div class="bottom-line">两个程序对得上，只说明两边算得一样；对不上，就要查原因。<br>运行、比较、找差别，AI 做得快；比什么、信哪个，要靠物理判断。</div>

<!--
Central message: 用 agent 对照两个程序，能很快找到差别；原因是什么，要用物理知识判断。
讲述：验收还有一个办法，换一个程序再算。今年 9 月，同一个 (p,n) 反应、同一组输入，一个公开的散射程序和 FRESCO 对不上。我没有调参数去凑，一项一项查，发现那个程序漏了自旋翻转项。联系作者，作者独立确认，修好了。跑两个程序、比较、定位，agent 做得很快；比什么、信哪个，要靠物理判断。
如果问是哪个程序：先不说，作者那边的工作还没发表。
Timing target: 9:40–11:00。
Transition: 最后回到开头那个岗位。
-->

---
class: dense
---

# 我当自己的 FDE，交付了什么
<div class="subtitle">Understand, connect, verify: what came out of 2026</div>

<div class="fde-deliv">
<div><span>看懂</span><b>三份知识库</b><p>我读过的文献、六万多篇 arXiv 核理论论文、我自己的研究记录。新开对话，它先知道这一行和我。</p></div>
<div><span>接上</span><b>FUSION 插件</b><p>32 个技能，24 个各驱动一个程序。哪个 agent 都能装，代码和 arXiv 知识库全公开。</p></div>
<div><span>验收</span><b>每一步都有对照</b><p>先复现已知结果，再和实验、和别的程序比。对不上就查，查出过别人公开代码的 bug。</p></div>
</div>
<div class="fde-out"><b>22</b><span>篇核物理论文，今年和它一起做的</span><b>1</b><span>篇 FUSION 论文，arXiv:2609.04742</span><b>1</b><span>份幻灯片，就是你们现在看的这份</span></div>
<div class="bottom-line">工具是通用的；接进核物理、用什么来验收，这部分只能我自己做。</div>

<style>
.fde-deliv { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: -6px; }
.fde-deliv > div { padding: 14px 16px 12px; border-radius: 10px; background: #fcfbf7; box-shadow: 0 0 0 1px #e0ddd2; border-top: 4px solid #1B365D; }
.fde-deliv span { display: inline-block; font-size: 12.5px; font-weight: 700; letter-spacing: .12em; color: #fff; background: #1B365D; padding: 2px 10px; border-radius: 999px; }
.fde-deliv b { display: block; font-family: var(--f-title); font-size: 24px; color: #141413; margin: 8px 0 4px; }
.slidev-layout .fde-deliv p { font-size: 15px !important; line-height: 1.55 !important; color: #3d3d3a; margin: 0 !important; }
.fde-out { display: grid; grid-template-columns: auto 1fr auto 1fr auto 1fr; align-items: baseline; column-gap: 10px; margin-top: 16px; padding: 12px 20px; border-radius: 10px; background: #eef2f8; }
.fde-out b { font-family: var(--f-title); font-size: 34px; color: #1B365D; line-height: 1; }
.fde-out span { font-size: 15px; color: #3d3d3a; }
</style>

<!--
Central message: 我给自己的课题当了一年 FDE，交付的是知识库、一个公开的插件和一套验收办法。
讲述：FDE 做三件事：看懂、接上、验收。看懂，是三份知识库：我读过的文献，arXiv 上的核理论论文，还有我自己的研究记录，它一开工就知道这一行走到了哪。接上，是 FUSION，谁的 agent 都能装。验收，是每一步都有对照：先复现已知结果，再和实验、和别的程序比，对不上就查到底。工具是通用的，但是接进核物理、拿什么来验收，这部分只能我们自己做。谢谢大家。［这一页留着，提问。］
来源：第 4 页论文列表（16 + 2 + 4 = 22，不含 FUSION 那篇）；第 6 页 FUSION 数字。
Timing target: 11:00–12:00，之后提问 3 分钟。
-->
