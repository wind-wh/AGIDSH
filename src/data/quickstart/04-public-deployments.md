# 公开部署

**Web UI 默认只监听本机，要给别人访问得放一个反向代理，并告诉 DSH 浏览器实际用的是哪个地址。**

> **不要拿官方桌面客户端做公网部署**：官方桌面端（Desktop）绑定 `127.0.0.1` 并由 Electron 自动附加每次启动的随机凭据，是本机窗口内应用；把桌面端本地端口反向代理到公网既不符合它的会话凭据设计，也会共享你的本机 `~/.dsh`。对外发布服务请用本文的 Web 服务器模式。桌面端说明见 [官方桌面客户端](/dsharness-guide/quickstart/11-desktop-app/)。

`dsh --profile web` 在 loopback 端口上提供界面，其他机器访问不到，进程也无从得知你实际使用的地址。前面的反向代理持有这条外部链路——公开主机名、TLS、转发前剥离的路径前缀。`--public-url` 则告诉 DSH 浏览器用的是什么地址：

```sh
dsh --profile web --public-url https://app.example/ui/ --trusted-host app.example
```

## `--public-url` 公告什么

它接受可带挂载前缀的 `http://` 或 `https://` 根，归一化为以 `/` 结尾。它提供：

- 打印与打开的启动 URL
- `DSH_WEB_URL` 环境变量
- agent 运行时上下文里的 Web GUI URL

webserver 继续提供 origin-root 路由，**从不知道挂载这回事**。配置里 `publicUrl` 字段发布同样的公告。

## 反向代理必须做对五件事

1. **保留浏览器可见的 `Host`。** 栅栏会把收到的 `Host` 与被接受的 authority 比对，代理要原样转发，不要改写成监听器地址。

2. **剥离挂载前缀。** 监听器应答的是 origin-root 路由，对 `/ui/api/...` 的请求必须以 `/api/...` 抵达。

3. **转发升级请求。** 每个请求和 WebSocket 升级都要连同 `Upgrade`、`Connection` 头抵达监听器。代理对外提供 HTTPS 时，TLS 在外部链路上终止。

4. **改写 cookie 作用域。** 明文 HTTP 后端签发不带 `Secure` 的 host-only `Path=/` cookie；代理要把 `Path` 改成挂载（`/ui/`），并仅在 HTTPS 链路上加 `Secure`。后端自己提供 TLS 时 cookie 已带 `Secure`，代理只改 `Path`。

5. **重定向裸挂载。** `/ui/` 是唯一入口——只有它把启动 token 换成会话 cookie。对 `/ui` 的请求必须以 `/ui/` 抵达；被剥离路径的后端无法重建外部路径。

## 信任浏览器的 authority

栅栏接受三类 authority：loopback、监听器自身的绑定地址、以及每个 `--trusted-host` 点名的 authority。

**浏览器若以其他任何 authority 访问，不管代理多正确，每个 API 调用都会得到 403。** 所以用 `--trusted-host` 点名浏览器可见的 authority。用 `--public-url` 公告它只是展示，**不等于接纳**。

- 不带端口的条目匹配任意端口，用于每次绑定不同端口的隧道
- 栅栏只放行请求；打印 URL 中的启动 token 与签名会话 cookie 才完成认证
- TLS 在哪终止都不改变这些——证书只是向浏览器标识服务器，不是向服务器标识浏览器

> 公告 URL 和栅栏都**不保护监听端口本身**。把端口限制在可信代理或网络内。

## 保护外部链路

TLS 可以在代理处、监听器上、或两者上终止——`--public-url` 始终只是公告。面向浏览器的 `http://` 根会**明文暴露启动 token**，所以公开部署的外部链路应该保持 HTTPS。

要在监听器上终止 TLS，传两个参数：

```sh
dsh --profile web --tls-cert /path/to/fullchain.pem --tls-key /path/to/privkey.pem
```

- 两条路径都相对进程工作目录解析
- 证书文件包含完整证书链；密钥是不带口令的 PEM 私钥
- DSH 从不获取、续期或监视证书，载体只在启动时读一次文件——换证书要重新加载监听器或重启进程
- 文件缺失或无效时启动失败，**绝不回退到 HTTP**
- 浏览器用自己的信任库和名称校验，证书必须覆盖你访问的 hostname 或 IP
- 默认端口仍是 3080
- TLS 监听器给会话 cookie 加 `Secure`，所以浏览器侧链路要保持 HTTPS 才能回传 cookie

原生 TLS 不需要代理，但代理部署与 `--public-url` 仍分别受支持。

> 打印的 URL 携带进程凭据，只应与预期用户分享。

## 部署检查清单

- [ ] 浏览器地址与 `--public-url`、`--trusted-host` 里的 authority 一致
- [ ] 代理保留原始 `Host` 头
- [ ] `/ui/`（或你的挂载点）带尾斜杠可访问
- [ ] WebSocket 升级正常（会话能实时更新）
- [ ] 外部链路是 HTTPS
- [ ] 监听端口不对外直接开放
