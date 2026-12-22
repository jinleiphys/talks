---
theme: none
title: 'Doing Nuclear Physics with AI Agents: Lessons from FUSION'
titleTemplate: '%s · Jin Lei'
info: '上海粒子物理与核物理研讨会，2026-12-26，15 分钟。英文画面，中文讲。'
author: 'Jin Lei'
lang: en
colorSchema: dark
canvasWidth: 1280
aspectRatio: 16/9
background: none
transition: fade
duration: 15min
timer: countdown
fonts:
  provider: none
  sans: 'Jost'
drawings:
  persist: false
class: scene
shot: title
---

<h1 class="slate">Doing Nuclear Physics with AI Agents</h1>

<div class="at" style="left:96px; top:176px">
<p class="title">Doing Nuclear Physics<br>with AI Agents<small>Lessons from FUSION, an open toolkit for AI agents</small></p>
</div>
<div class="at byline"><span>Jin Lei, Tongji University</span><span>Shanghai, 26 December 2026</span></div>

<!--
中心信息：AI 算得很快，但是怎么知道它算对了？今天讲这一件事。

画面：远处是一个星系，近处是一个原子核，中间的水面是算出来的散射波。最大的和最小的，靠计算连在一起。

讲：各位老师下午好，我是同济大学的金磊。今天讲用 AI 智能体做核物理。重点只有一个问题：它算出来的东西，怎么知道是对的。

时间：0:00 到 0:20。
转场：先说为什么要用 AI 来做。
-->

---
class: scene
shot: fde
clicks: 1
subs:
  - 'The AI industry has a new job, the forward deployed engineer.<br>It sends you to the user, to make AI work on the real problem.'
  - 'Nobody sends one to a physics group. But we already know our own field,<br>so each of us can do this job for our own research.'
---

<h1 class="slate">Forward deployed engineer</h1>

<div class="at" style="left:96px; right:96px; top:138px">
<p class="title" style="font-size:58px">Forward deployed engineer</p>
<div class="fde">
<div><b>See</b><span>how the user works,<br>with which data and codes</span></div>
<div><b>Connect</b><span>the AI to those files<br>and programs</span></div>
<div><b>Verify</b><span>against known results,<br>before believing “done”</span></div>
</div>
</div>

<!--
中心信息：AI 有用没用，关键在有没有人把它接到真实的工作上。做研究的人可以自己当这个人。

画面：三个词就是这个岗位做的三件事。按一下，换成我们自己。

讲：为什么要用 AI 做核物理？先说一个岗位。这两年 AI 公司抢着招一种人，叫 FDE，前线部署工程师。公司把你派到用户那里，做三件事：先看懂人家怎么干活，数据在哪，用什么程序；再把 AI 接上去，让它能读这些文件、跑这些程序；最后和用户说好什么叫做对，拿已知结果去验收。[按一下] 没有公司会派一个 FDE 到我们课题组来。但是 FDE 最难的是学会别人的行当，我们自己的行当自己最懂。所以我这一年，就是给自己的课题当 FDE。

如果问：这个岗位最早是 Palantir 设的，现在 OpenAI、Anthropic 都在招。

时间：0:20 到 1:00。
转场：做了一年，结果怎么样？
-->

---
class: scene
shot: papers
clicks: 1
subs:
  - 'Our 2026, working with agents: 16 papers published, 2 accepted, 4 under review.'
  - 'Agents took part in the literature search, the codes, the runs and the proofs.<br>So how do I know the results are right?'
---

<h1 class="slate">Papers in 2026</h1>

<div class="at" style="left:96px; right:96px; top:108px">
<div class="count3"><b>16</b> published <b>2</b> accepted <b>4</b> under review</div>
<div class="papers">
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
</div>
<div class="file" style="margin:12px 0 0">* led by collaborators</div>
</div>

<!--
中心信息：这不是试着玩，今年组里的文章都是这样做出来的，所以这个问题躲不开。

画面：18 篇已发表和已接收的文章，卷号页码加一个关键词。带星号的两篇是合作者主导的。

讲：这是今年的产出。到这个星期，正式发表 16 篇，接收 2 篇，还有 4 篇在审，大部分是 PRC，也有 PLB 和 CPC。带星号的两篇是合作者主导的，其余是我和学生的。[按一下] 查文献、写程序、跑计算、核对校样，都有智能体参与。文章多不说明 AI 就可靠。恰恰是因为用得多，我天天要面对一个问题：它算出来的，我凭什么信？

