import { elkEvidence, k8sEvidence, lnmpEvidence } from './evidence'

export const profile = {
  name: '卢冠彤',
  nameEn: 'LU GUANTONG',
  role: '云计算 / 网络运维',
  status: 'OPEN TO WORK',
  school: '桂林理工大学',
  degree: '本科 · 2027 届',
  location: '桂林 · 中国',
  coordinates: '25.27N / 110.29E',
  phone: '147 7776 3531',
  phoneHref: 'tel:+8614777763531',
  email: '3082840750@qq.com',
  target: '寻找 2027 届云计算 / 网络运维 / SRE 实习',
  intro:
    '从 Linux 与网络底座出发，做过高可用 Web 架构、Kubernetes 容器化、ELK 日志分析和监控告警，也习惯把每一次排障写成可以复用的复盘。',
  introSecondary:
    '比起罗列工具名，我更在意能否说清楚：请求从哪来、在哪一层断掉、下一次怎样更快恢复。',
  stats: [
    { value: '03', label: '完整实战项目' },
    { value: '05', label: '真实故障复盘' },
    { value: '06', label: '台实验节点' },
    { value: '64', label: '张过程截图' },
  ],
  contacts: [
    { label: '邮箱', value: '3082840750@qq.com', href: 'mailto:3082840750@qq.com', icon: 'mail' },
    { label: '电话', value: '147 7776 3531', href: 'tel:+8614777763531', icon: 'phone' },
    { label: '学校', value: '桂林理工大学 · 本科 2027 届', href: null, icon: 'pin' },
  ],
}

export const experience = [
  {
    period: '2025.11 — 2026.06',
    org: '桂林理工计算机应用学院 思科网络实验室',
    role: '运维学员',
    points: [
      '协助维护实验室 Linux 服务器环境，完成系统安装、网络配置、用户权限管理与常用服务部署。',
      '使用 Ping / Traceroute / Wireshark 定位 IP、路由与端口问题，编写 Shell 巡检脚本检查服务、日志与磁盘。',
    ],
  },
  {
    period: '2023.09 — 2027.06',
    org: '桂林理工大学',
    role: '本科 · 2027 届',
    points: [
      '软考中级备考中 · ACA 阿里云初级认证 · CET-4。',
      'SERS 项目负责人：带 5 人团队完成从调研到落地，获挑战杯广西赛区铜奖。',
      '全国大学生节能减排竞赛全国三等奖（核心成员）。',
    ],
  },
  {
    period: '2023.10 — 2025.09',
    org: '校团委 · 学生部',
    role: '副主席',
    points: [
      '负责 100+ 人考勤管理，设计电子考勤流程，推动出勤率提升 40%。',
      '统筹 8 场校内外活动，参与人数 1000+，累计推动 5 项校级合作落地。',
    ],
  },
]

export const credentials = [
  { label: '网络工程师', note: '软考中级 · 备考中' },
  { label: 'ACA', note: '阿里云初级认证' },
  { label: 'CET-4', note: '大学英语四级' },
  { label: '挑战杯', note: '广西赛区铜奖' },
  { label: '节能减排', note: '全国三等奖' },
]

