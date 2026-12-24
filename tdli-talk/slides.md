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

<CoverWave v-if="$slidev.nav.currentPage < 3 || $slidev.nav.isPrintMode" />
<div class="cover-main">
<div class="kicker">上海粒子物理与核物理研讨会 · 2026.12.26</div>
<h1>Doing Nuclear Physics<br>with AI Agents<span class="h1-sub">Lessons from FUSION</span></h1>
<div class="cover-tagline">Be the forward deployed engineer of your own research</div>
<div class="byline">金磊 · Jin Lei</div>
<div class="affiliation">同济大学物理系</div>
</div>
<div class="cover-side"><div class="wave-note">30.3 MeV 质子打在 <sup>208</sup>Pb 上的散射波</div></div>
<div class="signoff"><div class="slip-title">今天的安排</div><div class="row">给自己的课题当 FDE</div><div class="row">一句话，算一个弹性散射</div><div class="row">结果凭什么可信</div></div>

<!--
Central message: 讲我怎么用 agent 做核物理，重点是它算出来的东西怎么验收。
讲述：各位老师下午好，我是同济大学的金磊。今天讲我怎么用 AI 智能体做核物理。三件事：我在自己的课题里扮演什么角色，一句话让它算一个弹性散射会得到什么，还有结果凭什么可信。
图：右边是 30.3 MeV 质子打在铅 208 上的散射波，用 KD02 算的，和 FRESCO 核对过；细线是波前，红球是质子，白球是中子，同一比例尺。第 8 页是同一个反应。
Timing target: 0:00–0:20。
Transition: 先说一个新岗位。
-->

---
class: pic s2
---

# FDE：派到用户身边，把 AI 用起来
<div class="subtitle"><b>F</b>orward <b>D</b>eployed <b>E</b>ngineer，AI 公司派驻到用户那里的工程师</div>

<div class="fde-pic"><LiveOnly><FdeScene :height="446" /></LiveOnly></div>
<div class="fde-steps">
<div><i>①</i><b>看懂</b><p>用户每天怎么干活，<br>用什么数据和程序</p></div>
<div><i>②</i><b>接上</b><p>让 AI 读得到这些文件，<br>跑得了这些程序</p></div>
<div><i>③</i><b>验收</b><p>拿已知结果核对，<br>不能只听它说“做完了”</p></div>
</div>
<div class="fde-last">今天就讲怎么给<em>自己的课题</em>当 FDE。</div>
<div class="source">美国招聘启事上的底薪约每年 20 万到 30 万美元，股票另算（OpenAI、Anthropic，2025–2026）。</div>

<!--
Central message: FDE 的活就是三步：看懂用户怎么干活，把 AI 接进去，定好怎么验收。我在自己课题里做的就是这三步。
讲述：这两年 AI 公司有个热门岗位，叫 forward deployed engineer，简称 FDE，派到前线的工程师。公司把你派到用户那里，做三件事。先看懂他们每天怎么干活：数据放在哪，用什么程序。然后把 AI 接上去，让它能读这些文件、跑这些程序。最后定好怎么算做对了，拿已知的结果来检查，不能只听 AI 说“做完了”。右边这张图画的就是这件事。没有公司会派一个 FDE 到我们课题组来，但是 FDE 最难的是学会别人的行当，我们自己的行当自己最懂。所以我这一年，就是给自己的课题当 FDE。
如果问：这个岗位最早是 Palantir 设的，现在 OpenAI、Anthropic 都在招。薪资来自 2025–2026 年招聘平台转载的公开启事。
Timing target: 0:20–1:40。
Transition: 接上去的 AI，和网页聊天不一样，它叫 agent。
-->

---
clicks: 4
class: pic s3
---

# agent：让模型自己读文件、跑程序、看结果
<div class="subtitle">能用工具、看结果，再决定下一步的 AI，如 Claude Code</div>