数字来源：个人档案，2026-12-22 清点，只算期刊文章。FUSION 那篇只放 arXiv，不计入。

时间：1:00 到 1:30。
转场：先说清楚，我们算的到底是什么。
-->

---
class: scene
shot: why
clicks: 1
subs:
  - 'Stars shine by nuclear reactions.'
  - 'Every reaction happens between nuclei, and a nucleus is this small.<br>Some reactions we can measure. The others we have to calculate.'
---

<h1 class="slate">Why we calculate</h1>

<div class="at" style="left:96px; top:158px"><Zoom :go="$clicks >= 1" /></div>

<!--
中心信息：核物理要回答的问题很大，发生的地方很小，能测的只有一部分，所以要算。

画面：先是一个星系，尺度 10 的 21 次方米。按一下，镜头冲进星系，穿过一颗恒星，停在一个铅核前面，左边的尺度一路降到 10 的负 14 次方米。

讲：核物理算的是什么？先看最大的。天上的星星为什么会发光？靠核反应。[按一下] 每一个核反应都发生在原子核之间，从星系到原子核，差三十五个数量级。这些反应有一部分可以在加速器上测，还有很多测不了，截面太小，或者那个核寿命太短，做不成靶。测不了的，只能算。

说明：星系和飞行过程是示意。星系取银河系的大小，约 10 的 21 次方米，铅 208 的直径约 14 飞米。

时间：1:30 到 2:10。
转场：怎么算？这就是计算物理。
-->

---
class: scene
shot: trad
clicks: 3
subs:
  - 'We have the equation. For a realistic nuclear potential<br>we need a computer to solve it.'
  - 'A computer only handles numbers, so we cut space into small steps.'
  - 'Then it solves the equation step by step, from the centre outwards.'
  - 'It was slow. But whoever typed the numbers<br>knew where each one came from.'
---

<h1 class="slate">Computational physics, by hand</h1>

<div class="at" style="left:96px; top:128px; width:640px">
<div class="eq">[ −<i>ħ</i><sup>2</sup>∇<sup>2</sup>/2<i>μ</i> + <i>U</i>(<i>r</i>) ] <i>ψ</i> = <i>E</i> <i>ψ</i></div>
<div v-click="3" class="steps">
<b>1</b><span>Choose the potential</span>
<b>2</b><span>Learn the code</span>
<b>3</b><span>Type the input file</span>
<b>4</b><span>Run it</span>
<b>5</b><span>Compare with experiment</span>
</div>
</div>

<!--
中心信息：传统的计算慢，但是每个数是谁填的、为什么这么填，心里有数。

画面：一个铅核，水面是平的，还没有解。按一下，水面变成网格，这就是计算机看到的空间。再按一下，从中心往外一圈一圈地解，正在算的那一圈闪着 0 和 1，算过的地方出现波。第三下，网格退掉，剩下波函数，左边列出我们都走过的五步。

讲：方程大家都会写，薛定谔方程。可是势换成真实的核势，手算解不出来，要靠计算机。[按一下] 计算机只认识数，不认识连续的空间，所以先把空间切成一小格一小格。[按一下] 然后从中心开始，一步一步往外解。[等波铺开] 这就是质子打在铅核上的散射波。[按一下] 这一套就是计算物理，我们做了几十年：挑一个势，学一个程序，手敲输入文件，跑，跟实验比。学生光是学会一个程序，往往就要很长时间。它慢，但是有一个好处：输入文件里每一个数都是人敲进去的，从哪篇文章抄的，为什么取这个值，问得出来。检查这一步，其实藏在人身上。

说明：波是真算出来的，30.3 MeV 质子打铅 208。动画是示意：程序实际上对每个分波从中心往外积分径向方程，最后加起来。

时间：2:10 到 3:20。
转场：有了 AI 以后，变成什么样？
-->

---
class: scene
shot: ask
clicks: 1
subs:
  - 'Now one sentence is enough. An agent is a language model<br>that can write files, run programs and look at the results.'
  - 'It writes the input, runs the code and hands me the result in a few minutes.<br>This time nobody typed a number.'
---

<h1 class="slate">One sentence</h1>

<div class="at" style="left:96px; right:96px; top:150px; font-size:38px; line-height:1.36; font-weight:400; text-shadow:0 1px 20px var(--sh)" :style="{ opacity: $clicks >= 1 ? 0 : 1, transition: 'opacity .6s ease' }">
<div class="file" style="font-size:23px; color:var(--mid); margin-bottom:10px">the request, shortened</div>
<Typed :done="$clicks > 0" text="Compute the elastic scattering of protons on lead-208 at 30.3 MeV with the KD02 optical potential, using FRESCO. Submit the input file and the reaction cross section." />
</div>

