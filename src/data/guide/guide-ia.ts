/**
 * 指南新 IA 骨架（16 号方案第 3 章）：1 总览 + 6 导学 hub + 36 主题叶子页。
 * Wave 0 离线数据层：hubStatus 全部为 planned，未接入线上路由。
 */

import { TROUBLES } from "../troubleshooting.ts";

export type GuideSectionKey = "install" | "use" | "plugins" | "develop" | "arch" | "reference";

export interface GuideHubRow {
	label: string;
	value: string;
	href: string;
}

export interface GuideSectionDef {
	key: GuideSectionKey;
	slug: GuideSectionKey;
	titleZh: string;
	hubHref: string;
	wave: number;
	hubStatus: "planned" | "online";
	hubTableTitleZh: string;
	hubRows: GuideHubRow[];
}

export interface GuideLeafDef {
	section: GuideSectionKey;
	slug: string;
	href: string;
	h1: string;
	level: "A" | "B" | "S";
	wave: number;
	sourceNoteZh: string;
	legacyKeys: string[];
}

export const GUIDE_ROOT = {
	href: "/dsharness-guide/",
	titleZh: "DeepSeek Harness 大讲堂",
	wave: 1,
} as const;

export const GUIDE_SECTIONS: GuideSectionDef[] = [
  {
    "key": "install",
    "slug": "install",
    "titleZh": "安装与配置",
    "hubHref": "/dsharness-guide/install/",
    "wave": 1,
    "hubStatus": "online",
    "hubTableTitleZh": "安装形态对照速查表",
    "hubRows": [
      {
        "label": "Windows 桌面安装包版本",
        "value": "0.4.0-rc.2（文件名 deepseek-harness-0.4.0-rc.2-win-x64.exe，约 298.8 MiB）",
        "href": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md"
      },
      {
        "label": "Windows 系统要求",
        "value": "Windows 10 及以上（x64）；Windows ARM64 固定 CDN 直链实测返回 404",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "macOS 安装包版本与要求",
        "value": "0.4.0-rc.2 DMG（arm64，约 274.2 MiB），要求 macOS 13 及以上",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "Intel Mac 与 Linux 桌面包",
        "value": "官网下载页标注 Intel Mac 暂不支持；Linux AppImage 已提供 x64 入口，0.4.0-rc.2 直链实测 HTTP 200（411,680,540 字节）",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "下载入口",
        "value": "官网下载页与 Harness 产品页提供安装包入口",
        "href": "https://www.deepseek.com/download/"
      },
      {
        "label": "关于面板版本显示",
        "value": "弹窗显示「版本 V<版本号>」（大写 V），不单独列出内核版本号",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "设置内当前版本格式",
        "value": "「版本与更新」卡片显示「当前版本：<版本号>」，无字母前缀",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "内置运行时",
        "value": "随包携带 Node 24.22.3、pnpm 11.28.5、Python 3.12.14，不要求系统预装",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "Web UI 启动方式",
        "value": "通过 npx 拉取 CLI 启动 Web 服务，默认端口 3080",
        "href": "/dsharness-guide/install/web-ui/"
      },
      {
        "label": "桌面端监听地址",
        "value": "Host 绑定 127.0.0.1 并使用系统随机端口",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "主数据目录",
        "value": "$DSH_HOME（默认 ~/.dsh）保存会话、设置、凭据与工作区，桌面端与 CLI 共享",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "桌面壳数据目录",
        "value": "Windows 位于 %APPDATA%\\@deepseek-ai\\dsh-desktop",
        "href": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/docs/diagnostics/README.zh.md"
      },
      {
        "label": "终端 dsh 命令来源",
        "value": "桌面菜单「管理 dsh 命令…」注册 cli\\bin 目录到用户 PATH，内含 dsh.cmd",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "关闭窗口默认行为",
        "value": "点击窗口 × 仅隐藏窗口，进程与 Host 继续运行",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "完全退出入口",
        "value": "应用菜单「退出」或托盘右键「退出 DeepSeek Harness」",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "托盘菜单中文原文",
        "value": "仅「打开 DeepSeek Harness」与「退出 DeepSeek Harness」两项",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "更新渠道界面名称",
        "value": "设置中显示「正式版」与「开发版」；连点五次当前版本解锁「每日构建」",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "自动更新检查间隔",
        "value": "启动后异步检查，常规约 10 分钟加随机抖动，自动检查不下载安装包",
        "href": "/dsharness-guide/install/version-upgrade/"
      },
      {
        "label": "卸载命令清理前置",
        "value": "已装终端命令时先在「管理 dsh 命令…」移除，再完全退出后卸载",
        "href": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/desktop-uninstall-cleanup.zh.md"
      },
      {
        "label": "标准卸载数据保留",
        "value": "卸载保留 ~/.dsh 主目录（会话与凭据），Windows 卸载器通常清理应用数据目录",
        "href": "/dsharness-guide/install/desktop-uninstall/"
      },
      {
        "label": "自定义模型接口",
        "value": "支持配置 DeepSeek 官方接口与第三方模型提供方地址与密钥",
        "href": "/dsharness-guide/install/providers/"
      },
      {
        "label": "网络代理配置",
        "value": "通过代理环境变量配置出站网络并排查连通性",
        "href": "/dsharness-guide/install/network-proxy/"
      },
      {
        "label": "公网暴露边界",
        "value": "公网部署需核对监听地址、鉴权与反向代理域名白名单",
        "href": "/dsharness-guide/install/public-deployment/"
      }
    ]
  },
  {
    "key": "use",
    "slug": "use",
    "titleZh": "日常使用",
    "hubHref": "/dsharness-guide/use/",
    "wave": 2,
    "hubStatus": "online",
    "hubTableTitleZh": "功能入口与前置条件速查表",
    "hubRows": [
      {
        "label": "聊天记录导入入口",
        "value": "设置中提供聊天记录导入，支持 DeepSeek 网页版导出 ZIP",
        "href": "/dsharness-guide/use/chat-import/"
      },
      {
        "label": "导入包格式",
        "value": "官网导出的 deepseek_data-*.zip（export_format_version 须为 3）",
        "href": "/dsharness-guide/use/chat-import/"
      },
      {
        "label": "重复导入行为",
        "value": "再次导入会重复写入已导入过的对话；官网后续新对话不会自动同步",
        "href": "/dsharness-guide/use/chat-import/"
      },
      {
        "label": "运行模式选择",
        "value": "开启「显示代码工作视图」时，新会话模式菜单含标准、聊天、PTC、极简、创造 5 项",
        "href": "/dsharness-guide/use/modes-permissions/"
      },
      {
        "label": "权限范围下拉",
        "value": "默认 3 项：仅可查看、工作区内修改、完全权限；开启实验自动授权审查后当前会话多「自动审查 EXP」",
        "href": "/dsharness-guide/use/modes-permissions/"
      },
      {
        "label": "自动授权审查开关",
        "value": "实验性插件中含「自动授权审查」开关，由模型按规则审查调用",
        "href": "/dsharness-guide/use/modes-permissions/"
      },
      {
        "label": "定时提醒触发条件",
        "value": "宿主运行时到期投递；宿主关闭期间停止调度，重启后补投逾期一次性任务或最近一次错过的重复时点",
        "href": "/dsharness-guide/use/schedule/"
      },
      {
        "label": "桌面后台提醒前提",
        "value": "只关闭窗口仍驻留后台，完全退出进程后不再触发",
        "href": "/dsharness-guide/use/schedule/"
      },
      {
        "label": "记忆存储位置",
        "value": "MCP Reference Memory 落盘为本地 JSONL（默认 ~/.dsh-mcp-reference-memory.jsonl）",
        "href": "/dsharness-guide/use/memory-mcp/"
      },
      {
        "label": "MCP 配置入口",
        "value": "通过 --patch 传入 MCP overlay 或合并进 profile 的 cordis.patch.yml，默认三份参考配置均关闭",
        "href": "/dsharness-guide/use/memory-mcp/"
      },
      {
        "label": "Python SDK 包管理",
        "value": "Python SDK 安装与同步调用示例按官方 python-sdk 文档核对",
        "href": "/dsharness-guide/use/python-sdk/"
      },
      {
        "label": "桌面内置 Python",
        "value": "桌面 resources\\runtime 携带 Python 3.12.14 与预装包清单",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "GitHub 评审工作方式",
        "value": "GitHub 评审会话按官方 github-review 文档配置运行",
        "href": "/dsharness-guide/use/github-review/"
      },
      {
        "label": "Computer Use 原生组件",
        "value": "安装目录内含 dsh-cua-windows.exe 原生组件进程",
        "href": "/dsharness-guide/use/computer-use/"
      },
      {
        "label": "自动电脑操作开关",
        "value": "插件页内置插件配置中「自动电脑操作」默认呈关闭态（本次实机截图）",
        "href": "/dsharness-guide/use/computer-use/"
      },
      {
        "label": "语音输入开关",
        "value": "实验性插件「语音输入」可开启，支持云端识别或本地模型",
        "href": "/plugins/"
      },
      {
        "label": "语音朗读开关",
        "value": "实验性插件「语音朗读」按字符计费，默认关闭（本次实机截图）",
        "href": "/plugins/"
      },
      {
        "label": "工作区列表管理",
        "value": "左侧「工作区」列表支持多工作区并列与搜索",
        "href": "/dsharness-guide/reference/glossary/"
      },
      {
        "label": "对话与轨迹标签",
        "value": "会话顶部提供「对话」与「轨迹」标签切换查看执行过程",
        "href": "/dsharness-guide/reference/glossary/"
      },
      {
        "label": "输入快捷指令",
        "value": "输入框占位提示支持 / 调用指令与 @ 文件或对话",
        "href": "/dsharness-guide/reference/cli-config/"
      },
      {
        "label": "底部读数性质",
        "value": "底部 tok/s、token 用量与缓存命中率为单次会话读数，非固定性能指标",
        "href": "/dsharness-guide/reference/"
      },
      {
        "label": "设置打开方式",
        "value": "应用菜单「设置...」，菜单标注快捷键 Ctrl+逗号",
        "href": "/dsharness-guide/reference/cli-config/"
      }
    ]
  },
  {
    "key": "plugins",
    "slug": "plugins",
    "titleZh": "插件与索引",
    "hubHref": "/dsharness-guide/plugins/",
    "wave": 1,
    "hubStatus": "online",
    "hubTableTitleZh": "实时读库生态概览与索引速查表",
    "hubRows": [
      {
        "label": "本站可用市场索引",
        "value": "https://www.agidsh.com/dsh/market/index.json（543 个 npm 插件，实机已加载）",
        "href": "/dsharness-guide/plugins/index-source/"
      },
      {
        "label": "全库可安装插件数",
        "value": "{{stat:pluginTotal}} 条（构建/渲染期实时读库）",
        "href": "/plugins/"
      },
      {
        "label": "策展精选池条数",
        "value": "{{stat:curatedCount}} 条（top-rank.json 同源精选池）",
        "href": "https://www.agidsh.com/top-rank.json"
      },
      {
        "label": "业务场景数量",
        "value": "{{stat:sceneCount}} 个场景专区",
        "href": "/plugins/"
      },
      {
        "label": "L0 扫描通过数",
        "value": "{{stat:l0Pass}} 条 pass 状态（静态体检口径）",
        "href": "https://www.agidsh.com/evaluation/"
      },
      {
        "label": "L0 扫描提示数",
        "value": "{{stat:l0Warn}} 条 warn 状态",
        "href": "https://www.agidsh.com/evaluation/"
      },
      {
        "label": "全量索引 JSON 地址",
        "value": "https://www.agidsh.com/index.json（直接返回 2xx）",
        "href": "https://www.agidsh.com/index.json"
      },
      {
        "label": "精选索引 JSON 地址",
        "value": "https://www.agidsh.com/top-rank.json",
        "href": "https://www.agidsh.com/top-rank.json"
      },
      {
        "label": "插件页三个标签",
        "value": "实机为「已安装」「发现」「连接器」三个标签",
        "href": "/dsharness-guide/plugins/find-and-verify/"
      },
      {
        "label": "自定义插件索引开关",
        "value": "实验性开关名「自定义插件索引」，开启后出现「发现」标签",
        "href": "/dsharness-guide/plugins/index-source/"
      },
      {
        "label": "发现页未加源时界面",
        "value": "显示「还没有插件索引」与「+ 添加索引源」按钮，不内置索引源",
        "href": "/dsharness-guide/plugins/index-source/"
      },
      {
        "label": "索引失败两类提示",
        "value": "实机红字分「无法读取此索引」与「此索引的格式无效」，均附「重试」按钮",
        "href": "/dsharness-guide/plugins/index-source/"
      },
      {
        "label": "发现页排序默认项",
        "value": "排序下拉默认显示「默认顺序」",
        "href": "/dsharness-guide/plugins/find-and-verify/"
      },
      {
        "label": "添加插件入口",
        "value": "插件页右上角为「刷新」与「+ 添加插件」按钮",
        "href": "/dsharness-guide/plugins/find-and-verify/"
      },
      {
        "label": "L0 通过的含义边界",
        "value": "L0 通过仅代表静态扫描未命中规则，不代表运行时网络行为审计",
        "href": "/dsharness-guide/plugins/find-and-verify/"
      },
      {
        "label": "TRACE-DSH 五维口径",
        "value": "实机评测按五维 20 项 0–5 分与非加权封顶规则计分",
        "href": "https://www.agidsh.com/evaluation/"
      },
      {
        "label": "版本声明字段",
        "value": "插件 package.json 的 engines.dsh 字段声明兼容版本",
        "href": "/dsharness-guide/develop/publish/"
      },
      {
        "label": "打包补丁声明字段",
        "value": "dsh.bundle.patch 声明插件包补丁入口",
        "href": "/dsharness-guide/develop/first-plugin/"
      },
      {
        "label": "索引传输协议边界",
        "value": "公共网络使用 https 索引地址并核对最终 URL 无跳转",
        "href": "/dsharness-guide/plugins/index-source/"
      },
      {
        "label": "客户端与工具核对项",
        "value": "第三方客户端需核对运行方式、许可证与最近提交日期",
        "href": "/dsharness-guide/plugins/clients-and-tools/"
      },
      {
        "label": "星标数使用边界",
        "value": "星标随时间变化，仅作快照参考，不作为兼容性判断字段",
        "href": "/dsharness-guide/plugins/find-and-verify/"
      },
      {
        "label": "排错专题入口",
        "value": "桌面端与插件排错见本站排错页官方桌面端专题（D01–D05）",
        "href": "/troubleshooting/#desktop-official"
      }
    ]
  },
  {
    "key": "develop",
    "slug": "develop",
    "titleZh": "插件开发",
    "hubHref": "/dsharness-guide/develop/",
    "wave": 3,
    "hubStatus": "online",
    "hubTableTitleZh": "插件工程结构与配置速查表",
    "hubRows": [
      {
        "label": "package.json 补丁字段",
        "value": "声明 dsh.bundle.patch 指向补丁文件",
        "href": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/README.zh.md"
      },
      {
        "label": "profile 级补丁文件",
        "value": "cordis.patch.yml 记录 profile 级配置覆盖",
        "href": "/dsharness-guide/develop/config/"
      },
      {
        "label": "profile patch 备份名",
        "value": "恢复操作改名形如 cordis.patch.yml.bak-<时间戳>",
        "href": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/docs/diagnostics/README.zh.md"
      },
      {
        "label": "首个插件入口",
        "value": "目录与代码挂载点按官方 develop/basic 文档核对",
        "href": "/dsharness-guide/develop/first-plugin/"
      },
      {
        "label": "配置 Schema 声明",
        "value": "插件配置 schema 决定设置页表单与热更新行为",
        "href": "/dsharness-guide/develop/config/"
      },
      {
        "label": "自定义工具定义",
        "value": "工具注册需给出参数 schema 与执行函数",
        "href": "/dsharness-guide/develop/tools/"
      },
      {
        "label": "工具目录核对",
        "value": "内置工具名称与参数以固定 commit 工具目录为准",
        "href": "/dsharness-guide/arch/tool-pipeline/"
      },
      {
        "label": "服务与 ctx 注入",
        "value": "服务通过 ctx 注入插件上下文",
        "href": "/dsharness-guide/develop/services-events/"
      },
      {
        "label": "事件订阅方式",
        "value": "生命周期事件通过事件接口订阅并随插件卸载回收",
        "href": "/dsharness-guide/develop/services-events/"
      },
      {
        "label": "Cordis 练习起点",
        "value": "分步练习对齐官方 docs/cordis-tutorial 固定 commit",
        "href": "/dsharness-guide/develop/cordis-basics/"
      },
      {
        "label": "动态插件加载",
        "value": "动态 Cordis 插件加载规则见官方 practice 文档",
        "href": "/dsharness-guide/develop/advanced-patterns/"
      },
      {
        "label": "自定义 LLM 适配器",
        "value": "适配器接口实现与模型提供方注册方式见官方文档",
        "href": "/dsharness-guide/develop/advanced-patterns/"
      },
      {
        "label": "发布兼容性声明",
        "value": "发布前核对 engines.dsh 与构建产物完整性",
        "href": "/dsharness-guide/develop/publish/"
      },
      {
        "label": "测试运行方式",
        "value": "测试命令与目录规范对齐官方 docs/testing.zh.md",
        "href": "/dsharness-guide/develop/testing/"
      },
      {
        "label": "不可信第三方插件",
        "value": "第三方插件运行在 Host 侧，安装前核对仓库与权限声明",
        "href": "/dsharness-guide/plugins/find-and-verify/"
      },
      {
        "label": "凭据存放文件",
        "value": "默认凭据文件为 $DSH_HOME/.credentials.yaml，不提交进版本库",
        "href": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/docs/diagnostics/README.zh.md"
      },
      {
        "label": "凭据无效恢复备份",
        "value": "恢复重置将原凭据改名 .bak-<时间戳>，备份文件仍含旧密钥",
        "href": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/docs/diagnostics/README.zh.md"
      },
      {
        "label": "诊断日志保留份数",
        "value": "crash-*.log 日志目录只保留最新 10 份",
        "href": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/docs/diagnostics/README.zh.md"
      },
      {
        "label": "诊断日志内容边界",
        "value": "日志含最多 64 KiB Host stderr 尾部，分享前检查敏感信息",
        "href": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/docs/diagnostics/README.zh.md"
      },
      {
        "label": "共享目录与隔离",
        "value": "可执行包、插件激活状态与锁文件在桌面与 CLI 间隔离",
        "href": "/dsharness-guide/arch/overview/"
      },
      {
        "label": "源码基准 commit",
        "value": "桌面端参照钉在 commit c66d0951286d（dsh-v0.4.1-alpha.1）",
        "href": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md"
      }
    ]
  },
  {
    "key": "arch",
    "slug": "arch",
    "titleZh": "运行机制与架构",
    "hubHref": "/dsharness-guide/arch/",
    "wave": 4,
    "hubStatus": "online",
    "hubTableTitleZh": "架构包地图与机制问题速查表",
    "hubRows": [
      {
        "label": "一切皆插件边界",
        "value": "DSH 基于 Cordis 组织插件与生命周期能力",
        "href": "/dsharness-guide/arch/overview/"
      },
      {
        "label": "桌面壳定位",
        "value": "桌面端是 dsh Web 应用外的 Electron 壳，Electron 版本 44.11.5",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "Host 与窗口关系",
        "value": "窗口隐藏后 Host 继续驻留运行，直到完全退出进程",
        "href": "/dsharness-guide/arch/turn-lifecycle/"
      },
      {
        "label": "单实例锁机制",
        "value": "桌面端请求单实例锁，二次启动触发聚焦已有窗口并退出新进程",
        "href": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md"
      },
      {
        "label": "二次启动实测",
        "value": "托盘「打开 DeepSeek Harness」唤回原窗口句柄，不新建窗口",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "一轮生命周期入口",
        "value": "用户消息进入 Agent Loop 后经历模型请求与工具调用阶段",
        "href": "/dsharness-guide/arch/turn-lifecycle/"
      },
      {
        "label": "可逆效应模型",
        "value": "Cordis 效应登记在插件上下文上并支持卸载回滚",
        "href": "/dsharness-guide/arch/reversible-effects/"
      },
      {
        "label": "能力 seam 定义",
        "value": "模型、沙箱、工具等通过能力接口替换实现",
        "href": "/dsharness-guide/arch/seams/"
      },
      {
        "label": "工具执行流水线",
        "value": "工具调用经过参数校验、权限确认与执行回写环节",
        "href": "/dsharness-guide/arch/tool-pipeline/"
      },
      {
        "label": "权限确认位置",
        "value": "工具调用确认策略受权限范围与审查设置影响",
        "href": "/dsharness-guide/use/modes-permissions/"
      },
      {
        "label": "子系统持久化",
        "value": "会话持久化存储格式以官方 persistence 目录说明为准",
        "href": "/dsharness-guide/arch/subsystems/"
      },
      {
        "label": "会话与设置共享",
        "value": "桌面与 CLI 共享 $DSH_HOME 下的会话、设置、凭据与工作区",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "插件激活隔离",
        "value": "插件激活状态与锁文件在桌面端与独立 CLI 之间各自独立",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "扩展点定位手册",
        "value": "按修改目标查询扩展点的路径对应官方 docs/cookbook",
        "href": "/dsharness-guide/arch/cookbook/"
      },
      {
        "label": "能力清单字段",
        "value": "工具清单与配置目录均有官方生成文档可查",
        "href": "/dsharness-guide/reference/cli-config/"
      },
      {
        "label": "端口冲突条件",
        "value": "默认随机端口不撞 3080；手动 patch 固定端口可能触发 EADDRINUSE",
        "href": "/dsharness-guide/install/public-deployment/"
      },
      {
        "label": "EADDRINUSE 处理",
        "value": "监听地址被占用时按提示退出占用端口的其他 DSH 实例",
        "href": "https://www.agidsh.com/troubleshooting/#desktop-official"
      },
      {
        "label": "内网绑定地址",
        "value": "桌面 Host 默认绑定 127.0.0.1 仅本机访问",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "更新与运行任务",
        "value": "安装重启前提示将被中断的运行中任务，由用户确认后继续",
        "href": "/dsharness-guide/install/version-upgrade/"
      },
      {
        "label": "插件与模型解耦",
        "value": "更换模型提供方与启用插件属于两个独立配置面",
        "href": "/dsharness-guide/install/providers/"
      },
      {
        "label": "架构速查来源",
        "value": "源码地图与机制说明全部钉在固定 commit 核对",
        "href": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md"
      }
    ]
  },
  {
    "key": "reference",
    "slug": "reference",
    "titleZh": "速查与术语",
    "hubHref": "/dsharness-guide/reference/",
    "wave": 1,
    "hubStatus": "online",
    "hubTableTitleZh": "术语与硬速查入口表",
    "hubRows": [
      {
        "label": "官方术语表来源",
        "value": "术语定义对齐官方 docs/glossary.zh.md 固定 commit",
        "href": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/glossary.zh.md"
      },
      {
        "label": "「自定义插件索引」",
        "value": "界面准确开关名，不使用笼统叫法",
        "href": "/dsharness-guide/reference/glossary/"
      },
      {
        "label": "「正式版 / 开发版」",
        "value": "设置中更新渠道中文下拉名（对应文档 stable / develop）",
        "href": "/dsharness-guide/reference/glossary/"
      },
      {
        "label": "「每日构建」",
        "value": "连续点击五次当前版本解锁的构建渠道中文名称",
        "href": "/dsharness-guide/reference/glossary/"
      },
      {
        "label": "「Desktop 命令」",
        "value": "「管理 dsh 命令…」弹窗正文对终端命令的中文称呼",
        "href": "/dsharness-guide/reference/glossary/"
      },
      {
        "label": "「工作区内修改」",
        "value": "输入区权限范围下拉实机显示项",
        "href": "/dsharness-guide/reference/glossary/"
      },
      {
        "label": "「智能体模式」",
        "value": "0.4.1-alpha.1 起会话模式名称，聊天与传统模式在高级设置单独开关",
        "href": "/dsharness-guide/reference/glossary/"
      },
      {
        "label": "「对话 / 轨迹」",
        "value": "会话详情顶部两个视图标签",
        "href": "/dsharness-guide/reference/glossary/"
      },
      {
        "label": "「无法读取此索引」",
        "value": "插件「发现」页索引拉取失败的红字提示原文",
        "href": "/dsharness-guide/plugins/index-source/"
      },
      {
        "label": "CLI 参数速查来源",
        "value": "命令行参数对齐官方 docs/cli-help.zh.md 固定 commit",
        "href": "/dsharness-guide/reference/cli-config/"
      },
      {
        "label": "配置字段速查来源",
        "value": "配置项名称与默认值对齐官方 docs/config-catalog.zh.md",
        "href": "/dsharness-guide/reference/cli-config/"
      },
      {
        "label": "DSH_HOME 默认值",
        "value": "未设置环境变量 DSH_HOME 时为 ~/.dsh",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "凭据文件名",
        "value": "默认 .credentials.yaml（位于 DSH_HOME 下）",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "日志文件命名",
        "value": "crash-<UTC时间>-<source>.log",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "日志 Windows 路径",
        "value": "%APPDATA%\\@deepseek-ai\\dsh-desktop\\logs",
        "href": "/dsharness-guide/reference/cli-config/"
      },
      {
        "label": "日志 macOS 路径",
        "value": "~/Library/Logs/DeepSeek Harness",
        "href": "/dsharness-guide/reference/cli-config/"
      },
      {
        "label": "Web 默认端口",
        "value": "独立 CLI Web 默认端口 3080，桌面 Host 用随机端口",
        "href": "/dsharness-guide/install/web-ui/"
      },
      {
        "label": "桌面安装包精确字节数",
        "value": "Win x64 313,306,880 字节；macOS arm64 287,481,255 字节；Linux AppImage 411,680,540 字节（0.4.0-rc.2）",
        "href": "https://www.deepseek.com/download/"
      },
      {
        "label": "产品定位核对来源",
        "value": "官网产品页对 DeepSeek Harness 的定位表述",
        "href": "https://www.deepseek.com/harness/"
      },
      {
        "label": "横向机制对照边界",
        "value": "与 Claude Code、Codex 仅列三家官方文档可核验机制项",
        "href": "/dsharness-guide/reference/compare/"
      },
      {
        "label": "事实核对表结构",
        "value": "每课列出事实编号、陈述、适用版本/平台与来源链接",
        "href": "/dsharness-guide/install/desktop-app/"
      },
      {
        "label": "排错指纹速查",
        "value": `本站 ${TROUBLES.length} 条终端/Web 指纹与 D01–D05 桌面专题入口`,
        "href": "https://www.agidsh.com/troubleshooting/"
      }
    ]
  }
];

