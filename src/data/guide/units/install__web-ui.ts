import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "install/web-ui",
    "section": "install",
    "slug": "web-ui",
    "canonical": "/dsharness-guide/install/web-ui/",
    "title": "Web UI 启动命令与首次配置步骤",
    "titleTag": "DeepSeek Harness Web UI 启动命令与首次配置步骤 - AGIDSH",
    "description": "按官方 README 与 CLI 帮助核对 Web UI 启动方式：npx 一键启动默认端口 3080、SSH 只打印地址、--host 绑定限制与通配拒绝、TLS 证书配对参数、首次配置模型与选择工作区顺序。",
    "level": "B",
    "sectionTitleZh": "安装与配置",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "官方通过 npm 运行 Web UI 的命令是 npx @deepseek-ai/dsh web（需先安装 Node.js）；默认在 http://127.0.0.1:3080 启动 Web 服务并在本机启动时用默认浏览器打开页面。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/README.zh.md",
      "sourcePath": "README.zh.md",
      "blobSha": "3adc57ce89b3c30e6a6dbaa14dc35df944d52926"
    },
    {
      "id": "F2",
      "text": "通过 SSH 远程启动 Web UI 时只打印宿主机 URL 而不自动打开本地浏览器，因为本地转发地址由 SSH 客户端或编辑器持有。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux",
        "macos-arm64",
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/README.zh.md",
      "sourcePath": "README.zh.md",
      "blobSha": "3adc57ce89b3c30e6a6dbaa14dc35df944d52926"
    },
    {
      "id": "F3",
      "text": "传入 --no-open 参数可仅运行服务器而不自动打开浏览器。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/README.zh.md",
      "sourcePath": "README.zh.md",
      "blobSha": "3adc57ce89b3c30e6a6dbaa14dc35df944d52926"
    },
    {
      "id": "F4",
      "text": "dsh web 子命令帮助由官方脚本 scripts/gen-cli-help.ts 自动生成，官方仓库用 pnpm run verify-cli-help 校验其与当前命令一致。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F5",
      "text": "--port <port> 指定监听端口，传 --port 0 时由操作系统自动选择一个空闲端口。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F6",
      "text": "--host <host> 要求绑定本地接口的具体 IPv4 或 IPv6 字面量地址，通配地址（如 0.0.0.0）会被拒绝。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F7",
      "text": "--public-url <url> 设置在打印地址、打开的页面、运行时上下文与 DSH_WEB_URL 中展示的 HTTP(S) 根 URL，官方注明它本身不授予任何信任。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F8",
      "text": "--trusted-host <authority...> 用于添加 /api 浏览器信任边界额外接受的 authority（host 或 host:port），该参数可以重复使用。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F9",
      "text": "在 Web 服务启用 HTTPS 时，--tls-cert <file>（PEM 证书链）必须与 --tls-key <file>（未加密 PEM 私钥）成对提供。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F10",
      "text": "启动器用法中 dsh web 等价于 dsh --profile web，--profile <name> 指定 $DSH_HOME/profiles 下要启动的 profile；未指定时使用 profile 组合出的主机与端口。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F11",
      "text": "dsh 启动器支持 --dump-config（打印组合后的 profile 配置树并退出）、--dump-default-config（不含用户层与 --patch 层）和 --dump-config-schema（打印配置 JSON Schema）等只读诊断选项。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F12",
      "text": "--patch <path> 用于在 profile 层之后叠加额外的补丁清单文件，该选项可重复传入多次。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F13",
      "text": "Web UI 服务进程会把启动时所在的目录作为默认文件系统位置；全新的 Web UI 默认不选中任何工作区，需要用户手动添加并选中。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/index.zh.md",
      "sourcePath": "docs/user/guide/index.zh.md",
      "blobSha": "8174c1bc7df17b050e6716b1e1d7dd0bae7ce4a8"
    },
    {
      "id": "F14",
      "text": "首次使用 Web UI 的顺序为：设置 → 模型填入 DeepSeek API 密钥保存（立即生效）→ 点「选择工作区」添加目录 → 选中工作区后输入框才可用。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/index.zh.md",
      "sourcePath": "docs/user/guide/index.zh.md",
      "blobSha": "8174c1bc7df17b050e6716b1e1d7dd0bae7ce4a8"
    },
    {
      "id": "F15",
      "text": "选中工作区并发送任务后，Agent 可读取和编辑工作区文件、运行命令、委派工作并维护计划；若当前权限策略要求审批，Web UI 会先弹出询问。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/index.zh.md",
      "sourcePath": "docs/user/guide/index.zh.md",
      "blobSha": "8174c1bc7df17b050e6716b1e1d7dd0bae7ce4a8"
    },
    {
      "id": "F16",
      "text": "官方 README 标明 DeepSeek Harness 处于开发者预览阶段并快速迭代，未来将出现破坏兼容性的变更；仓库许可证为 MIT。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/README.zh.md",
      "sourcePath": "README.zh.md",
      "blobSha": "3adc57ce89b3c30e6a6dbaa14dc35df944d52926"
    },
    {
      "id": "F17",
      "text": "从源码运行 Web UI 的官方步骤为 git clone 仓库、pnpm install、pnpm run build，再执行 pnpm dsh web（直接使用已构建产物不重新构建）。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/README.zh.md",
      "sourcePath": "README.zh.md",
      "blobSha": "3adc57ce89b3c30e6a6dbaa14dc35df944d52926"
    },
    {
      "id": "F18",
      "text": "官方 README 注明运行项目前请先阅读安全说明（SAFETY.zh.md）；本页命令与参数事实均按官方固定 commit 文档核对，未在本机重复拉起常驻 Web 服务。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/README.zh.md",
      "sourcePath": "README.zh.md",
      "blobSha": "3adc57ce89b3c30e6a6dbaa14dc35df944d52926"
    },
    {
      "id": "F19",
      "text": "工作区在侧边栏中把会话归为一组；添加的文件夹已经是某个工作区的主目录时会直接打开那个工作区；删除工作区会保留它的文件夹和它的会话。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/index.zh.md",
      "sourcePath": "docs/user/guide/index.zh.md",
      "blobSha": "8174c1bc7df17b050e6716b1e1d7dd0bae7ce4a8"
    },
    {
      "id": "F20",
      "text": "工作区有一个或多个文件夹，第一个是主目录，新会话从这里开始；在 workspace-write 权限模式下 Agent 也能修改其余文件夹中的文件。可在侧边栏工作区菜单或会话面板「环境」分栏点「编辑工作区…」添加、移除文件夹或「设为主目录」，工作区至少保留一个文件夹；保存后该工作区全部会话（含已有会话）在下一轮开始时采用新的文件夹，保存被拒绝时对话框保持打开并说明原因。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/index.zh.md",
      "sourcePath": "docs/user/guide/index.zh.md",
      "blobSha": "8174c1bc7df17b050e6716b1e1d7dd0bae7ce4a8"
    },
    {
      "id": "F21",
      "text": "文件夹在那台电脑上不存在或不是文件夹时，「编辑工作区」对话框与「环境」分栏显示「不可用」标签，且不能设为主目录；「环境」分栏第一行显示会话创建时所在的主目录，工作区还有其余文件夹时显示数量（如 +2）并可点开列出，其余文件夹有不可用项时数量变黄并自动展开；文件树、@ 文件引用与 Git 面板只显示工作目录。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/index.zh.md",
      "sourcePath": "docs/user/guide/index.zh.md",
      "blobSha": "8174c1bc7df17b050e6716b1e1d7dd0bae7ce4a8"
    }
  ],
  "quickFacts": [
    {
      "label": "默认启动命令",
      "value": "npx @deepseek-ai/dsh web",
      "factRef": "F1"
    },
    {
      "label": "默认访问地址",
      "value": "http://127.0.0.1:3080（本机启动自动开浏览器）",
      "factRef": "F1"
    },
    {
      "label": "SSH 远程启动",
      "value": "只打印宿主机 URL，用 --no-open 避免尝试开浏览器",
      "factRef": "F2"
    },
    {
      "label": "改端口 / 随机端口",
      "value": "--port 8080 指定端口；--port 0 由系统分配空闲端口",
      "factRef": "F5"
    },
    {
      "label": "绑定其他网卡",
      "value": "--host 必须填具体本机 IP，0.0.0.0 通配地址被拒",
      "factRef": "F6"
    },
    {
      "label": "HTTPS 证书参数",
      "value": "--tls-cert 与 --tls-key 必须成对提供",
      "factRef": "F9"
    },
    {
      "label": "首次必做两步",
      "value": "设置 → 模型填密钥保存 → 选择工作区并选中",
      "factRef": "F14"
    }
  ],
  "doc": [
    {
      "id": "start-web-command",
      "heading": "默认启动命令与三种常用启动形态",
      "conclusionZh": "装好 Node.js 后执行 npx @deepseek-ai/dsh web 即可在本机 3080 端口拉起 Web UI 并自动打开浏览器。",
      "appliesLine": "适用：Web UI web-cli · 版本 0.4.1-alpha.1 对应标签文档 · 跨平台",
      "steps": [
        "确认本机已安装 Node.js（npx 会随 Node 一起提供）。",
        "在项目目录或任意工作目录打开终端执行 npx @deepseek-ai/dsh web。",
        "终端打印访问地址后默认浏览器会自动打开 http://127.0.0.1:3080。",
        "在 SSH 会话里启动时命令只打印宿主机 URL，本地访问需由你的 SSH 客户端或编辑器做端口转发。"
      ],
      "commands": [
        "# 本机默认启动（自动打开浏览器）",
        "npx @deepseek-ai/dsh web",
        "# 只启动服务器不打开浏览器（远程或服务器环境用这条）",
        "npx @deepseek-ai/dsh web --no-open",
        "# 指定监听 8080 端口",
        "npx @deepseek-ai/dsh web --port 8080 --no-open"
      ],
      "boundaries": [
        "dsh web 等价于 dsh --profile web，读取的是 web profile 的配置组合。",
        "开发者预览阶段官方提示未来会有破坏兼容性的变更，升级版本前先读对应版本 Release 说明。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F10",
        "F16"
      ]
    },
    {
      "id": "port-host-and-trust",
      "heading": "端口、监听地址与浏览器信任边界",
      "conclusionZh": "--host 只接受本机具体网卡 IP，通配地址直接拒绝；--public-url 只改对外展示地址不授予信任。",
      "appliesLine": "适用：Web UI web-cli · 版本 0.4.1-alpha.1 · 官方 CLI 帮助核对",
      "steps": [
        "默认 3080 被占用或想换端口时传 --port 8080；传 --port 0 让操作系统挑一个空闲端口，再从终端输出读取实际地址。",
        "需要让同一局域网另一台机器访问时，先查本机局域网 IP（如 10.0.0.7），用 --host 10.0.0.7 绑定该具体网卡地址。",
        "不要传 --host 0.0.0.0 或 :: 这类通配地址：官方帮助明确写出 wildcard addresses are rejected。",
        "放在反向代理后面对外提供 HTTPS 访问时，用 --public-url 写外部访问根地址，并用 --trusted-host 把外部域名或 host:port 加进 /api 信任边界。"
      ],
      "commands": [
        "# 绑定指定本机网卡 IP 并换端口",
        "dsh --profile web --host 10.0.0.7 --port 8080 --no-open",
        "# 反向代理路径前缀与外部域名信任示例（来自官方帮助）",
        "dsh --profile web --public-url https://app.example/ui/ --trusted-host app.example"
      ],
      "boundaries": [
        "--public-url 只改变打印、自动打开、运行时上下文与 DSH_WEB_URL 里展示的根地址，官方明确标注 grants no trust。",
        "把服务绑定到非回环地址会暴露到所在网络，公开网络部署前还需按官方公网部署文档核对鉴权与防火墙。"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F7",
        "F8"
      ]
    },
    {
      "id": "tls-and-config-inspect",
      "heading": "HTTPS 证书与组合配置只读核对",
      "conclusionZh": "TLS 证书与私钥参数必须成对传；改配置前先用 --dump-config 只读查看合并结果。",
      "appliesLine": "适用：Web UI web-cli · 版本 0.4.1-alpha.1",
      "steps": [
        "已有证书时同时传入 --tls-cert 指向 PEM 证书链文件、--tls-key 指向未加密 PEM 私钥文件。",
        "只传其中一个参数不会启用 HTTPS（官方帮助注明 requires 对方参数）。",
        "排查自定义 patch 是否生效时，运行 dsh --dump-config 查看合并后的完整 profile 配置树后退出。",
        "想排除用户层改动看原始模板配置，用 --dump-default-config；只想看字段约束定义用 --dump-config-schema。"
      ],
      "commands": [
        "# 使用现有证书与私钥以 HTTPS 启动",
        "dsh --profile web --tls-cert ./server-chain.pem --tls-key ./server-key.pem --no-open",
        "# 打印组合后的配置树（只读、看完即退出）",
        "dsh --dump-config --profile web"
      ],
      "boundaries": [
        "--patch <path> 可重复传多个覆盖文件，按传入顺序在 profile 层之后叠加。",
        "--tls-key 要求未加密私钥，加密私钥需先按证书工具链处理成未加密 PEM 再传入。"
      ],
      "factRefs": [
        "F9",
        "F11",
        "F12"
      ]
    },
    {
      "id": "first-workspace-and-model",
      "heading": "首次打开 Web UI 的两步必做配置",
      "conclusionZh": "先配模型密钥，再添加并选中工作区；没选中工作区前会话输入框处于不可用状态。",
      "appliesLine": "适用：Web UI web-cli · 版本 0.4.1-alpha.1 · 官方 Web UI 指南核对",
      "steps": [
        "服务器启动后在浏览器打开终端打印的地址，点「设置 → 模型」，在 DeepSeek API 卡片填入 API 密钥并保存。",
        "模型路由保存后立即生效，不需要重启服务器；需要第三方网关时参考模型配置页说明。",
        "关闭或返回设置后，在界面点「选择工作区」，添加启动 dsh 时所在的项目目录（或其他目标目录）。",
        "在列表里选中刚添加的工作区，确认会话输入框变为可输入状态。"
      ],
      "boundaries": [
        "启动命令所在的目录只是默认文件系统位置，全新 Web UI 不会自动替你选中任何工作区。",
        "Agent 能读写工作区文件与执行命令；遇到当前权限策略要求审批的操作时，界面会先询问你。"
      ],
      "factRefs": [
        "F13",
        "F14",
        "F15"
      ]
    },
    {
      "id": "source-run-and-desktop-diff",
      "heading": "从源码构建运行与桌面客户端的差异",
      "conclusionZh": "源码方式要完整构建一次，桌面安装包则免装 Node 且监听随机回环端口。",
      "appliesLine": "适用：Web UI 与桌面客户端 cross · 版本 0.4.1-alpha.1",
      "steps": [
        "需要从源码调试时执行官方四步：克隆仓库、pnpm install、pnpm run build，再运行 pnpm dsh web。",
        "源码运行模式下 pnpm dsh web 直接使用刚才构建好的产物，每次启动不会自动重新构建。",
        "如果只想日常使用而不改源码，桌面安装包自带 Node/pnpm 运行时，Host 绑定 127.0.0.1 随机端口，与 npx 默认 3080 端口不冲突。"
      ],
      "commands": [
        "git clone https://github.com/deepseek-ai/deepseek-harness.git",
        "cd deepseek-harness",
        "pnpm install",
        "pnpm run build",
        "pnpm dsh web"
      ],
      "boundaries": [
        "命令行 Web UI 默认端口 3080 与桌面端随机回环端口不同，排查「打不开」时先确认自己启动的是哪一种。",
        "运行前阅读官方 SAFETY.zh.md 安全说明；npx 首次拉取包需要可访问 npm 注册表的网络环境。"
      ],
      "factRefs": [
        "F17",
        "F18",
        "F16"
      ]
    },
    {
      "id": "workspace-folders",
      "heading": "工作区多文件夹与编辑工作区",
      "conclusionZh": "0.4.x 起一个工作区可包含多个文件夹：主目录决定新会话起点，其余文件夹在 workspace-write 下也可被 Agent 修改，修改会在下一轮生效。",
      "appliesLine": "适用：Web UI 与桌面客户端 cross · 版本 0.4.1-alpha.1",
      "steps": [
        "在侧边栏选中工作区后发送任务；添加的文件夹已是某个工作区主目录时会直接打开那个工作区。",
        "编辑文件夹：侧边栏工作区菜单或会话「环境」分栏第一行的「编辑工作区…」，添加或移除文件夹，或把某个文件夹「设为主目录」，至少保留一个文件夹。",
        "保存后不会立刻改变正在进行的会话：该工作区所有会话在下一轮开始时改用新文件夹；保存被拒绝时对话框保留并说明原因。",
        "查看主目录与其余文件夹：「环境」分栏第一行显示会话主目录，其余文件夹显示数量（如 +2），点开可列出；文件树、@ 引用与 Git 面板只显示工作目录。"
      ],
      "boundaries": [
        "工作区至少保留一个文件夹；不存在或不是文件夹的目录显示「不可用」且不能设为主目录。",
        "删除工作区会保留它的文件夹和其中的会话。",
        "其余文件夹中有不可用项时数量变黄并自动展开列表。"
      ],
      "factRefs": [
        "F19",
        "F20",
        "F21"
      ]
    }
  ],
  "screens": [
    {
      "id": "s01-scenario-start",
      "act": "起",
      "template": "T2",
      "title": "按启动场景选 Web 命令参数",
      "summary": "选择你在本机、SSH 远程还是反向代理后启动，查看参数组合。",
      "bullets": [
        "SSH 只打印地址",
        "反向代理须配 trusted-host"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F5",
        "F6",
        "F7",
        "F8"
      ],
      "docAnchor": "start-web-command",
      "body": {
        "controls": [
          {
            "id": "scene",
            "label": "运行场景",
            "options": [
              "local",
              "ssh",
              "lan",
              "proxy"
            ]
          },
          {
            "id": "port",
            "label": "端口要求",
            "parentControlId": "scene",
            "options": [
              "3080",
              "other",
              "random"
            ],
            "optionsByParent": {
              "local": [
                "3080",
                "other",
                "random"
              ],
              "ssh": [
                "3080",
                "other",
                "random"
              ],
              "lan": [
                "other",
                "3080",
                "random"
              ],
              "proxy": [
                "other",
                "3080"
              ]
            }
          }
        ],
        "optionLabels": {
          "3080": "默认 3080 端口",
          "local": "本机桌面浏览器使用",
          "ssh": "SSH 登录远程服务器",
          "lan": "局域网内其他电脑访问",
          "proxy": "反向代理后对外 HTTPS 访问",
          "other": "指定固定其他端口（如 8080）",
          "random": "由系统自动挑空闲端口（0）"
        },
        "rules": [
          {
            "id": "w1",
            "when": {
              "scene": "local",
              "port": "3080"
            },
            "available": true,
            "resultZh": "默认本机启动，自动监听 127.0.0.1:3080 并打开默认浏览器。",
            "actionZh": "执行 npx @deepseek-ai/dsh web 即可。",
            "factRef": "F1"
          },
          {
            "id": "w2",
            "when": {
              "scene": "ssh",
              "port": "3080"
            },
            "available": true,
            "resultZh": "SSH 场景命令只打印宿主机 URL，本地转发地址由你的 SSH 客户端或编辑器管理。",
            "actionZh": "用 npx @deepseek-ai/dsh web --no-open，然后在本地浏览器打开转发后的地址。",
            "factRef": "F2"
          },
          {
            "id": "w3",
            "when": {
              "scene": "ssh"
            },
            "available": true,
            "resultZh": "SSH 换端口或随机端口：把端口参数附在 web 后，远程只打印对应地址。",
            "actionZh": "执行 dsh web --no-open --port <端口>，确认防火墙与 SSH 转发同步调整。",
            "factRef": "F5"
          },
          {
            "id": "w4",
            "when": {
              "scene": "local",
              "port": "other"
            },
            "available": true,
            "resultZh": "指定 8080 端口启动：可在默认 3080 已被其他服务占用时使用。",
            "actionZh": "执行 dsh web --port 8080（加 --no-open 可只跑服务）。",
            "factRef": "F5"
          },
          {
            "id": "w5",
            "when": {
              "scene": "local",
              "port": "random"
            },
            "available": true,
            "resultZh": "--port 0 由操作系统分配空闲端口，避免端口冲突。",
            "actionZh": "执行 dsh web --port 0，从终端打印的 URL 里读取实际端口。",
            "factRef": "F5"
          },
          {
            "id": "w6",
            "when": {
              "scene": "lan"
            },
            "available": true,
            "resultZh": "局域网访问要绑定具体本机网卡 IPv4/IPv6 地址，通配地址会被拒绝。",
            "actionZh": "执行 dsh web --host 10.0.0.7 --port 8080 --no-open（把 IP 换成本机真实局域网 IP）。",
            "factRef": "F6"
          },
          {
            "id": "w7",
            "when": {
              "scene": "proxy"
            },
            "available": true,
            "resultZh": "反向代理场景需要同时声明对外根地址与被信任的域名 authority。",
            "actionZh": "用 --public-url https://app.example/ui/ --trusted-host app.example（配套 --no-open 与端口参数）。",
            "factRef": "F8"
          }
        ]
      }
    },
    {
      "id": "s02-flag-classify",
      "act": "承",
      "template": "T3",
      "title": "启动参数各管哪一件事",
      "summary": "把常用命令行开关归入监听绑定、对外信任与配置诊断三类。",
      "bullets": [
        "public-url 不等于授权",
        "dump-config 只读即退"
      ],
      "factRefs": [
        "F5",
        "F7",
        "F8",
        "F11",
        "F12"
      ],
      "docAnchor": "port-host-and-trust",
      "body": {
        "groups": [
          {
            "id": "bind",
            "label": "监听端口与地址"
          },
          {
            "id": "trust",
            "label": "对外地址与信任边界"
          },
          {
            "id": "diag",
            "label": "配置叠加与只读诊断"
          }
        ],
        "items": [
          {
            "id": "i1",
            "label": "--port 0 让系统分配端口",
            "groupId": "bind"
          },
          {
            "id": "i2",
            "label": "--public-url 声明代理前缀根地址",
            "groupId": "trust"
          },
          {
            "id": "i3",
            "label": "--host 10.0.0.7 绑定具体网卡",
            "groupId": "bind"
          },
          {
            "id": "i4",
            "label": "--trusted-host 添加 /api 可接受域名",
            "groupId": "trust"
          },
          {
            "id": "i5",
            "label": "--dump-config 打印合并配置后退出",
            "groupId": "diag"
          },
          {
            "id": "i6",
            "label": "--patch 叠加额外 YAML 补丁文件",
            "groupId": "diag"
          },
          {
            "id": "i7",
            "label": "拒绝 0.0.0.0 通配监听地址",
            "groupId": "bind"
          },
          {
            "id": "i8",
            "label": "声明展示地址但本身不授予信任",
            "groupId": "trust"
          }
        ]
      }
    },
    {
      "id": "s03-first-step-q1",
      "act": "承",
      "template": "Q1",
      "title": "首次打开为什么输入框是灰的",
      "summary": "核对 Web UI 首次启动后必须先做的两件事。",
      "bullets": [
        "工作区须手动选中",
        "密钥保存立即生效"
      ],
      "factRefs": [
        "F13",
        "F14"
      ],
      "docAnchor": "first-workspace-and-model",
      "body": {
        "questions": [
          {
            "id": "w-q1",
            "prompt": "全新 Web UI 打开后会话输入框无法输入，最可能缺了哪一步？",
            "options": [
              "还没添加并选中工作区",
              "必须重启三次服务器",
              "默认端口被改成 80"
            ],
            "correctIndex": 0,
            "explanation": "官方 Web UI 指南说明选中工作区前会话输入框不可用。",
            "factId": "F14"
          },
          {
            "id": "w-q2",
            "prompt": "dsh web 进程启动时所在目录与默认工作区的关系是什么？",
            "options": [
              "该目录只是默认文件系统位置，全新 Web UI 仍需手动添加并选中",
              "自动把所有子目录设为选中工作区",
              "与目录无关，输入框开箱即可用"
            ],
            "correctIndex": 0,
            "explanation": "官方文档写明全新 Web UI 不会选中任何工作区。",
            "factId": "F13"
          }
        ]
      }
    },
    {
      "id": "s04-web-trouble-t4",
      "act": "转",
      "template": "T4",
      "title": "启动参数报错与访问异常排查",
      "summary": "根据终端拒绝或访问报错现象选出正确处理动作。",
      "bullets": [
        "通配地址被拒",
        "证书私钥成对传"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F9",
        "F12"
      ],
      "docAnchor": "port-host-and-trust",
      "body": {
        "scenarios": [
          {
            "id": "wsc1",
            "title": "执行 web --host 0.0.0.0 后启动器直接报错退出",
            "symptom": "终端提示通配地址不被接受，服务没有起来。",
            "factRef": "F6",
            "options": [
              {
                "label": "查本机具体网卡 IP，改用 --host <具体IPv4或IPv6> 启动",
                "correct": true,
                "explain": "官方 CLI 帮助明确 wildcard addresses are rejected。"
              },
              {
                "label": "改用 --port 0.0.0.0 绕过",
                "correct": false,
                "explain": "--port 接收端口号或 0，不是 IP 地址参数。"
              }
            ]
          },
          {
            "id": "wsc2",
            "title": "只传 --tls-cert 启动 HTTPS 失败",
            "symptom": "命令行里只写了证书链文件路径，没带私钥参数。",
            "factRef": "F9",
            "options": [
              {
                "label": "补上 --tls-key 指向对应未加密 PEM 私钥",
                "correct": true,
                "explain": "官方参数说明 tls-cert 必须配合 tls-key 使用。"
              },
              {
                "label": "把证书文件重命名成 .key 再传一次 --tls-cert",
                "correct": false,
                "explain": "证书链和私钥是两种不同内容，重命名不会提供私钥。"
              }
            ]
          },
          {
            "id": "wsc3",
            "title": "反向代理后页面能开但 /api 请求被浏览器信任边界拒绝",
            "symptom": "通过代理域名访问时接口报不信任该 authority。",
            "factRef": "F8",
            "options": [
              {
                "label": "把代理外部域名加进 --trusted-host，并核对 --public-url",
                "correct": true,
                "explain": "--public-url 本身不授予信任，外部 authority 要用 --trusted-host 加入。"
              },
              {
                "label": "把 --public-url 再写一遍作为授权凭证",
                "correct": false,
                "explain": "官方明确 --public-url grants no trust。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "s05-web-vs-desktop",
      "act": "转",
      "template": "T3",
      "title": "Web UI 与官方桌面客户端入口对照",
      "summary": "分清命令行 Web 形态与 Electron 桌面壳的启动和端口特征。",
      "bullets": [
        "3080 固定默认 vs 随机端口",
        "是否需另装 Node"
      ],
      "factRefs": [
        "F1",
        "F10"
      ],
      "docAnchor": "source-run-and-desktop-diff",
      "body": {
        "groups": [
          {
            "id": "web",
            "label": "命令行 Web UI 形态"
          },
          {
            "id": "desk",
            "label": "官方桌面客户端形态"
          }
        ],
        "items": [
          {
            "id": "i1",
            "label": "npx @deepseek-ai/dsh web 启动",
            "groupId": "web"
          },
          {
            "id": "i2",
            "label": "默认监听 127.0.0.1:3080",
            "groupId": "web"
          },
          {
            "id": "i3",
            "label": "要求系统预装 Node.js 与 npx",
            "groupId": "web"
          },
          {
            "id": "i4",
            "label": "SSH 远程运行时只打印宿主机 URL",
            "groupId": "web"
          },
          {
            "id": "i5",
            "label": "免装 Node，安装包内置运行时",
            "groupId": "desk"
          },
          {
            "id": "i6",
            "label": "桌面 Host 绑定随机回环端口",
            "groupId": "desk"
          },
          {
            "id": "i7",
            "label": "点窗口 × 默认隐藏到托盘继续运行",
            "groupId": "desk"
          },
          {
            "id": "i8",
            "label": "通过「关于 DeepSeek Harness」查看 V 开头版本号",
            "groupId": "desk"
          }
        ]
      }
    },
    {
      "id": "s06-web-final-q1",
      "act": "合",
      "template": "Q1",
      "title": "最终核对命令与 profile 关系",
      "summary": "确认 dsh web 的 profile 等价关系与参数来源。",
      "bullets": [
        "dsh web = --profile web",
        "帮助由脚本自动生成"
      ],
      "factRefs": [
        "F4",
        "F10"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "w-q3",
            "prompt": "官方文档里 dsh web 的完整等价写法是什么？",
            "options": [
              "dsh --profile web",
              "dsh --profile cli",
              "dsh headless web"
            ],
            "correctIndex": 0,
            "explanation": "官方 CLI 帮助明确 dsh web 与 dsh --profile web 等价。",
            "factId": "F10"
          },
          {
            "id": "w-q4",
            "prompt": "dsh web --help 展示的参数表为什么可信且与版本一致？",
            "options": [
              "官方由 scripts/gen-cli-help.ts 生成并用 verify-cli-help 校验一致性",
              "由社区手抄维护",
              "每次启动随机生成"
            ],
            "correctIndex": 0,
            "explanation": "官方 cli-help.zh.md 文件头与正文均注明由生成脚本产出并做一致性校验。",
            "factId": "F4"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "--host 0.0.0.0 启动即失败",
      "cause": "官方 dsh web 帮助明确通配地址（wildcard addresses）会被拒绝。",
      "firstStep": "改成本机具体网卡 IPv4/IPv6 字面量，例如 --host 192.168.1.20。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F6"
      ]
    },
    {
      "symptom": "3080 端口被占用打不开页面",
      "cause": "已有其他进程占用了默认端口，或之前启动的 dsh 实例未退出。",
      "firstStep": "执行 dsh web --port 0 让系统挑空闲端口，或先查占用进程。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F1",
        "F5"
      ]
    },
    {
      "symptom": "SSH 里执行后浏览器没弹出来",
      "cause": "SSH 远程启动默认只打印宿主机 URL，本地转发由 SSH 客户端或编辑器负责。",
      "firstStep": "看终端输出的 URL，配好本地端口转发后用本地浏览器打开，或加 --no-open。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F2",
        "F3"
      ]
    },
    {
      "symptom": "浏览器打开了但会话输入框不能打字",
      "cause": "全新 Web UI 默认未选中任何工作区，或者默认模型未配置。",
      "firstStep": "先点「选择工作区」添加并选中目录，再检查设置 → 模型里是否已保存密钥。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F13",
        "F14"
      ]
    }
  ],
  "quiz": [
    {
      "question": "npx @deepseek-ai/dsh web 启动后的默认地址和浏览器行为是什么？",
      "answer": "默认在 http://127.0.0.1:3080 启动并用默认浏览器打开；在 SSH 会话里启动时只打印宿主机 URL，传 --no-open 则只运行服务器不打开浏览器。",
      "factRefs": [
        "F1",
        "F2",
        "F3"
      ]
    },
    {
      "question": "为什么 --public-url 不能代替 --trusted-host？",
      "answer": "官方帮助明确 --public-url 只声明展示给终端、浏览器和运行时上下文的根 URL（grants no trust），而 /api 浏览器信任边界接受的外部 authority 必须额外用 --trusted-host 声明。",
      "factRefs": [
        "F7",
        "F8"
      ]
    },
    {
      "question": "想让局域网另一台机器访问 Web UI，--host 参数怎么填？",
      "answer": "填运行机器网卡的具体 IPv4 或 IPv6 地址（如 192.168.x.x），通配地址 0.0.0.0 会被启动器直接拒绝。",
      "factRefs": [
        "F6"
      ]
    },
    {
      "question": "Web UI 首次启动后要完成哪两步才能真正发出一条消息？",
      "answer": "先在「设置 → 模型」填入并保存 API 密钥（下一次请求立即生效）；再点「选择工作区」添加项目目录并选中它，输入框才会解锁。",
      "factRefs": [
        "F13",
        "F14"
      ]
    }
  ],
  "faq": [
    {
      "question": "Web UI 和桌面端会抢 3080 端口吗？",
      "answer": "通常不会。Web UI 默认监听 3080，而官方桌面端 Host 绑定 127.0.0.1 并使用系统分配的随机端口。",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "已经装了桌面端还想用 npx Web UI 可以吗？",
      "answer": "可以，两者是不同的运行形态，共享默认 ~/.dsh 主目录下的会话与工作区数据，但插件激活状态各自独立。",
      "factRefs": [
        "F10",
        "F14"
      ]
    },
    {
      "question": "怎样在不启动服务的情况下检查配置合并结果？",
      "answer": "运行 dsh --dump-config（可加 --profile web）打印组合后的 profile 配置树并立即退出，不会挂载运行会话。",
      "factRefs": [
        "F11"
      ]
    },
    {
      "question": "本页启动命令在写文档时在本机跑过吗？",
      "answer": "本页参数与默认值逐条按官方 README、Web UI 指南与由生成脚本产出的 cli-help 固定 commit 文档核对，未在本机重复拉起常驻 Web 服务。",
      "factRefs": [
        "F4",
        "F18"
      ]
    },
    {
      "question": "一个工作区可以放多个文件夹吗？改了之后旧会话怎么办？",
      "answer": "可以。工作区有一个或多个文件夹，第一个是主目录，新会话从主目录开始，workspace-write 下 Agent 也能修改其余文件夹。修改后所有会话（包括已有会话）在下一轮开始时采用新文件夹；工作区至少保留一个文件夹。",
      "factRefs": [
        "F20"
      ]
    }
  ]
};
