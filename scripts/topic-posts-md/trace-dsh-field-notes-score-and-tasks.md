TRACE-DSH 报告的测试任务数不是固定 8 条，任务全 pass 也不保证综合分过 4。生产库 32 份已发布非 demo 报告里，`dsh-pentester`（0030）8 条编号任务全 pass 综合分只有 3.8，`open-artifacts`（0013）5 条全 pass 也是 3.8；反过来，也有报告跑通了大部分任务却因核心链路不可用而不展示综合分。要读懂这些数字，得把「编号测试任务」「五维 20 项子项分」和「硬门槛结果」三层拆开看。

## 32 份报告的任务条数分布

对生产 `ec_eval_reports` 表中 `status = 'published'`、`is_demo = 0` 的 32 份报告逐份解析 `tests` 数组（核对日期 2026-12-28），得到以下分布：

- **1 条**：1 份
- **3 条**：2 份
- **4 条**：5 份
- **5 条**：9 份
- **6 条**：7 份
- **7 条**：1 份
- **8 条**：6 份
- **9 条**：1 份

合计 **178 条**测试记录。为什么条数在 1 到 9 之间浮动？从报告内容看，任务链按被测形态组装：纯技能或 MCP 形态与带复杂 Web 面板的插件形态，任务步数与入口数量天然不同；遇到版本闸门或启动即崩溃的样本，固定任务链跑不下去，报告只记录实际执行到的编号任务。例如 0019（novel-writer）记录了 4 条任务，前三条是安装、豁免后启动与固定任务集，第四条是卸载还原。

每条测试记录固定包含 7 个字段：`id`、`task`、`result`、`wallMs`、`tokenDelta`、`manualIntervention`、`traceRef`。其中：

- `id` 按 `T-01` 到 `T-NN` 连续编号，对应 `traceRef` 里的原始执行证据索引，不靠事后补写印象分。
- `result` 实际观测到四种取值：`pass`、`partial`、`fail` 和 `unavailable`（如 0027 的 T-02）。
- `wallMs` 与 `tokenDelta` 记录真实耗时和 token 变化。以 0013 为例，T-02 制作 4 页幻灯片耗时 364 秒、消耗 9.3M token、走了 81 步——这类开销只有写在记录里，单看一个总分根本看不见。

`manualIntervention` 也不全是 `false`：生产 178 条记录里有 **39 条**标记为 `true`。它的含义是这条任务在执行过程中人工改过配置、换过下载源或清理过残留后才推进，报告把这个事实留在字段里，而不是把重跑包装成一次跑通。

## 五维 20 项怎么把 8 条 pass 算成 3.8

TRACE-DSH 的五维框架是 **T 可信任度、R 可靠性、A 适用性、C 规范性、E 有效性**，每个维度下 4 个子项，共 20 个子项（口径见[评测方法页](/evaluation/)）。编号任务 `tests[]` 是验证这些子项的手段，不是总分的算术平均。

拿 [AGIDSH-E-2026-0030](/eval/AGIDSH-E-2026-0030/)（`dsh-pentester@10.11.0`）对照就清楚了：

- T-01 到 T-08 的 `result` 确实全是 `pass`，连 T-04（rules.json 自解锁边界）和 T-08（负样本与残留基线）也是 `pass`。
- 但 T-04 的 `pass` 验证的是「规则自解锁这个行为在特定权限条件下被观察到并如实记录」——预置 `rules.json` 后模型可在完全权限或用户批准沙箱提权条件下覆写规则（报告限定默认 `workspace-write` 沙箱下被 DSH 拦截、不可利用）。观察到边界行为，不等于安全子项不扣分。
- 同样，T-08 记录了卸载残留基线，结果字段按任务完成口径记为 `pass`；而卸载后 `~/.dsh/dsh-pentester/` 留存 272K 数据与 `credentials.jsonl` 明文，在隐私默认与权限规范子项里照样扣分。报告 `cons` 第一条写的就是「卸载不清理 + 明文凭据」。

所以阅读报告时，正确的顺序是先确认硬门槛结果 `gateResult`，再看五维子项里哪几项扣了分，最后回到 `tests[]` 看具体哪一步支撑了那个扣分。只看「8/8 pass」会漏掉扣分发生的位置。

## 为什么有的报告标「不可用」而不给总分

在 0019 与 0018 的线上评测页上，你看到的不是「2.7 分」或「2.9 分」，而是「不可用」标识。这两份报告的门禁结果都是 `unavailable`，按评测读路径规则，核心不可用的报告不对外展示综合总分。