<div class="agent-pic"><DeskScene mode="agent" :step="$clicks" :height="418" cols="1fr" /></div>
<div class="term">
<div class="ask"><i>你</i><p>运行 plot_xs.py，把截面画成一张图。出错就修好。</p></div>
<div class="ln"><i>读</i><code>plot_xs.py，6 个 .out 文件</code></div>
<div v-click="1" class="ln"><i>跑</i><code>python plot_xs.py</code></div>
<div v-click="1" class="ln err"><i></i><code>ValueError: 'E(MeV)'，第 14 行</code></div>
<div v-click="2" class="ln"><i>看</i><code>第一行是表头，被当成数字读了</code></div>
<div v-click="2" class="ln"><i>改</i><code>np.loadtxt(f, <mark>skiprows=1</mark>)</code></div>
<div v-click="3" class="ln ok"><i>再跑</i><code>写出 xs.png，6 条曲线</code></div>
</div>
<div v-click="4" class="term-end">你只说一句话，<br>最后打开图检查。</div>

<!--
Central message: agent 能自己读文件、跑程序、看结果，再决定下一步。
图：点击推进时，云端的模型连到终端；终端读主机、运行、改 plot_xs.py 第 14 行，再跑后 xs.png 从打印机里出来。第 4 次点击显示 agent 能看到的范围。这页是示意。
讲述：agent 就是能用工具的模型。我只写第一行。它先读脚本和数据；［点］自己运行，看到报错；［点］找到原因，改了一行；［点］再跑，图出来了。［点］以前这些来回复制的活，现在它自己做，我来检查。
Timing target: 1:40–2:40。
Transition: 用了一年，做出了什么？
-->

---
class: pic s4
---

# 今年和 agent 一起做的文章
<div class="subtitle">每一块是一篇论文，* 是外单位合作者主导，黄色那篇下一页要讲</div>

<PaperWall />

<!--
Central message: 今年组里的文章，查文献、跑程序、核对校样，都有 agent 参与。
图：每一块是一篇论文，按发表季度往上摞，最右一列是在审的。
讲述：这是今年的产出。正式发表 16 篇，接收 2 篇，在审 4 篇，大部分是 PRC，也有 PLB 和 CPC。查文献、写程序、跑计算到核对校样，都有 agent 参与。文章多不说明 AI 就可靠。恰恰是因为用得多，我天天要面对一个问题：它做的，我凭什么信？
来源：个人 wiki 的 title 和 venue 字段，2026-12-24 读取，只算期刊文章；FUSION 那篇（arXiv:2609.04742）不计入。
Timing target: 2:40–3:20。
Transition: 先看一件小事。
-->

---
class: pic s5
---

# 校样里，<sup>16</sup>O 变成了 <sup>6</sup>O
<div class="subtitle">PRC 114, 044620 的 APS 校样，2026-10-13，真实记录</div>

<div class="say"><i>你</i><span class="pdf">校样.pdf</span><p>“校样有什么问题吗？”</p></div>
<div class="passage"><img src="./figures/proof/passage.png" alt="APS 校样原文" /><b class="ring r1"></b><b class="ring r2"></b></div>
<div class="truth"><span>我的源文件</span><code>$^{<mark>1</mark>6}$O$(d,p)^{17}$O</code><code>$^{<mark>9</mark>3}$Nb$(d,pX)$</code></div>
<div class="found"><ProofPages /><div class="n"><strong>11</strong><p><em>处排版错误</em>它逐处对照源文件找到，<br>再放大截图确认。<b>回给编辑什么，由我定。</b></p></div></div>

