import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "install/public-deployment",
    "section": "install",
    "slug": "public-deployment",
    "canonical": "/dsharness-guide/install/public-deployment/",
    "title": "公网部署反向代理与访问鉴权设置",
    "titleTag": "DeepSeek Harness 公网部署反向代理、信任栅栏与 TLS 设置 - AGIDSH",
    "description": "按 0.4.1-alpha.1 官方反向代理部署文档与同版本隔离实测，说明 --public-url 与 --trusted-host 的信任分工、反向代理 Host 保留、挂载前缀剥离、cookie 作用域改写及拒绝通配监听地址的原因。",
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
      "text": "dsh web（即 dsh --profile web）默认在 loopback 端口提供界面，其他机器浏览器无法直接访问；--public-url 只是对外公告浏览器实际使用的地址，--trusted-host 才负责把 authority 加入栅栏白名单。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e"
    },
    {
      "id": "F2",
      "text": "--public-url 接受带 http:// 或 https:// 协议头、可带挂载前缀的根地址，并归一化为以 / 结尾；它影响打印和打开的 URL、DSH_WEB_URL 与 agent 运行时上下文，但后端仍在 origin-root（/）应答，不感知挂载前缀。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e"
    },
    {
      "id": "F3",
      "text": "本机 0.4.1-alpha.1 实测传入 --public-url http://app.local:18080/ui（不带尾斜杠），启动日志归一化打印为 http://app.local:18080/ui/?token=...，后端直接在 127.0.0.1 监听端口上按 / 路径响应（未带凭据访问 / 返回 401 的 HTML 连接页）。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e",
      "evidencePath": "deliverables/guide-evidence/install/public-deployment/server-startup-redacted.log"
    },
    {
      "id": "F4",
      "text": "浏览器信任栅栏接受 loopback、监听器自身绑定地址以及每个 --trusted-host 点名的 authority；不带端口的条目匹配任意端口，而 --public-url 只是公告不等于信任。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e"
    },
    {
      "id": "F5",
      "text": "实测 Host 为不可信域名 evil.example.com 时，GET / 与 POST /api/deepseek-chat-import/archive 均返回 403（响应体 forbidden）；Host 为已信任的 app.local:18080 或无端口形式 app.local（--trusted-host 写 app.local）时返回 401 未认证而非 403。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e",
      "evidencePath": "deliverables/guide-evidence/install/public-deployment/http-fence-results.json"
    },
    {
      "id": "F6",
      "text": "无会话凭据但 Host 受信时，GET / 返回 401 及带 <title>Connect to this Host</title>、noindex、meta referrer no-referrer 的 HTML 页面，响应头含 Cache-Control: no-store 与 Referrer-Policy: no-referrer；API 请求返回 401 unauthorized。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e",
      "evidencePath": "deliverables/guide-evidence/install/public-deployment/http-fence-results.json"
    },
    {
      "id": "F7",
      "text": "只有 /ui/（挂载根路径带尾斜杠）能把启动 URL 里的 token 换成会话 cookie：实测带 token 的 GET / 返回 303，Location 为 ./，并下发 host-only、HttpOnly、SameSite=Strict、Max-Age=2592000（30 天）的 dsh-auth-* cookie；明文 HTTP 后端签发的 cookie 不带 Secure。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e",
      "evidencePath": "deliverables/guide-evidence/install/public-deployment/cookie-authority-checks.json"
    },
    {
      "id": "F8",
      "text": "实测会话 cookie 与签发时的 authority 严格绑定：为 Host app.local 签发的 cookie 拿去访问 Host app.local:18080 返回 401，换回 app.local 则返回 200；带端口签发的 cookie 配同带端口 Host 返回 200。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e",
      "evidencePath": "deliverables/guide-evidence/install/public-deployment/cookie-authority-checks.json"
    },
    {
      "id": "F9",
      "text": "实测同一启动 token 第二次请求交换仍返回 303（未见一次性作废）；但官方文档提醒打印出的 URL 携带进程凭据，只应与预期用户分享，http:// 明文公告根会让启动 token 明文过链路。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e",
      "evidencePath": "deliverables/guide-evidence/install/public-deployment/cookie-authority-checks.json"
    },
    {
      "id": "F10",
      "text": "--public-url 与信任栅栏都不保护监听端口本身：部署方必须把监听端口限制在可信反向代理或可信内网中，只把代理暴露给外部浏览器。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e"
    },
    {
      "id": "F11",
      "text": "反向代理必须做的四件事：原样保留浏览器可见的 Host 头、剥离挂载前缀（/ui/api/... 转成 /api/... 抵达后端）、转发 Upgrade 与 Connection 头以支持 WebSocket、把后端 cookie 的 Path 改写为挂载前缀（如 /ui/）并仅在 HTTPS 链路加 Secure。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e"
    },
    {
      "id": "F12",
      "text": "外部入口对裸 /ui 的请求必须重定向到 /ui/：被剥离路径的后端无法自己重建带挂载前缀的外部地址，裸路径会丢失挂载信息。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e"
    },
    {
      "id": "F13",
      "text": "在监听器自身上终止 TLS 需同时传 --tls-cert 与 --tls-key：证书含完整证书链，私钥为不带口令 PEM，两者相对进程工作目录解析；载体只在启动绑定前读取一次文件。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/subsystems/web-server.zh.md",
      "sourcePath": "docs/subsystems/web-server.zh.md",
      "blobSha": "a1dd78d5a753c96d61bfb1c891989d26bc062569"
    },
    {
      "id": "F14",
      "text": "实测只传 --tls-cert 不传 --tls-key 时立即启动失败（退出码 1），输出「error: --tls-cert and --tls-key must be supplied together」；官方文档说明文件缺失、无效或证书不匹配都会启动失败，绝不回退到 HTTP。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e",
      "evidencePath": "deliverables/guide-evidence/install/public-deployment/c2-tls-cert-without-key.log"
    },
    {
      "id": "F15",
      "text": "实测传 --host 0.0.0.0 立即被拒（退出码 1）：error: --host 0.0.0.0 is an unspecified (wildcard) address, which is not supported: binding every interface would expose remote code execution to the network; bind one concrete IPv4 or IPv6 address instead；DSH 也不自动获取、续期或监视证书，换证书需重载或重启。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e",
      "evidencePath": "deliverables/guide-evidence/install/public-deployment/c1-wildcard-host.log"
    },
    {
      "id": "F16",
      "text": "监听器自身提供 TLS 时签发的 cookie 已带 Secure，此时外部 HTTPS 代理只需改写 Path 到挂载前缀；反之 http:// 公告根配合外部 HTTPS 时，由代理负责在对外链路上加 Secure 并终止 TLS。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/public-deployments.zh.md",
      "sourcePath": "docs/user/guide/public-deployments.zh.md",
      "blobSha": "93572f0db15a1e6c701034562de9bcd78c6c9d2e"
    }
  ],
  "quickFacts": [
    {
      "label": "启动命令骨架",
      "value": "dsh web --no-open --host <具体IP> --port <端口> --public-url https://域名/挂载/ --trusted-host 域名",
      "factRef": "F2"
    },
    {
      "label": "公告 vs 信任",
      "value": "--public-url 只改显示与公告地址，接纳域名必须写 --trusted-host",
      "factRef": "F4"
    },
    {
      "label": "不带端口条目",
      "value": "--trusted-host app.local 匹配 app.local 的任意端口（已实测）",
      "factRef": "F5"
    },
    {
      "label": "非白名单 Host",
      "value": "返回 403 forbidden；白名单 Host 无凭据返回 401（已实测）",
      "factRef": "F5"
    },
    {
      "label": "令牌换 Cookie",
      "value": "仅在挂载根（带尾斜杠）兑换；303 Location ./，HttpOnly + SameSite=Strict",
      "factRef": "F7"
    },
    {
      "label": "监听地址红线",
      "value": "--host 0.0.0.0 实测拒绝启动（exit 1），绑定具体 IP",
      "factRef": "F15"
    },
    {
      "label": "TLS 成对参数",
      "value": "--tls-cert 与 --tls-key 必须同传且有效，失败绝不回退 HTTP",
      "factRef": "F14"
    }
  ],
  "doc": [
    {
      "id": "three-layers",
      "heading": "分清三层职责：监听地址、对外公告、authority 白名单",
      "conclusionZh": "后端只认具体的绑定 IP 和端口号，--public-url 告诉浏览器与 Agent 对外地址是什么，--trusted-host 决定哪些 Host 头能通过浏览器信任栅栏。",
      "appliesLine": "适用：独立 CLI Web profile 反向代理部署 · 版本 0.4.1-alpha.1 · Linux 服务器",
      "steps": [
        "第一步确定监听地址：绑定 loopback（如 127.0.0.1）给同机反代使用，或绑定服务器内网网卡的具体 IP；不要用 0.0.0.0（实测会被 CLI 拒绝并退出码 1）。",
        "第二步确定外部入口：例如 https://app.example/ui/，传给 --public-url 时允许省略末尾斜杠（启动日志会归一化补 /）。",
        "第三步把浏览器访问用的域名 authority 传给 --trusted-host：不带端口的 app.example 匹配任意端口，HTTPS 标准 443 与非标端口可分开核对。",
        "启动后从输出里复制带 token 的完整地址，只在受信渠道发给需要使用的人；打印 URL 就是进程级登录凭据。"
      ],
      "boundaries": [
        "--public-url 不会替你开放防火墙端口，也不会自动配置反向代理。",
        "--public-url 和栅栏都不保护监听端口本身，必须把监听端口限制给可信代理或内网。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F4",
        "F10",
        "F15"
      ],
      "commands": [
        "# 官方文档示例：外部 HTTPS 挂在 /ui/ 前缀下，后端监听 loopback",
        "dsh --profile web --no-open --host 127.0.0.1 --port 3080 --public-url https://app.example/ui/ --trusted-host app.example"
      ]
    },
    {
      "id": "reverse-proxy-five-rules",
      "heading": "反向代理的五个必须动作",
      "conclusionZh": "反代配置错误最常见的后果是 Host 栅栏 403、WebSocket 连不上或 cookie 路径错配；五条规则按官方清单逐项核对。",
      "appliesLine": "适用：Nginx / Caddy 等反向代理 · 挂载在 /ui/ 子路径场景",
      "steps": [
        "保留 Host：把浏览器原始 Host 请求头原样转发给后端，不要改写成 127.0.0.1:3080（否则栅栏比对失败或 cookie authority 不匹配）。",
        "剥离前缀：外部 /ui/api/... 到达后端时必须变成 /api/...，因为后端 webserver 只在 origin-root（/）提供路由。",
        "转发升级：页面请求与 WebSocket 升级必须携带 Upgrade 与 Connection 头抵达监听器；HTTPS 终止在外部反代上。",
        "改写 cookie：明文 HTTP 后端发出的 cookie 是 Path=/ 且无 Secure；代理需把 Set-Cookie 的 Path 改写为 /ui/，并在对外 HTTPS 响应上加 Secure。",
        "裸路径跳转：对 /ui（不带尾斜杠）的外部请求由代理直接 301/308 到 /ui/，因为后端不知道外部挂载路径。"
      ],
      "boundaries": [
        "只有带尾斜杠的挂载根（/ui/）负责把启动 token 换成 cookie；/ui/index.html 面向已持有 cookie 的浏览器。",
        "若反代直接改写 Host 为 127.0.0.1，非 loopback 域名入口可能绕过域名白名单或导致 cookie 发给错误域。"
      ],
      "factRefs": [
        "F11",
        "F12",
        "F7"
      ],
      "relatedUrl": "/dsharness-guide/install/web-ui/"
    },
    {
      "id": "fence-and-cookie-evidence",
      "heading": "信任栅栏与 cookie 绑定的本机实测记录",
      "conclusionZh": "在隔离的 0.4.1-alpha.1 CLI 实例上直接发自定义 Host 请求，验证了 403、401、303 与跨端口 cookie 隔离行为。",
      "appliesLine": "适用：复现核对 · 本机隔离 DSH_HOME 与 127.0.0.1:18325/18327 临时实例（已关闭）",
      "steps": [
        "使用 --public-url http://app.local:18080/ui/ --trusted-host app.local 启动隔离实例，监听 127.0.0.1:18325。",
        "用自定义 Host 头发送请求：Host=evil.example.com 时首页和 API 都拿到 403；Host=app.local:18080 或 app.local 拿到 401 与连接页 HTML。",
        "带 token 请求根路径拿到 303 与 Set-Cookie；把为 app.local 签发的 cookie 改配 Host=app.local:18080 请求，实测返回 401。",
        "无凭据请求返回的 HTML 自带 robots noindex 与 referrer no-referrer，减少搜索索引与来源泄漏风险。"
      ],
      "boundaries": [
        "本机明文 HTTP 监听下签发的 cookie 不含 Secure；生产对外 HTTPS 需由代理加 Secure 或开启监听器 TLS。",
        "实测启动 token 第二次交换仍返回 303；不要把 URL 贴进公开群或工单。"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F7",
        "F8",
        "F9"
      ],
      "commands": [
        "# 在你自己的隔离实例上核对 Host 栅栏（替换端口与 token，别在主力目录直接试公网暴露）",
        "curl -i -H \"Host: evil.example.com\" http://127.0.0.1:18325/",
        "curl -i -H \"Host: app.example\" http://127.0.0.1:18325/"
      ]
    },
    {
      "id": "tls-on-listener",
      "heading": "在 DSH 监听器上直接开启 TLS",
      "conclusionZh": "需要让监听器本身讲 HTTPS 时，成对传入证书链与私钥路径，任一缺失或无效都会启动失败，不会降级为 HTTP。",
      "appliesLine": "适用：--tls-cert / --tls-key · 版本 0.4.1-alpha.1 · 相对进程工作目录解析",
      "steps": [
        "准备 PEM 证书链文件（含中间证书完整链）与不带口令的 PEM 私钥文件；证书 CN/SAN 必须覆盖浏览器实际访问的主机名。",
        "先 cd 到证书所在目录（路径相对 cwd 解析），再用 --tls-cert 与 --tls-key 成对传入绝对路径最稳妥。",
        "注意这两个文件只在启动绑定监听器之前读取一次：更换证书文件后必须重启进程（或重载监听器）。",
        "DSH 不负责申请、续期或监视证书；证书快到期前由你的外部证书管理工具更新文件并安排重启。"
      ],
      "boundaries": [
        "只传 --tls-cert 不传 --tls-key 实测直接退出（exit 1）。",
        "--host 0.0.0.0 会被 CLI 视为把远程代码执行暴露给网络而拒绝；绑定具体内网或公网网卡 IPv4/IPv6 地址。"
      ],
      "factRefs": [
        "F13",
        "F14",
        "F15",
        "F16"
      ],
      "commands": [
        "# 先进入证书目录再启动（示例路径按你的证书位置修改）",
        "cd /etc/ssl/dsh/",
        "dsh web --no-open --host 10.0.0.7 --port 3443 --tls-cert ./server-chain.pem --tls-key ./server-key.pem --public-url https://app.example:3443/ --trusted-host app.example:3443"
      ]
    },
    {
      "id": "checklist-before-expose",
      "heading": "对外开放前的最后一遍核对",
      "conclusionZh": "确认外部入口只走可信链路、Host 头原样到达、监听端口未直接暴露公网，再发出带 token 的首访地址。",
      "appliesLine": "适用：上线前检查清单 · 跨平台",
      "steps": [
        "用 ss 或 netstat 查看 dsh 监听端口：确认公网网卡上没有直接开放后端端口（尤其监听器绑在非 loopback 时）。",
        "从外部浏览器访问 https://你的域名/ui/（不带 token）：预期看到带连接提示的页面而不是 403；若 403 说明 --trusted-host 漏了该 authority。",
        "检查登录后会话与流式输出（WebSocket）是否正常：失败优先查反代 Upgrade/Connection 头转发与路径剥离规则。",
        "确认反代响应里 cookie 的 Path 是挂载前缀且带 Secure（HTTPS 部署），并且整站浏览器地址栏没有明文 http 混合内容。"
      ],
      "boundaries": [
        "权威凭据（启动 token 换得的 cookie）按 authority 绑定，换端口访问不会共享登录态。",
        "插件与导入等敏感 API 同样经过 Host 栅栏：本机实测 POST 导入归档接口在非白名单 Host 下同样 403。"
      ],
      "factRefs": [
        "F4",
        "F5",
        "F10",
        "F16"
      ]
    }
  ],
  "screens": [
    {
      "id": "pd-q1-intro",
      "act": "起",
      "template": "Q1",
      "title": "先分清公告参数与信任参数",
      "summary": "判断 --public-url 与 --trusted-host 各自改变什么。",
      "bullets": [
        "公告不等于放行",
        "信任放行仍需令牌"
      ],
      "factRefs": [
        "F1",
        "F4",
        "F5"
      ],
      "docAnchor": "three-layers",
      "body": {
        "questions": [
          {
            "id": "pd-q1-a",
            "prompt": "已经把域名写进 --public-url，但浏览器请求全部 403 forbidden，最可能漏了什么？",
            "options": [
              "漏了把该域名 authority 写进 --trusted-host",
              "漏了把后端 Host 改写成 127.0.0.1",
              "必须把端口改成 80 才能通过栅栏"
            ],
            "correctIndex": 0,
            "factId": "F4",
            "explanation": "官方明确 --public-url 只是公告不等于接纳，栅栏看 --trusted-host。"
          },
          {
            "id": "pd-q1-b",
            "prompt": "Host 是白名单里的域名，但没带启动 token 也没会话 cookie，访问首页会得到什么？",
            "options": [
              "200 直接进入主界面",
              "403 forbidden",
              "401 与带 Connect to this Host 的提示页"
            ],
            "correctIndex": 2,
            "factId": "F6",
            "explanation": "本机实测白名单 Host 无凭据返回 401 与 HTML 连接页。"
          }
        ]
      }
    },
    {
      "id": "pd-t2-gate-sim",
      "act": "承",
      "template": "T2",
      "title": "模拟 Host 栅栏与凭据判定",
      "summary": "选择请求 Host、是否带有效凭据与访问路径，查看基于实测规则的结果。",
      "bullets": [
        "403 与 401 含义区分",
        "跨 authority cookie 失效"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F7",
        "F8"
      ],
      "docAnchor": "fence-and-cookie-evidence",
      "body": {
        "controls": [
          {
            "id": "host",
            "label": "请求 Host 头",
            "options": [
              "evil",
              "appport",
              "appnoport",
              "loop"
            ]
          },
          {
            "id": "auth",
            "label": "携带的凭据",
            "options": [
              "none",
              "token",
              "cookie-match",
              "cookie-cross"
            ]
          },
          {
            "id": "path",
            "label": "请求路径",
            "options": [
              "root",
              "api"
            ]
          }
        ],
        "rules": [
          {
            "id": "pd-r-403",
            "when": {
              "host": "evil"
            },
            "available": false,
            "resultZh": "Host 栅栏拒绝：返回 403（forbidden），连未认证页面都不下发。",
            "actionZh": "若该域名确属你的对外入口，把它加入 --trusted-host 并重启。",
            "factRef": "F5"
          },
          {
            "id": "pd-r-cross",
            "when": {
              "auth": "cookie-cross",
              "host": "appport"
            },
            "available": false,
            "resultZh": "cookie 跨 authority 失效：返回 401。实测为 app.local 签发的 cookie 用于 app.local:18080 返回 401。",
            "actionZh": "以浏览器当前实际 Host 重新走一次带 token 的根路径交换 cookie。",
            "factRef": "F8"
          },
          {
            "id": "pd-r-cross2",
            "when": {
              "auth": "cookie-cross",
              "host": "appnoport"
            },
            "available": false,
            "resultZh": "cookie 按签发时的 authority（含端口差异）绑定，换不带端口 Host 同样需重新认证。",
            "actionZh": "固定一个外部访问 authority（域名:端口），让入口跳转保持一致。",
            "factRef": "F8"
          },
          {
            "id": "pd-r-tok",
            "when": {
              "auth": "token",
              "path": "root"
            },
            "available": true,
            "resultZh": "挂载根收到有效 token：返回 303，Location 为 ./，并签发 HttpOnly + SameSite=Strict 会话 cookie。",
            "actionZh": "生产环境通过 HTTPS 访问，或确认代理给 cookie 加了 Secure。",
            "factRef": "F7"
          },
          {
            "id": "pd-r-cookie-ok",
            "when": {
              "auth": "cookie-match"
            },
            "available": true,
            "resultZh": "cookie authority 与 Host 一致：实测访问 /index.html 返回 200。",
            "factRef": "F8"
          },
          {
            "id": "pd-r-noauth-api",
            "when": {
              "auth": "none",
              "path": "api"
            },
            "available": false,
            "resultZh": "白名单 Host 但无凭据的 API 请求返回 401 unauthorized。",
            "factRef": "F5"
          }
        ],
        "optionLabels": {
          "evil": "evil.example.com（未在 trusted-host）",
          "appport": "app.local:18080（trusted-host=app.local 可覆盖）",
          "appnoport": "app.local",
          "loop": "127.0.0.1:18325（loopback）",
          "none": "不带 token / cookie",
          "token": "带启动 token",
          "cookie-match": "带本 authority 签发的有效 cookie",
          "cookie-cross": "带另一 authority 签发的 cookie",
          "root": "页面根路径",
          "api": "POST API 接口"
        }
      }
    },
    {
      "id": "pd-t3-proxy-duty",
      "act": "承",
      "template": "T3",
      "title": "反代职责与 DSH 自身职责归类",
      "summary": "把反代必须做的工作和 DSH 监听器自身的行为分开。",
      "bullets": [
        "后端只做 origin-root",
        "TLS 续期不归 DSH"
      ],
      "factRefs": [
        "F2",
        "F11",
        "F12",
        "F13"
      ],
      "docAnchor": "reverse-proxy-five-rules",
      "body": {
        "groups": [
          {
            "id": "proxy-job",
            "label": "反向代理必须处理"
          },
          {
            "id": "dsh-job",
            "label": "DSH 监听器自身行为"
          }
        ],
        "items": [
          {
            "id": "pd-i1",
            "label": "保留浏览器可见的 Host 请求头原样转发",
            "groupId": "proxy-job"
          },
          {
            "id": "pd-i2",
            "label": "把 /ui/api/... 前缀剥离后以 /api/... 发给后端",
            "groupId": "proxy-job"
          },
          {
            "id": "pd-i3",
            "label": "对外 HTTPS 链路上给 cookie 加 Secure 并把 Path 改为 /ui/",
            "groupId": "proxy-job"
          },
          {
            "id": "pd-i4",
            "label": "把外部裸 /ui 重定向到 /ui/",
            "groupId": "proxy-job"
          },
          {
            "id": "pd-i5",
            "label": "在 origin-root（/）提供页面与接口路由，不感知挂载前缀",
            "groupId": "dsh-job"
          },
          {
            "id": "pd-i6",
            "label": "对外公告归一化后的 public-url 与 DSH_WEB_URL",
            "groupId": "dsh-job"
          },
          {
            "id": "pd-i7",
            "label": "监听器自身配了 TLS 时签发已带 Secure 的 cookie",
            "groupId": "dsh-job"
          },
          {
            "id": "pd-i8",
            "label": "申请与自动续期 TLS 证书文件",
            "groupId": "proxy-job"
          }
        ]
      }
    },
    {
      "id": "pd-t4-trouble",
      "act": "转",
      "template": "T4",
      "title": "反代上线四种典型翻车现场",
      "summary": "根据状态码与现象定位是白名单、前缀、WebSocket 还是证书问题。",
      "bullets": [
        "先看状态码与 Host",
        "启动失败看参数成对"
      ],
      "factRefs": [
        "F4",
        "F11",
        "F14",
        "F15"
      ],
      "docAnchor": "tls-on-listener",
      "body": {
        "scenarios": [
          {
            "id": "pd-s1",
            "title": "现象一：外部浏览器打开 https://app.example/ui/ 页面提示 403",
            "symptom": "Nginx 已把 location /ui/ 转发到 127.0.0.1:3080，后端启动参数只写了 --public-url。",
            "factRef": "F4",
            "options": [
              {
                "label": "给启动命令补上 --trusted-host app.example，并确认 Nginx proxy_set_header Host $host",
                "correct": true,
                "explain": "--public-url 不等于信任；保留 Host 并让栅栏认识该 authority 后才会走到 401/认证阶段。"
              },
              {
                "label": "把 Nginx 改成 proxy_set_header Host 127.0.0.1 伪装成本机请求绕过栅栏",
                "correct": false,
                "explain": "篡改 Host 会导致 cookie authority 绑定混乱，违背官方保留 Host 的要求。"
              }
            ]
          },
          {
            "id": "pd-s2",
            "title": "现象二：页面 HTML 打开了，但消息一发就断、实时输出不动",
            "symptom": "HTTPS 页面能加载，浏览器控制台显示 WebSocket 握手失败。",
            "factRef": "F11",
            "options": [
              {
                "label": "检查 Nginx location 是否转发 Upgrade 与 Connection 头，并核对 /ui 前缀剥离规则",
                "correct": true,
                "explain": "官方要求每个请求与 WebSocket 升级连同 Upgrade/Connection 抵达监听器。"
              },
              {
                "label": "把 --public-url 从 https 改成 http 再试",
                "correct": false,
                "explain": "公告参数不改监听器路由，也不会解决反代未转发 Upgrade 的问题。"
              }
            ]
          },
          {
            "id": "pd-s3",
            "title": "现象四：想在服务器 0.0.0.0 上直接监听让公网连进来",
            "symptom": "执行 dsh web --host 0.0.0.0 后命令立刻退出，提示 wildcard address not supported。",
            "factRef": "F15",
            "options": [
              {
                "label": "改用 127.0.0.1 给同机反代转发（或绑定具体内网网卡 IP），在可信边界内开放端口",
                "correct": true,
                "explain": "本机实测 --host 0.0.0.0 退出码 1，官方明确拒绝通配地址。"
              },
              {
                "label": "多试几次加 --force 参数",
                "correct": false,
                "explain": "CLI 没有放开该安全拒绝的 force 参数；应绑定具体 IP。"
              }
            ]
          },
          {
            "id": "pd-s4",
            "title": "现象四：挂上 --tls-cert 后进程没有启动成功",
            "symptom": "日志提示 --tls-cert and --tls-key must be supplied together。",
            "factRef": "F14",
            "options": [
              {
                "label": "同时提供完整证书链文件与无口令 PEM 私钥的 --tls-key，确保两个路径相对 cwd 可读",
                "correct": true,
                "explain": "两项参数必须成对提供，且读取一次失败绝不回退 HTTP。"
              },
              {
                "label": "只删掉 --tls-cert 继续用裸 http:// 暴露到公网",
                "correct": false,
                "explain": "面向浏览器的 http:// 根会明文暴露启动 token。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "pd-t1-flow",
      "act": "转",
      "template": "T1",
      "title": "沙盘整一遍反向代理发布顺序",
      "summary": "按正确依赖顺序完成监听绑定、白名单、反代规则与首访验证。",
      "bullets": [
        "先起可信本地监听",
        "再配外部链路与白名单"
      ],
      "factRefs": [
        "F2",
        "F4",
        "F10",
        "F11"
      ],
      "docAnchor": "checklist-before-expose",
      "body": {
        "states": [
          {
            "id": "pd-0",
            "label": "起点：裸 dsh web 只监听 127.0.0.1:3080",
            "desc": "未传 public-url 与 trusted-host，外部机器不可达。"
          },
          {
            "id": "pd-1",
            "label": "已定外部入口与绑定方案",
            "desc": "入口 https://app.example/ui/，后端监听 127.0.0.1:3080 只供本机反代访问。"
          },
          {
            "id": "pd-2",
            "label": "已启动带正确公告与白名单的 dsh",
            "desc": "--public-url 与 --trusted-host 都已生效，后端仍应答 / 根路由。"
          },
          {
            "id": "pd-3",
            "label": "Nginx 已配好前缀剥离与反代五项规则",
            "desc": "Host 原样转发、WebSocket 升级头保留、cookie Path 改写、/ui 跳 /ui/。"
          },
          {
            "id": "pd-bad",
            "label": "误区状态：反代改写了 Host 或漏配白名单",
            "desc": "浏览器请求被栅栏以 403 拒绝。"
          },
          {
            "id": "pd-ok",
            "label": "目标达成：HTTPS 首访换 cookie 且实时通信正常",
            "desc": "挂载根 303 换 cookie，cookie Path=/ui/ 且带 Secure，会话正常。"
          }
        ],
        "actions": [
          {
            "id": "pd-a1",
            "label": "规划 https://app.example/ui/ 入口与 loopback 监听",
            "from": "pd-0",
            "to": "pd-1",
            "noteZh": "不把后端端口直接开放到公网。",
            "factRef": "F10"
          },
          {
            "id": "pd-a2",
            "label": "带 --public-url 与 --trusted-host 启动后端",
            "from": "pd-1",
            "to": "pd-2",
            "noteZh": "后端继续提供 origin-root 路由。",
            "factRef": "F2"
          },
          {
            "id": "pd-a3",
            "label": "直接开放裸后端端口并让外部直连",
            "from": "pd-1",
            "to": "pd-bad",
            "noteZh": "绕过代理Host可能不在白名单，且明文暴露风险。",
            "factRef": "F10"
          },
          {
            "id": "pd-a4",
            "label": "从错误 403 中核对 Host 与白名单后回到规划",
            "from": "pd-bad",
            "to": "pd-1",
            "noteZh": "核对 --trusted-host 与反代 Host 头。"
          },
          {
            "id": "pd-a5",
            "label": "配置 Nginx 反代规则（Host、前缀、Upgrade、cookie、裸路径）",
            "from": "pd-2",
            "to": "pd-3",
            "noteZh": "五项规则逐项落实。",
            "factRef": "F11"
          },
          {
            "id": "pd-a6",
            "label": "浏览器走 https://app.example/ui/ 携带 token 完成首访",
            "from": "pd-3",
            "to": "pd-ok",
            "noteZh": "验证 303 换 cookie 与 WebSocket 通信。",
            "factRef": "F7"
          },
          {
            "id": "pd-a-reset",
            "label": "重置沙盘",
            "from": [
              "pd-1",
              "pd-2",
              "pd-3",
              "pd-bad",
              "pd-ok"
            ],
            "to": "pd-0",
            "noteZh": "沙盘状态复位，不改动真实服务器。"
          }
        ],
        "initialStateId": "pd-0",
        "goalStateIds": [
          "pd-ok"
        ]
      }
    },
    {
      "id": "pd-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "上线前自测三条底线",
      "summary": "核对端口暴露面、证书读取与凭据传输。",
      "bullets": [
        "三题覆盖核心风险",
        "与文档清单对应"
      ],
      "factRefs": [
        "F10",
        "F13",
        "F14",
        "F9"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "pd-fq1",
            "prompt": "为什么官方强调「--public-url 与信任栅栏都不保护监听端口本身」？",
            "options": [
              "这两个参数只影响公告地址与 HTTP Host 头校验，任何能直连后端端口的客户端仍可尝试连接",
              "因为监听端口会自动变化",
              "因为 cookie 只在公网网卡生效"
            ],
            "correctIndex": 0,
            "factId": "F10",
            "explanation": "官方原话要求把监听端口限制在可信代理或网络内。"
          },
          {
            "id": "pd-fq2",
            "prompt": "在服务器上直接更换了 --tls-cert 指向的新证书文件后，运行中的 dsh 会自动换证书吗？",
            "options": [
              "会每秒轮询自动加载",
              "不会，文件只在启动绑定前读取一次，需重载或重启进程",
              "只要文件名相同就会热加载"
            ],
            "correctIndex": 1,
            "factId": "F13",
            "explanation": "DSH 从不监视证书文件，载体只读取一次。"
          },
          {
            "id": "pd-fq3",
            "prompt": "为什么生产外部入口必须用 HTTPS 而不是 http://？",
            "options": [
              "http:// 下浏览器不支持中文编码",
              "http:// 根会明文暴露启动 token，且明文后端 cookie 不带 Secure",
              "DSH 在 http:// 下不提供 API"
            ],
            "correctIndex": 1,
            "factId": "F9",
            "explanation": "官方文档明确写明 http:// 公告根会明文暴露启动 token。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "浏览器访问外部域名全部 403 forbidden",
      "cause": "Host 不在信任栅栏白名单内，或反代把 Host 改写成了监听地址；--public-url 单独写了并不算信任。",
      "firstStep": "把浏览器实际域名（含非标准端口时的 host:port 核对）加进 --trusted-host，反代设置保留 Host 头并重启后端。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F4",
        "F5",
        "F11"
      ]
    },
    {
      "symptom": "换 cookie 后访问另一个端口或域名又变回 401",
      "cause": "会话 cookie 按签发时的 authority（含端口）绑定，实测跨端口/跨 authority 携带返回 401。",
      "firstStep": "固定外部访问的单一 authority，并让登录跳转与后续请求使用同一 Host 头。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F8"
      ]
    },
    {
      "symptom": "带 token 请求 /ui 返回不到主界面",
      "cause": "挂载根只有 /ui/（带尾斜杠）负责 token 换 cookie，后端不感知外部挂载前缀无法自己跳转。",
      "firstStep": "在反向代理上配置把 /ui 重定向到 /ui/，并把用户首访链接直接指向带尾斜杠的地址。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F12",
        "F7"
      ]
    },
    {
      "symptom": "--tls-cert 报文件缺失或参数必须成对提供",
      "cause": "路径相对进程 cwd 解析导致找不到文件，或只传了 --tls-cert 未传 --tls-key。",
      "firstStep": "改用绝对路径核对证书链与无口令私钥都存在可读，两个参数一起传入后重启。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F13",
        "F14"
      ]
    }
  ],
  "quiz": [
    {
      "question": "--public-url 和 --trusted-host 有什么区别？",
      "answer": "--public-url 只公告浏览器与 Agent 应使用的对外 URL（归一化补尾斜杠），--trusted-host 把 authority 加入 HTTP 信任栅栏白名单；只写前者不会放行域名。",
      "factRefs": [
        "F2",
        "F4"
      ]
    },
    {
      "question": "反向代理为什么要保留 Host、剥离挂载前缀并改写 cookie 的 Path？",
      "answer": "后端在 origin-root（/）应答且不感知挂载；栅栏比对收到的 Host；cookie Path=/ 若不改成挂载前缀（如 /ui/）会让路径作用域不匹配（官方要求代理改写）。",
      "factRefs": [
        "F2",
        "F11"
      ]
    },
    {
      "question": "为什么不能直接用 --host 0.0.0.0 把 Web 服务暴露出去？",
      "answer": "官方 CLI 明确拒绝通配地址（本机实测退出码 1），认为绑定所有接口会把远程代码执行暴露给网络；应绑定具体 IPv4/IPv6 地址并限制端口可达范围。",
      "factRefs": [
        "F15",
        "F10"
      ]
    },
    {
      "question": "HTTPS 后端 cookie 与明文 HTTP 后端 cookie 有什么区别？",
      "answer": "明文 HTTP 后端签发不带 Secure、Path=/ 的 host-only cookie，需代理在对外 HTTPS 链路加 Secure 并改写 Path；监听器自身提供 TLS 时 cookie 已带 Secure，代理只需改 Path。",
      "factRefs": [
        "F7",
        "F16"
      ]
    },
    {
      "question": "启动 URL 里的 token 是干什么用的，应该怎么保管？",
      "answer": "它是进程级访问凭据，用于在挂载根路径换发 HttpOnly 会话 cookie。打印出的完整 URL 只应与预期用户分享，http:// 明文链路会暴露它。",
      "factRefs": [
        "F9",
        "F7"
      ]
    }
  ],
  "faq": [
    {
      "question": "桌面客户端能不能像 CLI 一样直接配 --public-url 对外发布？",
      "answer": "本页方法面向独立 CLI 的 Web profile（dsh web / dsh --profile web）。桌面客户端宿主绑定 127.0.0.1 与随机端口，用于本机窗口使用；需要反向代理发布时请用服务器上的 CLI Web 实例。",
      "factRefs": [
        "F1",
        "F2"
      ]
    },
    {
      "question": "--trusted-host 不带端口和带端口写法有什么区别？",
      "answer": "官方文档写明不带端口的条目（如 app.local）匹配任意端口；本机实测 --trusted-host app.local 同时接纳了 Host=app.local 与 Host=app.local:18080 的请求通过栅栏进入认证环节。",
      "factRefs": [
        "F4",
        "F5"
      ]
    },
    {
      "question": "换了证书文件只改配置不重载行不行？",
      "answer": "不行。官方说明载体只在启动绑定监听器前读取一次证书与密钥文件，DSH 也不监视证书文件；换证后需重新加载监听器或重启进程。",
      "factRefs": [
        "F13"
      ]
    },
    {
      "question": "浏览器警告证书不受信但文件路径都正确怎么办？",
      "answer": "检查证书是否包含完整中间证书链、证书域名（SAN/CN）是否覆盖浏览器访问的 host，以及客户端系统信任库是否信任签发 CA；DSH 不会替浏览器跳过名称校验。",
      "factRefs": [
        "F13"
      ]
    }
  ]
};
