import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "install/network-proxy",
    "section": "install",
    "slug": "network-proxy",
    "canonical": "/dsharness-guide/install/network-proxy/",
    "title": "网络代理环境变量配置与直连边界",
    "titleTag": "DeepSeek Harness 网络代理环境变量配置与直连排查 - AGIDSH",
    "description": "对照 0.4.1-alpha.1 官方网络代理文档与同版本隔离实测，核对代理环境变量优先级、NO_PROXY 域名后缀与网段限制、SOCKS 跳过直连、子进程密码暴露边界与遥测开关变量及排错步骤。",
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
      "text": "DSH 的模型调用、联网搜索、页面抓取与 HTTP 传输的 MCP 服务出站请求按标准代理环境变量发出，不读取 macOS 或 Windows 的操作系统代理设置。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/network-proxy.zh.md",
      "sourcePath": "docs/user/guide/network-proxy.zh.md",
      "blobSha": "9606be9b9c279018fa6a4cdae66072b36171ba6d"
    },
    {
      "id": "F2",
      "text": "dsh 启动器在第一个插件加载之前为 profile 解析并安装代理策略，每个进程只有一份传输代理策略；变量名小写优先、大写兜底，空值视为未设置。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/util/http-proxy/README.zh.md",
      "sourcePath": "packages/util/http-proxy/README.zh.md",
      "blobSha": "3b1877f600e73a52e4ce35784ffc9a1718447419"
    },
    {
      "id": "F3",
      "text": "在 0.4.1-alpha.1 隔离环境对官方 http-proxy 包实测：只设 HTTP_PROXY=http://127.0.0.1:7890 时，http 与 https 目标均走该 HTTP 代理；只设 ALL_PROXY 时两种协议也都走 ALL_PROXY。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/util/http-proxy/README.zh.md",
      "sourcePath": "packages/util/http-proxy/README.zh.md",
      "blobSha": "9bb6db370eb26bc805a14566c665d129fdc0002c",
      "evidencePath": "deliverables/guide-evidence/install/network-proxy/proxy-policy-results.json"
    },
    {
      "id": "F4",
      "text": "实测同时设置小写 https_proxy（端口 7901）与大写 HTTPS_PROXY（端口 7902）时，https 请求走 7901；显式分设不同端口的 HTTP_PROXY 与 HTTPS_PROXY 时按各自协议分流。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/util/http-proxy/README.zh.md",
      "sourcePath": "packages/util/http-proxy/README.zh.md",
      "blobSha": "9bb6db370eb26bc805a14566c665d129fdc0002c",
      "evidencePath": "deliverables/guide-evidence/install/network-proxy/proxy-policy-results.json"
    },
    {
      "id": "F5",
      "text": "实测 NO_PROXY=example.com 时，example.com 与 api.example.com 直连，而 otherexample.com 和 example.com.evil.test 仍走代理；官方说明裸域名与加前缀 . 或 *. 含义相同，条目还支持 :port 与 *。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/network-proxy.zh.md",
      "sourcePath": "docs/user/guide/network-proxy.zh.md",
      "blobSha": "346be090ee2429866c30d841abce832d9a0d5e56",
      "evidencePath": "deliverables/guide-evidence/install/network-proxy/proxy-policy-results.json"
    },
    {
      "id": "F6",
      "text": "NO_PROXY 不支持 CIDR 网段写法：实测设置 NO_PROXY=10.0.0.0/8 后访问 http://10.1.2.3:8080 仍返回走代理，与官方文档写明的限制一致。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/network-proxy.zh.md",
      "sourcePath": "docs/user/guide/network-proxy.zh.md",
      "blobSha": "346be090ee2429866c30d841abce832d9a0d5e56",
      "evidencePath": "deliverables/guide-evidence/install/network-proxy/proxy-policy-results.json"
    },
    {
      "id": "F7",
      "text": "loopback 地址始终绕过代理：实测（0.4.1-alpha.1）localhost、127.0.0.1、127.0.0.0/8 段内的 127.5.6.7、[::1] 与 0.0.0.0 均返回直连（proxied:false），无需手动写进 NO_PROXY；发布给子进程的绕过列表只追加 localhost,127.0.0.1,::1,[::1] 四个字面量条目。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/network-proxy.zh.md",
      "sourcePath": "docs/user/guide/network-proxy.zh.md",
      "blobSha": "346be090ee2429866c30d841abce832d9a0d5e56",
      "evidencePath": "deliverables/guide-evidence/install/network-proxy/proxy-policy-results.json"
    },
    {
      "id": "F8",
      "text": "官方不支持 SOCKS 代理：实测 HTTPS_PROXY 设为 socks5://（含测试用户名密码）时，诊断只点名 HTTPS_PROXY 而不带出密码（HTTPS_PROXY names a SOCKS proxy, which is not supported; connecting directly for that scheme — set an http:// or https:// proxy URL instead），https 目标转为直连且不会借用已配置的 HTTP_PROXY，http 目标仍走 HTTP_PROXY。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/network-proxy.zh.md",
      "sourcePath": "docs/user/guide/network-proxy.zh.md",
      "blobSha": "346be090ee2429866c30d841abce832d9a0d5e56",
      "evidencePath": "deliverables/guide-evidence/install/network-proxy/proxy-policy-results.json"
    },
    {
      "id": "F9",
      "text": "代理变量值不是合法 URL 时（如普通字符串），实测报告「HTTPS_PROXY is not a valid URL; connecting directly」并全部直连，不会阻止进程继续运行。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/util/http-proxy/README.zh.md",
      "sourcePath": "packages/util/http-proxy/README.zh.md",
      "blobSha": "9bb6db370eb26bc805a14566c665d129fdc0002c",
      "evidencePath": "deliverables/guide-evidence/install/network-proxy/proxy-policy-results.json"
    },
    {
      "id": "F10",
      "text": "项目目录下的 .env 文件写入 HTTP_PROXY 会导致 dsh 拒绝启动（退出码 1），报错写明该变量只能由启动环境设置：dsh: <项目>/.env sets \"HTTP_PROXY\", which only the launching environment may set (…); export HTTP_PROXY, or put it in <DSH_HOME>/.env, which does not travel with a repository，因为仓库自带的 .env 可能随 git clone 到来。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/network-proxy.zh.md",
      "sourcePath": "docs/user/guide/network-proxy.zh.md",
      "blobSha": "346be090ee2429866c30d841abce832d9a0d5e56",
      "evidencePath": "deliverables/guide-evidence/install/network-proxy/c3-project-dotenv-http-proxy.log"
    },
    {
      "id": "F11",
      "text": "写入 $DSH_HOME/.env 的 HTTPS_PROXY（socks5 形式）会被启动器读取：服务不中断启动，但 stderr 先输出 dsh: HTTPS_PROXY names a SOCKS proxy, which is not supported; connecting directly for that scheme — set an http:// or https:// proxy URL instead，再正常打印带令牌的 Web 访问地址。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/network-proxy.zh.md",
      "sourcePath": "docs/user/guide/network-proxy.zh.md",
      "blobSha": "346be090ee2429866c30d841abce832d9a0d5e56",
      "evidencePath": "deliverables/guide-evidence/install/network-proxy/c4-dsh-home-dotenv-socks5.log"
    },
    {
      "id": "F12",
      "text": "bash 工具里的命令、git、gh 以及 stdio MCP 子进程会继承代理环境变量；实测（0.4.1-alpha.1）http-proxy 给子进程发布 NODE_USE_ENV_PROXY=1、补齐推导出的 https_proxy/HTTPS_PROXY，并在 NO_PROXY 末尾追加 localhost,127.0.0.1,::1,[::1]。若用户为某协议写了被拒的 SOCKS 地址，该值原样留给子进程（如给 curl 用），但此时不设置 NODE_USE_ENV_PROXY，子 Node 进程保持直连。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/util/http-proxy/README.zh.md",
      "sourcePath": "packages/util/http-proxy/README.zh.md",
      "blobSha": "9bb6db370eb26bc805a14566c665d129fdc0002c",
      "evidencePath": "deliverables/guide-evidence/install/network-proxy/proxy-policy-results.json"
    },
    {
      "id": "F13",
      "text": "代理 URL 中内嵌的密码作为普通环境变量传给子进程，模型编写并执行的打印环境变量命令可把密码写进保留的工具输出；在意时可改用无凭据代理入口或改用 URL 外的认证方式。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/network-proxy.zh.md",
      "sourcePath": "docs/user/guide/network-proxy.zh.md",
      "blobSha": "9606be9b9c279018fa6a4cdae66072b36171ba6d"
    },
    {
      "id": "F14",
      "text": "子 Node 进程只有运行时为 22.21+ 或 24+ 且继承的每个代理值都是 Node 接受的才读取环境代理；若用户环境里留有 SOCKS 等被拒的值，所有子 Node 不设置 NODE_USE_ENV_PROXY 以保持直连并能启动。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/util/http-proxy/README.zh.md",
      "sourcePath": "packages/util/http-proxy/README.zh.md",
      "blobSha": "3b1877f600e73a52e4ce35784ffc9a1718447419"
    },
    {
      "id": "F15",
      "text": "模型编写的代码中，Node PTC 运行时进程不接收代理配置；OTLP 遥测用 Node 自带 HTTP 客户端直连；在桌面端和 Web，启动前设置 DSH_TELEMETRY_DISABLED=1 或 DSH_TELEMETRY_MODE=DISABLED 可同时关闭会话上传和产品埋点，DSH_TELEMETRY_MODE 未设置或为空时默认为 FEEDBACK,PRODUCT，设为 FEEDBACK（兼容旧值 FEEDBACK_ONLY）只在主动反馈时上传会话，设为 PRODUCT 只上报产品事件；web_fetch 访问字面量私网 IP 直接拒绝而不交给代理。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/network-proxy.zh.md",
      "sourcePath": "docs/user/guide/network-proxy.zh.md",
      "blobSha": "9606be9b9c279018fa6a4cdae66072b36171ba6d"
    },
    {
      "id": "F16",
      "text": "代理软件里的「系统代理」开关只写操作系统代理设置，Safari、Chrome、Edge 等浏览器会读取它；curl、git、npm、pip 与 DSH 读的是环境变量，因此浏览器能连而终端不通时需单独导出环境变量或开启 TUN 模式。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/network-proxy.zh.md",
      "sourcePath": "docs/user/guide/network-proxy.zh.md",
      "blobSha": "9606be9b9c279018fa6a4cdae66072b36171ba6d"
    },
    {
      "id": "F17",
      "text": "遇到企业 TLS 拦截代理报证书错误时，需在启动 dsh 之前导出 NODE_EXTRA_CA_CERTS 指向组织的 CA 证书包，因为 Node 只在进程启动时读取该变量。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/network-proxy.zh.md",
      "sourcePath": "docs/user/guide/network-proxy.zh.md",
      "blobSha": "9606be9b9c279018fa6a4cdae66072b36171ba6d"
    }
  ],
  "quickFacts": [
    {
      "label": "读取时机",
      "value": "启动器在第一个插件加载前解析一次，进程内策略唯一",
      "factRef": "F2"
    },
    {
      "label": "大小写优先级",
      "value": "小写 http_proxy / https_proxy 优先，大写兜底，空值当未设置",
      "factRef": "F2"
    },
    {
      "label": "协议兜底顺序",
      "value": "显式 HTTPS_PROXY → ALL_PROXY → HTTP_PROXY（https 兜底）",
      "factRef": "F3"
    },
    {
      "label": "NO_PROXY 写法",
      "value": "主机名含子域名，可用 . 或 *. 前缀与 :port，不支持 CIDR",
      "factRef": "F5"
    },
    {
      "label": "CIDR 实测",
      "value": "NO_PROXY=10.0.0.0/8 对 10.1.2.3 仍走代理",
      "factRef": "F6"
    },
    {
      "label": "SOCKS 行为",
      "value": "报告后跳过，该 scheme 直连，不借用 HTTP_PROXY",
      "factRef": "F8"
    },
    {
      "label": "项目 .env 红线",
      "value": "仓库内 .env 写 HTTP_PROXY 会直接拒绝启动（exit 1）",
      "factRef": "F10"
    }
  ],
  "doc": [
    {
      "id": "env-export-and-layers",
      "heading": "导出位置：shell 环境变量与两层 .env 的优先级",
      "conclusionZh": "代理变量由启动器在加载插件前统一读取一次，导出的环境变量优先于 $DSH_HOME/.env，项目仓库里的 .env 禁止携带它们。",
      "appliesLine": "适用：桌面内置 CLI 与独立 CLI · 版本 0.4.1-alpha.1（含同版本隔离实测） · Windows、macOS、Linux",
      "steps": [
        "临时本次生效：在启动 dsh 的同一个终端里先导出 HTTP_PROXY 与 HTTPS_PROXY（或大小写对应的 lowercase 变量），再启动。",
        "希望长期对某台机器生效：写入 shell 启动配置文件，或写入 $DSH_HOME/.env（默认 ~/.dsh/.env）与 API 凭据放在一处。",
        "不要写进项目工作目录的 .env：本机实测该文件只要含 HTTP_PROXY，启动器就抛错退出（退出码 1）。",
        "改完变量后重新启动 dsh：策略在第一个插件加载前只安装一次，运行中改环境变量不会改变当前进程路由。"
      ],
      "boundaries": [
        "导出到当前 shell 的变量优先于 $DSH_HOME/.env 里的同名值。",
        "桌面客户端窗口若从图形菜单启动，未必继承终端 shell 变量，需核对启动进程的环境。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F10",
        "F11"
      ],
      "commands": [
        "# macOS / Linux bash：仅对本次启动生效（端口换成你本机 HTTP 代理端口）",
        "export HTTP_PROXY=http://127.0.0.1:7890",
        "export HTTPS_PROXY=http://127.0.0.1:7890",
        "dsh web --no-open --host 127.0.0.1 --port 3080",
        "",
        "# 只读核对当前终端代理变量（注意输出含密码时不要外发截图）",
        "env | grep -i proxy"
      ]
    },
    {
      "id": "browser-vs-terminal",
      "heading": "为什么浏览器能翻墙、DSH 却直连",
      "conclusionZh": "「系统代理」开关只写操作系统代理设置，而 DSH 不读系统代理，只认环境变量或 TUN 模式虚拟网卡。",
      "appliesLine": "适用：桌面端与 CLI 通用 · 官方文档机制对照 · 跨系统",
      "steps": [
        "先确认代理软件提供的是哪种入口：Clash 等软件的「系统代理」只影响 Safari、Chrome、Edge 等读取系统设置的程序。",
        "在 DSH 启动环境中显式导出 HTTP_PROXY 与 HTTPS_PROXY，指向代理软件的 HTTP 端口（不是 SOCKS 端口）。",
        "若不方便改环境变量，可开启代理软件的 TUN 模式（虚拟网卡接管流量），对浏览器与命令行工具同时透明生效。",
        "用 curl 在同一终端测试同一目标地址，排除代理端口本身不可达的情况。"
      ],
      "boundaries": [
        "DSH 不读取 macOS 系统设置或 Windows Internet 属性里的代理配置。",
        "TUN 模式属于网络层接管，其路由规则由代理软件自身决定。"
      ],
      "factRefs": [
        "F1",
        "F16"
      ]
    },
    {
      "id": "proxy-url-and-noproxy",
      "heading": "代理 URL 协议、SOCKS 跳过与 NO_PROXY 精确写法",
      "conclusionZh": "代理地址使用 http:// 或 https:// 协议头；socks5:// 会被跳过并让对应 scheme 直连；NO_PROXY 只按主机名后缀匹配。",
      "appliesLine": "适用：代理 URL 与绕过列表配置 · 官方 0.4.1-alpha.1 文档 + 0.4.1-alpha.1 隔离实测",
      "steps": [
        "确认 URL 带协议头：写成 http://127.0.0.1:7890，不要只写 host:port（非法 URL 会被报告并直连）。",
        "打开代理软件设置找到 HTTP 端口（通常与 SOCKS 端口相邻但不同号），不要把 socks5:// 填进 HTTPS_PROXY。",
        "需要内网域名直连时在 NO_PROXY 写域名（如 internal.example.com）或 .corp.example.com，子域名会一并直连。",
        "需要按端口直连时写 host:port；临时放行全部可写 *（慎用，会绕过所有代理）。",
        "不要把操作系统绕过列表里的 10.0.0.0/8 或 192.168.0.0/16 原样复制进 NO_PROXY，实测它们不生效。"
      ],
      "boundaries": [
        "SOCKS 值被拒后对应 scheme 直连，不会自动改走同进程的 HTTP 代理。",
        "内嵌用户名密码时写 http://user:password@host:port；诊断日志不会回显这段 URL。"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F7",
        "F8",
        "F9"
      ],
      "commands": [
        "# 合规示例（写进 shell 后再启动 dsh）",
        "export HTTPS_PROXY=http://127.0.0.1:7890",
        "export HTTP_PROXY=http://127.0.0.1:7890",
        "export NO_PROXY=internal.example.com,.corp.example.com,registry.local:8443"
      ]
    },
    {
      "id": "subprocess-and-passwords",
      "heading": "子进程继承与代理密码外泄边界",
      "conclusionZh": "DSH 会替 bash、git、gh 和 stdio MCP 传递代理变量（含 URL 里的密码），而模型写的 ptc-runtime 代码拿不到代理配置。",
      "appliesLine": "适用：工具子进程与脚本执行 · 官方文档与包 README 核对",
      "steps": [
        "默认情况下 bash 命令、git、gh 与 stdio MCP 子进程继承代理变量，子进程发出的网络请求也走代理。",
        "若代理 URL 里含密码，先评估风险：任何被模型执行的 env 打印命令都可能把密码写进会话输出。",
        "密码外泄敏感场景下，改用代理软件的本机无凭据监听端口（仅监听 loopback），或使用代理软件自身的规则认证。",
        "旧版本 Node 子进程（早于 22.21 或 24）以及含被拒 SOCKS 值的 Node 子进程不会启用环境代理，需要直连或升级运行时。"
      ],
      "boundaries": [
        "loopback 目标（localhost、127.0.0.0/8、::1、0.0.0.0）永远直连，避免本地回环。",
        "OTLP 遥测使用 Node 原生 HTTP 客户端直连；禁止直连出网环境可设 DSH_TELEMETRY_DISABLED=1 或 DSH_TELEMETRY_MODE=DISABLED，该模式未设置时默认为 FEEDBACK,PRODUCT。",
        "web_fetch 抓取字面量私网 IP 会被直接拒绝，不会把请求转交代理。"
      ],
      "factRefs": [
        "F12",
        "F13",
        "F14",
        "F15"
      ]
    },
    {
      "id": "verify-and-tls",
      "heading": "生效核对与企业 TLS 证书",
      "conclusionZh": "验证代理是否生效要看代理软件的连接日志与真实路由结果；企业 TLS 拦截必须在启动前配好 NODE_EXTRA_CA_CERTS。",
      "appliesLine": "适用：连通性排错与 TLS 拦截 · 0.4.1-alpha.1 官方文档 + 0.4.1-alpha.1 隔离实测",
      "steps": [
        "启动前在终端执行 env | grep -i proxy（macOS/Linux），确认变量确实进入了即将启动 dsh 的 shell 环境。",
        "让 agent 抓取一个公开网页或调用模型，同时观察代理客户端的连接日志是否出现对应条目。",
        "若代理连接日志有记录但报证书错误，先退出 dsh，在 shell 里 export NODE_EXTRA_CA_CERTS 指向企业 CA 的 PEM 文件后再重启。",
        "若 HTTPS 意外直连而 HTTP 走代理，优先检查 HTTPS_PROXY 是否误填了 socks5:// 或不可解析的字符串。"
      ],
      "boundaries": [
        "NODE_EXTRA_CA_CERTS 只在 Node 进程启动时读取一次，运行中修改无效。",
        "在禁止直连出网的机房，被跳过的 SOCKS 或非法代理 URL 会因静默直连而表现为连接失败。"
      ],
      "factRefs": [
        "F8",
        "F9",
        "F17"
      ],
      "commands": [
        "# 官方文档给出的 headless 抓取验证命令（需先配置好模型凭据）",
        "dsh --profile headless \"fetch https://example.com and tell me the page title\""
      ],
      "relatedUrl": "/dsharness-guide/install/web-ui/"
    }
  ],
  "screens": [
    {
      "id": "np-q1-which-proxy",
      "act": "起",
      "template": "Q1",
      "title": "先分清该配环境变量还是系统代理",
      "summary": "两道题核对 DSH 读哪套代理设置，以及大小写优先级。",
      "bullets": [
        "DSH 不读系统代理开关",
        "小写变量优先于大写"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F16"
      ],
      "docAnchor": "browser-vs-terminal",
      "body": {
        "questions": [
          {
            "id": "np-q1-a",
            "prompt": "你在代理软件里打开了「系统代理」，浏览器能访问外网，但 DSH 模型请求超时，最可能的原因是什么？",
            "options": [
              "DSH 不读取操作系统代理设置，需要导出环境变量或开 TUN",
              "DSH 只走 HTTPS 代理而浏览器走的是 UDP",
              "必须重启电脑让系统代理进入 Node 内核"
            ],
            "correctIndex": 0,
            "factId": "F16",
            "explanation": "官方文档明确说明 DSH 不读系统代理设置。"
          },
          {
            "id": "np-q1-b",
            "prompt": "同时导出 https_proxy=http://127.0.0.1:7901 和 HTTPS_PROXY=http://127.0.0.1:7902，实测 https 请求走哪个端口？",
            "options": [
              "7902（大写优先）",
              "两个端口轮流负载均衡",
              "7901（小写优先）"
            ],
            "correctIndex": 2,
            "factId": "F4",
            "explanation": "http-proxy 包规则是小写优先，本机实测走 7901。"
          }
        ]
      }
    },
    {
      "id": "np-t2-route-sim",
      "act": "承",
      "template": "T2",
      "title": "按环境变量组合查询实际路由结果",
      "summary": "选择协议、代理变量类型与目标地址类别，查看官方包实测的路由与原因。",
      "bullets": [
        "组合基于真实 proxyRouteFor 返回",
        "SOCKS 与网段陷阱单独成支"
      ],
      "factRefs": [
        "F3",
        "F5",
        "F6",
        "F7",
        "F8",
        "F9"
      ],
      "docAnchor": "proxy-url-and-noproxy",
      "body": {
        "controls": [
          {
            "id": "scheme",
            "label": "请求协议",
            "options": [
              "https",
              "http"
            ]
          },
          {
            "id": "envkind",
            "label": "代理变量设置",
            "options": [
              "http-only",
              "both-diff",
              "socks-https",
              "cidr-np",
              "domain-np",
              "bad-url"
            ]
          },
          {
            "id": "target",
            "label": "目标地址形态",
            "options": [
              "public",
              "subdomain",
              "lookalike",
              "loopback",
              "private-ip"
            ]
          }
        ],
        "rules": [
          {
            "id": "np-r-loop",
            "when": {
              "target": "loopback"
            },
            "available": true,
            "resultZh": "loopback 地址始终直连（proxied:false），不经过任何代理。",
            "actionZh": "本地 Web UI 与本地服务端口无需写进 NO_PROXY。",
            "factRef": "F7"
          },
          {
            "id": "np-r-bad",
            "when": {
              "envkind": "bad-url"
            },
            "available": false,
            "resultZh": "变量不是合法 URL：报告变量无效并让请求直连，进程不退出。",
            "actionZh": "检查是否漏写 http:// 协议头。",
            "factRef": "F9"
          },
          {
            "id": "np-r-socks-h",
            "when": {
              "envkind": "socks-https",
              "scheme": "https"
            },
            "available": false,
            "resultZh": "注意限制：HTTPS_PROXY 为 SOCKS 被拒绝，https 请求直连且不会借用 HTTP_PROXY。",
            "actionZh": "把 HTTPS_PROXY 改成代理软件的 HTTP 端口（http:// 协议头）。",
            "factRef": "F8"
          },
          {
            "id": "np-r-socks-http",
            "when": {
              "envkind": "socks-https",
              "scheme": "http"
            },
            "available": true,
            "resultZh": "http 请求继续走 HTTP_PROXY（7890），只有 https scheme 因 SOCKS 被拒而直连。",
            "actionZh": "同时给 HTTPS_PROXY 配上 http:// 地址才能恢复 https 代理。",
            "factRef": "F8"
          },
          {
            "id": "np-r-cidr",
            "when": {
              "envkind": "cidr-np",
              "target": "private-ip"
            },
            "available": false,
            "resultZh": "CIDR 不生效：实测 10.1.2.3 在 NO_PROXY=10.0.0.0/8 下仍走代理（proxied:true）。",
            "actionZh": "改用明确主机名或域名后缀，或去掉需要内网直连目标的代理。",
            "factRef": "F6"
          },
          {
            "id": "np-r-np-sub",
            "when": {
              "envkind": "domain-np",
              "target": "subdomain"
            },
            "available": true,
            "resultZh": "裸域名 NO_PROXY=example.com 覆盖其子域名：api.example.com 直连（proxied:false）。",
            "factRef": "F5"
          },
          {
            "id": "np-r-np-sub2",
            "when": {
              "envkind": "domain-np",
              "target": "lookalike"
            },
            "available": true,
            "resultZh": "otherexample.com 只是字符串后缀相似，不属于 example.com 子域名，仍走代理。",
            "actionZh": "核对域名是否真为子域关系，而非仅看结尾字母。",
            "factRef": "F5"
          },
          {
            "id": "np-r-http-only-h",
            "when": {
              "envkind": "http-only",
              "scheme": "https",
              "target": "public"
            },
            "available": true,
            "resultZh": "只设 HTTP_PROXY 时，https 公网请求最后回退到 HTTP 代理 7890（实测 proxied:true）。",
            "factRef": "F3"
          },
          {
            "id": "np-r-both",
            "when": {
              "envkind": "both-diff"
            },
            "available": true,
            "resultZh": "显式分设不同端口时，http 目标走 7890、https 目标走 7891（loopback 除外）。",
            "factRef": "F4"
          }
        ],
        "optionLabels": {
          "https": "HTTPS 请求",
          "http": "HTTP 请求",
          "http-only": "只设 HTTP_PROXY=http://127.0.0.1:7890",
          "both-diff": "HTTP_PROXY 7890 + HTTPS_PROXY 7891",
          "socks-https": "HTTPS_PROXY=socks5://... + HTTP_PROXY=7890",
          "cidr-np": "HTTP_PROXY=7890 且 NO_PROXY=10.0.0.0/8",
          "domain-np": "HTTP_PROXY=7890 且 NO_PROXY=example.com",
          "bad-url": "HTTPS_PROXY 为非 URL 普通字符串",
          "public": "公网普通域名（如 api.other.com）",
          "subdomain": "example.com 子域名（如 api.example.com）",
          "lookalike": "形似后缀域名（otherexample.com）",
          "loopback": "127.0.0.1 / localhost / 127.5.6.7",
          "private-ip": "私网字面量 IP（10.1.2.3）"
        }
      }
    },
    {
      "id": "np-t3-classify",
      "act": "承",
      "template": "T3",
      "title": "这些流量与目标各自走不走代理",
      "summary": "把八类连接场景归入「经环境代理」「始终直连」「明确拒绝」三类。",
      "bullets": [
        "区分直连与拒绝",
        "模型脚本不继承代理"
      ],
      "factRefs": [
        "F7",
        "F12",
        "F15"
      ],
      "docAnchor": "subprocess-and-passwords",
      "body": {
        "groups": [
          {
            "id": "via-proxy",
            "label": "走配置的 HTTP 代理"
          },
          {
            "id": "direct",
            "label": "保持直连（不走代理）"
          },
          {
            "id": "refused",
            "label": "直接拒绝请求"
          }
        ],
        "items": [
          {
            "id": "np-i1",
            "label": "模型 API 调用（标准 HTTPS_PROXY 配置下）",
            "groupId": "via-proxy"
          },
          {
            "id": "np-i2",
            "label": "访问 localhost:3080 或 127.5.6.7",
            "groupId": "direct"
          },
          {
            "id": "np-i3",
            "label": "OTLP 遥测导出器请求",
            "groupId": "direct"
          },
          {
            "id": "np-i4",
            "label": "bash 工具内 git clone（已导出代理变量）",
            "groupId": "via-proxy"
          },
          {
            "id": "np-i5",
            "label": "Node PTC 运行时进程里模型编写的脚本请求",
            "groupId": "direct"
          },
          {
            "id": "np-i6",
            "label": "web_fetch 抓取 http://10.0.0.5/ 字面量私网地址",
            "groupId": "refused"
          },
          {
            "id": "np-i7",
            "label": "HTTP 传输的远程 MCP 服务请求",
            "groupId": "via-proxy"
          },
          {
            "id": "np-i8",
            "label": "SOCKS 被拒后的 https 请求（无其他 https 代理）",
            "groupId": "direct"
          }
        ]
      }
    },
    {
      "id": "np-t4-trouble",
      "act": "转",
      "template": "T4",
      "title": "四个代理现场故障怎么查",
      "summary": "针对四种典型报错或异常现象，选出第一步定位动作。",
      "bullets": [
        "先看变量来源再看端口",
        "密码不贴进公开工单"
      ],
      "factRefs": [
        "F8",
        "F10",
        "F13",
        "F17"
      ],
      "docAnchor": "verify-and-tls",
      "body": {
        "scenarios": [
          {
            "id": "np-s1",
            "title": "现象一：在仓库目录放了 .env 配代理后 dsh 起不来",
            "symptom": "终端抛错提示 .env 设置了只有启动环境才能设置的 HTTP_PROXY，退出码为 1。",
            "factRef": "F10",
            "options": [
              {
                "label": "从项目 .env 移除代理变量，改写到导出环境或 $DSH_HOME/.env",
                "correct": true,
                "explain": "项目 .env 随仓库传播，官方明确拒绝其中的代理变量。"
              },
              {
                "label": "把 HTTP_PROXY 改成小写写回同一个项目 .env",
                "correct": false,
                "explain": "大小写都属于代理变量名，写项目 .env 一样被拒绝。"
              }
            ]
          },
          {
            "id": "np-s2",
            "title": "现象二：https 一直报证书错误，HTTP 网站却能打开",
            "symptom": "代理可达，但 HTTPS 请求报 TLS 证书不受信任。",
            "factRef": "F17",
            "options": [
              {
                "label": "确认代理已拦截 TLS，启动前 export NODE_EXTRA_CA_CERTS 指向企业 CA 后重启 dsh",
                "correct": true,
                "explain": "Node 只在进程启动时读取 NODE_EXTRA_CA_CERTS。"
              },
              {
                "label": "在已经运行的 dsh 会话里临时改 NODE_EXTRA_CA_CERTS",
                "correct": false,
                "explain": "运行中修改无效，必须重启进程。"
              }
            ]
          },
          {
            "id": "np-s3",
            "title": "现象三：HTTPS_PROXY 填了 socks5 端口后 https 请求不走代理",
            "symptom": "启动时终端出现一行英文诊断，https 请求直接连接目标站。",
            "factRef": "F8",
            "options": [
              {
                "label": "查看诊断确认 SOCKS 不支持，把变量改成代理软件的 HTTP 端口",
                "correct": true,
                "explain": "SOCKS 被拒绝后对应 scheme 转为直连而非借用 HTTP 代理。"
              },
              {
                "label": "认为 HTTPS_PROXY 拼错了，直接删掉 HTTP_PROXY 让流量裸奔",
                "correct": false,
                "explain": "删掉其他变量无法把 socks5 变成受支持的 HTTP 代理。"
              }
            ]
          },
          {
            "id": "np-s4",
            "title": "现象四：发现代理密码出现在了模型工具输出里",
            "symptom": "模型执行了一条打印环境变量的命令，输出里带出了 http://user:pass@... 字符串。",
            "factRef": "F13",
            "options": [
              {
                "label": "尽快更换该代理凭据，改用无凭据本机入口或 URL 外认证",
                "correct": true,
                "explain": "子进程继承环境变量，密码已进入工具输出记录。"
              },
              {
                "label": "以为诊断日志会打码，所以不用处理凭据",
                "correct": false,
                "explain": "诊断日志不打回显 URL，但子进程环境对命令可见。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "np-t1-sandbox",
      "act": "转",
      "template": "T1",
      "title": "沙盘整一遍干净代理上线流程",
      "summary": "在模拟终端里把变量配置、来源核对与启动验证串成正确顺序（不动真实环境）。",
      "bullets": [
        "先分清变量写入层级",
        "启动后再核对代理日志"
      ],
      "factRefs": [
        "F2",
        "F8",
        "F10"
      ],
      "docAnchor": "env-export-and-layers",
      "body": {
        "states": [
          {
            "id": "st0",
            "label": "起点：未导出代理，直连失败",
            "desc": "shell 中无 HTTP_PROXY/HTTPS_PROXY，模型请求超时。"
          },
          {
            "id": "st1",
            "label": "已查得代理软件 HTTP 端口 7890",
            "desc": "确认是 HTTP 端口而非 7891 的 SOCKS 端口。"
          },
          {
            "id": "st2",
            "label": "变量已写入项目目录 .env（被拒路径）",
            "desc": "仓库 .env 含 HTTP_PROXY，触发启动器拒绝策略。"
          },
          {
            "id": "st3",
            "label": "变量已导出到当前 shell 环境",
            "desc": "HTTP_PROXY 与 HTTPS_PROXY 均为 http:// 协议头。"
          },
          {
            "id": "st4",
            "label": "已启动 dsh 进程并加载策略",
            "desc": "第一个插件加载前完成进程级代理策略安装。"
          },
          {
            "id": "st-ok",
            "label": "目标达成：代理日志与直连边界均符合预期",
            "desc": "公网请求出现在代理连接日志，localhost 与 127.* 直连。"
          }
        ],
        "actions": [
          {
            "id": "np-a1",
            "label": "查看代理软件端口说明，确认 HTTP 端口为 7890",
            "from": "st0",
            "to": "st1",
            "noteZh": "避免把 socks5 端口直接填进 HTTPS_PROXY。",
            "factRef": "F8"
          },
          {
            "id": "np-a2",
            "label": "把代理写进项目 .env 试试",
            "from": [
              "st0",
              "st1"
            ],
            "to": "st2",
            "noteZh": "模拟常见误区：看启动器如何拦截仓库 .env。",
            "factRef": "F10"
          },
          {
            "id": "np-a3",
            "label": "从项目 .env 移除，改在当前 shell export 变量",
            "from": "st2",
            "to": "st3",
            "noteZh": "回到启动环境层级配置。",
            "factRef": "F10"
          },
          {
            "id": "np-a4",
            "label": "在当前 shell 导出 HTTP_PROXY 与 HTTPS_PROXY",
            "from": [
              "st0",
              "st1"
            ],
            "to": "st3",
            "noteZh": "使用 http:// 协议头。",
            "factRef": "F2"
          },
          {
            "id": "np-a5",
            "label": "启动 dsh 并在代理日志中确认请求",
            "from": "st3",
            "to": "st4",
            "noteZh": "进程启动时读取一次策略。",
            "factRef": "F2"
          },
          {
            "id": "np-a6",
            "label": "核对公网走代理、本地 loopback 直连",
            "from": "st4",
            "to": "st-ok",
            "noteZh": "本机 0.4.1-alpha.1 实测 loopback 自动直连。",
            "factRef": "F7"
          },
          {
            "id": "np-a-reset",
            "label": "重置沙盘",
            "from": [
              "st1",
              "st2",
              "st3",
              "st4",
              "st-ok"
            ],
            "to": "st0",
            "noteZh": "沙盘重置不影响真实终端环境。"
          }
        ],
        "initialStateId": "st0",
        "goalStateIds": [
          "st-ok"
        ]
      }
    },
    {
      "id": "np-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "最后核对三条硬边界",
      "summary": "确认你已经掌握直连白名单、凭证保护与进程唯一策略。",
      "bullets": [
        "三题闭环",
        "答案对应文档自测小节"
      ],
      "factRefs": [
        "F2",
        "F7",
        "F13",
        "F14"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "np-fq1",
            "prompt": "下列哪个地址不需要写进 NO_PROXY 就已经确定直连？",
            "options": [
              "api.internal.example.com",
              "127.5.6.7（127.0.0.0/8 内）",
              "192.168.1.20"
            ],
            "correctIndex": 1,
            "factId": "F7",
            "explanation": "整个 127.0.0.0/8 与 localhost 始终绕过代理。"
          },
          {
            "id": "np-fq2",
            "prompt": "为什么官方提醒把带密码的代理 URL 放进环境变量后又让模型随意跑 shell 命令存在风险？",
            "options": [
              "密码会被写进 Node 报错堆栈",
              "代理密码会导致模型 API 拒绝请求",
              "子进程继承变量，打印 env 的命令会把密码留进工具输出"
            ],
            "correctIndex": 2,
            "factId": "F13",
            "explanation": "环境变量对子进程普通可读，工具输出会被保留。"
          },
          {
            "id": "np-fq3",
            "prompt": "子进程里的旧版 Node 脚本（低于 22.21）在继承代理变量后默认怎样连网？",
            "options": [
              "由 DSH 进程代为发请求",
              "保持直连",
              "强制走 ALL_PROXY"
            ],
            "correctIndex": 1,
            "factId": "F14",
            "explanation": "旧版 Node 运行时没有对应的 NODE_USE_ENV_PROXY 支持，保持直连。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "项目目录加 .env 后 dsh 启动即退",
      "cause": "项目 .env 携带了 HTTP_PROXY 等只允许启动环境或用户级 .env 设置的变量，触发安全拦截（本机实测退出码 1）。",
      "firstStep": "删除项目 .env 中的代理行，改在 shell 中 export 或写入 $DSH_HOME/.env 后重试。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F10"
      ]
    },
    {
      "symptom": "HTTPS_PROXY 设了 socks5:// 后 https 请求直连",
      "cause": "DSH 不支持 SOCKS 代理，报告后跳过该值，对应 scheme 转为直连且不回退到 HTTP_PROXY。",
      "firstStep": "查看启动 stderr 诊断，把变量值改为代理软件的 http:// HTTP 端口地址。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F8",
        "F11"
      ]
    },
    {
      "symptom": "NO_PROXY 写了 10.0.0.0/8 内网仍走代理",
      "cause": "NO_PROXY 不支持 CIDR 网段匹配，实测只按主机名或域名后缀比对。",
      "firstStep": "把网段写法替换为具体内网域名后缀（或逐个主机名），loopback 本就不用写。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F6",
        "F7"
      ]
    },
    {
      "symptom": "浏览器能上外网、DSH 报网络超时",
      "cause": "DSH 不读操作系统「系统代理」设置，只认环境变量或 TUN 模式。",
      "firstStep": "在启动 dsh 的同一终端 export HTTP_PROXY/HTTPS_PROXY，或开启代理软件 TUN 模式后重启 DSH。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F1",
        "F16"
      ]
    }
  ],
  "quiz": [
    {
      "question": "官方把代理环境变量写进 $DSH_HOME/.env 和 shell export 时，谁优先？",
      "answer": "导出的 shell 环境变量优先于 $DSH_HOME/.env；项目工作目录的 .env 不允许设置代理变量，否则拒绝启动。",
      "factRefs": [
        "F2",
        "F10"
      ]
    },
    {
      "question": "只设置 HTTP_PROXY=http://127.0.0.1:7890 时，模型发起的 HTTPS 请求会走代理吗？",
      "answer": "会。0.4.1-alpha.1 http-proxy 包实测 HTTPS 在缺少显式 HTTPS_PROXY 和 ALL_PROXY 时最后回退到 HTTP_PROXY。",
      "factRefs": [
        "F3"
      ]
    },
    {
      "question": "HTTPS_PROXY 配成 socks5:// 地址后会发生什么？",
      "answer": "启动时报告该变量为不支持的 SOCKS 代理且不包含密码，https scheme 转为直连，即使 HTTP_PROXY 可用也不会借用。",
      "factRefs": [
        "F8"
      ]
    },
    {
      "question": "把公司电脑的 10.0.0.0/8 绕过网段直接抄进 NO_PROXY 有效吗？",
      "answer": "无效。NO_PROXY 不支持 CIDR 写法，实测 10.1.2.3 仍走代理；应改写主机名或域名后缀。",
      "factRefs": [
        "F6"
      ]
    },
    {
      "question": "哪三类流量或代码默认不跟随环境变量代理？",
      "answer": "本机 loopback 地址、模型编写的代码运行环境（Node PTC 运行时进程）以及 OTLP 遥测导出器。",
      "factRefs": [
        "F7",
        "F15"
      ]
    }
  ],
  "faq": [
    {
      "question": "桌面客户端 GUI 里有没有单独的「代理服务器」设置输入框？",
      "answer": "本页核对的官方网络代理文档与包 README 口径均为通过环境变量配置，DSH 在启动时读取环境变量，不读取操作系统代理设置。桌面窗口若从图形菜单启动未继承 shell 变量，可检查进程环境或改用 $DSH_HOME/.env。",
      "factRefs": [
        "F1",
        "F2"
      ]
    },
    {
      "question": "代理密码放在 URL 里，诊断日志会不会泄露？",
      "answer": "本机实测 socks5 含密码场景与官方文档一致：启动报告只点名被拒绝的变量名，不回显 URL 也不含密码；但子进程会继承完整环境变量，模型执行的命令打印 env 时仍可能把密码写进工具输出。",
      "factRefs": [
        "F8",
        "F13"
      ]
    },
    {
      "question": "企业内网 HTTPS 抓包/审计代理报证书错误怎么处理？",
      "answer": "在启动 dsh 前导出 NODE_EXTRA_CA_CERTS=/path/to/corporate-ca.pem 指向企业根 CA 证书包，再启动进程；Node 只在启动时读取该文件，运行中修改不生效。",
      "factRefs": [
        "F17"
      ]
    },
    {
      "question": "本页结论在 0.4.x 上也完全适用吗？",
      "answer": "本页代理路由规则已按 0.4.1-alpha.1 官方文档核对，并在同版本 http-proxy 包与 CLI 隔离环境复跑；2026-12-31 查询 npm dist-tags 显示 latest 与 next 为 0.4.0-rc.2、alpha 为 0.4.1-alpha.1。",
      "factRefs": [
        "F2",
        "F3"
      ]
    }
  ]
};
