<h1 align="center">卢冠彤 · 云计算与网络运维作品集</h1>

<p align="center"><strong>系统要稳，问题要清。</strong></p>

<p align="center">
  React 19 · Vite 7 · 瑞士网格 · 3 个实战项目 · 5 个故障复盘 · 64 张项目截图
</p>

![首页预览](docs/preview-home.png)

## 项目简介

这是一个以真实实训项目为内容的个人作品集网站。它不追求堆叠技术名词，而是把每个项目从**背景、动作、结果到故障复盘**讲清楚。

网站使用 React + Vite 构建，包含全屏视频 Hero、个人经历、三个可展开的项目案例、独立的故障排查模块、个人能力卡片和整屏联系页。项目配图来自操作书与故障集，已转为 WebP 并按项目分组，点击可查看原图。

**当前定位：** 2027 届，寻找云计算 / 网络运维 / SRE 实习。

## 核心亮点

- **3 个完整项目**：高可用 LNMP + 监控 + Docker Compose 三合一、3 节点 k3s、ELK 日志平台，覆盖 Linux、网络、容器编排、日志与可观测性。
- **5 个真实故障**：从 Ansible SSH、k3s 下载、DNS 解析，到容器数据库初始化与 ELK 磁盘 / 内存故障，全部按「现象 → 排查 → 根因 → 修复 → 复盘」整理。
- **64 张项目截图 + 8 张故障现场截图**：终端、浏览器、HAProxy、Prometheus、Kibana 等证据按项目分组，点击可查看原图。
- **非模板化视觉**：1700px 瑞士网格、白底黑字信号红、零圆角、细网格，配套本地视频背景与响应式排版。

## 三个项目

| 项目 | 技术关键词 | 可验证数据 | 证据图 |
| --- | --- | --- | --- |
| 01 · 高可用 LNMP 与云迁移 | HAProxy、Keepalived、Nginx、MySQL 主从、Prometheus、Docker Compose、阿里云 ECS | 6 台节点、5 类故障演练、5 个业务容器、6 个监控目标 | 20 张 |
| 02 · Kubernetes 集群与容器化运维 | k3s、Deployment、Service、HPA、NodePort、MariaDB、Git hook | 3 个节点、2–5 个副本、4 项云原生能力 | 28 张 |
| 03 · ELK 日志集中分析平台 | Elasticsearch 8.12、Logstash、Kibana、Filebeat、Ansible | 3 个 ELK 容器、3 台 Filebeat 节点、252 条日志 | 16 张 |

## 故障排查模块

![故障排查模块](docs/preview-faults.png)

5 个真实故障：

1. Ansible 首次 ping：Host key 校验失败 + node6 不可达
2. k3s 安装脚本卡死：GitHub 下载超时
3. k3s 拉镜像失败：systemd-resolved 的 DNS 间歇失败
4. 容器内 MySQL 初始化卡死，改用宿主机 MariaDB
5. ELK 磁盘满 + 内存耗尽，ES 集群 RED

每个故障都保留可复用的排查顺序和复盘结论；第 4、5 个故障附现场截图。

## 技术栈

- **框架：** React 19 + Vite 7
- **样式：** 原生 CSS、CSS Variables、Grid / Flex、无 UI 组件库
- **动效：** IntersectionObserver 滚动揭示、`prefers-reduced-motion` 适配
- **多媒体：** 本地生成的抽象网络视频背景，不依赖外部 CDN
- **素材：** WebP 图片、SVG 人物插画、本地静态资源

## 本地运行

```bash
pnpm install
pnpm dev
```

也可以使用 npm：

```bash
npm install
npm run dev
```

打开 **http://127.0.0.1:5173**。

要求 Node.js 20+。

> 不要直接双击 `index.html`。入口是 Vite 的 `/src/main.jsx`，必须通过开发服务器或 `preview` 访问，否则会出现资源加载失败。

## 构建与部署

```bash
pnpm build
pnpm preview
```

构建产物输出到 `dist/`，可直接部署到任意静态托管服务。站点资源全部在本地，不依赖外部图片或字体 CDN。

> 如果部署到子路径，请在 `vite.config.js` 中配置对应的 `base`。

