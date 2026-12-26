# MeowPointer 介绍页

MeowPointer 的产品介绍页，发布在 GitHub Pages：

**https://refanbanzhang.github.io/meow-pointer-site/**

本目录是页面源码（随主仓库 `refanbanzhang/meow-pointer` 维护）；公开仓库 `refanbanzhang/meow-pointer-site` 是它的发布镜像，由 `deploy.sh` 同步。

- 纯静态单页：`index.html` + `styles.css` + `app.js` + `assets/`，无构建步骤、无外部依赖、无统计脚本。
- 页面只做一件事：下载。只保留 macOS / Windows 下载面板（macOS 15 风格毛玻璃卡片），自动识别系统并标出推荐项，支持中 / 英 / 日 / 韩四语，右上角可切换语言。
- 下载按钮指向 `./downloads/MeowPointer.dmg` 与 `./downloads/MeowPointer.exe`。安装包不打进仓库（`site/downloads/` 已忽略）；`deploy.sh` 发布时会从 `dist/` 复制到镜像仓库的 `downloads/`。
- 美术与原型致敬 `@bitan_builds`，本项目仅作个人学习展示。

## 发布

```bash
./site/deploy.sh "提交说明"
```

依赖：`gh`（已登录）、`rsync`。脚本会克隆 `refanbanzhang/meow-pointer-site`，把本目录（除 `deploy.sh`）与 `dist/` 里的安装包同步过去并提交推送，GitHub Pages 随后自动更新。
