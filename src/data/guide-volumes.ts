/**
 * DSHarness Guide 子文档站「卷」定义。
 *
 * 一个卷 = 指南首页一个 Tab 背后的子文档站（侧栏 + 多子页）。
 * 加卷 / 加子页只需改这张表，DocSite 组件与动态路由都按表渲染。
 */

export type VolumeKey =
  | "impression"
  | "quickstart"
  | "development"
  | "reference"
  | "glossary"
  | "cases"
  | "ecosystem"
  | "resources";

export interface PageDef {
  /** URL 片段，也是内容文件 stem */
  slug: string;
  en: string;
  zh: string;
}

export interface VolumeDef {
  key: VolumeKey;
  en: string;
  zh: string;
  /** 卷的 tone，与 theme-neo.css 的 --neo-* 同名 */
  tone: string;
  descEn: string;
  descZh: string;
  /** 侧栏底部说明 */
  footEn: string;
  footZh: string;
  pages: PageDef[];
}

export const VOLUMES: Record<VolumeKey, VolumeDef> = {
  impression: {
    key: "impression",
    en: "Impression",
    zh: "印象",
    tone: "pink",
    descEn:
      "What DeepSeek Harness is, why it is built as plugins, and how it compares with Claude Code and Codex.",
    descZh: "DeepSeek Harness 是什么、为什么做成插件，以及它和 Claude Code、Codex 的差别。",
    footEn: "6 pages · position, design rationale, honest limits",
    footZh: "共 6 页 · 定位、设计动机、不回避短板",
    pages: [
      { slug: "01-index", en: "What DeepSeek Harness is", zh: "DeepSeek Harness 是什么" },
      { slug: "02-why-plugins", en: "Why everything is a plugin", zh: "为什么一切皆插件" },
      { slug: "03-compare", en: "vs Claude Code and Codex", zh: "和 Claude Code、Codex 有什么不同" },
      { slug: "04-what-it-does", en: "What it does, and its real limits", zh: "能做什么，以及真实的短板" },
      { slug: "05-quick-try", en: "Try it in three minutes", zh: "三分钟跑起来" },
      { slug: "06-sources", en: "Sources and further reading", zh: "延伸阅读与出处" },
    ],
  },

  quickstart: {
    key: "quickstart",
    en: "Quick start",
    zh: "快速入门",
    tone: "lime",
    descEn:
      "DeepSeek Harness quick start guide: setup, models, proxy, SDK, automation, and plugins.",
    descZh: "DeepSeek Harness 快速入门：官方桌面客户端、Web UI 安装、配置模型、代理、SDK、自动化与插件。",
    footEn: "11 pages · official desktop app + Web UI",
    footZh: "共 11 页 · 含官方桌面客户端安装与卸载",
    pages: [
      { slug: "01-index", en: "Web UI quick start", zh: "使用 Web UI" },
      { slug: "02-providers", en: "Configure models", zh: "配置模型" },
      { slug: "03-network-proxy", en: "Network proxy", zh: "网络代理" },
      { slug: "04-public-deployments", en: "Public deployments", zh: "公开部署" },
      { slug: "05-deepseek-chat-import", en: "Import DeepSeek chats", zh: "导入 DeepSeek 对话" },
      { slug: "06-python-sdk", en: "Python SDK", zh: "Python SDK" },
      { slug: "07-github-review", en: "GitHub review sessions", zh: "GitHub 评审会话" },
      { slug: "08-schedule", en: "In-session reminders", zh: "会话内提醒" },
      { slug: "09-mcp-memory", en: "Memory MCP", zh: "记忆 MCP" },
      { slug: "10-plugin-market", en: "Plugin market", zh: "插件索引" },
      { slug: "11-desktop-app", en: "Official desktop app", zh: "官方桌面客户端" },
    ],
  },

  development: {
    key: "development",
    en: "Development",
    zh: "上手开发",
    tone: "cyan",
    descEn:
      "Write your first DeepSeek Harness plugin: project layout, config surface, tools, and Cordis patterns.",
    descZh: "写第一个 DeepSeek Harness 插件：工程结构、配置面、工具与 Cordis 模式。",
    footEn: "8 pages · official docs reorganized for builders",
    footZh: "共 8 页 · 官方文档按开发者视角重组",
    pages: [
      { slug: "01-index", en: "Where your code plugs in", zh: "你的代码挂在哪里" },
      { slug: "02-first-plugin", en: "First plugin in 15 lines", zh: "15 行写第一个插件" },
      { slug: "03-config", en: "Plugin config", zh: "插件配置" },
      { slug: "04-tools", en: "Add a tool", zh: "添加工具" },
      { slug: "05-framework", en: "Services, events, and ctx", zh: "服务、事件与 ctx" },
      { slug: "06-cordis-tutorial", en: "Cordis in seven steps", zh: "Cordis 七步教程" },
      { slug: "07-practice", en: "Practice: dynamic plugins and LLM adapters", zh: "实战：动态插件与 LLM 适配器" },
      { slug: "08-publish", en: "Publish and the four undocumented things", zh: "发布，以及文档没明说的四件事" },
    ],
  },

  reference: {
    key: "reference",
    en: "Reference",
    zh: "实战深入",
    tone: "orange",
    descEn:
      "Go deeper: the agent lifecycle, capability seams, tool pipeline, and the subsystem map.",
    descZh: "往深里看：智能体生命周期、能力 seam、工具执行流水线与子系统地图。",
    footEn: "8 pages · architecture tracks, mapped to source",
    footZh: "共 8 页 · 架构主线，逐条对应源码",
    pages: [
      { slug: "01-index", en: "Architecture at a glance", zh: "架构总览" },
      { slug: "02-lifecycle", en: "One turn, end to end", zh: "一轮是怎么转的" },
      { slug: "03-cordis", en: "Cordis: reversible effects", zh: "Cordis：可逆效应" },
      { slug: "04-seams", en: "Capability seams", zh: "能力 seam：能力怎么换" },
      { slug: "05-tools", en: "Tool catalog and pipeline", zh: "工具目录与执行流水线" },
      { slug: "06-subsystems", en: "Subsystem map", zh: "子系统地图" },
      { slug: "07-cookbook", en: "Extension cookbook", zh: "扩展手册" },
      { slug: "08-tour", en: "16-step guided tour", zh: "16 步导览" },
    ],
  },

  glossary: {
    key: "glossary",
    en: "Glossary",
    zh: "术语",
    tone: "mint",
    descEn: "Every term you keep meeting, in one plain sentence.",
    descZh: "每个反复遇到的词，一句话说清。",
    footEn: "6 pages · plain-language lookup",
    footZh: "共 6 页 · 白话查表",
    pages: [
      { slug: "01-index", en: "How to use this glossary", zh: "怎么用这本术语表" },
      { slug: "02-foundations", en: "Foundations", zh: "地基词" },
      { slug: "03-assembly", en: "Assembly", zh: "组装词" },
      { slug: "04-work", en: "Doing the work", zh: "干活词" },
      { slug: "05-shapes", en: "Forms and modes", zh: "形态与模式" },
      { slug: "06-confusions", en: "Three easy confusions", zh: "三个最容易混的" },
    ],
  },

  cases: {
    key: "cases",
    en: "Cases",
    zh: "案例",
    tone: "yellow",
    descEn: "Real builds: from a problem to a working plugin.",
    descZh: "真实例子：从一个问题到一个能用的插件。",
    footEn: "5 pages · community builds, with numbers",
    footZh: "共 5 页 · 社区真实构建，带数字",
    pages: [
      { slug: "01-index", en: "How to read these cases", zh: "怎么读这些案例" },
      { slug: "02-arxiv", en: "arXiv search plugin", zh: "arXiv 搜索插件" },
      { slug: "03-url-meta", en: "URL metadata tool", zh: "URL 元信息工具" },
      { slug: "04-audit", en: "Audit: 76 findings to 4 plugins", zh: "审计：76 条缺陷变 4 个插件" },
      { slug: "05-creator", en: "Creator mode in five steps", zh: "创造模式五步" },
    ],
  },

  ecosystem: {
    key: "ecosystem",
    en: "Ecosystem",
    zh: "生态",
    tone: "purple",
    descEn: "Plugins, adapters, and what the community has built.",
    descZh: "插件、适配器，以及社区已经造出来的东西。",
    footEn: "5 pages · a map, not a warehouse",
    footZh: "共 5 页 · 只做地图，不做仓库",
    pages: [
      { slug: "01-index", en: "The landscape", zh: "生态全貌" },
      { slug: "02-find", en: "Find what you need", zh: "按你要干的活找" },
      { slug: "03-catalog", en: "How the catalog works", zh: "插件索引是怎么运作的" },
      { slug: "04-publish", en: "Publish your plugin", zh: "发布你的插件" },
      { slug: "05-health", en: "Reading the numbers", zh: "怎么看这些数字" },
    ],
  },
  resources: {
    key: "resources",
    en: "Resources",
    zh: "资源",
    tone: "pink",
    descEn:
      "Community tutorials, clients, picked plugins, integrations, and dev tools — reconciled with our own index.",
    descZh:
      "社区教程、客户端、精选插件、外部集成与开发工具——逐条对回本站索引。",
    footEn: "7 pages · rewritten from a community list, checked against our index",
    footZh: "共 7 页 · 社区清单洗稿 + 本站索引核对",
    pages: [
      { slug: "01-index", en: "Resource map", zh: "资源地图" },
      { slug: "02-learn", en: "Tutorials & essays", zh: "教程与长文" },
      { slug: "03-clients", en: "Third-party clients", zh: "第三方客户端" },
      { slug: "04-plugins-core", en: "Picked plugins: workflow & context", zh: "插件精选：工作流" },
      { slug: "05-plugins-ui", en: "Picked plugins: UI & execution", zh: "插件精选：界面与执行" },
      { slug: "06-integrations", en: "Integrations", zh: "外部集成" },
      { slug: "07-devtools", en: "Dev & QA tools", zh: "开发与质检工具" },
    ],
  },
};

export const VOLUME_KEYS = Object.keys(VOLUMES) as VolumeKey[];

export function isVolumeKey(v: string): v is VolumeKey {
  return v in VOLUMES;
}

export function firstSlug(v: VolumeKey): string {
  return VOLUMES[v].pages[0].slug;
}
