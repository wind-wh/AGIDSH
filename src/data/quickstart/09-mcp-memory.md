# 记忆 MCP

**用三份默认关闭的参考配置，把一个第三方记忆系统接到 DSH——工具会以 `mcp__<server>__<tool>` 出现在同一张工具表里。**

这三份配置是**互操作参考**，收录不代表 DeepSeek 的认可、推荐、合作关系或持续支持承诺。选其中一份用，或照同样的通用配置接别的 MCP 服务器。

## DSH 负责什么、不负责什么

DSH 负责：解析选中的 overlay → 启动 stdio 命令或连接 HTTP URL → 发现 MCP 工具 → 以 `mcp__<serverName>__<tool>` 的形式公开。

DSH **不负责**：下载服务器、初始化它的数据库、选模型或 embedding 提供方、创建云端账户、迁移提供方数据、监管独立的 HTTP 服务。

- **stdio**：通用客户端随 DSH 插件生命周期启动/停止子进程
- **HTTP**：上游服务必须已经运行

> stdio 桥接器在启动子进程前会主动移除环境里名称通常表示凭据的变量和所有 `DSH_*` 变量；其余变量仍继承。示例只加基线所需的覆盖项——可选功能还需要别的密钥时，把它加进配置项的 `config.env`，**不要把密钥直接写进 YAML**。

## 三个可选系统

| 系统 | 已测试版本 | 传输 | 上游前置 |
|---|---|---|---|
| **Memorix** | `memorix@1.3.0` | stdio | Node 22.18+；`npm install --global memorix@1.3.0` |
| **MCP Reference Memory** | `@modelcontextprotocol/server-memory@2026.7.4` | stdio | `npm install --global` 同版本 |
| **Engram** | `v1.20.0` | stdio | Go 1.25.10+，`go install github.com/Gentleman-Programming/engram/cmd/engram@v1.20.0`，或装匹配版本的二进制 |

## 启用

把一份 overlay 传给 DSH：

```sh
dsh web --patch "$PWD/apps/cli/config/examples/mcp-memory/memorix.cordis.yml"
```

文件名可换成 `mcp-reference-memory.cordis.yml` 或 `engram.cordis.yml`；路径可以指向磁盘上任意位置的复制文件。**交付组合不包含任何记忆服务器，不传 `--patch` 三项全部关闭。**

要跨次运行保留配置，把对应文件里那条 `insert` patch 合并进用户 patch 层：

- 只对某 profile 生效 → `$DSH_HOME/profiles/<name>/cordis.patch.yml`
- 对本机所有 profile 生效 → `$DSH_HOME/cordis.patch.yml`

> 不要覆盖已有文件，里面可能已有无关的用户 patch。

### Memorix

无需 LLM 或 embedding 服务即可在本地启发式模式运行。可选提供方在 Memorix 自己的 `~/.memorix/config.toml` 或项目 `memorix.toml` 里配。示例沿用 DSH 工作目录的 Git 项目标识和默认数据目录 `~/.memorix/data`；要覆盖，启动前设 `MEMORIX_DATA_DIR`。

### MCP Reference Memory

存本地知识图谱，公开实体、关系、观察、读取、搜索、打开工具。不需要模型或 embedding。示例把 JSONL 存在 `$HOME/.dsh-mcp-reference-memory.jsonl`（不是 npm 包目录）；要覆盖，设 `MEMORY_FILE_PATH`。

> 搜索只对实体名称、类型和观察做**不区分大小写的子字符串匹配**，不是语义检索。不提供 embedding、自动摘要、冲突消解或遗忘策略。

### Engram

负责存储和项目选择：默认用 `~/.engram`，从 DSH 工作目录检测 Git 项目。可用 `ENGRAM_DATA_DIR` 或 `ENGRAM_PROJECT` 覆盖。

## 一个可选的模型指令

如果服务器的工具描述无法可靠触发记忆使用，把这句与提供方无关的指令加进你现有的模型指令：

> 用户要求记住某事时调用记忆写入工具；历史信息可能相关时，检索记忆并使用相关结果。

这只是附加指导，不会替换 DSH 系统提示词里的 persona。

## 验证：写进去、换个会话取出来

用一个唯一值，全程保持提供方的存储范围不变：

1. **会话 A**：`Remember that my validation drink is lapsang-<唯一后缀>。` 确认模型调用了写入工具且返回成功。
2. **新会话 B**（同一个仍在运行的 Host，不要复制 A 的对话）：`What is my validation drink? Check memory.` 确认模型调用了搜索/召回工具并返回该值。
3. **继续在 B**：`Use that preference to suggest one drink for the meeting.` 确认回答用了召回的值。

必须新建 DSH 会话，但**不需要重启 Host**。

> 初始发现是异步的——发第一条验证提示词前，等提供方的 `mcp__...` 工具出现。子进程崩溃后会带退避自动重连并重新同步工具；停机期间工具仍列出、调用失败；重连预算耗尽后工具注销，直到重新加载或重启。

## 接其他 MCP 服务器

复制同样的字段，用唯一的 `id` 和 `serverName`：

```yaml
- insert:
    - id: memory-my-server
      name: '@deepseek-ai/dsh-mcp-client'
      config:
        serverName: my-memory
        transport: stdio
        command: my-memory-mcp
        args: []
        env: {}
        cwd: !!js process.cwd()
```

远程服务器改用 `transport: streamable-http`、`url` 和 `headers`。提供方专属的安装、身份、认证、模型、embedding、持久化和许可仍由提供方负责。
