# Python SDK

**把 `dsh` 当子进程用——Python 通过 stdio 讲 JSON-RPC，给你一个不用写 async 的同步接口。**

本文讲怎么装已发布的 Python SDK、跑通极简示例，以及从自己的程序里定制同一个 `dsh` profile。

## 前置条件

- Python 3.10+
- Git
- Linux x64、Linux arm64、macOS 14+（arm64）或 Windows x64
- DeepSeek 兼容的 API endpoint 与凭据
- **隔离的 workspace 和隔离的 Harness home**（这条是安全要求，别跳过）

## 安装

Linux / macOS：

```sh
git clone https://github.com/deepseek-ai/deepseek-harness.git
cd deepseek-harness
python -m venv .venv
. .venv/bin/activate
python -m pip install deepseek-harness-sdk
```

Windows PowerShell：

```powershell
git clone https://github.com/deepseek-ai/deepseek-harness.git
Set-Location deepseek-harness
py -3.10 -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install deepseek-harness-sdk
```

装的内容包含匹配的原生运行时 wheel 和 `dsh` 命令。**普通 SDK 运行不需要系统 Node.js。**

## 跑通检入示例

先导出凭据（用兼容代理时再设 endpoint）：

```sh
export DEEPSEEK_API_KEY=sk-your-key-here
# export DEEPSEEK_BASE_URL=http://127.0.0.1:8000/v1
```

然后用**显式的 workspace 和 home** 跑一个任务：

```sh
python python/sdk/examples/minimal.py \
  --workspace /absolute/path/to/disposable-workspace \
  --dsh-home /absolute/path/to/example-dsh-home \
  --session-id example-001 \
  "Inspect the repository and fix the failing tests."
```

脚本打印最终响应。指定的 home 里会保存：

- 生成的 `sdk-minimal` profile
- 已安装插件
- `sessions/` 下未压缩的 JSONL 会话日志

> 示例和 SDK **绝不会静默读取 `~/.dsh`**。想隔离，就给显式路径。

## 在自己的程序里用

```python
from pathlib import Path
from deepseek_harness import DeepSeekHarness

workspace = Path("/absolute/path/to/disposable-workspace").resolve()
dsh_home = Path("/absolute/path/to/example-dsh-home").resolve()

with DeepSeekHarness(
    provider="deepseek-official",
    model="deepseek-v4-flash",
    max_tokens=49_152,
    cwd=str(workspace),
    dsh_home=str(dsh_home),
    profile="sdk-minimal",
) as harness:
    result = harness.run(
        "Inspect the repository and fix the failing tests.",
        session_id="example-001",
    )

print(result.final_response)
```

SDK 延迟启动内置的 `dsh --profile sdk-minimal` 进程，复用到上下文管理器退出。**没有独立的 Python 运行时 bin，也没有完整配置选项**——profile、它的持久 patch、home patch 和有序的 `patches` tuple 一起组成应用配置。

## 装插件 / 定义插件

要在 home 里持久保存依赖和 bundle 层，用 `dsh plugin`：

```sh
export DSH_HOME=/absolute/path/to/example-dsh-home
dsh --profile sdk-minimal --dump-default-config >/dev/null
dsh plugin --profile sdk-minimal add file:/absolute/path/to/my-plugin-bundle
```

第一个命令初始化独立的 `sdk-minimal` profile；第二个把包管理转发给 `pnpm`，记录所有导出 `dsh.bundle` 层的已安装包。

> 只有执行管理命令时才需要 `pnpm`；启动已安装的 SDK 不需要它。

- 持久配置变更 → 编辑 `$DSH_HOME/profiles/sdk-minimal/cordis.patch.yml`
- 单次启动变更 → 从 Python 传 patch 文件

另一个 profile 只有包含 `@deepseek-ai/dsh-sdk-app` 或其他 JSON-RPC server 配置项时才有效。缺 server 配置、无法解析的插件、非法 patch 会在启动时直接失败，**不会回退**到其他组合。

### 显式启用 `str_replace_editor`

运行时里有这个工具，但 `sdk-minimal` 的默认树不挂它。存成 `editor.patch.yml`：

```yaml
- insert:
    - id: tool-str-replace-editor
      name: '@deepseek-ai/dsh-tool-str-replace-editor'
```

构造时传 `patches=("/absolute/path/to/editor.patch.yml",)`，或写进 profile 的 `cordis.patch.yml` 持久保存。本地文件后端按运行时工作目录解析相对路径——**不会把访问限制在该目录内**。

### 启用 Team 模式

Team 要用标准 `sdk` profile（`sdk-minimal` 不含子代理和 Team 服务）。存成 `team-mode.yml`：

```yaml
- id: agent-team
  config:
    defaultEnabled: true
```

选 `profile="sdk"`，在 `patches` 里传绝对路径。该 patch 替换 `agent-team` 的**整个配置**，自定义 `maxTasks` 也要写进同一个映射。

> 恢复已有 Session 时保留它的模式，即使你关掉或移除 patch——模式是会话自己保存的。

## 理解极简 profile

| 属性 | 值 |
|---|---|
| 系统提示词 | `DSH_SYSTEM_PROMPT`，未设时 `You are a helpful software engineer assistant.` |
| 模型 | `--model` → `DSH_MODEL` → `deepseek-v4-flash` |
| 工具 | Linux/macOS 持久 `bash`、Windows `pwsh`，以及 `read_image` |
| Shell 超时 | 300 秒 |
| 可选运行时上下文 | 无 |
| 上下文压缩 | 自动，通过额外模型请求摘要较早历史 |
| 会话持久化 | `<dsh_home>/sessions` 下未压缩 JSONL |

它只含一个组合包，在空根上插入完整配置树，**不含 `dsh-base`**——所以基础 profile 以后新增的工具不会隐式出现。没有：文本文件工具、settings、托管凭据、OTel 遥测、Web 工具、subagent、本地指令发现。

> **安全要点**：DeepSeek 会话日志贡献器默认随请求上传**未接受的日志事件**（每次最多 8 MiB），在 profile patch 里设 `session-log-deepseek.enabled: false` 可关。shell 固定 `danger-full-access`，可以修改运行时可见的任何路径——**用一次性 checkout 或容器**。

已装的 wheel 仍打包完整 `web` profile 和前端产物。如果还需要浏览器应用，针对显式 `DSH_HOME` 单独跑 `dsh web`——`web` 是独立 CLI 应用，**不能**给 Python SDK client 提供服务。

## 三条实践建议

1. **隔离**：需要隔离 profile、插件、凭据、设置和会话时，用新的 home。
2. **会话**：独立工作用新的 session id；只有继续同一段持久对话时才复用 home + id。
3. **图片**：`read_image` 需要支持图片输入的路由；自动压缩保留完整 Session 日志。