<!--
中心信息：现在一句话就能算，中间的每一步人都没有看见。

画面：字打完以后按一下，刚才那一套自己走完：原子核、网格、一圈一圈解出来的波。

讲：现在只要一句话。[等字打完] 用 KD02 光学势，算 30.3 MeV 质子打铅 208。KD02 是一个常用的核子和原子核之间的势，FRESCO 是我们这行的标准反应程序。智能体就是一个会写文件、会跑程序、会看结果的语言模型。[按一下] 刚才那五步，它自己全走完了，几分钟。很漂亮。但是请注意，这一次没有人敲过任何一个数。

时间：3:20 到 4:00。
转场：那么问题来了：再问一次，还是这个结果吗？
-->

---
class: scene
shot: draw
clicks: 1
subs:
  - 'So I ask again, and again. The same question eight times,<br>to an agent that has the official manual of the code.'
  - 'The first result of each one, as a reaction cross section.<br>Every calculation finished without an error.'
---

<h1 class="slate">Drawing cards</h1>

<div class="at" style="left:0; right:0; top:128px; height:410px"><Draws arm="bare" :open="$clicks >= 1" :judge="false" /></div>

<!--
中心信息：同一个问题问几次，会得到不同的数，每一个看起来都像答案。

画面：八张牌，背面是问号。按一下，依次翻开，每张是一次请求第一个算完的结果：角分布和反应截面，单位毫靶。先不说哪张错。

讲：很多时候，我们用 AI 做计算其实是在抽卡。问一遍，看着不像，再问一遍。我真的抽了一次：同一个问题问八遍，给它 FRESCO 的官方手册、官方算例和 KD02 的公式。[按一下，等牌翻完] 这是每一次第一个算完的数。1781 有好几张，也有 2438，还有一张 1293。每一次程序都正常结束，没有一次报错。如果你在"跑通了"的那一刻就收下，拿到的就是这样一张牌。

如果问：模型是 DeepSeek V4 Pro，2026 年 12 月 22 日跑的，每次最多 40 步。它自己标明是测试的计算不算在内。牌上的 2438 和下一页的 2439 差在质子质量取 1 还是 1.0073。脚本、判断标准和每一步的记录都在 experiment 目录里。

时间：4:00 到 5:00。
转场：从里面拿两张出来，大家帮我看看。
-->

---
class: scene
shot: vote
clicks: 2
subs:
  - 'Two of these results. Both finished, and neither gave a warning.<br><b>One is wrong. A or B?</b>'
  - 'Measured in 1974. Look between 25° and 60°.'
  - '<em>A is wrong.</em> Its total reaction cross section is also 37% too large,<br>and nothing in the output says so.'
---

<h1 class="slate">Which one is right?</h1>

<!--
中心信息：错的结果看起来和对的一样好，光看是看不出来的。

画面：虚线是 A，实线是 B。停下来让大家举手。按一下，1974 年的实验点落下来。再按一下，A 变红。

讲：拿两个结果出来看。横轴是散射角，纵轴是截面和卢瑟福截面的比。两次都正常结束，没有警告，步长、半径、分波数我都加密过，两条都收敛。但是有一条是错的。觉得 A 对的请举手？觉得 B 对的？[等五秒] [按一下] 这是 1974 年 van Oers 他们测的。看 25 度到 60 度，A 的峰正好落在谷上。但是看 95 度附近，A 也压在数据上，要是只有后面这几个点，谁也看不出来。[按一下] A 是错的，反应截面大了 37%，1781 毫靶算成 2439 毫靶，输出里没有任何提示。这里我们运气好，有实验数据。真正要做的新计算，往往没有。

如果问：两条线是我为这个报告专门跑的，输入只差一个数。实验误差约 2%，比点还小。

时间：5:00 到 6:20。举手环节不要省。
转场：A 到底错在哪儿？
-->

---
class: scene
shot: cause
clicks: 1
subs:
  - 'One number in the input of A is wrong, and the potential reaches <em>8.56 fm instead of 7.32</em>.<br>The nucleus has not changed.'
  - ''
---

<h1 class="slate">One number</h1>

<div v-click="1" class="at lesson"><p>“It finished” does not mean<br>“it is right.”</p></div>

<!--
中心信息：输入文件里错一个数，结果就差 37%，程序一声不吭。