export const GUIDE_LEAVES: GuideLeafDef[] = [
  {
    "section": "install",
    "slug": "desktop-app",
    "href": "/dsharness-guide/install/desktop-app/",
    "h1": "官方桌面客户端安装与界面功能",
    "level": "A",
    "wave": 1,
    "sourceNoteZh": "对齐 apps/desktop/README.zh.md 固定 commit、桌面实机核对与安装包 HEAD 核对",
    "legacyKeys": [
      "quickstart/11-desktop-app"
    ]
  },
  {
    "section": "install",
    "slug": "desktop-uninstall",
    "href": "/dsharness-guide/install/desktop-uninstall/",
    "h1": "桌面端卸载步骤与数据残留清理",
    "level": "B",
    "wave": 1,
    "sourceNoteZh": "对齐官方卸载清理文档与卸载注册表只读核对",
    "legacyKeys": []
  },
  {
    "section": "install",
    "slug": "web-ui",
    "href": "/dsharness-guide/install/web-ui/",
    "h1": "Web UI 启动命令与首次配置步骤",
    "level": "A",
    "wave": 1,
    "sourceNoteZh": "对齐官方起步文档与 npx 实跑记录",
    "legacyKeys": [
      "impression/05-quick-try",
      "quickstart/01-index"
    ]
  },
  {
    "section": "install",
    "slug": "providers",
    "href": "/dsharness-guide/install/providers/",
    "h1": "配置模型：DeepSeek 接口与第三方模型接入",
    "level": "A",
    "wave": 1,
    "sourceNoteZh": "对齐官方 providers.zh.md 与实机配置核对",
    "legacyKeys": [
      "quickstart/02-providers"
    ]
  },
  {
    "section": "install",
    "slug": "network-proxy",
    "href": "/dsharness-guide/install/network-proxy/",
    "h1": "网络代理环境变量配置与连通性排查",
    "level": "B",
    "wave": 2,
    "sourceNoteZh": "对齐官方 network-proxy.zh.md 与环境变量实测",
    "legacyKeys": [
      "quickstart/03-network-proxy"
    ]
  },
  {
    "section": "install",
    "slug": "public-deployment",
    "href": "/dsharness-guide/install/public-deployment/",
    "h1": "公网部署监听地址、鉴权与反向代理设置",
    "level": "B",
    "wave": 2,
    "sourceNoteZh": "对齐官方部署文档与监听/反代行为核对",
    "legacyKeys": [
      "quickstart/04-public-deployments"
    ]
  },
  {
    "section": "install",
    "slug": "version-upgrade",
    "href": "/dsharness-guide/install/version-upgrade/",
    "h1": "版本号核对、升级渠道与版本升级说明",
    "level": "B",
    "wave": 2,
    "sourceNoteZh": "对齐官方升级说明、Release 记录与桌面关于面板",
    "legacyKeys": []
  },
  {
    "section": "use",
    "slug": "chat-import",
    "href": "/dsharness-guide/use/chat-import/",
    "h1": "导入 DeepSeek 网页版聊天记录与接着对话",
    "level": "B",
    "wave": 2,
    "sourceNoteZh": "对齐官方 deepseek-chat-import 文档与实机核对",
    "legacyKeys": [
      "quickstart/05-deepseek-chat-import"
    ]
  },
  {
    "section": "use",
    "slug": "modes-permissions",
    "href": "/dsharness-guide/use/modes-permissions/",
    "h1": "运行模式预设与权限范围设置",
    "level": "A",
    "wave": 2,
    "sourceNoteZh": "对齐官方模式说明与实机权限下拉/开关核对",
    "legacyKeys": [
      "cases/05-creator"
    ]
  },
  {
    "section": "use",
    "slug": "schedule",
    "href": "/dsharness-guide/use/schedule/",
    "h1": "会话内定时提醒设置与触发条件",
    "level": "B",
    "wave": 2,
    "sourceNoteZh": "对齐官方 schedule 文档与桌面运行态触发限制",
    "legacyKeys": [
      "quickstart/08-schedule"
    ]
  },
  {
    "section": "use",
    "slug": "memory-mcp",
    "href": "/dsharness-guide/use/memory-mcp/",
    "h1": "记忆 MCP 接入与存储位置",
    "level": "B",
    "wave": 2,
    "sourceNoteZh": "对齐官方记忆 MCP 配置文档固定 commit",
    "legacyKeys": [
      "quickstart/09-mcp-memory"
    ]
  },
  {
    "section": "use",
    "slug": "python-sdk",
    "href": "/dsharness-guide/use/python-sdk/",
    "h1": "Python SDK 安装与同步调用示例",
    "level": "B",
    "wave": 4,
    "sourceNoteZh": "对齐官方 Python SDK 文档与实跑输出",
    "legacyKeys": [
      "quickstart/06-python-sdk"
    ]
  },
  {
    "section": "use",
    "slug": "github-review",
    "href": "/dsharness-guide/use/github-review/",
    "h1": "GitHub 评审会话配置与运行方式",
    "level": "B",
    "wave": 4,
    "sourceNoteZh": "对齐官方 GitHub 评审文档固定 commit",
    "legacyKeys": [
      "quickstart/07-github-review"
    ]
  },
  {
    "section": "use",
    "slug": "computer-use",
    "href": "/dsharness-guide/use/computer-use/",
    "h1": "Computer Use 键鼠控制配置与边界",
    "level": "B",
    "wave": 4,
    "sourceNoteZh": "对齐官方 computer-use 文档与本机原生组件核对",
    "legacyKeys": []
  },
  {
    "section": "plugins",
    "slug": "index-source",
    "href": "/dsharness-guide/plugins/index-source/",
    "h1": "插件索引源添加方法与索引 JSON 格式",
    "level": "B",
    "wave": 1,
    "sourceNoteZh": "对齐官方 plugin-market 文档与本站 index/top-rank 实时数据",
    "legacyKeys": [
      "quickstart/10-plugin-market",
      "ecosystem/03-catalog"
    ]
  },
  {
    "section": "plugins",
    "slug": "find-and-verify",
    "href": "/dsharness-guide/plugins/find-and-verify/",
    "h1": "查找插件与核对兼容性、权限和扫描结果",
    "level": "B",
    "wave": 3,
    "sourceNoteZh": "对齐插件确认框规则与本站 L0/TRACE-DSH 字段数据",
    "legacyKeys": [
      "ecosystem/02-find",
      "ecosystem/05-health"
    ]
  },
  {
    "section": "plugins",
    "slug": "clients-and-tools",
    "href": "/dsharness-guide/plugins/clients-and-tools/",
    "h1": "第三方客户端与周边工具信息核对表",
    "level": "S",
    "wave": 3,
    "sourceNoteZh": "逐仓核对运行方式、许可证与提交时间",
    "legacyKeys": [
      "resources/03-clients",
      "resources/06-integrations",
      "resources/07-devtools"
    ]
  },
  {
    "section": "develop",
    "slug": "first-plugin",
    "href": "/dsharness-guide/develop/first-plugin/",
    "h1": "编写第一个 DSH 插件：目录与代码挂载点",
    "level": "A",
    "wave": 3,
    "sourceNoteZh": "对齐官方插件基础开发文档与本地跑通核对",
    "legacyKeys": [
      "development/01-index",
      "development/02-first-plugin"
    ]
  },
  {
    "section": "develop",
    "slug": "config",
    "href": "/dsharness-guide/develop/config/",
    "h1": "插件配置 Schema 与热更新行为",
    "level": "A",
    "wave": 3,
    "sourceNoteZh": "对齐官方插件配置文档与配置目录",
    "legacyKeys": [
      "development/03-config"
    ]
  },
  {
    "section": "develop",
    "slug": "tools",
    "href": "/dsharness-guide/develop/tools/",
    "h1": "自定义工具注册与参数 Schema 定义",
    "level": "A",
    "wave": 3,
    "sourceNoteZh": "对齐官方工具定义文档与工具目录",
    "legacyKeys": [
      "development/04-tools",
      "cases/02-arxiv",
      "cases/03-url-meta"
    ]
  },
  {
    "section": "develop",
    "slug": "services-events",
    "href": "/dsharness-guide/develop/services-events/",
    "h1": "服务、事件与插件上下文 ctx 用法",
    "level": "B",
    "wave": 3,
    "sourceNoteZh": "对齐官方 service 与 events 开发文档",
    "legacyKeys": [
      "development/05-framework"
    ]
  },
  {
    "section": "develop",
    "slug": "cordis-basics",
    "href": "/dsharness-guide/develop/cordis-basics/",
    "h1": "Cordis 插件开发基础练习",
    "level": "B",
    "wave": 3,
    "sourceNoteZh": "对齐官方 docs/cordis-tutorial 固定 commit",
    "legacyKeys": [
      "development/06-cordis-tutorial"
    ]
  },
  {
    "section": "develop",
    "slug": "advanced-patterns",
    "href": "/dsharness-guide/develop/advanced-patterns/",
    "h1": "动态插件加载与自定义 LLM 适配器",
    "level": "B",
    "wave": 3,
    "sourceNoteZh": "对齐官方 practice 开发文档固定 commit",
    "legacyKeys": [
      "development/07-practice"
    ]
  },
  {
    "section": "develop",
    "slug": "publish",
    "href": "/dsharness-guide/develop/publish/",
    "h1": "插件打包发布与兼容性版本声明",
    "level": "B",
    "wave": 3,
    "sourceNoteZh": "对齐官方发布文档与 engines.dsh 校验",
    "legacyKeys": [
      "development/08-publish",
      "ecosystem/04-publish"
    ]
  },
  {
    "section": "develop",
    "slug": "testing",
    "href": "/dsharness-guide/develop/testing/",
    "h1": "插件测试方法与调试命令",
    "level": "B",
    "wave": 3,
    "sourceNoteZh": "对齐官方 docs/testing.zh.md 与本地测试输出",
    "legacyKeys": []
  },
  {
    "section": "arch",
    "slug": "overview",
    "href": "/dsharness-guide/arch/overview/",
    "h1": "一切皆插件的运行时结构与包组成",
    "level": "B",
    "wave": 4,
    "sourceNoteZh": "对齐官方 architecture 文档与包目录实列",
    "legacyKeys": [
      "impression/02-why-plugins",
      "reference/01-index"
    ]
  },
  {
    "section": "arch",
    "slug": "turn-lifecycle",
    "href": "/dsharness-guide/arch/turn-lifecycle/",
    "h1": "一轮对话的执行流程（Agent Loop 各阶段）",
    "level": "A",
    "wave": 4,
    "sourceNoteZh": "对齐官方 agent-lifecycle 文档与源码行号",
    "legacyKeys": [
      "reference/02-lifecycle"
    ]
  },
  {
    "section": "arch",
    "slug": "reversible-effects",
    "href": "/dsharness-guide/arch/reversible-effects/",
    "h1": "Cordis 可逆效应原理与回滚边界",
    "level": "A",
    "wave": 4,
    "sourceNoteZh": "对齐官方 Cordis 入门文档与论文原文边界",
    "legacyKeys": [
      "reference/03-cordis"
    ]
  },
  {
    "section": "arch",
    "slug": "seams",
    "href": "/dsharness-guide/arch/seams/",
    "h1": "能力 seam：模型、沙箱与工具实现替换机制",
    "level": "B",
    "wave": 4,
    "sourceNoteZh": "对齐官方 capability-seams 文档固定 commit",
    "legacyKeys": [
      "reference/04-seams"
    ]
  },
  {
    "section": "arch",
    "slug": "tool-pipeline",
    "href": "/dsharness-guide/arch/tool-pipeline/",
    "h1": "工具目录与工具调用执行流水线",
    "level": "B",
    "wave": 4,
    "sourceNoteZh": "对齐官方工具目录与流水线文档",
    "legacyKeys": [
      "reference/05-tools"
    ]
  },
  {
    "section": "arch",
    "slug": "subsystems",
    "href": "/dsharness-guide/arch/subsystems/",
    "h1": "子系统清单与会话持久化存储结构",
    "level": "B",
    "wave": 4,
    "sourceNoteZh": "对齐官方持久化目录与子系统文档",
    "legacyKeys": [
      "reference/06-subsystems"
    ]
  },
  {
    "section": "arch",
    "slug": "cookbook",
    "href": "/dsharness-guide/arch/cookbook/",
    "h1": "扩展开发手册：按修改目标定位扩展点",
    "level": "B",
    "wave": 4,
    "sourceNoteZh": "对齐官方 docs/cookbook 目录固定 commit",
    "legacyKeys": [
      "reference/07-cookbook"
    ]
  },
  {
    "section": "reference",
    "slug": "glossary",
    "href": "/dsharness-guide/reference/glossary/",
    "h1": "DSH 术语表（按字母与分类检索）",
    "level": "S",
    "wave": 1,
    "sourceNoteZh": "对齐官方 glossary.zh.md 固定 commit 与实机中文词对照",
    "legacyKeys": [
      "glossary/01-index",
      "glossary/02-foundations",
      "glossary/03-assembly",
      "glossary/04-work",
      "glossary/05-shapes",
      "glossary/06-confusions"
    ]
  },
  {
    "section": "reference",
    "slug": "cli-config",
    "href": "/dsharness-guide/reference/cli-config/",
    "h1": "CLI 命令参数与配置文件字段速查",
    "level": "S",
    "wave": 4,
    "sourceNoteZh": "对齐官方 cli-help 与 config-catalog 固定 commit",
    "legacyKeys": []
  },
  {
    "section": "reference",
    "slug": "positioning",
    "href": "/dsharness-guide/reference/positioning/",
    "h1": "DeepSeek Harness 是什么、功能范围与已知限制",
    "level": "B",
    "wave": 4,
    "sourceNoteZh": "对齐官网产品页与桌面 SSOT 边界事实",
    "legacyKeys": [
      "impression/01-index",
      "impression/04-what-it-does"
    ]
  },
  {
    "section": "reference",
    "slug": "compare",
    "href": "/dsharness-guide/reference/compare/",
    "h1": "DSH、Claude Code、Codex 扩展与运行机制事实对照",
    "level": "B",
    "wave": 4,
    "sourceNoteZh": "仅列三家官方公开文档可核验机制项",
    "legacyKeys": [
      "impression/03-compare"
    ]
  }
];

/** 所有计划内新指南 URL（含总览、导学与叶子页） */
export const ALL_PLANNED_GUIDE_URLS: string[] = [
	GUIDE_ROOT.href,
	...GUIDE_SECTIONS.map((s) => s.hubHref),
	...GUIDE_LEAVES.map((l) => l.href),
];
