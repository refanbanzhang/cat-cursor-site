# CatCursor 介绍页

CatCursor 的产品介绍页，发布在 GitHub Pages：

**https://refanbanzhang.github.io/cat-cursor-site/**

本目录是页面源码（随主仓库 `refanbanzhang/cat-cursor` 维护）；公开仓库 `refanbanzhang/cat-cursor-site` 是它的发布镜像，由 `deploy.sh` 同步。

- 纯静态单页：`index.html` + `styles.css` + `app.js` + `assets/`，无构建步骤、无外部依赖、无统计脚本。
- 下载按钮指向 `./downloads/CatCursor.dmg` 与 `./downloads/CatCursor.exe`。安装包不打进仓库（`site/downloads/` 已忽略）；`deploy.sh` 发布时会从 `dist/` 复制到镜像仓库的 `downloads/`。
- 页面里的交互小猫为原创 SVG；截图由 App 的 `--render-test` 离线渲染生成。黑猫美术与动作设计来自 `@bitan_builds` 的网页原型，本项目仅作个人学习展示。

## 发布

```bash
./site/deploy.sh "提交说明"
```

依赖：`gh`（已登录）、`rsync`。脚本会克隆 `refanbanzhang/cat-cursor-site`，把本目录（除 `deploy.sh`）与 `dist/` 里的安装包同步过去并提交推送，GitHub Pages 随后自动更新。