<!--
Central message: 我丢进一个 PDF、问一句，它自己找源文件、逐处对照，交回带证据的结果。
图：白底三行是校样原文，相邻两行各错一处。绿色是我源文件里本来有的那一位。下面是校样的 8 页，红点是 11 处改正的位置，其中 2 处是 “+n” 被排成下标。
讲述：10 月我收到一篇 PRC 的校样。我在论文目录里打开 Claude Code，把 PDF 拖进去，问一句“校样有什么问题吗”。它自己找到我投稿的源文件，一处处对照，可疑的地方放大截图。它发现排版把氧 16 印成了氧 6，铌 93 印成了铌 3，第一次出现是对的，后面全错，一共 11 处。这种错人眼很容易漏，因为脑子里自动补成了 16。但是它说“检查过了”不算数，我要看证据：哪一行，截图是什么样。给编辑回什么，由我来定。
Timing target: 3:20–4:40。
Transition: 对照文字容易。算物理呢？这就要用到 FUSION。
-->

---
class: pic s6
---

# FUSION：装进 agent 的核物理插件
<div class="subtitle">beta v0.7.0，vibeinscience.com，arXiv:2609.04742</div>

<div class="map-pic"><CorpusMap /></div>
<div class="acro"><b>F</b>ramework for <b>U</b>nified <b>S</b>cientific <b>I</b>ntelligence in <b>O</b>pen <b>N</b>uclear physics</div>
<div class="big3">
<div><strong>24</strong><div><b>个核物理程序，它会用</b><p class="codes">FRESCO TALYS CCFULL KSHELL AZURE2 SKY3D CGMF SMASH GiBUU SkyNet Geant4 ROOT …</p></div></div>
<div><strong>6.3 万</strong><div><b>篇核理论论文，离线可查</b><p>右图一点一篇，画了 5.6 万篇，<em>黄点</em>是我今年的</p></div></div>
<div><strong>1</strong><div><b>个插件，哪个 agent 都能装</b><p>Claude Code、Codex、Antigravity、opencode</p></div></div>
</div>
<div class="s6-last">今年做 22 篇论文，边做边改，长出来的工具。</div>

<!--
Central message: FUSION 是装进你现有 agent 的核物理插件：程序技能加离线知识库。
讲述：FUSION 不是一个新的 AI，它是一个插件，装进你已经在用的 agent，Claude Code、Codex 都行。里面有 32 个技能，其中 24 个各管一个程序，FRESCO、TALYS 这些；还有从 EXFOR 取实验数据的，再加一个离线知识库，六万多篇核理论论文。右边这张图就是这个知识库，一个点是一篇论文，题目相近的在一起，黄点是我今年的。它是从今年这些文章里长出来的：每做一篇，就发现它哪里会出错，回头改技能、改规矩。现在是测试版，我自己天天在用，欢迎大家来试、来挑毛病。
来源：FUSION README 与 vibeinscience.com（2026-12-24 读取和截图）：v0.7.0，32 个技能，24 个程序技能，63,165 页（63,057 篇论文 + 108 个主题页）。地图是网站上公开的那张，画了 55,850 篇。
Timing target: 4:40–5:40。
Transition: 看它跑一次。
-->

---
class: pic s7
---

# 一句话，算一个弹性散射
<div class="subtitle">原样发给装了 FUSION 的 Claude Code，从空文件夹开始</div>