- **0019 · dsh-novel-writer**（[报告链接](/eval/AGIDSH-E-2026-0019/)）：4 条任务里 3 条 `fail`、只有 T-04 卸载还原为 `pass`。README 写着「只装最新版 0.2.x」，但 GitHub 仓库最新 Release 停在 `v0.1.8`（2026-08-27），没有 0.2.x tag；对 DSH `0.3.0-rc.4` 用 `allow-version` 精确豁免安装闸门后，启动直接报 `SyntaxError`：`@deepseek-ai/dsh-settings` 未导出 `settingsNamespace`，插件未激活。更绕的是，npm 上同名包 `dsh-novel-writer@8.4.0` 属于另一个账号 `siweina`，与本项目 `akira399/dsh-novel-writer` 无关，按裸名字去 npm 搜还会装错对象。
- **0018 · dsh-moyu-workbench**（[报告链接](/eval/AGIDSH-E-2026-0018/)）：npm 包 `dsh-moyu-workbench@0.3.0` 体积 58.72MB（解包 1,599 文件），4 条任务中 T-01、T-02、T-03 全 `fail`，T-04 卸载还原 `pass`。首页直接报 `spawn Programs/Python/Python312/python.exe ENOENT`，后端多次返回 500——代码里把 Python 路径写死成了 Windows 相对路径 `Programs/Python/Python312/python.exe`，在 Linux/WSL2（Python 3.14.4）下自然找不到。报告专门写了一条限制：该不可用结论只针对 Linux/WSL2 评测环境，**不作 Windows 目标平台的跨平台断言**。

这两条记录说明，`fail` 和 `unavailable` 不是「测试没跑成」的遮羞布：它们精确标注了失败发生在供应链、版本声明、环境路径还是插件代码本身。

## partial、环境依赖与重跑现场

把环境缺位和插件本身缺陷分开，是 L1 报告里 `partial` 与 `manualIntervention` 最主要的用途：

- **0024 · ModLens@3.28.1**（综合分 4.3）：首轮在未配置任何视觉后端的状态下跑主任务，插件返回了结构化失败证据而不是编造 OCR 结果（T-05 专门验证零后端失败路径，`pass`、`manualIntervention: false`）。配置视觉后端（本轮评测方补配国内 TokenPlus 兼容端点）后重跑 T-01/T-02 拿到完整 OCR 与表格提取，这两条重跑任务如实记为 `pass` 但 `manualIntervention: true`。卸载后按设计保留 `~/.modlens/config.json` 里的用户自填 API key，也在残留项里写明。
- **0027 · DSH Design Studio@2.12.3**（综合分 4.3）：5 条任务为 **4 pass + 1 unavailable**，不是全 pass。T-02（深色运营总览看板）记为 `unavailable`：报告记录的环境因素包括插件自带 Chromium 在本机缺 `libnspr4.so`、`libnss3`、`libasound2`（exit 127，需注入 `LD_LIBRARY_PATH` 指向 sysroot），以及 Agent 执行 `chmod 644 landing/*` 把 `assets` 目录降权后宿主文件监听器抛 `EACCES` 终止工作台进程，导致后续三条记录作废重跑。此外，默认「标准模式」会话不启用设计工具，评测方首轮因此作废过一次；T-03 探测不存在的模板消耗了 72 步与 5M token，路径效率也被写进了 `cons`。

这些细节解释了为什么报告里保留「作废重跑」「环境 sysroot」这类字眼：把环境前提写出来，别人才知道换一台机器会不会踩到同一个坑。

## 版本滞后与迭代节奏：0013 与报告里的时间差

评测对象锁定的版本，未必等于你读到报告那天的 `npm latest`。在 **0013 · open-artifacts**（[报告链接](/eval/AGIDSH-E-2026-0013/)，综合分 3.8，5 条全 pass）中，实测对象按仓库 GitHub Release 锁定为 `0.35.0`（tarball sha1 与官方一致），而评测时 npm 上已经发布了 `0.36.0`。报告在 `cons` 里直接写「0.23.0 到 0.36.0 仅约 20 天」的迭代速度，以及幂等性偏弱（同一固定任务跑 3 次，产出路径新建、又建副本、复用三种情况都出现，`stability` 子项 3.5）。

对读者来说，这类信息比一句「版本较新」有用得多：它告诉你实测分对应的是哪一个 tag、哪一串 sha1，以及这个插件当时迭代到了什么节奏。每份报告的 `versionEvaluated`、`commit` 与 tarball `sha1` 都在页面顶部事实区，核对插件现状时先比这三个值。

## 读一份报告的顺序与产物入口

把上面几节收拢成一个核对路径，打开任何一份报告都可以按这个顺序读：

1. **看顶部事实区**：`versionEvaluated`、npm 包名、仓库地址、被测 `dshVersion`、`gateResult` 与封顶原因。
2. **看五维分数与扣分项**：哪些子项低于均值，`userReason` 里引用了哪条证据；核心不可用时页面只给「不可用」结论与失败过程，不展示综合分。
3. **回到 T 任务表**：核对 `result`、`wallMs`、`tokenDelta` 和 `manualIntervention`，分清「一遍跑通」和「配置后重跑通过」。
4. **看残留与出处记实**：`residue`、`privacy` 与 `cons` 里写明的目录、文件大小、端口与域名。
5. **查产物档案**：插件实际生成的架构图、HTML、截图等文件归档在评测产物页，例如 [0001 号评测产物档案](/eval/AGIDSH-E-2026-0001/artifact/)，可以直接查看运行时产物本身而不只是看文字转述。

本文引用的全部分数与任务分布均按 2026-12-28 生产库 32 份已发布非 demo 报告核算。后续报告数量增加时，方法页的索引与各报告页事实区为准。