### 部署到 Cloudflare Pages

在 Cloudflare Pages 里连接 Git 仓库后，按下面的配置填写：

| 配置项 | 值 |
| --- | --- |
| Framework preset | Vite |
| Root directory | 留空（仓库根目录） |
| Build command | `pnpm build`（或 `npm run build`） |
| Build output directory | `dist` |
| 环境变量 | `NODE_VERSION=22` |

如果构建日志出现：

```text
Failed to resolve /src/main.jsx from /opt/buildhome/repo/index.html
```

说明 **Git 仓库里缺少 `src/` 目录**，不是 Cloudflare 配置问题。请确认仓库根目录至少包含：

```text
index.html
package.json
pnpm-lock.yaml
vite.config.js
src/main.jsx
src/App.jsx
src/components/
src/data/
src/styles/
public/
```

> 用 GitHub 网页版上传时，只选根目录文件是不够的，必须把 `src/`、`public/`、`docs/` 三个文件夹一起上传。README 里的预览图裂开，也说明 `docs/` 没有上传。

也可以不接 Git 自动构建，直接执行 `pnpm build`，把本地 `dist/` 目录上传到 Cloudflare Pages 的 Direct Upload。

## 目录结构

```text
.
├── docs/                       # README 预览截图
├── public/
│   ├── _redirects              # Cloudflare Pages SPA 回退
│   ├── favicon.svg
│   ├── robots.txt
│   └── media/
│       ├── hero.mp4            # 本地视频背景
│       ├── hero-poster.webp
│       ├── portrait.svg        # 几何人物肖像占位
│       └── v2/
│           ├── lnmp/           # 项目一证据图 20 张
│           ├── k8s/            # 项目二证据图 28 张
│           └── elk/            # 项目三证据图 16 张
├── src/
│   ├── components/             # Hero / Profile / Projects / Faults / Modal / Contact
│   ├── data/
│   │   ├── content.js          # 文案、项目数据、故障数据
│   │   └── evidence.js         # 64 张截图映射
│   ├── hooks/                  # 滚动揭示、滚动监听、滚动锁
│   ├── styles/                 # tokens.css / base.css
│   ├── App.jsx
│   └── main.jsx
├── .nvmrc                      # Node 22
├── index.html
├── package.json
└── vite.config.js
```

## 设计与实现

- **视觉：** 白底 + 黑色文字 + 单一信号红 `#D9001B`，零圆角、细网格、无阴影。
- **版心：** PC 端最大 1700px，左右自适应留白；桌面优先，同时适配平板与手机。
- **字体：** Helvetica / Arial 负责英文，PingFang SC / Microsoft YaHei 负责中文；技术标签使用等宽字体。
- **信息层级：** 每个区块一个主标题，项目数据用大号数字和细线表格呈现，避免模板化卡片堆叠。
- **可访问性：** 语义化标签、图片 `alt`、键盘焦点、`Esc` 关闭弹窗、焦点回收、背景滚动锁定。

## 素材与内容说明

- 项目一详情页包含 20 张证据图：高可用与链路 4 张、运行与故障验证 8 张、Docker Compose 部署 8 张。
- 项目二详情页包含 28 张证据图：集群与部署 12 张、自愈 / 更新 / 弹性 12 张、CI/CD 与调度 4 张。
- 项目三详情页包含 16 张证据图：平台与采集 7 张、检索与可视化 3 张、资源故障与恢复 6 张。
- 故障排查模块包含 8 张现场截图，部分与项目二 / 项目三共用原图。
- `public/media/portrait.svg` 是按瑞士网格风格绘制的几何人物肖像占位，不是真人照片；上线前可替换为本人 4:5 照片。
- 项目事实以操作书与故障集为准；技能描述按简历口径整理，软考中级写作“备考中”，不把计划写成已获得的证书。

## 联系方式

- 邮箱：3082840750@qq.com
- 地点：桂林 · 中国
- 求职方向：云计算 / 网络运维 / SRE 实习

## 版权说明

本仓库用于个人求职作品展示。站内文案、项目截图与实训资料未经授权，请勿转载或用于商业用途。

---

<p align="center"><sub>Designed & built by 卢冠彤 · 2026</sub></p>
