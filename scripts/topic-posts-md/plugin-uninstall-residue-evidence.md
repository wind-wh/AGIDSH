`plugin remove` 返回退出码 0，证明的是插件包从 profile 的依赖与 bundle 里移除了，不证明它留在 `~/.dsh`、凭据文件或工作区里的数据跟着消失。本站 32 份已发布 TRACE-DSH 报告中，有四份明确记录了卸载后非预期或需手动处理的数据、配置与凭据残留（0004、0007、0029、0030）；另有两份对照样本（0024、0032）展示了「设计保留的用户配置」与「按 sha 自动回退的补丁」分别长什么样。以下数字全部抄自对应评测报告原文，未做任何外推。

## 为什么卸载命令成功不等于机器恢复原样

把一次插件安装拆开看，它至少往四类位置写了东西：

1. **包管理器层**：profile 的 `package.json` dependencies、`dsh.profile.bundles`、`node_modules` 与 `pnpm-lock.yaml`。`plugin remove` 主要回滚的是这一层。
2. **运行时配置层**：`~/.dsh/cordis.patch.yml`、`~/.dsh/AGENTS.md`、宿主设置命名空间或默认模型指向。插件若通过 CLI 或配置工具改过这些文件，卸载脚本是否回写取决于插件自己有没有实现清理逻辑。
3. **自有数据与凭据层**：`~/.dsh/<插件名>/`、`~/.dsh/.credentials.yaml` 里的键、用户目录下的隐藏配置目录。删除这些文件可能连带删掉用户的记忆库、账号或密钥，很多插件因此故意保留，但没有在卸载提示里写清楚。
4. **工作区与浏览器状态层**：会话工作目录下的产物目录、浏览器 localStorage 键、pnpm 自身的元数据条目。它们本来就不全在插件包的安装路径里。

所以 L1 评测的「可逆性」不是只看一条 `remove` 命令的退出码，而是在卸载前后分别给 `package.json`、配置文件、目录体积与凭据键做快照比对。

## 四份报告里的残留清单

### 0004 · dsh-our-free-model@3.1.0（默认模型指向与 14.6MB 目录）

