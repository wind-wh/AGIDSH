# 外部集成

**DSH 不该是一座孤岛。清单收了 21 条"把 DSH 接进别的系统"的方案：IM 机器人、云资源与数据库、模型服务、可观测与用量。它们大多能装，但凭据、账号和外发数据是这一组共同的入场费。**

## IM 与消息入口（5 条）

| 项目 | 是什么 | 星标 | 我们的核对 |
|---|---|---:|---|
| [dsh-im](/zh-CN/plugins/xmanrui-dsh-im/) | 一个 Bundle 统一管理十个 IM 渠道与 AI Office：多机器人、流式回复、工作区 / 会话绑定、远程审批与超时结果补发；MIT、`4.20.0`、Node 22.19+ | 4,020 | L0 通过 |
| [dsh-qqbot](/zh-CN/plugins/tencent-connect-dsh-qqbot/) | 腾讯团队维护的 QQ Bot：扫码绑定、私聊与群聊会话隔离、重启恢复；MIT、`0.1.0` | 653 | L0 通过 |
| [dsh-lark-bot](/zh-CN/plugins/plutokeating-dsh-lark-bot/) | 把本地 DSH 接入飞书 / Lark：流式卡片、工作区、会话恢复与审批；AGPL-3.0 | 45 | L0 通过 |
| [dsh-lark](/zh-CN/plugins/sugarforever-dsh-lark/) | 用飞书官方 Node SDK 与 WebSocket 长连接接入，无需公网回调；MIT、`v0.1.1` | 26 | L0 通过 |
| [dsh-imessage](/zh-CN/plugins/photon-hq-dsh-imessage/) | 通过 Photon 托管号码把一对一 iMessage 文本转成 DSH Prompt 并回发最终回答；MIT、`0.2.0`，固定 DSH `0.1.0-rc.6` | 26 | L0 通过 |

- **dsh-im 是这组体量最大的**：MIT、`4.20.0`、Node 22.19+；新版兼容未修改的原版 DSH `0.1.5-alpha.1` 并覆盖此前四个原版 Web profile，管理能力走公开的 `/api` Fetch 接口，不用改或重编译 DSH。注意：授权聊天用户仍可触发模型与工具，工作区 / 会话列表可能暴露本机路径和敏感元数据，只该对可信用户开放。
- **飞书二选一**：dsh-lark 走官方 SDK + 长连接、默认只申请三项消息权限、凭据从环境变量读；dsh-lark-bot 功能更全（流式卡片、工作区、审批），但采用 AGPL-3.0，应用凭据以权限 `600` 的明文配置存在本机。
- **dsh-imessage 依赖托管服务**：要 Photon 账号与发送号码，消息会经过 Photon；断开只清本地状态，不删 Photon 云端资源。

## 云、数据与模型（11 条）