<div class="quote">用 <u>KD02 光学势<i>1</i></u>算 p + <sup>208</sup>Pb 30 MeV 的<u>弹性散射角分布<i>2</i></u>（对卢瑟福之比），和 <u>EXFOR 里的实验数据<i>3</i></u> <u>画在一张图上<i>4</i></u>，用 Python 画图，存成 results/p208pb_30MeV.png。告诉我用了哪组实验数据，以及你做了哪些检查。</div>
<div class="stations">
<div><div class="art mono"><p><s>V</s>51.05<s>r</s>1.235<s>a</s>0.647</p><p><s>W<sub>d</sub></s>9.22<s>r</s>1.248<s>a</s>0.627</p><p><s>V<sub>so</sub></s>5.67<s>r</s>1.076<s>a</s>0.590</p></div><h3><i>1</i>算势参数</h3><p>脚本算出来，不凭记忆写</p></div>
<div><div class="art mono dark"><p>&amp;FRESCO hcm=0.025</p><p>&nbsp;rmatch=60 jtmax=60</p><p>&nbsp;elab=30.3 /</p></div><h3><i>2</i>跑 FRESCO</h3><p>改步长、半径、分波数，查收敛</p></div>
<div><div class="art mono"><p>15.2°<s></s>0.870 ± 0.018</p><p>17.7°<s></s>0.884 ± 0.019</p><p>20.2°<s></s>0.859 ± 0.021</p></div><h3><i>3</i>取实验数据</h3><p>van Oers 1974，查能量和单位</p></div>
<div><div class="art fig"><img src="./figures/p208pb-agent.svg" alt="" /></div><h3><i>4</i>画图，写报告</h3><p>用了哪组数据，做了哪些检查</p></div>
</div>

<!--
Central message: 一句物理问题，交给装了 FUSION 的 agent，从空文件夹开始。
讲述：这是一句很普通的话，做核反应的人都会这样问。文件夹是空的，没有输入，也没有数据。句子里标了四处，它就做四件事：用脚本算 KD02 的参数；在核对过的输入上改，跑 FRESCO，查收敛；去 EXFOR 找数据；最后画图、写报告。下面四格都是这次用到的真东西。今天时间短，不现场跑，直接看它交回来的。
来源：2026 年 10 月的两次预演，记录在 ../fusion-ml2026-1030/demo/fusion-live/runs/。
第一格：KD02 在 30.3 MeV 的参数，W_d 是表面吸收，体吸收没列，深度单位 MeV，长度单位 fm。第三格：EXFOR O0287014 的前三个点，质心系角度和对卢瑟福之比。
Timing target: 5:40–6:40。
Transition: 不到四分钟以后，它交回来这张图。
-->

---
class: pic s8
---

# 它交回来的
<div class="subtitle">从一句话到这张图，3 分 43 秒</div>

<div class="hero-fig"><img src="./figures/p208pb-agent.svg" alt="p + 208Pb 弹性散射角分布，KD02 与 EXFOR 数据" /><span>它自己画的，原图</span></div>
<div class="s8-side">
<h3>它报告的</h3>
<p>没有 30.0 MeV 的数据，用了 <b>30.3 MeV</b> 的，两个能量都算。</p>
<p>用原文<b>表格</b>里的数据，从图上扫描的那组只拿来交叉检查。</p>
<h3 class="q">我要问的</h3>
<div class="ratio"><span>计算 ÷ 实验</span><img src="./figures/p208pb-ratio.svg" alt="计算与实验之比随角度变化" /></div>
<p class="ask8">60° 以后一路偏高，势的问题，<br>还是数据的问题？<b class="red">这要我来判断。</b></p>
</div>

<!--
Central message: 它交回图，也说明了为什么选这组数据；符合得好不好，要用物理判断。
讲述：看三处。第一，EXFOR 里没有正好 30 MeV 的数据，测量在 30.3 MeV，它两个能量都算了。第二，它区分了文章里的表格数据和从图上扫描的数据，后者只拿来交叉检查。第三看物理：KD02 是整体势，前角符合得不错。左图是对数坐标，看着都还行，换成右边的比值就清楚了：60 度以后一路偏高，60 到 120 度高两三成，再往后高得更多。程序跑对了，和这个势适不适合铅的后角，是两个问题。第二个问题它不能替我回答。还要说一句，同一句话再跑一次，选的数据和做的检查不完全一样，所以规矩要写下来。
图：左边是它自己画的原图。右下的比值图是我用同一组数据和同一条曲线（30.3 MeV）画的：15°–60° 是 0.99 到 1.14，60°–120° 是 1.16 到 1.33，120° 以后是 1.27 到 1.75，160° 附近最差的一点 2.5。误差棒只含实验误差。
如果问重复性：同一句话再跑一次用了 11 分钟，另外多用了一组实验数据。
Timing target: 6:40–8:20。
Transition: 规矩写在哪？写在技能里。
-->