画面：白壳是正确的半径，红壳是 A 用的半径，两个壳中间的原子核是同一个。按一下，出一句话。

讲：A 错在哪儿？输入文件里有一个数填错了，它管半径怎么算。KD02 这篇文章定义半径，只用靶核的质量数。FRESCO 的习惯是把弹核也加进去，要专门写一个 ap 等于 0 才能去掉。A 写的是 ap 等于 1，势的半径就从 7.32 变成 8.56 飞米。原子核没有变，是我们算错了。[按一下] 所以，跑完了，不等于算对了。

如果问：FRESCO 自带的弹性散射算例写的就是 ap 等于 1，在那里是对的，因为那个势就是那样定义的。照着抄到 KD02 上就错了。两份输入文件都在 physics 目录里。

时间：6:20 到 6:50。
转场：怎么办？不能指望每次都正好有实验数据来救我们。
-->

---
class: scene
shot: fusion
clicks: 2
subs:
  - 'FUSION does not make the model smarter. It writes the trap down once,<br>in a text file the agent must read before it uses the code. We call it a skill.'
  - 'And it makes the agent show its evidence,<br>so that the result can be checked.'
  - 'FUSION is a plug-in for Claude Code or Codex.<br>For every code it covers, there is a known answer to reproduce.'
---

<h1 class="slate">A result you can check</h1>

<div class="at" style="left:96px; top:170px; width:610px" :style="{ opacity: $clicks === 0 ? 1 : 0, transition: 'opacity .6s ease' }">
<div class="file">from the FRESCO skill in FUSION, shortened</div>
<div class="mono" style="font-size:23px; line-height:1.5">
<p style="margin:0 0 16px">Start from a verified example. Do not <span style="white-space:nowrap">hand-write</span> an input deck from memory.</p>
<p style="margin:0 0 16px">The radius convention: the fix is <mark>ap=0</mark>. Get it wrong and every radius is too large.</p>
<p style="margin:0">Never report a FRESCO number<br>you have not verified.</p>
</div>
</div>
<div class="at" style="left:96px; top:160px; width:660px" :style="{ opacity: $clicks === 1 ? 1 : 0, transition: 'opacity .6s ease' }">
<div class="steps" style="row-gap:26px; font-size:36px">
<b>1</b><span>Start from an input that works<small>copy a verified file, change only the physics</small></span>
<b>2</b><span>Reproduce a known answer<small>before computing anything new</small></span>
<b>3</b><span>Compare with something independent<small>finer steps, a second code, or measured data</small></span>
</div>
</div>
<div v-click="2" class="at" style="left:96px; top:134px">
<p class="title" style="font-size:76px">FUSION<small style="font-size:23px; margin-top:4px">Framework for Unified Scientific Intelligence in Open Nuclear physics</small></p>
<div class="nums" style="margin-top:22px; justify-content:start">
<b>32</b><span>skills, written as plain text</span>
<b>24</b><span>nuclear-physics codes covered</span>
<b>63,057</b><span>papers, searchable offline</span>
</div>
<div style="font-size:23px; margin-top:22px; color:var(--mid)">vibeinscience.com, open source</div>
</div>

<!--
中心信息：FUSION 不让模型变聪明，它让结果变得可以检验。

画面：红壳消失，半径回到 7.32。左边先是 FRESCO 技能文件的原文节选，按一下是三道检查，再按一下是 FUSION 的规模。

讲：FUSION 的办法很朴素。第一，把坑写下来。这几句是 FRESCO 那份文件里的话：从验证过的例子改，不要凭记忆写；ap 等于 0；没验证过的数不要报。智能体每次开工先读它，我们管这个文件叫技能。[按一下] 第二，要它拿出证据。三道检查：从一份能跑通的输入开始；先把一个已知答案重复出来，再算新的；最后跟一个独立的东西比，步长减半，换一个程序，或者跟实验比。这三样都是可以检查的，我不用相信它，我看证据。[按一下] FUSION 是一个插件，装到你已经在用的智能体里。现在 32 个技能，管 24 个核物理程序，从 FRESCO、TALYS 到重离子的 SMASH，还有六万多篇文献。

如果问：技能文件也会错，所以每份发布之前让另一家的 AI 反复拆台。SMASH 那份查了五轮，找出 30 个问题，其中 8 个是上一轮修改带进来的，改完再查才发布。全称 Framework for Unified Scientific Intelligence in Open Nuclear physics，arXiv:2609.04742，数字截至 2026 年 12 月 10 日。

