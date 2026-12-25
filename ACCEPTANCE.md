# 验收条件

## 初始化验收（脚本生成，勿改）
- [x] 4 份核心文档存在
- [x] scripts/verify.mjs 三个子命令可用
- [x] 出厂体检通过，已确认检查真的会报警（见 evidence/verify-selftest-latest.log）
- [x] 大白话确认清单已获确认（2026-12-25，B 档：清理 + 换说明书 + 一键自检）

## 验收剧本

### 机器判（你自己跑，跑完直接给结论，不要问使用者）
- 假如仓库里再冒出备份文件，当我提交，它就不会跟进去。
  → 判定：`git ls-files | grep -c '\.bak'` 输出 0，且 `.gitignore` 含 `*.bak*`
- 假如有人把施工过程的话或选型评价词写回页面，当校验跑起来，就会指出文件名与行号。
  → 判定：`npm run -s validate:publiccopy` 与 `npm run -s validate:copy` 退出码 0；临时加一句禁词后退出码 1（已实测）
- 假如清理删坏了页面，当我重新构建，就会构建失败。
  → 判定：`npm run -s build` 退出码 0，且 `dist/server/entry.mjs` 存在
- 假如课件或指南数据改坏，当校验跑起来，就会报出错在哪个单元。
  → 判定：`npm run -s validate:guide` 输出 0 错误 / 0 警告，`npm run -s test:guide` 通过 29/29
- 假如以上任一项退回红色，当我跑一键检查，就会看到红色那一项并返回失败。
  → 判定：`node scripts/verify.mjs check` 退出码 0；放 `.agent/.selftest-fail` 后退出码 1（出厂体检已实测）
- 假如页面在浏览器里抛异常或横向溢出，当冒烟与探索跑起来，就会记录并判失败。
  → 判定：`node scripts/verify.mjs smoke` 与 `node scripts/verify.mjs explore` 退出码 0（2026-12-25 实跑：smoke 打开文章页无报错；explore 30 步 4 条不变量 0 违反）

### 只能人判（最多 2 条）
- 假如打开首页、一篇文章、一节课件，三处与清理前一样能正常看，没有白屏或错位。
  → 为什么机器判不了：像不像原来、好不好看没有可判定标准，只能人看截图比对

## 绝对不做（大白话）
- 不删我已有的数据和文件，不停掉正在跑的服务。
- 不花钱、不订阅、不调用付费服务。
- 不以我的名义对外发消息（邮件、群聊、公开评论都算），不发布上线。
- 不改动线上正在运行的东西，不改权限，不新建或更换密钥。

## 以下给 agent 看，使用者不用看

## 当前任务（2026-12-25 · 初始化 + 清理）
一句话：清掉历史垃圾文件，铺好一键检查与四份薄文档。

完成条件：
- [x] `node scripts/verify.mjs check` 退出码 0（typecheck 21 条历史欠账记入 baseline）
- [x] `git ls-files | grep -c '\.bak'` 为 0
- [x] `npm run -s validate:publiccopy` 退出码 0，注入禁词时为 1
- [x] `npm run -s build` 退出码 0
- [x] `node scripts/verify.mjs smoke` 与 `explore` 退出码 0（本机 4321 + 9222 调试端口实跑）
- [x] `evidence/` 已生成对应产物

不变量（与 scripts/verify.config.json 一致）：无错误兜底界面；文档已加载完成；皮肤只取 playful 或 blueprint；页面无横向溢出（四条均只对本站页面生效，跳去外站不判）。

迭代上限: 15。卡住写 BLOCKED 到 .agent/state.md 并停。

## 历史任务
- 2026-12-25 初始化：删 96 个备份文件 + 5 个无引用样式 + 5 个孤儿模块；新增 validate:publiccopy；verify 接入 12 项检查（typecheck 21 条欠账）+ smoke + explore 均实跑通过。
