# Doing Nuclear Physics with AI Agents: Lessons from FUSION

上海粒子物理与核物理研讨会，2026-12-26，15 分钟（讲 12 分钟，留 3 分钟提问）。11 页，kami 风格，从 `../fusion-ml2026-1030`（90 分钟课）删减而来，讲稿在 `slides.md` 的注释里。

```bash
D=~/.cache/talk-build/fusion-ml2026   # node_modules 放在同步目录之外，和 fusion-ml2026-1030 共用
ln -sfn $D/node_modules node_modules
npm run dev        # http://localhost:3041 ，演讲者视图 /presenter/
npm run export     # backup.pdf，每次点击一页，不进 git
```

`public/desk.html`、`public/fde.html` 是第 3、2 页的动画，源文件在 `../fusion-ml2026-1030/figures/desk/`。
上一版（WebGL 电影版）整个保存在 `archive/film-20261224/`。