时间：6:50 到 8:10。
转场：计算要能检验，文献也一样。
-->

---
class: scene
shot: sky
clicks: 2
subs:
  - 'References have to be checkable too. This is the library in FUSION:<br>every point is one of 63,057 arXiv nuclear-theory papers.'
  - 'I invented a reference under my own name<br>and asked a web chatbot, with search switched off, to check it.'
  - 'Our real 2017 paper is in the library,<br>so the agent can look instead of guessing.'
---

<h1 class="slate">A library to look things up</h1>

<div v-click="[1,2]" class="at" style="left:96px; right:96px; top:178px; text-align:left">
<div style="font-size:23px; color:var(--mid)">my invented reference</div>
<div style="font-size:36px; margin:4px 0 34px">Lei and Moro, <i>Phys. Rev. C</i> <span class="bad"><b>96</b>, 064607</span> (2017)</div>
<div style="font-size:23px; color:var(--mid)">the chatbot, from memory</div>
<div class="bad" style="font-size:36px; margin:4px 0 34px">“Volume, page number and year are correct.”</div>
<div style="font-size:23px; color:var(--mid)">what is really on that page</div>
<div style="font-size:36px; margin-top:4px">M. Mirea, a paper on alpha decay</div>
</div>

<!--
中心信息：不让它凭记忆回答，让它去查。

画面：每个点是一篇 arXiv 核理论论文，互相引用的靠在一起，越老的越远，亮的是引用多的。按第一下，出假文献。按第二下，镜头飞进星空，停在真的那一篇，线连到引用它的和它引用的论文。

讲：这是 FUSION 带的文献库。每个点是一篇论文，1992 年以来 arXiv 上的核理论，六万三千零五十七篇。位置是按引用关系排出来的，做重离子的在一边，做结构的在另一边，越老的论文离我们越远。[停两秒，让大家找自己的方向] 为什么要带着它？[按一下] 我编了一条假文献，作者是我自己和 Moro，期刊、年份都像真的，卷号和页码是编的。拿去问一个网页聊天机器人，关掉搜索。它说：卷号、页码、年份本身是对的。实际上那个位置登的是 Mirea 一篇 α 衰变的文章。[按一下] 真的那篇在这儿：95 卷 044605。后来有 25 篇论文引用它，它自己引用了库里的 6 篇。智能体可以打开这一页，一个字段一个字段地比。

如果问：聊天机器人是 DeepSeek 网页版，2026 年 10 月 28 日，关联网。打开联网以后它抓到了这条。库里只有元数据、摘要和机器写的摘要页，没有全文。

时间：8:10 到 9:10。
转场：现在把刚才那道题，装上 FUSION，再抽二十次。
-->

---
class: scene
shot: again
clicks: 1
subs:
  - 'Back to the eight cards. <em>Three first results were wrong.</em><br>With more tries, those agents found the right value too.'
  - 'The same question with the FRESCO skill of FUSION, eighteen times.<br>The first result was right every time, and 17 of the 18 agents then tested it.'
---

<h1 class="slate">The same question with FUSION</h1>

<div class="at" style="left:0; right:0; top:128px; height:410px" :style="{ opacity: $clicks >= 1 ? 0 : 1, transition: 'opacity .5s ease' }"><Draws arm="bare" :open="true" :judge="true" /></div>
<div class="at" style="left:0; right:0; top:128px; height:410px" :style="{ opacity: $clicks >= 1 ? 1 : 0, transition: 'opacity .5s ease' }"><Draws arm="fusion" :open="$clicks >= 1" :judge="$clicks >= 1" /></div>

<!--
中心信息：不装 FUSION，对的数混在错的数里。装了以后，第一次就对，后面的计算用来检查它。

画面：先是刚才那八张牌，标红的是错的。按一下，换成装了 FUSION 的十八张。

讲：回到那八张牌。现在知道了，三张是错的。两张 2438 就是刚才那个半径的坑，1293 那张是把表面吸收填到了实部的位置。公平地说，给它时间，八次后来都自己算到了对的数。但是它是一遍一遍试出来的，40 步之内只有两次交了卷。[按一下] 同一个模型，同一句话，装上 FRESCO 这个技能，跑了十八次。十八次第一次算出来就是对的，全部交了卷。更要紧的是算完以后：十八次里有十七次，它自己又改步长、改半径、改分波数，回头去检查这个数。所以我拿到的不只是一个数，还有它为什么可信。