---
class: pic s9
---

# 规矩写在技能里
<div class="subtitle">技能是一个文本文件加几个脚本，agent 用程序之前先读它</div>

<div class="rule-l">
<h3><i>1</i>从核对过的输入<em>改</em>起，不凭记忆<em>写</em></h3>
<div class="deck">
<p>&amp;FRESCO hcm=0.025 rmatch=60</p>
<p>&nbsp;jtmin=0.0 jtmax=<del>80</del><ins>60</ins> absend=-1</p>
<p>&nbsp;elab=<del>50.0</del><ins>30.3</ins> /</p>
<p>&amp;PARTITION namep=<del>'n'</del><ins>'p'</ins> zp=<del>0</del><ins>1</ins></p>
<p>&nbsp;namet=<del>'90Zr'</del><ins>'208Pb'</ins> zt=<del>40</del><ins>82</ins> nex=1 /</p>
<p>&amp;POT kp=1 type=1 p1=<del>35.27</del><ins>51.05</ins> …</p>
<p>&amp;POT kp=1 type=2 p4=<del>3.79</del><ins>9.22</ins> …</p>
<p>&amp;POT kp=1 type=3 p1=<del>4.89</del><ins>5.67</ins> …</p>
</div>
</div>
<div class="rule-r">
<h3><i>2</i>先复现已知结果，再算新的</h3>
<div class="match">
<div><span>官方算例的参考值</span><b>1575.17<small>481</small></b></div>
<div><span>这台电脑算出来</span><b>1575.17<small>495</small></b></div>
<p>p + <sup>78</sup>Ni，49.35 MeV，反应截面（mb）</p>
</div>
<h3 class="you">剩下的由你判断</h3>
<p class="big">复现了，只说明程序跑对了。<br>光学势合不合适，它不保证。</p>
</div>

<!--
Central message: 两条规矩：从核对过的输入改起，先复现已知结果。它们只保证程序用对了。
讲述：技能就是一个文本文件加几个脚本，agent 用程序之前先读它。里面主要是两条规矩。第一，从核对过的输入改起，不能凭记忆从零写。左边就是这次的改动，黄的是改过的地方。第二，先复现一个已知结果，达到指定精度，再算新的。右边是 FRESCO 自带的一个算例，前六位数字一样。但是复现了已知结果，只说明程序装对了、跑对了。研究什么，模型合不合适，结果怎么解释，还是要自己判断。
图：左边是技能里带的 n + 90Zr、50 MeV 的输入改成 p + 208Pb、30.3 MeV，只列了主要几行。右边的算例是 p + 78Ni 弹性散射，49.35 MeV 的反应截面，2026-12-24 在本机重跑过。
Timing target: 8:20–9:40。
Transition: 验收认真做，有时候会查出意外的东西。
-->

---
clicks: 1
class: pic s10
---

# 两个程序对不上，查出了公开代码的 bug
<div class="subtitle">同一个 0<sup>+</sup> → 0<sup>+</sup> 的 (p,n) 反应，同一组输入，2026 年 9 月，暂不公开程序名</div>

