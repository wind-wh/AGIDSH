# 三个最容易混的

**这三组词，官方文档里都出现过"看起来差不多"的表述，但实际含义差很远。搞混了会直接写错配置或代码。**

## 一、profile ≠ 模型配置

**看起来**：都在 `~/.dsh/` 下，都涉及"配什么模型"，都跟你启动时的设置有关。

**实际**：

| | profile | 模型配置 |
|---|---|---|
| 管什么 | 整个应用怎么组装（加载哪些 bundle、哪些插件、界面、权限） | 某个 provider 用哪个密钥、哪些模型 |
| 在哪 | `$DSH_HOME/profiles/<name>/` | profile 里 `llm-pi-ai` / `llm-deepseek` 的 `config` |
| 粒度 | 一整套 | 一行 |

**profile 是整套装配单，模型配置只是其中一行。**

**踩坑场景**：你说"我换了个 profile"，结果只是换了个模型——那不算换 profile。反过来，新建 profile 时如果忘了配模型，它会没有可用模型。

## 二、patch ≠ 深合并

**看起来**：patch 就是"补丁"，直觉上应该"只改我写的那几行，其余保留"。

**实际**：**一条 patch 按 `id` 定位条目，替换的是整个 `config` 块。**

举个例子。原来的条目是：

```yaml
- id: some-plugin
  config:
    timeout: 30000
    retries: 3
    fallback: true
```

你写一条 patch 想改 timeout：

```yaml
- id: some-plugin
  config:
    timeout: 60000
```

**结果不是** `timeout: 60000, retries: 3, fallback: true`，而是：

```yaml
- id: some-plugin
  config:
    timeout: 60000
```

**`retries` 和 `fallback` 都没了。**

**patch 是"整条替换"，不是"按字段覆盖"。**

**踩坑场景**：覆盖框架自带条目（比如 `agent-default-model`）时只写了一两个字段，结果把原有的其他设置抹掉了。**正确做法是把需要的字段全部重写一遍。**

## 三、SQLite ≠ 持久化载体

**看起来**：数据库嘛，会话数据当然存在里面。

**实际**：

| | 实际职责 |
|---|---|
| `session-persistence-jsonl` | **真正的持久化**——会话存成 JSONL 文件 |
| `session-query-sqlite` | 只是 `ctx.sessionQuery` 的**查询索引 Provider** |

**JSONL 是存的地方，SQLite 是查的索引。**

**踩坑场景**：

- 备份会话 → 要备份 **JSONL 文件**，备份 SQLite 库没用
- 清理磁盘 → 删 SQLite 不丢会话（可能重建索引），删 JSONL 就真丢了
- 迁移 → 搬 JSONL 才能带走历史

## 另外两个常见的半混淆

**service ≠ seam。** service 是一个挂在 ctx 上的具名能力（一层）；seam 是"可替换能力的完整三层"（Definition + Provider + Consumer）。官方对此有明确限定：**seam 绝不是一个角色。**

**turn ≠ round。** turn 是"一次把输入做完"（会话层）；round 是"外层策略迭代"（策略层）。「还剩 5 个 Goal Round」不等于"还能问 5 次"——每个 Round 可能包含多个 turn。

## 一张总表

| 容易混的 | 记住这个 |
|---|---|
| profile / 模型配置 | 整套装配单 / 其中一行 |
| patch / 深合并 | 整条替换 / 按字段覆盖 |
| SQLite / 持久化 | 查询索引 / JSONL 才是存储 |
| service / seam | 一层能力 / 三层整体 |
| turn / round | 排空输入 / 策略迭代 |

## 怎么避免记错

**别靠记忆，靠验证。** 这三个混淆里，前两个都能用一条命令当场验证：

```sh
# 看组合后的实际配置（含所有 patch 层叠结果）
dsh --profile web --dump-config

# 看某个条目到底被替换成了什么
dsh --profile web --dump-config | grep -A6 'some-plugin'
```

`--dump-config` 显示的是**层叠完成后的最终结果**。任何关于"patch 到底生效成什么样"的疑问，都以这个输出为准，不要靠推理。

## 下一步

- 回头看完整的四组 → **地基词**
- 想知道这些在哪用到 → **上手开发** 卷
