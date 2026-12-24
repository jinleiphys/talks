# Doing Nuclear Physics with AI Agents: Lessons from FUSION

上海粒子物理与核物理研讨会，2026-12-26，15 分钟（讲 12 分钟，留 3 分钟提问）。11 页，kami 风格，从 `../fusion-ml2026-1030`（90 分钟课）删减而来，讲稿在 `slides.md` 的注释里。

```bash
D=~/.cache/talk-build/fusion-ml2026   # node_modules 放在同步目录之外，和 fusion-ml2026-1030 共用
ln -sfn $D/node_modules node_modules
npm run dev        # http://localhost:3041 ，演讲者视图 /presenter/
npm run export     # backup.pdf，每次点击一页，不进 git
python tools/make_assets.py    # 从真实数据重做图：校样、文献地图、散射波、比值图、(p,n) 曲线
node tools/stills.mjs          # 导出 PDF 用的两张动画静态图，改了动画要重做
node tools/shots.mjs <目录>     # 逐页截图，并检查文字出界
```

`public/desk.html`、`public/fde.html` 是第 3、2 页的动画，源文件在 `../fusion-ml2026-1030/figures/desk/`。这里的两个文件另外改过：`ls` 放大标签，`crop` 裁掉空白，不要直接覆盖。
第 10 页的 (p,n) 曲线不标核素和能量，数据 `tools/pn.txt` 不进 git。
上一版（WebGL 电影版）整个保存在 `archive/film-20261224/`。