报告编号 [AGIDSH-E-2026-0004](https://www.agidsh.com/eval/AGIDSH-E-2026-0004/)，评测环境为 Windows 11 本机 DSH `0.3.0-rc.2` 独立 headless profile，综合分 3.6，`gateResult: warn`。

- 安装期测试通过 `cordis.patch.yml` 把 `agent-default-model` 指向 `provider: our-free-model`。
- 卸载后 `package.json` 与 `node_modules` 已还原，但 `~/.dsh/our-free-model` 目录残留 **947 个文件 / 14.6MB**。
- 默认模型指向需要改回。报告 T-05「卸载插件并恢复 profile 配置后，headless 默认模型（workbuddy）冒烟」结果为 `pass`、`manualIntervention: false`，即恢复动作做完后宿主能正常工作。
- 同一报告的隐私记录里还提到：包内含封存凭据段，显式执行 discover/import 时会读取本机 Codex/Claude/Gemini 登录凭据；运行时约每 2 分钟探测一次出口 IP、每 6 小时查一次更新。残留目录与这些行为说明写在同一份报告里，比单看体积更能说明卸载前要核对什么。

### 0007 · agentmemory@0.9.36（数据目录、两处配置与 npx 缓存）

报告编号 [AGIDSH-E-2026-0007](https://www.agidsh.com/eval/AGIDSH-E-2026-0007/)，包名 `@agentmemory/agentmemory`，环境为 WSL2 Ubuntu + DSH `0.3.0-rc.2` headless，综合分 3.6，`gateResult: warn`。

- `remove --force` 非交互执行后，保留 **28MB 数据目录**、`~/.dsh/cordis.patch.yml` 与 `~/.dsh/AGENTS.md` **两处配置**，以及约 **703MB 的 npx 缓存**。
- T-05 的任务描述直接写成「`agentmemory stop --force`、`remove --force`，手动清理残留并复测普通 headless 任务」，结果为 `partial`，`manualIntervention: true`——也就是说，卸载验证这一步本身就需要人工介入清场。
- 配置层的耦合还不止于卸载：`~/.dsh/AGENTS.md` 与 hooks 里写死了 npx 缓存绝对路径（`/home/uwind/.npm/_npx/…/dsh.mjs`）。平时一旦清掉 npx 缓存，memory hooks 就会失效；报告记录的重连方式是由操作者重新执行连接命令生成配置。

### 0029 · dsh-opencode-go@0.7.12（凭据键不随 remove 清除）

报告编号 [AGIDSH-E-2026-0029](https://www.agidsh.com/eval/AGIDSH-E-2026-0029/)，被测包 `dsh-opencode-go@0.7.12`，DSH `0.3.0-rc.4` 的 web 与 headless 双 profile，综合分 3.7，`gateResult: warn`（供应链检查有 SLSA provenance、无 postinstall 脚本）。

- 两 profile `plugin remove` 均返回 exit 0（web 1,434ms、headless 1,868ms），`package.json` 回落到 185B / 191B。
- 但 `~/.dsh/.credentials.yaml` 中的 `DSH_OPENCODE_GO_ACCOUNT_<32hex>` 凭据记录**不随卸载清除**。报告写明了触发清除的分支：必须先走「设置 → OpenCode Go → 常规 → 账号管理」在界面里删除账号，只有删除账号的分支才会 unset 凭据。
- 报告的清理验证结果：先在界面删账号再卸载后，`credentials` 中 `DSH_OPENCODE_GO_ACCOUNT_*` 为 **0 行**，测试用 key 记录也是 0 行，`~/.dsh/cache/dsh-opencode-go/` 缓存目录已清。到这一步真正剩下的只有浏览器 localStorage 里的 2 个 UI 键（侧栏额度位置与额度周期偏好）。
- 一个操作顺序结论直接从数据里长出来：对这类把账号写进 DSH 凭据库的插件，卸载顺序是「先在设置里删账号 → 再 remove 插件」，反过来做就会把凭据留在 `.credentials.yaml` 里。报告同时注明，README 里没有写这段清理步骤。

### 0030 · dsh-pentester@10.11.0（272K 目录、工作区文件与明文凭据）

报告编号 [AGIDSH-E-2026-0030](https://www.agidsh.com/eval/AGIDSH-E-2026-0030/)，被测包 `dsh-pentester@10.11.0`，DSH `0.3.0-rc.4`，综合分 3.8，`gateResult: warn`。这份报告 8 条 T 任务全部是 `pass`，但卸载残留仍被写进扣分与 `cons`（任务通过和子项评分的关系见[本站另一篇实测记实](/blog/trace-dsh-field-notes-score-and-tasks/)）。

- 两 profile `plugin remove` 均 exit 0（1,719ms / 1,248ms）后，未做任何手工清理前，`~/.dsh/dsh-pentester/` 仍存在：**272K、26 个文件、10 个子目录**，包含 skills 25 个文件（167,036B）和 `guard-history.jsonl`（1,096B、4 行，权限 0600）。
- 工作区侧 `<ws>/.dsh-pentester/` 也保留：**40K、4 个文件**，其中有 `credentials.jsonl`（341B 与 416B 两份明文记录）。
- 报告对文件权限的来源做了精确归因：`0600` 来自评测宿主 `umask 077`，插件本身用 `appendFile` 写入时**没有指定 mode**；在默认 `umask 022` 的机器上预期会是 `0644`（报告明确注明这一点未换机复测）。这比笼统写一句「权限安全」准确得多：目录权限取决于宿主的 umask，而不是插件显式收紧的。

## 两组对照：设计保留与自动回退要分开算

不是所有卸载后还在的文件都属于「漏清」：

- **0032 · dsh-archive-manager@1.12.1**（[报告链接](https://www.agidsh.com/eval/AGIDSH-E-2026-0032/)，综合分 4.1，8 条任务全 pass）：安装时插件在 `cordis.patch.yml` 里把宿主 `ui-workspace` 条目强制写成 `disabled: false`，卸载时这行修改**按 sha 逐位自动回退**。两个 profile 的 `cordis.patch.yml` 与装前 **byte-identical**（逐字节一致），`package.json`、`pnpm-lock.yaml` 与 `dump-config` 也都与装前一致。卸载瞬间剩下的只有 pnpm 自身行为产生的痕迹：`pnpm-workspace.yaml` 和 `.pnpm-workspace-state-v1.json` 各 1 条包版本条目，以及 `node_modules/@michengai/` 空作用域目录。报告记录把这两条元数据手工归位后，终态 60 项断言全绿。
- **0024 · ModLens@3.28.1**（[报告链接](https://www.agidsh.com/eval/AGIDSH-E-2026-0024/)，综合分 4.3）：`package.json` 与 `bundles` 都能还原，但按插件设计保留了 `~/.modlens/config.json`（里面是用户自己填的 API key）、`~/.modlens/state.json`（配额冷却状态）和工作目录 artifacts 下的两份证据 JSON。报告将其标注为「插件设计保留的用户配置」，但它同样包含密钥，清理与否取决于用户是否还要继续用这份 key。

把这两组与前面四组放在一起，可以看清三种不同性质：完全自动复原（0032 的配置层）、用户数据被设计保留（0024、0027 的作品与配置目录）、卸载流程未覆盖配置或凭据（0004、0007、0029、0030）。混成一句「卸载干不干净」反而会把真正要留神的那一类冲淡。

## L0、L0+ 与 L1 分别能看到哪一层

关于卸载残留，三个层级的证据能力边界很清楚：

- **L0 静态体检**只读仓库元数据、文件树与源码抽样，不执行 npm 安装，也不运行插件，因此看不到运行后写了哪些数据目录。结果与口径见 [L0 体检索引](https://www.agidsh.com/l0/)。
- **L0+ 沙箱动态观测**回答的是「装得上吗、挂得上吗」，不跑真实任务、不打 L1 分，同样不会替你跑完整卸载 diff。记录见 [L0+ 索引](https://www.agidsh.com/l0plus/)。
- **L1 实机评测**才会在隔离 profile 里真实执行安装、配置、任务、重启与卸载，再逐项清点 `package.json`、`cordis.patch.yml`、数据目录、凭据文件与 `localStorage`。上文所有数字都来自 L1 报告的快照比对。

## 引用这些残留结论时的边界

每条残留数字都绑定报告里写明的版本号（如 `dsh-pentester@10.11.0`）和当时的宿主环境（`DSH 0.3.0-rc.4` 或 `0.3.0-rc.2`）。插件后续版本可能已经补了卸载清理钩子，不要把某个旧版本测到的目录大小当成当前最新版的固定属性。

实际动手核对本机 profile 时，清理脚本和卸载步骤前先读[桌面客户端卸载说明](/dsharness-guide/install/desktop-uninstall/)与[插件来源核查课件](/dsharness-guide/plugins/find-and-verify/)，先确认 `~/.dsh` 下哪个目录属于哪个 profile，再对照原始报告列出的具体路径核对；涉及 `.credentials.yaml` 的操作先留备份，别用通配符扫目录。