| 项目 | 是什么 | 星标 | 我们的核对 |
|---|---|---:|---|
| [dsh-oomol](/zh-CN/plugins/oomol-lab-dsh-oomol/) | 通过 OOMOL Connector 渐进式发现应用与 Action、检查 Schema、执行已连接的 SaaS 能力；MIT、`0.1.4` | 12 | L0 通过 |
| [Tencent Cloud ADP for DSH](/zh-CN/plugins/tencentcloudadp-tencent-adp-dsh-plugin/) | 腾讯云 ADP 团队：模型、混元 AI 搜索、API / MCP 插件市场、Skill 广场与已发布 ADP 应用集成；MIT、`0.1.1` | 6 | L0 通过 |
| [dsh-forge](/zh-CN/plugins/maxmilian-dsh-forge/) | 自托管 Gitea / Forgejo 只读工具：实例、仓库、Issue、分支、PR、Actions Run 与 Job Log；MIT、`0.3.3` | 4 | L0 通过 |
| [dsh-sonarqube](/zh-CN/plugins/maxmilian-dsh-sonarqube/) | 只读查询 SonarQube Community Build 的 Quality Gate、Issue、Security Hotspot、覆盖率与重复率；MIT、`0.1.0` | 2 | L0 通过 |
| [Milvus for DSH](/zh-CN/plugins/zilliztech-dsh-milvus/) | Zilliz 团队维护的 Milvus / Zilliz Cloud 只读集成：集合、Schema、精确 / 标量查询、Dense、BM25、Hybrid Search；Apache-2.0、`0.1.3` | 5 | L0 通过 |
| [Rapid-MLX DSH Provider](/zh-CN/plugins/raullenchai-rapid-mlx-dsh-provider/) | 从本机 Rapid-MLX 的 `/v1/models` 读取模型能力、推理模式与上下文窗口，免手写 Provider 元数据；Apache-2.0，早期 | 67 | L0 通过 |
| [Sealos Skills](/zh-CN/plugins/labring-sealos-skills/) | 应用部署、数据库、对象存储等 8 个云原生 Skills；会操作外部 Sealos Cloud 资源，需账号与凭据 | 86 | L0 注意 |
| [Ollama](https://github.com/ollama/ollama/blob/main/docs/integrations/deepseek-harness.mdx) | Ollama 官方启动方式（不是 DeepSeek 官方发行包）：`ollama launch dsh` 安装启动、选 Ollama 模型并配置 Web 搜索；独立设置写 `~/.ollama/launch/dsh/settings.yaml` | — | 未收录 |
| [Open Design](https://github.com/nexu-io/open-design) | 本地优先的开源设计应用，通过原生 DSH Runtime 适配提供结构化流式输出、模型发现、取消与会话恢复；Apache-2.0 | — | 未收录 |
| [HarnessRouter](https://github.com/HarnessRouter/harnessrouter) | 把 Codex、Claude Code、Hermes、Pi 与 DSH 暴露为本机统一 UHP API 和控制台的自托管容器；Apache-2.0、`v0.9.1`，早期 | — | 未收录 |
| [dsh-multica-runtime](https://github.com/forrestchang/dsh-multica-runtime) | 连接 Multica 与 DSH 的早期运行时桥接；包标记 `private` / `UNLICENSED` | — | 未收录 |

- **凭据分了好几个平面**：Tencent Cloud ADP 的 Tool Key、SecretId / SecretKey、逐应用 AppKey 是三套凭据，变更类操作只在启用 `allowMutating` 后注册且仍需审批；Milvus 的 Token 与 Embedding Key 存只写 DSH Credentials，查询向量只在 Host 内存生成；Rapid-MLX 只连默认回环地址，需另跑 Rapid-MLX 并会拒图像输入。
- **卸载不等于断开**：OOMOL 的第三方 OAuth Token 留在 OOMOL，DSH 只存可撤销的 MCP Key，但卸载插件不会自动断开第三方账户，Action 执行目前也没有幂等键。
- **早期与独立产品居多**：Sealos Skills 的 `package.json` 写 MIT 但仓库根目录缺 `LICENSE` 文件，登录会写 `~/.sealos/kubeconfig`，部分流程需放宽沙箱；HarnessRouter 会覆盖内部私有字段、改写部分流式 Tool Call Delta，固定 Runtime 尚不含 MCP Client，未验证当前官方 `0.1.1-rc.2`，控制台默认口令必须改并配 TLS；Open Design 与 HarnessRouter 是大型独立产品，dsh-multica-runtime 还是 `private` / `UNLICENSED`，都不是普通插件。

## 可观测与用量（5 条）

| 项目 | 是什么 | 星标 | 我们的核对 |
|---|---|---:|---|
| [LoongSuite DSH Plugin](/zh-CN/plugins/loongsuite-dsh-plugin/) | 把 Agent Turn、模型调用、工具执行与 Token 使用转成 OpenTelemetry GenAI Trace，可发 Jaeger、Tempo、SigNoz、Langfuse 等 OTLP 后端；Apache-2.0、Beta | 32 | L0 通过 |
| [Tencent Cloud Agent Observability for DSH](/zh-CN/plugins/tencentcloud-tencentcloud-agentobs-sdk-dsh/) | 腾讯云团队维护的 CLS 直传可观测插件，无需 OTLP Collector，把 Session、Agent Loop、模型流与工具生命周期映射为五层 Trace；Apache-2.0、`0.0.1`，早期 | 15 | L0 通过 |
| [Token Monitor](https://github.com/Javis603/token-monitor) | 本地优先的跨平台桌面用量工具；`v0.47.0`，自 `v0.46.0` 起支持读 DSH 的 JSONL / Zstandard 会话，按回合展示 Token、Prompt 与工具记录；MIT | — | 未收录 |
| [dsh-wakatime](/zh-CN/plugins/dingyi222666-dsh-wakatime/) | 把 DSH 文件操作、AI 代码行数与项目耗时上报 WakaTime；MIT、`0.1.1`，早期 | 2 | L0 通过 |
| [Nowledge Mem](https://mem.nowledge.co/integrations/deepseek-harness) | 为 DSH 提供 Working Memory、提示时检索、MCP 工具与会话捕获；依赖外部 Nowledge Mem 产品与 `nmem` CLI | — | 未收录 |

- **外发数据要看清**：LoongSuite 内容采集默认关闭，开启后可能外发源码、凭据与个人数据；腾讯云 CLS 插件**默认会把 Prompt、Response 与工具参数 / 结果发到 CLS**，处理敏感仓库前应关闭 `captureContent` 并配最小权限与保留策略；Token Monitor 默认不发遥测，可选多设备同步只发汇总用量与账号 / 项目元数据，不发原始 Prompt、源码或凭据。
- **用量工具常要读本地会话日志**：Token Monitor 直接读 JSONL / Zstandard 会话；dsh-wakatime 需要 WakaTime API Key，会写 `~/.wakatime/dsh-wakatime/`，缺 CLI 时会自动下载或更新 `wakatime-cli`。
- **Nowledge Mem 与开源插件分开评估**：它依赖外部产品与 CLI，不是装完就本地闭环的插件。

## 这一组的四条通用检查

1. **凭据放哪？** 优先环境变量或 DSH Credentials；看到"明文写本地 Profile / 配置文件"（dsh-qqbot 绑定、dsh-lark-bot 凭据、dsh-forge Token）要知道具体位置。
2. **数据发给谁？** IM 插件会把对话发到外部平台；可观测插件可能把 Prompt 与工具输出发到云端。
3. **卸载干不干净？** 不少插件卸载只清本地状态，不删第三方云资源，也不断开 OAuth。
4. **权限给多大？** 会操作外部资源（Sealos、OOMOL、ADP）的插件，先给最小权限，再谈自动化。