如果问：对和错的标准是反应截面和 1781.1 毫靶相差不到 1%，开跑之前就定好。1780 和 1781 的差别来自质子质量取 1 还是 1.0073。两边的手册、算例和公式都一样，差别是 FRESCO 技能的文件和它自带的光学势脚本。两边原来都计划跑二十次，到了费用上限就停了，不装的跑完八次，装的跑完十八次，没跑完的不算。最早还试过一版不给手册的，对不装的那边不公平，没有采用。这是一道题、一个模型的结果，不能推广成一般的成功率。

时间：9:10 到 9:50。
转场：那是不是就完全可以放心了？
-->

---
class: scene
shot: mine
clicks: 1
subs:
  - 'Back to B. The input is right and a second code agrees.<br><em>Beyond 60°, B is still above the data, typically by 30%, at worst by a factor of 2.5.</em>'
  - ''
---

<h1 class="slate">What the checks cannot tell</h1>

<div v-click="1" class="at lesson"><p>A benchmark tests the code.<br>The physics is still yours to judge.</p></div>

<!--
中心信息：几乎可以检验。剩下的那一点，是物理，要自己判断。

画面：回到对的那条线 B。红色的短线是 60 度以后计算和实验的差。

讲：为什么我说是几乎可以检验？回到 B。输入是对的，收敛了，和另一个程序也对上了。但是请看 60 度以后，它还是比实验高，中间值是 30%。是这个势不适合铅？是数据的归一有问题？还是漏掉了什么物理？[停一下] 没有哪个标准算例能回答，AI 也不能替我回答。[按一下] 标准算例告诉你程序用对了。物理对不对，还是我们自己的问题。

如果问：60 度以后计算与实验之比的中间值 1.30，谷底最大到 2.5。KD02 是整体势，参数是对很多核一起拟合的，单个核上有这样的偏差不奇怪。

时间：9:50 到 10:50。
转场：最后一句话。
-->

---
class: scene
shot: end
subs:
  - ''
---

<h1 class="slate">Keep the question</h1>

<div class="at" style="left:96px; top:146px"><p class="title" style="font-size:88px"><small style="font-size:40px; margin:0 0 18px">Let the agent run the calculation.</small>Keep the question,<br>and the verdict.</p></div>

<!--
中心信息：计算可以交出去，提问和判断留在自己手里。

讲：所以我现在的分工是：计算交给它，问什么问题、信不信这个结果，留给我自己。谢谢大家。

时间：10:50 到 11:10。[按一下进片尾，提问的时候一直放着]
-->

---
class: scene
shot: credits
subs:
  - 'Thank you. Let the agent run the calculation. Keep the question, and the verdict.'
---

<h1 class="slate">Credits</h1>

<div class="at roll"><div><dl>
<dt>The water</dt><dd>p + <sup>208</sup>Pb, 30.3 MeV, solved partial wave by partial wave</dd>
<dt>The potential</dt><dd>A. J. Koning and J. P. Delaroche, <i>Nucl. Phys. A</i> <b>713</b>, 231 (2003)</dd>
<dt>The reaction code</dt><dd>FRESCO, I. J. Thompson, <i>Comput. Phys. Rep.</i> <b>7</b>, 167 (1988)</dd>
<dt>The measurement</dt><dd>W. T. H. van Oers <i>et al.</i>, <i>Phys. Rev. C</i> <b>10</b>, 307 (1974)<br>EXFOR O0287</dd>
<dt>The library</dt><dd>63,057 arXiv nuclear-theory papers and the 862,968 citations between them</dd>
<dt>FUSION</dt><dd>J. Lei, arXiv:2609.04742</dd>
<dt>Pictures and code of this film</dt><dd>Claude Opus 5.6 in Claude Code, directed by Jin Lei</dd>
</dl></div></div>
<div class="at" style="right:96px; top:180px; text-align:center">
<div class="qr"><img src="/film/qr.svg" alt="QR code: vibeinscience.com" /></div>
<div style="font-size:24px; margin-top:12px">vibeinscience.com</div>
</div>

<!--
提问时停在这一页，片尾字幕自己滚，滚完停住。

可能的问题：
1. 用哪个模型？DeepSeek、Qwen、GLM、Claude、GPT 都能接，多步任务上差距明显。
2. 会不会取代学生？跑计算这一步会变快，但是最后那一步判断还是人来做。
3. 数据安全？文件内容会发给模型服务商，未发表的数据和审稿的稿件不要发。
4. 我的程序能不能加进去？需要源代码公开、能在本地编译、有一个已知答案，欢迎提 issue。
-->
