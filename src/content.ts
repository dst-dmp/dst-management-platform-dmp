import {
  Archive,
  Code2,
  DatabaseBackup,
  KeyRound,
  Map,
  Monitor,
  Network,
  RefreshCw,
  Rocket,
  Server,
  SlidersHorizontal,
  Users,
  type LucideIcon,
} from 'lucide-react';

export const LINKS = {
  docs: 'https://docs.miraclesses.top/',
  quickStart: 'https://docs.miraclesses.top/quick-start/',
  lite: 'https://docs.miraclesses.top/lite/',
  install: 'https://docs.miraclesses.top/quick-start/install.html',
  docker: 'https://docs.miraclesses.top/docs/install/docker.html',
  releases: 'https://github.com/miracleEverywhere/dst-management-platform-api/releases',
  apiRepo: 'https://github.com/miracleEverywhere/dst-management-platform-api',
  webRepo: 'https://github.com/miracleEverywhere/dst-management-platform-web',
  desktopRepo: 'https://github.com/miracleEverywhere/dst-management-platform-desktop',
  issues: 'https://github.com/miracleEverywhere/dst-management-platform-api/issues',
  group: 'https://docs.miraclesses.top/faq/group.html',
  cloud: 'https://dmp-cloud.miraclesses.top',
  cloudRegister: 'https://dmp-cloud.miraclesses.top/register',
  cloudLogin: 'https://dmp-cloud.miraclesses.top/login',
  demo: 'https://demo.miraclesses.top:4433',
  hbyun: 'https://hbyidc.com/recommend/OKkxTzgMP6k7',
  taobao: 'https://item.taobao.com/item.htm?id=926252505313',
} as const;

export const INSTALL_COMMAND = `curl -fsSL \\
  https://raw.githubusercontent.com/miracleEverywhere/dst-management-platform-api/master/run.sh \\
  -o run.sh
chmod +x run.sh
./run.sh`;

export interface Capability {
  icon: LucideIcon;
  title: string;
  description: string;
  tag: string;
}

export const CAPABILITIES: Capability[] = [
  {
    icon: Rocket,
    title: '一键部署',
    description:
      'run.sh 自动检查依赖、下载最新版本、校验 SHA-256 后启动。也支持 Docker 与 macOS，把重复步骤都交给脚本。',
    tag: 'run.sh / Docker',
  },
  {
    icon: Network,
    title: '房间与世界',
    description:
      '一个平台管理多个存档，地面与洞穴独立配置、独立启停。世界、模组与端口都有可视化入口。',
    tag: '多房间 · 多世界',
  },
  {
    icon: SlidersHorizontal,
    title: '可视化配置',
    description:
      '世界规则、季节长度、模组开关，像在游戏里一样点选，不用再手写配置文件或反复改 Lua。',
    tag: '无需手写配置',
  },
  {
    icon: Users,
    title: '玩家与权限',
    description:
      '在线玩家、管理员、预留位与黑名单一目了然。多账号登录，按角色分配可用页面与操作权限。',
    tag: '多用户 · 细粒度权限',
  },
  {
    icon: DatabaseBackup,
    title: '备份与日志',
    description:
      '按计划自动备份，需要时一键回档。世界日志、聊天日志与运行日志集中查看，排查问题不再翻目录。',
    tag: '定时备份 · 一键回档',
  },
  {
    icon: Map,
    title: '地图与控制台',
    description:
      '实时地图预览、网页控制台、游戏内指令与定时任务。日常运维不必再登录 SSH 敲命令。',
    tag: '地图 · 控制台 · 定时任务',
  },
];

export interface CloudFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const CLOUD_FEATURES: CloudFeature[] = [
  {
    icon: RefreshCw,
    title: '房间收藏同步',
    description: '房间、世界与设置打包成快照。换电脑或重装系统，登录后一键拉回原来的收藏。',
  },
  {
    icon: KeyRound,
    title: '云端令牌与名单',
    description: '常用的游戏令牌、管理员与预留位保存在云端，开服时直接选用，不用再翻聊天记录。',
  },
  {
    icon: Archive,
    title: '云存档',
    description: '完整存档上传云端，不占本地磁盘。误删、迁移或换台服务器，都能取回继续开。',
  },
];

export interface Repo {
  icon: LucideIcon;
  name: string;
  tech: string;
  description: string;
  href: string;
}

export const REPOS: Repo[] = [
  {
    icon: Server,
    name: '后端 API',
    tech: 'Go · Gin · SSE',
    description: '平台核心：房间调度、用户与权限、任务计划、更新与云同步。安装包与镜像都在这里发布。',
    href: LINKS.apiRepo,
  },
  {
    icon: Code2,
    name: '前端 Web',
    tech: 'Vue 3 · Vite · Vuetify',
    description: '浏览器里的管理界面。响应式布局，跟随系统的明暗主题，桌面上也能当应用用。',
    href: LINKS.webRepo,
  },
  {
    icon: Monitor,
    name: '桌面应用',
    tech: 'Electron · Windows / macOS / Linux',
    description: '一个客户端管理多台 DMP，房间状态、开服与更新都能在桌面完成，跳过浏览器。',
    href: LINKS.desktopRepo,
  },
];

export const PLATFORMS = [
  { name: 'Linux', note: '完整支持' },
  { name: 'macOS', note: '完整支持' },
  { name: 'Windows', note: 'WSL 支持' },
] as const;