export const projects = [
  {
    id: 'lnmp',
    index: '01',
    year: '2026.09 — 11',
    kicker: 'HIGH AVAILABILITY / MONITORING / CONTAINER DELIVERY',
    title: '高可用 LNMP 与云迁移',
    subtitle: '6 节点高可用 + Prometheus 监控 + Docker Compose 三合一',
    summary:
      '在 6 台 Ubuntu 26.04 虚拟机上搭建 HAProxy + Keepalived + Nginx/PHP + MySQL 8.4 主从，补齐 Prometheus / Grafana 监控，并用 Docker Compose 部署 5 个业务容器，最后简化迁移到阿里云 ECS。',
    image: '/media/v2/lnmp/topology.webp',
    imageAlt: '高可用 LNMP 实验拓扑图，展示客户端、VIP、HAProxy、Web 集群和 MySQL 主从',
    metrics: [
      { value: '06', label: '台节点' },
      { value: '05', label: '类故障演练' },
      { value: '05', label: '个业务容器' },
    ],
    tags: ['Ubuntu 26.04', 'HAProxy', 'Keepalived', 'Nginx', 'MySQL 8.4', 'Prometheus', 'Grafana', 'Docker Compose'],
    detail: {
      background:
        '单节点 Web 服务一旦故障，业务入口与数据链路会同时中断。这个项目用 6 台 VMware 虚拟机模拟企业 Web 架构，从请求入口一路搭到数据库；后又补上监控告警与 Docker Compose 容器化部署，最后把架构简化迁移到阿里云 ECS。',
      actions: [
        '规划 192.168.74.0/24 网段、6 台虚拟机、hosts 与静态 IP，完成 Ubuntu 26.04 系统初始化和 SSH 配置。',
        '配置 HAProxy 3.2 反向代理与健康检查，Keepalived 2.3 VRRP；主节点故障后 VIP 在数秒内漂移到备节点。',
        '部署 Nginx 1.28 + PHP 8.5，完成静态页、动态页和 HTTPS 自签证书，配置 HTTP 强制跳转。',
        '配置 MySQL 8.4 主从复制，验证 IO / SQL 线程为 Yes、延迟 0；编写巡检、备份、日志清理脚本。',
        '在第 10 章补齐 Prometheus + Grafana：6 台 node_exporter、6 个抓取目标、4 块主机面板和 3 条告警规则。',
        '在第 11 章用 Docker Compose 编排 nginx / frontend / backend / mysql / redis 5 个业务容器，配置 .env、健康检查与数据卷。',
        '把架构简化迁移到阿里云 ECS，配置安全组只开放 22 / 80 / 443，完成公网 HTTPS 访问与回滚方案。',
      ],
      results: [
        'VIP 在主备节点间自动切换，HAProxy 健康检查能剔除故障 Web 节点，双节点轮询生效。',
        'MySQL SHOW REPLICA STATUS 两项 Running 为 Yes，复制延迟 0；从库只读验证通过。',
        'Prometheus 6 个 node 目标全部 UP，Grafana 主机面板有曲线，CPU / 内存 / 节点宕机告警可触发、可恢复。',
        'Docker Compose 5 个业务容器全部 Up / healthy，Nginx 按 location 分流 / 与 /api/，健康接口返回 MySQL / Redis 均 ok。',
        '完成阿里云 ECS 简化迁移，安全组仅开放 22 / 80 / 443，数据库 3306 不对公网暴露，并保留回滚到本地的方案。',
      ],
      incident: {
        title: 'PHP-FPM 故障导致 502',
        text: 'Nginx 还活着，但 PHP-FPM 不可用，健康检查访问静态页仍然成功，用户访问 .php 时却看到 502。排查时先看 Nginx error log 的 upstream，再检查 php8.5-fpm 服务、socket 文件和权限；恢复后把健康检查地址调整到覆盖 PHP 的动态页。',
      },
      reflection:
        'Keepalived + VIP 是二层方案，公有云不能直接漂移；生产环境的高可用要交给 SLB / 多可用区。监控和容器化让环境更可观测，但也增加了资源与配置复杂度。下一步补 MySQL 备份恢复演练、告警通知和云上可重复部署脚本。',
      evidence: lnmpEvidence,
    },
  },
  {
    id: 'k8s',
    index: '02',
    year: '2026.11 — 12',
    kicker: 'KUBERNETES / SELF-HEALING / HPA / CI/CD',
    title: 'Kubernetes 集群与容器化运维',
    subtitle: '3 节点 k3s · 自愈 / 滚动更新 / HPA / CI/CD',
    summary:
      '用 1 个控制面 + 2 个工作节点搭建 k3s 集群，把 WordPress 从 Docker Compose 迁移到 Kubernetes；验证 Pod 自愈、滚动更新与回滚、HPA 弹性伸缩，并用 Git 钩子完成一次自动部署闭环。',
    image: '/media/v2/k8s/nodes-ready.webp',
    imageAlt: 'kubectl get nodes 显示 node1、node2、node3 三个节点均为 Ready',
    metrics: [
      { value: '03', label: '个 k3s 节点' },
      { value: '02–05', label: '个副本' },
      { value: '04', label: '项云原生能力' },
    ],
    tags: ['k3s', 'Kubernetes', 'WordPress', 'HPA', 'NodePort', 'MariaDB', 'Git hook', 'containerd'],
    detail: {
      background:
        'Docker Compose 适合单机交付，但缺少自愈、滚动更新和弹性伸缩。这个项目把 WordPress 迁移到 3 节点 k3s 集群：Deployment 维护副本，Service 暴露 NodePort，HPA 根据 CPU 扩缩容，Git 钩子作为最小 CI/CD 入口。',
      actions: [
        '初始化 3 台 Ubuntu 虚拟机，配置主机名、hosts、SSH 免密、时间同步，关闭 swap 与实验防火墙。',
        '安装 k3s 控制面并加入 node2 / node3，确认 3 个节点 Ready、CoreDNS / Traefik / metrics-server 等系统组件运行。',
        '编写 Deployment + Service，部署 nginx 示例应用，通过 NodePort 30596 从 Windows 浏览器访问。',
        '迁移 WordPress：PVC 保存站点数据，Deployment 维持 2 个副本，Service 暴露 31567，数据库使用宿主机 MariaDB。',
        '验证 Pod 自愈：删除 Pod 后 Deployment 重建；验证滚动更新、零停机、rollout undo 回滚。',
        '配置 HPA（CPU 30%，2–5 副本），用 stress-ng 压测，观察扩容到 5、再缩回 2。',
        '用 git init --bare + post-receive 钩子实现 git push 后自动 kubectl apply，完成一次最小 CI/CD 闭环。',
        '处理容器内 MySQL 初始化卡死、Pod Pending、镜像 DNS 间歇失败等故障，并沉淀到故障集。',
      ],
      results: [
        'k3s 三节点 Ready，kube-system 组件正常；nginx 与 WordPress 均通过 NodePort 访问。',
        '删除 Pod 后自动重建；滚动更新期间请求持续返回 200 / 302，没有 5xx；rollout undo 可回退。',
        'HPA 在压测时从 2 扩到 5，CPU 指标达到 196%–199%；停止压测后自动缩回 2。',
        'git push 后钩子自动 apply，验证了从代码推送到集群更新的最小发布链路。',
        'WordPress 最终使用宿主机 MariaDB 运行，容器内 MySQL 初始化卡死问题被记录为环境级限制。',
      ],
      incident: {
        title: '容器内 MySQL 初始化卡死',
        text: 'WordPress 报无法连接数据库，MySQL 容器日志停在 Switching to dedicated user，datadir 为空、mysqld.sock 不存在。换 mysql:8.0、5.7、mariadb:10.6 三个镜像均复现，判定为 k3s/内核环境下的初始化卡死；最终改用宿主机 MariaDB，WordPress 通过 Service 连接，迁移成功。',
      },
      reflection:
        'Running ≠ Ready：没有探针时 Pod Ready 只代表进程在跑。生产环境要补 readiness / liveness 探针、用 Ingress 替代 NodePort，并把 Git 钩子升级为 Jenkins / GitLab CI。下一步补多节点存储与更完整的发布回滚策略。',
      evidence: k8sEvidence,
    },
  },
  {
    id: 'elk',
    index: '03',
    year: '2026.12',
    kicker: 'ELK / LOG PIPELINE / OBSERVABILITY',
    title: 'ELK 日志集中分析平台',
    subtitle: 'Elasticsearch + Logstash + Kibana + Filebeat',
    summary:
      '用 Docker Compose 部署 Elasticsearch 8.12、Logstash、Kibana，Ansible 批量给 3 台节点安装 Filebeat；把 Nginx 日志经 grok 结构化后写入 ES，在 Kibana 按字段检索，并处理磁盘满与内存耗尽两个真实故障。',
    image: '/media/v2/elk/kibana-discover.webp',
    imageAlt: 'Kibana Discover 页面显示 252 条 Nginx 日志，可按字段检索',
    metrics: [
      { value: '03', label: '个 ELK 容器' },
      { value: '03', label: '台采集节点' },
      { value: '252', label: '条日志入库' },
    ],
    tags: ['Elasticsearch 8.12', 'Logstash', 'Kibana', 'Filebeat', 'Ansible', 'Docker Compose'],
    detail: {
      background:
        '日志散落在多台机器上，排查时只能一台台 grep。这个项目把 Nginx 日志集中到 ELK：Filebeat 采集、Logstash 解析、Elasticsearch 存储、Kibana 检索，并用 Ansible 批量部署采集端。',
      actions: [
        '在 node2 安装 Docker，调整 vm.max_map_count，检查磁盘容量后部署 Elasticsearch / Logstash / Kibana。',
        '编写 Logstash 三段式配置：input 接收 Filebeat 5044，filter 用 grok 解析 Nginx 日志，output 写入 ES。',
        '用 Ansible playbook 批量给 3 台节点安装 Filebeat，统一输出到 Logstash，验证服务全部 active。',
        '造 Nginx 访问日志，确认 nginx-2026.12.02 索引 docs.count = 252，Filebeat → Logstash → ES 链路打通。',
        '在 Kibana 创建数据视图，使用 Discover 按 status / method / client 等字段检索日志。',
        '处理 node3 的 80 端口被 Traefik 占用问题，改用 node4 验证采集。',
        '处理 ES 集群 RED：磁盘 99%、8 个分片 unassigned；清理 Docker、扩 LVM 根分区到 18G、降 ES heap。',
        '处理内存耗尽导致 Kibana 无响应、docker compose ps 卡死；逐个起服务并观察可用内存。',
      ],
      results: [
        'Elasticsearch 8.12 正常启动，Kibana 可打开，Discover 显示 252 条 Nginx 日志。',
        '3 台 Filebeat 全部 active，日志经 Logstash grok 结构化后可按字段检索。',
        '磁盘从 99% 清理到 77%，再扩盘到 18G / 51%；集群从 RED 恢复，Kibana Discover 恢复可用。',
        '形成单机 ELK 的资源账：ES + Logstash 两个 JVM，4G 内存 + 10G 盘不足，需要扩配或分机部署。',
      ],
      incident: {
        title: '磁盘满 + 内存耗尽导致 ES RED',
        text: 'ES 集群 status red，8 个分片 unassigned；df -h 显示根分区 99%，触发 flood-stage；清理 Docker 后短时恢复，但很快又到 93%。进一步 free -h 发现内存耗尽、swap 抖动，docker compose ps 直接卡死。最终清理 Docker、扩盘到 18G、降低 ES heap，并逐个重启服务恢复。',
      },
      reflection:
        'RED ≠ YELLOW：RED 是主分片不可用，YELLOW 是副本未分配。单机 ELK 很吃资源，日志平台上线前要先算磁盘和内存账。下一步加 ILM 定期删除旧索引、用 Kibana Dashboard 做状态码 / 错误率面板，并升级到多节点 ES + 副本。',
      evidence: elkEvidence,
    },
  },
]

