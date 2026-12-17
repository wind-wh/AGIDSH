# GitHub 评审会话

**装一个可选的 webhook overlay，PR 从草稿变为可评审时，DSH 自动建一个只读评审会话。**

这个方案给 `dsh web` 加一个带签名的 GitHub 端点。当指定仓库的 PR 从 draft 变成 ready for review，规则会在该仓库的 Web Workspace 下创建一个带标题的根 Session，并启动只读评审提示词。

## 前置条件

- 一个可被 DSH 注册为 Web Workspace 的本地 checkout
- 一个高熵的 GitHub webhook 密钥，通过 `DSH_GITHUB_WEBHOOK_SECRET` 凭据引用访问
- 一个把公网 URL 转发到 loopback 监听器的 TLS 反向代理或 tunnel
- GitHub webhook 订阅 **Pull requests** 事件，content type 为 `application/json`

overlay 默认用启动目录作 Workspace，监听 `127.0.0.1:3081`。可用 `DSH_GITHUB_REVIEW_WORKSPACE` 和 `DSH_GITHUB_WEBHOOK_PORT` 覆盖。

## 启动

先生成密钥，重启后继续用同一个值：

```sh
export DSH_GITHUB_WEBHOOK_SECRET="$(openssl rand -hex 32)"
printf '%s\n' "$DSH_GITHUB_WEBHOOK_SECRET"
```

把两个实验包装进 Web profile——profile 不会自动装 peer，GitHub 适配器需要显式安装 webhook 运行时：

```sh
dsh plugin --profile web add @deepseek-ai/dsh-webhook @deepseek-ai/dsh-webhook-github
export DSH_GITHUB_REVIEW_WORKSPACE=/path/to/deepseek-harness
dsh web --patch "${DSH_HOME:-$HOME/.dsh}/profiles/web/node_modules/@deepseek-ai/dsh-webhook-github/examples/github-review/cordis.yml"
```

> 示例随 GitHub 适配器发布，并从 profile 的安装目录加载——这样规则模块能解析该 profile 安装的 peer。**不要把规则单独放到 profile 之外的目录运行。**

要定制，把示例的两个文件复制到 `$DSH_HOME/profiles/web/github-review/`，改配置后把 `--patch` 指向复制的 `cordis.yml`。

## 暴露专用端点

主 Web UI 和 `/api` 仍在 3080。overlay 在隔离 realm 里挂第二个 WebServer，只注册 `POST /github`，其他路径一律 404。

Caddy 只暴露这个监听器：

```caddyfile
hooks.example.com {
  route {
    @github path /github
    reverse_proxy @github 127.0.0.1:3081
    respond 404
  }
}
```

GitHub 端配置：

```text
Payload URL:  https://hooks.example.com/github
Content type: application/json
Secret:       DSH_GITHUB_WEBHOOK_SECRET 的值
Events:       Pull requests
Active:       yes
```

## 规则会做什么、不会做什么

**只处理**这四个条件同时满足的交付：来源 `primary-github`、仓库 `deepseek-ai/deepseek-harness`、事件 `pull_request`、动作 `ready_for_review`。

它会：

- 把精确的 head SHA 和选定的 PR 字段传给评审提示词
- 把 JSON 标为**不受信任的元数据**
- 禁止修改文件、分支、PR 或 GitHub 状态
- 用 `standard` agent preset 和 `read-only` permission preset 建 Session
- 通过 `WorkspaceRegistry.create()` 规范化路径——首次交付时创建 Workspace，后续复用

**HTTP 响应刻意保守**：`202` 只表示签名和 JSON 已被接受、规则调用已在内存里调度。它**不**表示规则已匹配，也不表示 Session 已创建。

## 定制：程序化扩展

`run()` 是普通受信任 JavaScript，可以先查内部策略服务再决定是否建 Session：

```js
const response = await fetch('https://policy.internal/pr-review', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ repository: payload.repository.full_name }),
  signal,
})
if (!response.ok || (await response.json()).automaticReview !== true) return null
```

也可以把不同仓库映射到不同本地路径：

```js
const workspacePath = {
  'deepseek-ai/deepseek-harness': '/path/to/deepseek-harness',
  'deepseek-harness/dsh-sdk': '/path/to/dsh-sdk',
}[payload.repository.full_name]
if (workspacePath === undefined) return null
```

## 交付语义：三件要知道的事

1. **不存状态。** webhook runtime 不存储交付或执行状态。重复交付会再跑一次规则，可能再建一个 Session。崩溃会丢失尚未接纳提示词的规则调用。
2. **接纳之后归 Session 管。** 提示词一旦接纳，工作就由普通 Session 日志、持久化、Workspace 和 Agent 生命周期负责。
3. **密钥只验入站。** webhook 密钥只验证入站 GitHub 数据，**不会**给规则代码或 Agent 出站 GitHub 访问权——需要时单独配置。

> webhook 包不随 CLI 安装，也不出现在官方插件列表里。安装包和提供 overlay 是两个独立步骤。
