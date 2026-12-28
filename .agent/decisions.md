# 决策日志（只追加，不修改旧条目）
格式: 日期 | 决策 | 理由
2026-12-25 | 删除 96 个已跟踪的 .bak* 备份文件（2,679,207 字节） | 体检判定可回滚（git 仓库 + 已跟踪 + 无未提交改动）；它们是手工备份却当正式文件入库，并被打进构建产物
2026-12-25 | 删除 5 个无人引用的样式：integration / theme-dark / theme-dark-extra / theme-neo / theme-y2k | 全站只引用 site / theme-blueprint / theme-playful / course-inline，其余是历次换肤遗留
2026-12-25 | 删除 5 个无引用模块：TriageCards.astro、WeeklyUpdates.astro、data/triage.ts、data/weekly.ts、utils/guide-links.ts | 全仓库无 import；删后构建与 6 项校验全绿
2026-12-25 | .gitignore 增加 *.bak* / *.orig / *.rej，并移除旧的 seed/*.bak-* 特例 | 备份文件曾绕过忽略规则进入仓库并随构建发布
2026-12-25 | typecheck 以基线记账 21 条，不改代码 | astro check 的 21 条类型错误清理前即存在、构建可通过；只减不增，修一条把上限调低一条
2026-12-25 | 新增 scripts/validate-public-copy.mjs 与 validate:publiccopy | 施工过程文案此前只有人工扫描、反复回流；改为源码级机器检查
2026-12-25 | 用站点现状重写 AGENTS.md（原为 EmDash 模板样板） | 旧说明书自称「无主题、勿做三栏阅读」，与双皮肤三栏首页矛盾
2026-12-25 | 探索用不变量限定为仅本站页面生效 | 随机点击会跳到外站（GitHub），外站没有本站皮肤属性，会误报 57 条违反
2026-12-26 | 阅读走廊 376 篇旧站文章改为标记删除（179 深读 + 197 快讯，中英共 752 条；本地与线上都做），保留《梁文锋语录全编》 | 用户确认要删；用 deleted_at 可恢复，避免整行抹掉；删前各自备份数据库；同步精简 corridor-cats.json 到 1 条
2026-12-26 | 阅读走廊改为 DSH 专题版面，/blog/ 与 /ai-news/ 共用；导航改「DSH 专题」，首页第 05 块清掉栏目直达与空快讯框 | 用户说明专题页以后承载 DSH 相关资讯；原九扇门/三过道/按月书架是为 376 篇资讯设计的，剩 1 篇时全在空转；保留 /blog/ 与文章详情 URL 不塌
2026-12-26 | 删除 corridor-doors.ts 与 corridor-cats.json，并移除 validate-copy.mjs 白名单条目 | 新专题页按时间倒序收录全部 DSH 资讯，不再使用九门分类；两文件已无任何引用
2026-12-26 | verify.config.json 的不变量守卫加上协议与端口判断 | 随机探索点到 mailto: 时 hostname 为空，旧守卫误把外站/非 http 协议当本站判定，导致 document-alive 误报
2026-12-28 | 禁词改为「零中文裸词 + 人群/选型精准短语 + 元话语壳标签（一句话总结等）」，并写入方法论：开篇直接写结论句本身不贴标签；引文块豁免 | 华哥拍板：写作质量靠方法论而非禁掉大量词；裸词误伤「替代/建议/总之」等技术事实与梁文锋逐字引语；替代/建议/适合等 6 词先移出，随后中文裸词整体清零
2026-12-28 | `/ai-news/` 列表 301 至 `/blog/`（详情 URL 保留），`/topics/` 与 `/topics/{slug}/` 专题 Hub 上线，`blog_posts`/`ai_news` 增加 9 个专题字段并接入 `validate:posts` | DSH 专题深化：4+1 栏目矩阵与 4 个首批专题聚合 blog_posts + ai_news + PLAYS 三源