export const faults = [
  {
    id: '001',
    date: '2026-11-28',
    title: 'Ansible 首次 ping：Host key 与 node6 不可达',
    environment: 'node1 → 6 台 VMware 虚拟机 / Ansible + SSH',
    tools: ['Ansible', 'SSH', 'known_hosts'],
    symptom: [
      'node1 报 Host key verification failed',
      'node6 报 No route to host',
      'node2–node5 正常',
    ],
    rootCause: 'known_hosts 残留了 node1 的旧指纹；node6 虚拟机关机或 IP 变更。',
    fix: 'ssh-keygen -R 清理旧指纹，重新 ssh-copy-id；确认 node6 开机与 IP，再跑 ansible all -m ping。',
    lesson: 'No route to host 是网络不可达，Connection refused 是端口没服务；先分清层级，再动手。',
    images: [],
  },
  {
    id: '002',
    date: '2026-11-29',
    title: 'k3s 安装脚本卡死：GitHub 下载超时',
    environment: 'node1 / Ansible + k3s 安装脚本',
    tools: ['Ansible', 'k3s', 'curl'],
    symptom: ['TASK [安装 k3s server] 长时间无输出', 'Ctrl+C 重跑仍停在同一任务', 'get.k3s.io 预检正常'],
    rootCause: '安装脚本从 GitHub Releases 下载 k3s 二进制，国内网络慢且 curl 未设超时，表现为卡死。',
    fix: '使用国内镜像 INSTALL_K3S_MIRROR=cn 重新安装；playbook 里同步加镜像变量。',
    lesson: '预检要测真正的下载源；get.k3s.io 通不代表 GitHub 通，给 curl 加超时保护。',
    images: [],
  },
  {
    id: '003',
    date: '2026-11-30',
    title: 'k3s 拉镜像失败：DNS 间歇性 EAI_AGAIN',
    environment: 'node2 / k3s + containerd + systemd-resolved',
    tools: ['k3s', 'containerd', 'resolvectl'],
    symptom: [
      'Deployment READY 1/2',
      'Failed to pull image: lookup ... Try again',
      'getent hosts 偶尔能解析，偶尔失败',
    ],
    rootCause: 'systemd-resolved 的 127.0.0.53 stub 上游 DNS 超时/限流，containerd 拉镜像时解析间歇失败。',
    fix: '先重试并删卡住的 Pod；把镜像源换成可解析 IPv4 的地址；给 systemd-resolved 配固定上游 223.5.5.5 / 114.114.114.114。',
    lesson: 'lookup ... Try again 是 DNS 问题，不是端口问题；国内镜像源要确认 IPv4 可解析。',
    images: [],
  },
  {
    id: '004',
    date: '2026-12-01',
    title: '容器内 MySQL 初始化卡死，改用宿主机数据库',
    environment: 'k3s 集群 / WordPress + MySQL / MariaDB',
    tools: ['k3s', 'WordPress', 'MySQL', 'MariaDB'],
    symptom: [
      'WordPress 报无法建立数据库连接',
      'MySQL 容器日志停在 Switching to dedicated user',
      'datadir 为空，mysqld.sock 不存在',
    ],
    rootCause:
      '容器内 mysqld 在该 k3s / 内核环境下初始化阶段卡住；mysql:8.0、5.7、mariadb:10.6 三个镜像都复现，属于环境级限制。',
    fix: '放弃容器内数据库，改为宿主机 MariaDB；WordPress 通过 Service 连接宿主机 3306，迁移成功。',
    lesson: 'Running ≠ Ready；容器 DB 初始化卡死时先换镜像验证，多个镜像复现就考虑环境不支持。',
    images: [
      {
        src: '/media/v2/k8s/mysql-events.webp',
        alt: 'kubectl describe pod 显示 MySQL Pod 已拉取镜像、容器已启动但初始化卡住的 Events',
        caption: 'Pod Events：镜像拉取成功、容器 Started，但 mysqld 没有监听。',
      },
      {
        src: '/media/v2/k8s/datadir-empty.webp',
        alt: '容器内 /var/lib/mysql 为空、mysqld.sock 不存在的终端截图',
        caption: 'datadir 为空、socket 不存在，初始化在启动脚本阶段卡住。',
      },
      {
        src: '/media/v2/k8s/wordpress-installed.webp',
        alt: 'WordPress 已安装成功页面截图',
        caption: '改用宿主机 MariaDB 后，WordPress 安装成功。',
      },
    ],
  },
  {
    id: '005',
    date: '2026-12-02',
    title: 'ELK 磁盘满 + 内存耗尽，ES 集群 RED',
    environment: 'node2 / Docker Compose + Elasticsearch + Logstash + Kibana',
    tools: ['Elasticsearch', 'Logstash', 'Kibana', 'Docker', 'LVM'],
    symptom: [
      'ES status red，8 个分片 unassigned',
      'df -h 根分区 99%',
      'Kibana 打不开，docker compose ps 卡死',
    ],
    rootCause:
      '根分区只有 9.8G，ES 数据 + Docker 镜像 + 系统把盘吃满，触发 flood-stage；同时 ES + Logstash 两个 JVM + k3s 把 4G 内存耗尽，swap 抖动。',
    fix: '清理 Docker 与容器日志；VMware 扩盘后用 pvresize / lvextend / resize2fs 扩到 18G；降低 ES heap；逐个重启 ES → Kibana → Logstash，并观察可用内存。',
    lesson: 'RED ≠ YELLOW；ES 磁盘水位 85 / 90 / 95，超过 95% 所有分片 unassigned；单机 ELK 要先算资源账。',
    images: [
      {
        src: '/media/v2/elk/cluster-red.webp',
        alt: 'Elasticsearch 集群 health 为 red，8 个分片 unassigned 的截图',
        caption: '集群 RED：8 个分片 unassigned，主分片不可用。',
      },
      {
        src: '/media/v2/elk/disk-99.webp',
        alt: 'df -h 显示根分区使用率 99% 的截图',
        caption: '根分区 99%，触发 ES flood-stage 水位。',
      },
      {
        src: '/media/v2/elk/disk-93.webp',
        alt: 'df -h 显示磁盘很快又到 93% 的截图',
        caption: '清理后短时恢复，但很快又到 93%，只清理不够。',
      },
      {
        src: '/media/v2/elk/disk-expanded.webp',
        alt: 'LVM 扩盘后 df -h 显示 18G、使用率 51% 的截图',
        caption: '扩盘到 18G / 51%，容量问题得到解决。',
      },
      {
        src: '/media/v2/elk/kibana-discover.webp',
        alt: 'Kibana Discover 恢复显示日志的截图',
        caption: '逐个恢复服务后，Kibana Discover 重新可用。',
      },
    ],
  },
]