<div class="pn">
<img src="./figures/pn-gap.svg" :class="{ off: $clicks > 0 }" alt="两个程序算出的角分布对不上" />
<img src="./figures/pn-ok.svg" :class="{ off: $clicks < 1 }" alt="补上漏掉的一项以后两条曲线重合" />
<span class="lab la">{{ $clicks > 0 ? 'FRESCO 和补好的程序' : 'FRESCO' }}</span>
<span class="lab lb" :class="{ off: $clicks > 0 }">某公开程序</span>
<span class="lab ld" :class="{ off: $clicks < 1 }">补上自旋翻转项，两条线重合</span>
<span class="ylab">微分截面（对数坐标）</span>
</div>
<div class="s10-side">
<div><h3>哪里对不上？</h3><p>两个程序在 0° 和 180° 一致，中间差得远。</p></div>
<div v-click="1"><h3>逐项查，找到原因</h3><p>那个程序漏了自旋翻转项。0<sup>+</sup> → 0<sup>+</sup> 时，它在 0° 和 180° 为零。</p><p>程序作者独立确认，修好了。</p></div>
</div>
<div class="s10-last">跑、比、找差别，AI 做得快。<em>比什么、信哪个，靠物理判断。</em></div>

<!--
Central message: 用 agent 对照两个程序，能很快找到差别；原因是什么，要用物理知识判断。
讲述：验收还有一个办法，换一个程序再算。今年 9 月，同一个 (p,n) 反应、同一组输入，一个公开的散射程序和 FRESCO 对不上。我没有调参数去凑，一项一项查，发现那个程序漏了自旋翻转项。［点］补上以后两条线重合。回头看图，线索就在那里：这是 0+ 到 0+ 的跃迁，角动量守恒让自旋翻转在 0 度和 180 度正好是零，所以这两处两边一样，中间差得远。联系作者，作者独立确认，修好了。跑两个程序、比较、定位，agent 做得很快；比什么、信哪个，要靠物理判断。
如果问是哪个程序：先不说，作者那边的工作还没发表。
如果问 Gamow-Teller：那种跃迁 0 度的自旋翻转不为零，这里说的只是 0+ 到 0+，到同位旋相似态。
图：都是真实计算。第 1 次点击后，红线补上自旋翻转项。纵轴是对数坐标，没标数值。
Timing target: 9:40–11:00。
Transition: 最后回到开头那个岗位。
-->

---
class: pic s11
---

<CoverWave v-if="$slidev.nav.currentPage > 9 || $slidev.nav.isPrintMode" :cy="196" :scale="9.6" />

# 我当自己的 FDE，交付了什么

<div class="deliv">
<div><i>看懂</i><div><b>三份知识库</b><p>读过的文献、六万多篇核理论论文、我自己的研究记录</p></div></div>
<div><i>接上</i><div><b>FUSION 插件</b><p>32 个技能，24 个各驱动一个程序，插件代码公开</p></div></div>
<div><i>验收</i><div><b>一套核对的办法</b><p>先复现已知结果，再和实验、和别的程序比</p></div></div>
</div>
<div class="made"><strong>22</strong> 篇核物理论文，<strong>1</strong> 篇 FUSION 论文，<strong>1</strong> 份幻灯片，就是这份</div>
<div class="final">AI 工具是通用的。<br>接进核物理、拿什么来验收，<br>只能我们自己做。</div>
<div class="end-panel"></div>
<div class="qr"><img src="/qr.svg" alt="vibeinscience.com 二维码" /><b>vibeinscience.com</b><span>arXiv:2609.04742</span></div>

<!--
Central message: 我给自己的课题当了一年 FDE，交付的是知识库、一个公开的插件和一套验收办法。
讲述：FDE 做三件事：看懂、接上、验收。看懂，是三份知识库：我读过的文献，arXiv 上的核理论论文，还有我自己的研究记录，它一开工就知道这一行走到了哪。接上，是 FUSION，谁的 agent 都能装。验收，是一套核对的办法：先复现已知结果，再和实验、和别的程序比，对不上就查到底。工具是通用的，但是接进核物理、拿什么来验收，这部分只能我们自己做。谢谢大家。［这一页留着，提问。二维码是 vibeinscience.com。］
来源：第 4 页论文列表（16 + 2 + 4 = 22，不含 FUSION 那篇）；第 6 页 FUSION 数字。
Timing target: 11:00–12:00，之后提问 3 分钟。
-->
