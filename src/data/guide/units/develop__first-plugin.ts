import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "develop/first-plugin",
    "section": "develop",
    "slug": "first-plugin",
    "canonical": "/dsharness-guide/develop/first-plugin/",
    "title": "第一个插件加载与生命周期",
    "titleTag": "第一个插件加载与生命周期 - AGIDSH",
    "description": "依据官方第一个插件教程与 Cordis 教程，对照 0.4.1-alpha.1 核对 apply 契约、cordis.yml 覆盖层、inject 依赖、Fiber 状态机与自动清理边界，并附源码搭建前置条件与常见排错步骤。",
    "level": "A",
    "sectionTitleZh": "插件开发与生态",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "官方第一个插件教程把插件定义为导出 apply 函数的 TypeScript 模块：export const name = 'hello-plugin' 与 export function apply(ctx: Context)，框架加载时调用 apply 并传入上下文对象 ctx，插件通过 ctx 注册能力。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/index.zh.md",
      "sourcePath": "docs/user/develop/basic/index.zh.md",
      "blobSha": "2ea894079ffb3c5b8c4563fd535fe6e654861b1b"
    },
    {
      "id": "F2",
      "text": "教程在仓库根目录创建 scratch-plugin/src/my-plugin.ts，apply 内执行 `console.log('[hello-plugin] plugin loaded!')`，这就是完整插件配置，不需要额外的框架启动代码。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/index.zh.md",
      "sourcePath": "docs/user/develop/basic/index.zh.md",
      "blobSha": "2ea894079ffb3c5b8c4563fd535fe6e654861b1b"
    },
    {
      "id": "F3",
      "text": "注册到 Web UI 的方式是在 scratch-plugin/cordis.yml 写入 - insert: - id: hello - name: '<绝对路径>/scratch-plugin/src/my-plugin.ts'。插件路径必须是绝对路径；patch 文件只贡献配置，不改变 loader 解析模块路径时使用的 profile 目录。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/index.zh.md",
      "sourcePath": "docs/user/develop/basic/index.zh.md",
      "blobSha": "2ea894079ffb3c5b8c4563fd535fe6e654861b1b"
    },
    {
      "id": "F4",
      "text": "启动命令是 pnpm dsh web --patch ./scratch-plugin/cordis.yml，打开 http://127.0.0.1:3080，启动期间终端打印 `[hello-plugin] plugin loaded!`。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/index.zh.md",
      "sourcePath": "docs/user/develop/basic/index.zh.md",
      "blobSha": "2ea894079ffb3c5b8c4563fd535fe6e654861b1b"
    },
    {
      "id": "F5",
      "text": "通过 ctx 注册的事件监听、工具、定时器在插件卸载时自动清理，无需手动 removeListener 或 clearInterval；网络连接等手动资源用 ctx.effect(() => cleanup) 交回框架管理。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/index.zh.md",
      "sourcePath": "docs/user/develop/basic/index.zh.md",
      "blobSha": "2ea894079ffb3c5b8c4563fd535fe6e654861b1b"
    },
    {
      "id": "F6",
      "text": "插件需要其他服务时声明 export const inject = ['tools']，框架确保在 apply 执行前所需服务已就绪，此时 ctx.tools 可直接注册工具。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/index.zh.md",
      "sourcePath": "docs/user/develop/basic/index.zh.md",
      "blobSha": "2ea894079ffb3c5b8c4563fd535fe6e654861b1b"
    },
    {
      "id": "F7",
      "text": "插件支持三种形态：函数形态导出 apply；对象形态 export default { name, inject, apply(ctx) }；类形态继承 Service，以 static inject 声明依赖并在构造函数里调用 super(ctx, 'myService')。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/index.zh.md",
      "sourcePath": "docs/user/develop/basic/index.zh.md",
      "blobSha": "2ea894079ffb3c5b8c4563fd535fe6e654861b1b"
    },
    {
      "id": "F8",
      "text": "隔离环境本地运行验证：dsh web --patch /home/uwind/dsh-041-w3/hello/cordis.yml --no-open --host 127.0.0.1 --port 18338 输出 `[hello-plugin] plugin loaded!` 与 `dsh web: http://127.0.0.1:18338/?token=<REDACTED>`，进程退出前已通过 SIGTERM 收尾（退出码 0）。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/develop/basic/index.zh.md",
      "sourcePath": "docs/user/develop/basic/index.zh.md",
      "blobSha": "2ea894079ffb3c5b8c4563fd535fe6e654861b1b",
      "evidencePath": "deliverables/guide-evidence/develop/lab/c1_hello.log",
      "imageKey": "w3-hello-loaded"
    },
    {
      "id": "F9",
      "text": "Fiber 状态机为 PENDING → LOADING → ACTIVE，LOADING 可转入 FAILED，ACTIVE → UNLOADING → DISPOSED。PENDING 表示已声明但所需依赖未就绪，属于合法等待状态；UNLOADING 表示 fiber 正在等待任务结束并执行 disposer，DISPOSED 表示清理已完成。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/framework/index.zh.md",
      "sourcePath": "docs/user/develop/framework/index.zh.md",
      "blobSha": "4c5e59d27f0ac9b2faafd42947ac70f2dd36ad98"
    },
    {
      "id": "F10",
      "text": "插件卸载时处置器按注册顺序的逆序开始调用，多个异步处置器并发执行，不保证逐个完成；存在顺序依赖的清理步骤必须放进同一个 ctx.effect() 返回的处置器中串行等待。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/framework/index.zh.md",
      "sourcePath": "docs/user/develop/framework/index.zh.md",
      "blobSha": "4c5e59d27f0ac9b2faafd42947ac70f2dd36ad98"
    },
    {
      "id": "F11",
      "text": "ctx.use() 创建继承父上下文的子 Fiber，拥有独立生命周期并随父插件卸载；await fiber.dispose() 保证移除全部注册、递归卸载子插件，并在所有异步清理完成后兑现 Promise；fiber.isLive、isReady、isDisposed 与不变的 id 用来判断生命周期状态。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/framework/index.zh.md",
      "sourcePath": "docs/user/develop/framework/index.zh.md",
      "blobSha": "4c5e59d27f0ac9b2faafd42947ac70f2dd36ad98"
    },
    {
      "id": "F12",
      "text": "Cordis 教程无需 API 密钥；在 git 忽略的 tmp/cordis-tutorial 目录中，每章都用 node --import tsx ../../vendor/cordis/bin.js 运行，启动器创建根 Context 并挂载 Loader 从当前目录读取 ./cordis.yml。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/index.zh.md",
      "sourcePath": "docs/cordis-tutorial/index.zh.md",
      "blobSha": "05f5469af53afdfb309fcbdf7b47d00258d127c0"
    },
    {
      "id": "F13",
      "text": "教程第 1 章的 hello.ts 仅导出 name 与 apply，cordis.yml 写 - name: './hello.ts'；配置项并发启动，列表位置不保证加载先后，顺序由服务依赖 inject 决定。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/01-first-plugin.zh.md",
      "sourcePath": "docs/cordis-tutorial/01-first-plugin.zh.md",
      "blobSha": "b7cfce290e86cebb12d99bcc438a281d4a988b4b"
    },
    {
      "id": "F14",
      "text": "教程第 1 章说明：apply 抛错会让进程终止并明确报错；模块路径或包名拼写错误无法解析时，Cordis 通过 logger 服务报告而不使进程崩溃，启动阶段这条报告可能在 console 导出器开始观察前丢失。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/01-first-plugin.zh.md",
      "sourcePath": "docs/cordis-tutorial/01-first-plugin.zh.md",
      "blobSha": "b7cfce290e86cebb12d99bcc438a281d4a988b4b"
    },
    {
      "id": "F15",
      "text": "源码开发前置条件：Node 24.22.3 以上的 24.x 或 26.13.1 以上版本、启用 TypeScript 类型剥离、Corepack 管理的 pnpm（仓库固定 pnpm@11.28.5）、Git 2.26 以上；构建自动电脑操作辅助程序时 macOS 还需 Swift 6 与 Python 3 的 Apple Command Line Tools、Windows 还需 .NET 10 SDK；API 密钥为可选项。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/development.zh.md",
      "sourcePath": "docs/development.zh.md",
      "blobSha": "34ec63c7581510974c5787d554aab1224aa5be65"
    },
    {
      "id": "F16",
      "text": "Cordis 教程共 7 章：第一个插件、生命周期与 effect、服务、事件、配置、组合与 HMR、进入 harness；前六章都在无密钥临时目录中动手完成，最后一章接入真实 harness 服务。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/index.zh.md",
      "sourcePath": "docs/cordis-tutorial/index.zh.md",
      "blobSha": "05f5469af53afdfb309fcbdf7b47d00258d127c0"
    },
    {
      "id": "F17",
      "text": "会编译的命令可在 typescript6、typescript7 与 tsrs 三种编译器间切换：`DSH_TYPESCRIPT_COMPILER` 指定编译器；`DSH_LEGACY_TYPESCRIPT_COMPILER=1` 作为 legacy 开关让所有机器使用 typescript6；两者都未设置时 CI 机器用 typescript7、其他机器用 tsrs。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/development.zh.md",
      "sourcePath": "docs/development.zh.md",
      "blobSha": "34ec63c7581510974c5787d554aab1224aa5be65"
    }
  ],
  "quickFacts": [
    {
      "label": "插件最小形态",
      "value": "导出 name 与 export function apply(ctx: Context)",
      "factRef": "F1"
    },
    {
      "label": "加载入口",
      "value": "cordis.yml 用 - insert 指定插件绝对路径名",
      "factRef": "F3"
    },
    {
      "label": "本地实测输出",
      "value": "`[hello-plugin] plugin loaded!`（C1 日志已留证）",
      "factRef": "F8"
    },
    {
      "label": "依赖声明",
      "value": "export const inject = ['tools'] 使服务先就绪",
      "factRef": "F6"
    },
    {
      "label": "清理方式",
      "value": "ctx 注册自动清理，手动资源交给 ctx.effect",
      "factRef": "F5"
    },
    {
      "label": "并发顺序",
      "value": "配置项并发启动，顺序由 inject 依赖决定",
      "factRef": "F13"
    },
    {
      "label": "无密钥教程",
      "value": "node --import tsx ../../vendor/cordis/bin.js",
      "factRef": "F12"
    },
    {
      "label": "等待状态",
      "value": "PENDING 表示依赖未就绪，属于合法状态",
      "factRef": "F9"
    }
  ],
  "doc": [
    {
      "id": "minimal-plugin",
      "heading": "插件的最小结构与 apply 契约",
      "conclusionZh": "插件是一个导出 apply 函数的模块，框架加载时传入 ctx，插件只描述自己的贡献，不拥有进程启动代码。",
      "appliesLine": "适用：0.4.1-alpha.1 源码检出下的 Web UI 插件开发与 Cordis 教程第 1 章",
      "steps": [
        "在仓库根目录建 scratch-plugin/src/my-plugin.ts，导出 name = 'hello-plugin' 与 apply(ctx: Context)。",
        "在 apply 中执行 `console.log('[hello-plugin] plugin loaded!')`，暂不调用任何服务。",
        "函数形态之外还有对象形态 export default { name, inject, apply } 与继承 Service 的类形态；公开服务前保持函数形态。"
      ],
      "boundaries": [
        "name 是显示元数据，用于诊断信息中标识插件，不是注册服务的名字。",
        "apply 抛错会让进程终止并明确报错，不会静默跳过。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F7",
        "F13",
        "F14"
      ],
      "images": [
        {
          "imageKey": "w3-hello-loaded",
          "alt": "C1 实机日志：第一个插件加载输出"
        }
      ]
    },
    {
      "id": "cordis-yml-insert",
      "heading": "用绝对插件路径接入 Web UI 覆盖层",
      "conclusionZh": "patch 文件只贡献配置，loader 解析模块路径时仍以 profile 目录为基准，因此 Web 覆盖层要写绝对路径。",
      "appliesLine": "适用：pnpm dsh web --patch 开发循环",
      "steps": [
        "运行 pwd 取得仓库根目录的绝对路径。",
        "在 scratch-plugin/cordis.yml 写入 - insert: - id: hello - name: '<绝对路径>/scratch-plugin/src/my-plugin.ts'。",
        "启动 pnpm dsh web --patch ./scratch-plugin/cordis.yml，打开 http://127.0.0.1:3080 并观察终端输出。"
      ],
      "boundaries": [
        "若把 name 写成相对路径，loader 会按 profile 目录解析，找不到目标模块。",
        "--patch 必须紧跟 web 子命令；本地验证用独立 DSH_HOME 与高端口避免与桌面端冲突。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F8"
      ],
      "commands": [
        "pnpm dsh web --patch ./scratch-plugin/cordis.yml"
      ]
    },
    {
      "id": "lifecycle-effect",
      "heading": "Fiber 状态机与自动清理",
      "conclusionZh": "通过 ctx 注册的内容跟随 Fiber 生命周期自动撤销；手动资源用 ctx.effect 返回清理函数。",
      "appliesLine": "适用：插件卸载、HMR 热替换与进程退出",
      "steps": [
        "状态按 PENDING → LOADING → ACTIVE 推进，apply 抛错进入 FAILED，ACTIVE 经 UNLOADING 到 DISPOSED。",
        "ctx.on、ctx.tools.register、ctx.llm.registerAdapter 与 ctx.effect 都在卸载时自动清理。",
        "存在顺序依赖的多个异步清理步骤需放进同一个 ctx.effect 返回的处置器里串行等待。"
      ],
      "boundaries": [
        "处置器按注册顺序逆序开始调用，但多个异步处置器并发执行，不能依赖逐个完成的顺序。",
        "ctx.use() 创建的子 Fiber 随父插件卸载；await fiber.dispose() 等待所有异步清理完成。"
      ],
      "factRefs": [
        "F5",
        "F9",
        "F10",
        "F11"
      ]
    },
    {
      "id": "inject-and-tutorial",
      "heading": "依赖注入与无密钥 Cordis 教程",
      "conclusionZh": "inject 声明必需服务，服务未就绪时插件停留在 PENDING；Cordis 教程用独立启动器在无密钥环境逐章练习。",
      "appliesLine": "适用：需要 tools、llm 等宿主服务的插件与框架入门",
      "steps": [
        "声明 export const inject = ['tools']，apply 执行时 ctx.tools 已就绪。",
        "在 tmp/cordis-tutorial 写 hello.ts 与 cordis.yml（name 可为相对路径 './hello.ts'），运行 node --import tsx ../../vendor/cordis/bin.js。",
        "按 7 章顺序推进：第一个插件、生命周期与 effect、服务、事件、配置、组合与 HMR、进入 harness。"
      ],
      "boundaries": [
        "配置项并发启动，列表位置不决定加载先后；加载顺序由服务依赖决定。",
        "模块路径拼错时可能只在 logger 报告且早期输出丢失，需先核对拼写。"
      ],
      "factRefs": [
        "F6",
        "F12",
        "F13",
        "F14",
        "F15",
        "F16",
        "F17"
      ],
      "relatedUrl": "/dsharness-guide/develop/cordis-basics/"
    }
  ],
  "screens": [
    {
      "id": "fp-q1-start",
      "act": "起",
      "template": "Q1",
      "title": "先确认插件与启动器的分工",
      "summary": "插件只导出 apply 描述贡献，cordis.yml 组合应用，启动器负责创建根上下文与挂载 Loader。",
      "bullets": [
        "导出 name 与 apply 的最小模块就能被加载。",
        "配置项并发启动，先后由 inject 决定。"
      ],
      "factRefs": [
        "F1",
        "F12",
        "F13"
      ],
      "docAnchor": "minimal-plugin",
      "body": {
        "questions": [
          {
            "id": "fp-q1-a",
            "prompt": "在 Cordis 教程里，hello.ts 与 cordis.yml 各承担什么角色？",
            "options": [
              "hello.ts 导出 name 与 apply，cordis.yml 列出要挂载的模块",
              "两者都写框架启动代码",
              "cordis.yml 负责编译 TypeScript"
            ],
            "correctIndex": 0,
            "factId": "F13",
            "explanation": "教程第 1 章明确插件描述自己的贡献，配置文件组合应用。"
          },
          {
            "id": "fp-q1-b",
            "prompt": "源码开发的 Node 与 pnpm 前置条件是什么？",
            "options": [
              "Node 18 与 npm 即可",
              "Node 24.22.3 以上 24.x 或 26.13.1 以上、启用类型剥离、Corepack 管理的 pnpm",
              "只在 Windows 上才能开发"
            ],
            "correctIndex": 1,
            "factId": "F15",
            "explanation": "开发指南第 1 节列出版本与类型剥离要求，API 密钥为可选项。"
          }
        ]
      }
    },
    {
      "id": "fp-t3-forms",
      "act": "起",
      "template": "T3",
      "title": "把代码归到三种插件形态",
      "summary": "函数形态覆盖大多数场景，对象形态补上元数据，类形态用于对外提供服务。",
      "bullets": [
        "公开服务前保持函数形态。",
        "类形态继承 Service 并调用 super(ctx, name)。"
      ],
      "factRefs": [
        "F1",
        "F7",
        "F13"
      ],
      "docAnchor": "minimal-plugin",
      "body": {
        "title": "插件形态归类",
        "groups": [
          {
            "id": "fn",
            "label": "函数形态"
          },
          {
            "id": "obj",
            "label": "对象形态"
          },
          {
            "id": "cls",
            "label": "类形态"
          }
        ],
        "items": [
          {
            "id": "fp-i1",
            "label": "export function apply(ctx: Context)",
            "groupId": "fn"
          },
          {
            "id": "fp-i2",
            "label": "export default { name, inject, apply(ctx) }",
            "groupId": "obj"
          },
          {
            "id": "fp-i3",
            "label": "export class MyService extends Service",
            "groupId": "cls"
          },
          {
            "id": "fp-i4",
            "label": "constructor 里 super(ctx, 'myService')",
            "groupId": "cls"
          },
          {
            "id": "fp-i5",
            "label": "教程第 1 章 hello.ts 的写法",
            "groupId": "fn"
          },
          {
            "id": "fp-i6",
            "label": "需要 static inject 声明依赖",
            "groupId": "cls"
          }
        ]
      }
    },
    {
      "id": "fp-t5-c1",
      "act": "起",
      "template": "T5",
      "title": "C1 实机日志热点导览",
      "summary": "本地隔离环境执行 dsh web --patch 后，终端打印插件加载行与带令牌的本地地址。",
      "bullets": [
        "日志中的 token 已做脱敏处理。",
        "进程收尾采用 SIGTERM 与独立 DSH_HOME。"
      ],
      "factRefs": [
        "F4",
        "F8"
      ],
      "docAnchor": "cordis-yml-insert",
      "body": {
        "title": "C1 实机日志 · 第一个插件加载",
        "imageKey": "w3-hello-loaded",
        "alt": "C1 实机日志 · 第一个插件加载",
        "points": [
          {
            "id": "fp-p1",
            "n": 1,
            "label": "加载确认行",
            "x": 26,
            "y": 32,
            "text": "`[hello-plugin] plugin loaded!` 与官方教程预期输出逐字一致。",
            "factRef": "F8"
          },
          {
            "id": "fp-p2",
            "n": 2,
            "label": "本地服务地址",
            "x": 62,
            "y": 68,
            "text": "dsh web: http://127.0.0.1:18338/?token=<REDACTED>，只绑定回环地址。",
            "factRef": "F8"
          }
        ]
      }
    },
    {
      "id": "fp-t2-path",
      "act": "承",
      "template": "T2",
      "title": "路径写法决定能否找到模块",
      "summary": "Web UI 覆盖层的插件路径要用绝对路径，Cordis 独立教程可用相对路径。",
      "bullets": [
        "patch 文件只贡献配置，不改变 loader 的 profile 基准。",
        "命令顺序错误会导致参数归到别处。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F13"
      ],
      "docAnchor": "cordis-yml-insert",
      "body": {
        "title": "路径与启动方式组合",
        "controls": [
          {
            "id": "mode",
            "label": "启动场景",
            "options": [
              "web",
              "tutorial"
            ]
          },
          {
            "id": "path",
            "label": "cordis.yml 中的 name 写法",
            "options": [
              "absolute",
              "relative"
            ]
          }
        ],
        "rules": [
          {
            "id": "fp-r1",
            "when": {
              "mode": "web",
              "path": "absolute"
            },
            "available": true,
            "resultZh": "Web 覆盖层按绝对路径加载 scratch-plugin/src/my-plugin.ts。",
            "actionZh": "pnpm dsh web --patch ./scratch-plugin/cordis.yml 启动后打印 loaded。",
            "factRef": "F3"
          },
          {
            "id": "fp-r2",
            "when": {
              "mode": "web",
              "path": "relative"
            },
            "available": false,
            "resultZh": "loader 以 profile 目录解析相对路径，找不到 scratch 插件。",
            "actionZh": "运行 pwd 取得绝对路径并替换 name 字段。",
            "factRef": "F3"
          },
          {
            "id": "fp-r3",
            "when": {
              "mode": "tutorial",
              "path": "relative"
            },
            "available": true,
            "resultZh": "教程启动器从 tmp/cordis-tutorial 读取 ./hello.ts 并挂载。",
            "actionZh": "node --import tsx ../../vendor/cordis/bin.js 打印 hello from my first plugin。",
            "factRef": "F13"
          },
          {
            "id": "fp-r4",
            "when": {
              "mode": "tutorial",
              "path": "absolute"
            },
            "available": true,
            "resultZh": "教程 loader 也能解析绝对路径，但章节示例统一用相对路径。",
            "actionZh": "保持 cd tmp/cordis-tutorial 后运行统一命令。",
            "factRef": "F12"
          }
        ]
      }
    },
    {
      "id": "fp-t1-fiber",
      "act": "承",
      "template": "T1",
      "title": "Fiber 状态机与非法配置走向",
      "summary": "依赖未就绪时停在 PENDING，apply 抛错进入 FAILED，正常卸载经 UNLOADING 到 DISPOSED。",
      "bullets": [
        "PENDING 是合法等待状态，不报错。",
        "FAILED 需修正 apply 或配置后重新加载。"
      ],
      "factRefs": [
        "F9",
        "F10",
        "F11"
      ],
      "docAnchor": "lifecycle-effect",
      "body": {
        "title": "Fiber 状态流转",
        "initialStateId": "fp-s0",
        "states": [
          {
            "id": "fp-s0",
            "label": "PENDING 已声明",
            "desc": "依赖服务尚未就绪，插件等待。"
          },
          {
            "id": "fp-s1",
            "label": "LOADING 执行 apply",
            "desc": "依赖就绪，正在运行 apply(ctx)。"
          },
          {
            "id": "fp-s2",
            "label": "ACTIVE 运行中",
            "desc": "注册的事件、工具、定时器生效。"
          },
          {
            "id": "fp-s3",
            "label": "FAILED 加载失败",
            "desc": "apply 抛出异常，错误明确上报。"
          },
          {
            "id": "fp-s4",
            "label": "UNLOADING 释放中",
            "desc": "处置器逆序开始调用。"
          },
          {
            "id": "fp-s5",
            "label": "DISPOSED 已卸载",
            "desc": "全部注册与子 Fiber 已清理。"
          }
        ],
        "actions": [
          {
            "id": "fp-a1",
            "label": "依赖服务就绪",
            "from": "fp-s0",
            "to": "fp-s1",
            "noteZh": "inject 全部满足后推进。",
            "factRef": "F9"
          },
          {
            "id": "fp-a2",
            "label": "apply 正常返回",
            "from": "fp-s1",
            "to": "fp-s2",
            "noteZh": "注册进入生效状态。",
            "factRef": "F9"
          },
          {
            "id": "fp-a3",
            "label": "apply 抛出异常",
            "from": "fp-s1",
            "to": "fp-s3",
            "noteZh": "教程示例会让进程终止并明确报错。",
            "factRef": "F14"
          },
          {
            "id": "fp-a4",
            "label": "修正代码后重新加载",
            "from": "fp-s3",
            "to": "fp-s0",
            "noteZh": "回到声明状态等待依赖。",
            "factRef": "F9"
          },
          {
            "id": "fp-a5",
            "label": "触发卸载或 HMR",
            "from": "fp-s2",
            "to": "fp-s4",
            "noteZh": "处置器开始清理。",
            "factRef": "F5"
          },
          {
            "id": "fp-a6",
            "label": "异步清理全部完成",
            "from": "fp-s4",
            "to": "fp-s5",
            "noteZh": "await fiber.dispose() 在此兑现。",
            "factRef": "F11"
          },
          {
            "id": "fp-a7",
            "label": "服务提供方消失",
            "from": "fp-s2",
            "to": "fp-s0",
            "noteZh": "依赖方自动卸载，服务恢复后重新加载。",
            "factRef": "F9"
          }
        ],
        "goalStateIds": [
          "fp-s5"
        ]
      }
    },
    {
      "id": "fp-t4-errors",
      "act": "承",
      "template": "T4",
      "title": "加载失败与静默失联怎么分",
      "summary": "模块解析失败与 apply 抛错的症状不同，排查入口也不同。",
      "bullets": [
        "核对路径拼写是第一步。",
        "异常堆栈直接指向 apply 内部。"
      ],
      "factRefs": [
        "F14",
        "F3"
      ],
      "docAnchor": "cordis-yml-insert",
      "body": {
        "title": "启动异常分诊",
        "scenarios": [
          {
            "id": "fp-c1",
            "title": "情形一：新增配置项后终端没有任何插件输出",
            "symptom": "进程正常启动，插件日志完全不见。",
            "factRef": "F14",
            "options": [
              {
                "label": "先核对模块路径或包名拼写；解析失败通过 logger 报告，早期报告可能丢失",
                "correct": true,
                "explain": "教程第 1 章明确此类错误不使进程崩溃，且可能在 console 导出器观察前丢失。"
              },
              {
                "label": "一定是 Node 版本过低，与路径无关",
                "correct": false,
                "explain": "解析错误与运行时版本是两条不同路径。"
              }
            ]
          },
          {
            "id": "fp-c2",
            "title": "情形二：插件加载时进程直接退出并打印堆栈",
            "symptom": "出现 apply exploded 之类的异常信息。",
            "factRef": "F14",
            "options": [
              {
                "label": "apply 抛错让进程终止并明确报错，检查插件自身逻辑",
                "correct": true,
                "explain": "教程第 1 章用 throw new Error('apply exploded') 演示了该行为。"
              },
              {
                "label": "配置项在 cordis.yml 中的行号不对",
                "correct": false,
                "explain": "配置项位置不决定加载先后，也不是异常根因。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "fp-t3-contract",
      "act": "转",
      "template": "T3",
      "title": "区分显式契约与框架托管",
      "summary": "哪些由插件作者声明，哪些由 Cordis 在卸载时自动撤销，需要分开记。",
      "bullets": [
        "ctx 注册项无需手动释放。",
        "手动资源通过 ctx.effect 交回框架。"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F10"
      ],
      "docAnchor": "lifecycle-effect",
      "body": {
        "title": "职责归类",
        "groups": [
          {
            "id": "author",
            "label": "插件作者显式声明"
          },
          {
            "id": "cordis",
            "label": "Cordis 自动托管"
          }
        ],
        "items": [
          {
            "id": "fp-k1",
            "label": "export const inject = ['tools']",
            "groupId": "author"
          },
          {
            "id": "fp-k2",
            "label": "ctx.effect 返回网络连接关闭函数",
            "groupId": "author"
          },
          {
            "id": "fp-k3",
            "label": "ctx.on 注册的监听在卸载时移除",
            "groupId": "cordis"
          },
          {
            "id": "fp-k4",
            "label": "ctx.tools.register 在卸载时撤销",
            "groupId": "cordis"
          },
          {
            "id": "fp-k5",
            "label": "ctx.llm.registerAdapter 在卸载时撤销",
            "groupId": "cordis"
          },
          {
            "id": "fp-k6",
            "label": "定时器与 Interval 的自动清理",
            "groupId": "cordis"
          }
        ]
      }
    },
    {
      "id": "fp-t2-effect",
      "act": "转",
      "template": "T2",
      "title": "卸载清理的串行与并发边界",
      "summary": "处置器逆序开始调用，但多个异步处置器并发执行，顺序依赖必须合并到一个 effect。",
      "bullets": [
        "顺序敏感资源只写一个返回处置器。",
        "fiber.dispose 等待所有异步清理完成。"
      ],
      "factRefs": [
        "F5",
        "F10",
        "F11"
      ],
      "docAnchor": "lifecycle-effect",
      "body": {
        "title": "清理结构选择",
        "controls": [
          {
            "id": "dep",
            "label": "清理步骤是否存在顺序依赖",
            "options": [
              "yes",
              "no"
            ]
          },
          {
            "id": "api",
            "label": "使用的清理接口",
            "options": [
              "single-effect",
              "multi-effect"
            ]
          }
        ],
        "rules": [
          {
            "id": "fp-r5",
            "when": {
              "dep": "yes",
              "api": "single-effect"
            },
            "available": true,
            "resultZh": "在同一个 ctx.effect 返回的处置器中串行等待，顺序可控。",
            "actionZh": "先关连接再释放缓冲，按 await 顺序书写。",
            "factRef": "F10"
          },
          {
            "id": "fp-r6",
            "when": {
              "dep": "yes",
              "api": "multi-effect"
            },
            "available": false,
            "resultZh": "多个异步处置器并发执行，不保证逐个完成，可能破坏顺序。",
            "actionZh": "合并为单一 effect 处置器。",
            "factRef": "F10"
          },
          {
            "id": "fp-r7",
            "when": {
              "dep": "no",
              "api": "multi-effect"
            },
            "available": true,
            "resultZh": "彼此独立的资源可并发释放，await fiber.dispose() 等待全部完成。",
            "actionZh": "保持每个资源各自返回清理函数。",
            "factRef": "F11"
          },
          {
            "id": "fp-r8",
            "when": {
              "dep": "no",
              "api": "single-effect"
            },
            "available": true,
            "resultZh": "放在一个处置器里也能正确清理，仅少一层并发。",
            "actionZh": "按资源数量与可读性取舍。",
            "factRef": "F5"
          }
        ]
      }
    },
    {
      "id": "fp-t1-subfiber",
      "act": "转",
      "template": "T1",
      "title": "父插件与子 Fiber 的卸载流转",
      "summary": "ctx.use 创建子 Fiber，父卸载时递归清理子插件与注册。",
      "bullets": [
        "子 Fiber 继承父上下文但有独立生命周期。",
        "dispose 的 Promise 在所有异步清理完成后兑现。"
      ],
      "factRefs": [
        "F11"
      ],
      "docAnchor": "lifecycle-effect",
      "body": {
        "title": "父子 Fiber 卸载链",
        "initialStateId": "fs0",
        "states": [
          {
            "id": "fs0",
            "label": "父插件 ACTIVE",
            "desc": "宿主主插件运行中。"
          },
          {
            "id": "fs1",
            "label": "ctx.use 挂载子 Fiber",
            "desc": "子插件继承父上下文。"
          },
          {
            "id": "fs2",
            "label": "父插件调用 dispose",
            "desc": "触发递归卸载。"
          },
          {
            "id": "fs3",
            "label": "子插件注册已移除",
            "desc": "子 Fiber 随父一并清理。"
          },
          {
            "id": "fs4",
            "label": "全部异步清理完成",
            "desc": "dispose Promise 兑现。"
          }
        ],
        "actions": [
          {
            "id": "fs-a1",
            "label": "调用 ctx.use(childPlugin)",
            "from": "fs0",
            "to": "fs1",
            "noteZh": "子 Fiber 独立生命周期。",
            "factRef": "F11"
          },
          {
            "id": "fs-a2",
            "label": "await fiber.dispose()",
            "from": "fs1",
            "to": "fs2",
            "noteZh": "开始递归卸载。",
            "factRef": "F11"
          },
          {
            "id": "fs-a3",
            "label": "递归卸载子插件",
            "from": "fs2",
            "to": "fs3",
            "noteZh": "移除子插件拥有的全部注册。",
            "factRef": "F11"
          },
          {
            "id": "fs-a4",
            "label": "等待异步处置器结束",
            "from": "fs3",
            "to": "fs4",
            "noteZh": "Promise 在所有清理完成后兑现。",
            "factRef": "F11"
          }
        ],
        "goalStateIds": [
          "fs4"
        ]
      }
    },
    {
      "id": "fp-t4-devsetup",
      "act": "转",
      "template": "T4",
      "title": "跨平台开发环境的两个常见误判",
      "summary": "WSL 与 Windows 文件系统边界、类型剥离开关是源码搭建的高频卡点。",
      "bullets": [
        "依赖要在同一操作系统环境中安装。",
        "NODE_OPTIONS 含 --no-experimental-strip-types 会让构建失败。"
      ],
      "factRefs": [
        "F15"
      ],
      "docAnchor": "inject-and-tutorial",
      "body": {
        "title": "搭建环境分诊",
        "scenarios": [
          {
            "id": "fp-c3",
            "title": "情形一：在 Windows 侧运行 pnpm，检出目录却放在 WSL 文件系统",
            "symptom": "依赖安装与构建 I/O 缓慢，原生二进制行为异常。",
            "factRef": "F15",
            "options": [
              {
                "label": "把检出目录、依赖和工具链放在同一操作系统环境，WSL 使用 Linux 文件系统",
                "correct": true,
                "explain": "开发指南明确跨文件系统访问会增加 Git、依赖安装与构建的开销。"
              },
              {
                "label": "在两侧各安装一半依赖即可",
                "correct": false,
                "explain": "每种环境需要分别安装完整依赖，且测试结论只对执行环境有效。"
              }
            ]
          },
          {
            "id": "fp-c4",
            "title": "情形二：pnpm run build 报 TypeScript 类型剥离相关失败",
            "symptom": "构建脚本在加载 tsdown.config.ts 之前就中止。",
            "factRef": "F15",
            "options": [
              {
                "label": "检查 Node 版本与 NODE_OPTIONS 是否含 --no-experimental-strip-types",
                "correct": true,
                "explain": "官方明确构建脚本要求启用 TypeScript 类型剥离，并会先检查该条件。"
              },
              {
                "label": "把 pnpm 换成 npm 安装即可",
                "correct": false,
                "explain": "仓库固定 pnpm@11.28.5 与严格符号链接布局。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "fp-t3-roadmap",
      "act": "合",
      "template": "T3",
      "title": "七章教程的推进顺序",
      "summary": "前六章在无密钥临时目录按次序构建，最后一章接入真实 harness 服务。",
      "bullets": [
        "先掌握生命周期与服务，再进入事件与配置。",
        "进入 harness 是最后一章。"
      ],
      "factRefs": [
        "F12",
        "F16"
      ],
      "docAnchor": "inject-and-tutorial",
      "body": {
        "title": "学习阶段分组",
        "groups": [
          {
            "id": "base",
            "label": "插件与框架基础"
          },
          {
            "id": "contract",
            "label": "服务、事件与配置"
          },
          {
            "id": "integration",
            "label": "组合与宿主接入"
          }
        ],
        "items": [
          {
            "id": "fp-m1",
            "label": "1 你的第一个插件",
            "groupId": "base"
          },
          {
            "id": "fp-m2",
            "label": "2 生命周期与 effect",
            "groupId": "base"
          },
          {
            "id": "fp-m3",
            "label": "3 服务",
            "groupId": "contract"
          },
          {
            "id": "fp-m4",
            "label": "4 事件",
            "groupId": "contract"
          },
          {
            "id": "fp-m5",
            "label": "5 配置",
            "groupId": "contract"
          },
          {
            "id": "fp-m6",
            "label": "6 组合与 HMR",
            "groupId": "integration"
          },
          {
            "id": "fp-m7",
            "label": "7 进入 harness",
            "groupId": "integration"
          }
        ]
      }
    },
    {
      "id": "fp-t5-c1-check",
      "act": "合",
      "template": "T5",
      "title": "C1 日志与官方预期的逐字核对",
      "summary": "本地日志的加载行与官方教程示例一致，差异只在端口与脱敏令牌。",
      "bullets": [
        "官方预期与本地实测相互印证。",
        "端口与 token 属于运行实例差异。"
      ],
      "factRefs": [
        "F2",
        "F4",
        "F8"
      ],
      "docAnchor": "cordis-yml-insert",
      "body": {
        "title": "C1 实机日志二次核对",
        "imageKey": "w3-hello-loaded",
        "alt": "C1 实机日志 · 第一个插件加载",
        "points": [
          {
            "id": "fp-p3",
            "n": 1,
            "label": "官方同名输出",
            "x": 26,
            "y": 32,
            "text": "教程示例中的 `console.log('[hello-plugin] plugin loaded!')` 在 C1 中按原样出现。",
            "factRef": "F2"
          },
          {
            "id": "fp-p4",
            "n": 2,
            "label": "本地实例参数",
            "x": 62,
            "y": 68,
            "text": "回环地址 127.0.0.1 与端口 18338 属于隔离实验实例，token 已脱敏。",
            "factRef": "F8"
          }
        ]
      }
    },
    {
      "id": "fp-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "收尾核对加载与清理契约",
      "summary": "最后一轮检查 apply 契约、绝对路径要求与自动清理边界。",
      "bullets": [
        "三道题分别对应模块契约、路径解析与处置顺序。"
      ],
      "factRefs": [
        "F1",
        "F3",
        "F10"
      ],
      "docAnchor": "lifecycle-effect",
      "body": {
        "questions": [
          {
            "id": "fp-fq1",
            "prompt": "Web UI 开发覆盖层里插件 name 为什么写绝对路径？",
            "options": [
              "loader 解析模块路径时以 profile 目录为基准，patch 文件只贡献配置",
              "绝对路径能跳过 TypeScript 检查",
              "相对路径在 Linux 上不可用"
            ],
            "correctIndex": 0,
            "factId": "F3",
            "explanation": "官方教程明确 patch 文件不改变 loader 解析模块路径时使用的 profile 目录。"
          },
          {
            "id": "fp-fq2",
            "prompt": "两个异步处置器之间有先后依赖时应该怎么写？",
            "options": [
              "拆成两个 ctx.effect 分别返回清理函数",
              "放进同一个 ctx.effect 返回的处置器中串行等待",
              "在 apply 里用 setTimeout 延迟卸载"
            ],
            "correctIndex": 1,
            "factId": "F10",
            "explanation": "多个异步处置器并发执行，注册逆序仅表示开始调用的顺序。"
          },
          {
            "id": "fp-fq3",
            "prompt": "Cordis 教程第 1 章中，配置项在 cordis.yml 的位置是否决定加载先后？",
            "options": [
              "决定，严格按行号自上而下",
              "不决定，各项并发启动，顺序由 inject 服务依赖决定",
              "只在 Windows 上按行号决定"
            ],
            "correctIndex": 1,
            "factId": "F13",
            "explanation": "教程第 1 章写明各项并发启动，位置不保证加载先后。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "Web 覆盖层启动后终端没有插件加载输出",
      "cause": "cordis.yml 的 name 写成了相对路径，loader 以 profile 目录解析后找不到模块；或模块路径拼写错误。",
      "firstStep": "运行 pwd 取得绝对路径并核对 insert 行的 name，再看启动阶段 logger 报告。",
      "factRefs": [
        "F3",
        "F14"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    },
    {
      "symptom": "pnpm run build 提示 TypeScript 类型剥离未启用",
      "cause": "Node 版本低于要求或 NODE_OPTIONS 含 --no-experimental-strip-types。",
      "firstStep": "核对 Node 24.22.3 以上 24.x 或 26.13.1 以上版本并移除该选项，再运行 pnpm run typecheck。",
      "factRefs": [
        "F15"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    }
  ],
  "quiz": [
    {
      "question": "插件在 Cordis 中通过哪个函数接收上下文并注册能力？",
      "answer": "apply(ctx: Context)",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "本地 C1 实机日志里出现的加载行是什么？",
      "answer": "`[hello-plugin] plugin loaded!`",
      "factRefs": [
        "F8"
      ]
    },
    {
      "question": "PENDING 在 Fiber 状态机中表示什么？",
      "answer": "已声明但所需依赖未就绪的合法等待状态",
      "factRefs": [
        "F9"
      ]
    },
    {
      "question": "Cordis 教程运行每章示例的统一命令是什么？",
      "answer": "node --import tsx ../../vendor/cordis/bin.js",
      "factRefs": [
        "F12"
      ]
    }
  ],
  "faq": [
    {
      "question": "本页的 C1 日志是不是连了真实模型 API？",
      "answer": "没有。C1 只启动本地 Web 服务并加载一个打印日志的最小插件，使用独立 DSH_HOME 与回环高端口，token 已脱敏，进程通过 SIGTERM 收尾；源码开发的前置条件里 API 密钥也是可选项。",
      "factRefs": [
        "F8",
        "F15"
      ]
    },
    {
      "question": "Cordis 教程和 Harness 第一个插件教程有什么区别？",
      "answer": "Cordis 教程在 tmp/cordis-tutorial 中用独立单文件启动器加载相对路径的 ./hello.ts，侧重框架概念且无需密钥；Harness 教程在源码仓库中用 Web 覆盖层加载绝对路径插件，最终在 Web UI 中运行。",
      "factRefs": [
        "F3",
        "F12",
        "F13"
      ]
    }
  ]
};
