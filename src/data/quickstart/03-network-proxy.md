# 网络代理

**DSH 走标准代理环境变量——导出两个变量就行，但有几条路径出于设计保持直连。**

DSH 会把自己的出站请求——模型调用、网页搜索、页面抓取、走 HTTP 的 MCP 服务器——都经由代理环境变量指定的代理发出。启动时读取，不需要额外配置。

## 导出环境变量

```sh
export HTTPS_PROXY=http://127.0.0.1:7890
export HTTP_PROXY=http://127.0.0.1:7890
```

把这两行写进 shell 配置，这样每次调用 `dsh` 都会继承。也可以写进 `$DSH_HOME/.env`（默认 `~/.dsh/.env`），和 API key 放在一起——**导出的环境变量始终优先于该文件**。

**项目自己的 `.env` 不能设置它们。** 它随 `git clone` 一起来，DSH 宁可拒绝启动，也不让一个仓库决定你的流量去向。

需要凭据的代理，把凭据写在 URL 里：`http://user:password@proxy.example:8080`。DSH 绝不会回显这个 URL——诊断只点名被拒绝的变量，用户名密码都不会出现在任何地方。

## 为什么浏览器走代理、终端却不走

这是最常见的意外，而且不是 DSH 特有。**根本不存在一个所有软件都遵循的"系统代理"**——实际上有三套互不相干的机制：

| 机制 | 谁遵循 |
|---|---|
| 操作系统的代理设置 | Safari、多数 macOS 原生应用、Chrome、Edge |
| `HTTP_PROXY` / `HTTPS_PROXY` 环境变量 | `curl`、`git`、`npm`、`pip`、DSH |
| TUN 模式（虚拟网卡） | 所有程序，且对应用透明 |

Clash 这类软件里的「系统代理」开关只写第一套。浏览器读得到，命令行永远看不到——这就是为什么导出环境变量是独立的一步，也是为什么打开 TUN 模式后两边都能工作、完全不需要变量。

**DSH 不读操作系统代理设置。** 导出环境变量，或用 TUN 模式。

## 指定直连目标：`NO_PROXY`

```sh
export NO_PROXY=internal.example.com,.corp.example.com,registry.local
```

- 条目写的是主机名，连同其下所有子域名一起匹配：`NO_PROXY=example.com` 也让 `api.example.com` 直连
- 前缀 `.` 或 `*.` 可写，含义相同
- 条目可带 `:port`；`*` 放行全部
- **CIDR 网段不生效**——`10.0.0.0/8` 这类写进去没用，改用主机名或域名后缀
- 不用列 `localhost` 和 `127.0.0.1`，DSH 始终绕过 loopback（否则它自己的 Web UI 会经由代理形成回环）

## 五条限制，提前知道

1. **不支持 SOCKS 代理。** `socks5://` 会在启动时被报告并跳过，该 scheme 转为直连。把变量指向代理软件的 **HTTP 端口**——多数软件两种都提供，端口通常相邻。

2. **只设 `ALL_PROXY` 即可覆盖。** DSH 用它为两种协议兜底。显式设 `HTTPS_PROXY` 可分别指定。

3. **TLS 拦截的企业代理需要它的证书。** 代理可达但报证书错误时，启动前把 Node 指向组织的 CA 包：

   ```sh
   export NODE_EXTRA_CA_CERTS=/path/to/corporate-ca.pem
   ```
   Node 只在进程启动时读这个变量，必须在运行 `dsh` 之前导出。

4. **DSH 替你运行的工具也遵循同一代理。** bash 工具里的命令、`git`、`gh`、作为子进程启动的 MCP 服务器都会继承变量。但子程序用的是自己安装的 Node 运行时：Node 22.21+ 和 24+ 遵循这些变量，更旧的会直连。

5. **代理 URL 里的密码会被这些工具读到。** 它就是个普通环境变量，DSH 运行的每条命令——包括模型写的那些——都能读到，打印环境的命令会把密码写进保留的输出。如果这一点重要，给代理提供一个无需凭据的入口，或改用 URL 之外的方式认证。

## 哪些保持直连

- **本机上的一切。** `localhost`、`127.0.0.0/8`、`::1`、`0.0.0.0` 始终直连。
- **模型写的代码。** Workflow worker 与 Node ptc-runtime 不接收代理配置，因此模型脚本读不到可能带密码的代理 URL。直接请求要自己配代理，并继续受执行沙箱约束。
- **使用遥测。** OTLP 导出器用 Node 自带的 HTTP 客户端而不是代理配置的那个，因此遥测直连。DSH 任何功能都不依赖它；设 `DSH_TELEMETRY_MODE=DISABLED` 可完全关闭。
- **`web_fetch` 访问字面量私网地址。** 形如 `http://10.0.0.5/` 的 URL 会被拒绝，而不是交给代理。

## 验证是否生效

让 agent 抓一个页面，同时看代理软件的连接日志：

```sh
dsh --profile headless "fetch https://example.com and tell me the page title"
```

请求没出现在日志里，就确认变量是否真进了 DSH 的环境：

```sh
env | grep -i proxy
```