export const strengths = [
  {
    num: '01',
    title: 'Linux 与网络底座',
    lede: '遇到问题先分层，不先重启。',
    body:
      '熟悉 CentOS / Ubuntu / Rocky 的系统管理、用户权限、磁盘与服务配置（本项目 6 台统一为 Ubuntu 26.04）；能用 Ping / Traceroute / Wireshark 逐段定位 DNS、路由、端口与 TLS 问题。',
    tags: ['CentOS', 'Ubuntu', 'Rocky', 'TCP/IP', 'Wireshark', 'TLS'],
    proof: '6 台节点 · Ubuntu 26.04',
  },
  {
    num: '02',
    title: '高可用与云上部署',
    lede: '让入口有备份，让切换可验证。',
    body:
      '能部署 Nginx、Tomcat 与四层 / 七层负载均衡，结合 Keepalived 实现 VIP 高可用；熟悉阿里云 ECS、VPC、安全组与公网访问配置。',
    tags: ['Nginx', 'HAProxy', 'Keepalived', 'ECS', 'VPC', '安全组'],
    proof: 'VIP 漂移 / 5 类故障演练',
  },
  {
    num: '03',
    title: '容器与可观测性',
    lede: '不只装面板，要能回答哪里坏了。',
    body:
      '用 Docker / Compose 完成多服务编排；能在 k3s 上部署 Deployment、Service、HPA 并验证自愈与滚动更新；能搭 ELK + Prometheus + Grafana，把日志与指标变成可查询的证据。',
    tags: ['Docker', 'k3s', 'Kubernetes', 'ELK', 'Prometheus', 'Grafana'],
    proof: '3 节点 K3s / ELK 3 容器',
    accent: true,
  },
  {
    num: '04',
    title: '自动化与复盘',
    lede: '把一次解决，变成下次更快。',
    body:
      '编写 Shell 巡检、备份、清理脚本；用 Ansible 批量装 Filebeat / k3s；用 Git 钩子做最小 CI/CD；把 5 个真实故障整理成「现象 → 根因 → 修复 → 复盘」的故障库。',
    tags: ['Ansible', 'Shell', 'Git', 'CI/CD', 'AI 辅助', '故障复盘'],
    proof: '5 个故障 / 64 张证据',
  },
]

export const learning = ['Ingress', 'Jenkins / GitLab CI', 'ILM', '多节点 ES']
