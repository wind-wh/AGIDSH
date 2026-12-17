# 精选插件：界面与执行

**下篇是另外三组：浏览器、视觉与界面（18 条），沙箱与执行（4 条），主题与皮肤（1 条）。这一组离"好用"最近，也最容易踩权限、许可证与兼容性的坑。**

## 浏览器、视觉与界面（18 条）

| 插件 | 做什么 | 星标 | 我们的核对 |
|---|---|---:|---|
| [dsh-vision-toolkit](/zh-CN/plugins/anionex-dsh-vision-toolkit/) | 图片问答、长截图 OCR、UI 还原、Grounding 与像素对比 | 961 | L0 通过 |
| [dsh-computer-use](/zh-CN/plugins/anionex-dsh-computer-use/) | 原生 macOS Computer Use Bundle：优先用 Accessibility，拒绝过期观察，按应用 / Session / 操作范围管理权限；`0.1.0`，需从源码检出目录安装 | 116 | L0 通过 |
| [dsh-plugin-appshot](/zh-CN/plugins/tauruswood-dsh-plugin-appshot/) | macOS / Windows 全局快捷键截当前前台窗口，作为 Attachment 送进 Composer；MIT、`0.4.1`，需屏幕录制与辅助功能权限，早期 | 5 | L0 通过 |
| [dsh-ios](/zh-CN/plugins/zseven-w-dsh-ios/) | 对话里看 iOS 模拟器 / USB 真机实时画面，22 个构建运行、语义 UI 自动化、SwiftUI Preview 热重载与诊断工具；MIT、`0.1.0-rc.5`，预发布，仅 macOS + 完整 Xcode | 492 | L0 注意 |
| [dsh-android](/zh-CN/plugins/zseven-w-dsh-android/) | Android 模拟器 / USB 真机实时画面接入，20 个设备发现、构建安装、UI 操作、日志与内存工具；MIT、npm `next` `0.1.0-rc.4`，需 adb / Android SDK，OCR 仅 macOS，早期 | 378 | L0 注意 |
| [modlens](/zh-CN/plugins/liustack-modlens/) | 粘贴图片 + 模型路由，让纯文本模型获得视觉能力 | 5,159 | L0 注意 |
| [ModSearch](/zh-CN/plugins/liustack-modsearch/) | 补 Web 搜索、X 搜索与网页正文读取，返回结构化证据；MIT、`v5.9.1`，支持同引擎多 API Key 轮换，SSRF / DNS 重绑定防护 | 1,087 | L0 通过 |
| [dsh-better-browser](/zh-CN/plugins/titanwings-dsh-better-browser/) | 通过外部 Kimi WebBridge 操作保留登录态的真实浏览器，按任务维护标签页会话；需另装并运行 WebBridge | 12 | L0 通过 |
| [dsh-web-review](/zh-CN/plugins/canglongcl-dsh-web-review/) | 在 DSH 内预览网页、点选元素并提交选择器 / 可访问名称 / 修改意图，附前端修改评测套件；仓库未声明许可证 | 38 | L0 注意 |
| [dsh-mcp-apps](/zh-CN/plugins/sugarforever-dsh-mcp-apps/) | 让 DSH Web 成为 MCP Apps Host，在带 CSP 与 Permission Policy 的沙箱 iframe 里渲染交互应用；MIT、`v0.1.1`，早期 | 6 | L0 通过 |
| [dsh-genui](/zh-CN/plugins/omdsh-dev-dsh-genui/) | 回复里渲染图表、表单、Mermaid、3D 场景等交互组件，操作事件回传模型；MIT、源码包 `0.9.1` / Release `v0.8.6`，以 Git 安装为主，早期 | 1,124 | L0 注意 |
| [DSH-better-sidebar](/zh-CN/plugins/omdsh-dev-dsh-better-sidebar/) | 把文件、终端、Git、子 Agent 与第三方 Tab 收进侧边栏工作台 | 5,448 | L0 注意 |
| [dsh-openpencil](/zh-CN/plugins/zseven-w-dsh-openpencil/) | 在 DSH 中预览和编辑 OpenPencil 设计 | 272 | L0 通过 |
| [dsh-visualize](/zh-CN/plugins/nagi-ovo-dsh-visualize/) | 在对话流中生成沙箱化的可交互 HTML 卡片 | 356 | L0 通过 |
| [dsh-notification](/zh-CN/plugins/omdsh-dev-dsh-notification/) | 按任务结果和关键词配置桌面通知 | 95 | L0 通过 |
| [dsh-share](/zh-CN/plugins/hellodigua-dsh-share/) | 一键生成并分享 DSH 对话内容 | 45 | L0 通过 |
| [dsh-locale-ja](https://github.com/fang2hou/dsh-locale-ja) | 给 DSH Web 加日本语界面与日文字体，覆盖 29 个命名空间、721 条 UI 字符串；MIT、`0.4.3`、Node 22+，只挂载客户端本地化模块 | — | 未收录 |
| [dsh-browser (Lum1104)](https://github.com/Lum1104/dsh-browser) | Chrome 侧边栏扩展，让 DSH 直接操作当前浏览器页面 | — | 未收录；站内另有同名 [omdsh-dev/dsh-browser](/zh-CN/plugins/omdsh-dev-dsh-browser/) · L0 通过 |

这组的看点：

- **最大的一组，也是"早期"最密集的一组**：18 条里有不少在清单原文里自标早期、预发布或仅源码安装（dsh-computer-use、dsh-plugin-appshot、dsh-ios、dsh-android、dsh-mcp-apps、dsh-genui）。能用，但要接受接口和兼容基线会变。
- **界面改造的头部**：DSH-better-sidebar（5,448★，L0 注意）、modlens（5,159★，L0 注意）、dsh-genui（1,124★，L0 注意）排前三。三者的 L0 结论都不是"通过"——点进站内页看具体原因再决定装不装进主力环境。
- **视觉分两条路**：dsh-vision-toolkit（961★）走"独立视觉工具"：图片问答、长截图 OCR、UI 还原、Grounding、像素对比；modlens 走"粘贴图片 + 模型路由"给纯文本模型补视觉。装前先分清你要"看图"还是"出图/改界面"。
- **浏览器也分两条路**：ModSearch（1,087★，L0 通过）补搜索与网页正文读取、返回结构化证据，不同搜索通道依赖各自的外部 CLI、登录、API Key 与额度；dsh-better-browser（12★）通过外部 Kimi WebBridge 操作用户已登录的真实浏览器（需另装并运行 WebBridge）；Lum1104 的 dsh-browser 则是 Chrome 侧边栏扩展。
- **移动端双胞胎**：dsh-ios（492★）与 dsh-android（378★）都来自 ZSeven-W，都把模拟器 / USB 真机画面接进对话、各带 20+ 工具；都要求 macOS 主机——iOS 还要完整 Xcode 与自签名 WebDriverAgent，Android 需要 adb / Android SDK，OCR 只在 macOS 上本地编译随包 Swift。
- **小工具**：dsh-notification（95★）桌面通知、dsh-share（45★）分享对话、dsh-openpencil（272★）预览编辑设计、dsh-visualize（356★）交互 HTML 卡片、dsh-mcp-apps（6★）把 DSH Web 变成 MCP Apps Host。

## 沙箱与执行（4 条）

| 插件 | 做什么 | 星标 | 我们的核对 |
|---|---|---:|---|
| [sandbox-micro](/zh-CN/plugins/omdsh-dev-sandbox-micro/) | fail-closed 的 microsandbox microVM 能力；安装后 Provider 与模型工具默认关闭，必须分别显式启用，平台检查失败不会降级为无约束宿主执行 | 4 | L0 注意 |
| [dsh-credentials-keyring](/zh-CN/plugins/irisnb-dsh-credentials-keyring/) | 用 Windows Credential Manager / macOS Keychain / Linux Secret Service 替代明文凭据文件，在无 Secret Service 的 Linux 上 fail closed；MIT、`0.1.0`，尚无 npm / Release，早期 | 3 | L0 通过 |
| [dsh-win32](/zh-CN/plugins/sjh9714-dsh-win32/) | Windows 版 DSH 的诊断、验收与安全修复工具；MIT、`0.17.0`，CI 覆盖 Node 22.19 / 24 与 npm hoisted、pnpm strict 安装 | 175 | L0 通过 |
| [dsh-exec-extension](https://github.com/LvDAO/dsh-exec-extension) | 为 Headless Profile 加一次性 Exec CLI：stdin、`@file`、工作目录、模型、超时、JSONL 输出和权限模式都是逐次参数；MIT、`v0.1.0`，固定 DSH `0.1.0-rc.7` | — | 未收录 |

- **sandbox-micro 的边界写得最直白**：安装后 Provider 与模型工具默认关闭，要分别显式启用。注意它 `package.json` 写 BSD-3-Clause，但仓库根目录没有 `LICENSE` 文件，且尚无正式 Release。
- **dsh-win32 的默认值比较保守**：`setup` 默认不替换官方栈，只核验组件、修可确认的 `koffi` 加载问题；`doctor` 只读；`fix` 只修已知损坏或真实加载失败的 `koffi`。旧 Git Bash / BusyBox 路径要显式 `setup --legacy`。
- **dsh-exec-extension 是给无界面场景用的**：默认仍是 `workspace-write`，`--approval ask` 在无界面时 fail closed，`--full-auto` / `--yolo` 会自动批准，只有显式 `--sandbox danger-full-access` 才解除沙箱。仅通过固定 Git Tag 安装，`prepare` 在 Agent 沙箱外执行，需先审查再授权。

## 主题与皮肤（1 条）

| 插件 | 做什么 | 星标 | 我们的核对 |
|---|---|---:|---|
| [dsh-deep-whale](/zh-CN/plugins/small-tailqwq-dsh-deep-whale/) | DSH Web GUI 的鲸鱼娘主题皮肤集合；当前含可热插拔的 `maid-atelier` Web Client Bundle，可用 `dsh plugin --profile web add` 装卸 | 3,183 | L0 通过 |

这一条要特别看许可证：**CC BY-NC-SA 4.0，禁止商业性使用**。它是清单"主题与皮肤"组唯一的条目，也是全站 9,727 个插件里少见的非软件许可证类型。

> 这一组的 L0 注意比例明显高于前两组的面板——不是劝退，而是提醒你点进站内页看一眼具体原因（动态执行、安装脚本、缺少许可证等），再决定要不要装进主力环境。
