# 插件索引

**插件索引是一个 JSON 文件，列出可安装的组合包；打开实验性的「自定义插件索引」后，就能在插件页的「发现」标签里浏览和安装。**

要发布索引，写一个（或生成一个）索引文件，和图标一起放到任意静态主机上就行。

## 打开「发现」

打开「插件」→「实验性插件」下找到「自定义插件索引」，打开开关。「已安装」旁出现「发现」标签页，Creator 模式也获得只读的 `plugin_market` 工具。关掉组合包，这两者一起消失。

**DSH 不内置任何索引源。** 进「发现」→「添加索引源」，填一个索引文件 URL。URL 必须：

- 用 `http:` 或 `https:`
- 不含用户名、密码或 `#` 片段
- **公开网络上的索引用 `https:`**——`http:` 索引在传输途中任何人都能改，包括里面的安装源

每个索引源属于当前 profile。

## 浏览和安装

- 工具栏左侧菜单切换索引源；「管理索引源…」里能看到每个源最近一次的错误
- 搜索匹配名称、作者、关键词，以及所有语言的标题、描述、分类和标签，容忍拼错
- 「标签」「分类」「排序」用索引自己声明的字段；「发布时间」按每个插件最新版本排
- 卡片显示**推荐版本**：兼容当前 DSH 的最高非预发布版；没有非预发布版时，用兼容的最高预发布版

点「安装」会弹确认框，显示该版本的真实来源：npm 包与注册表，或 Git 仓库、提交和目录。**确认后才装**，包括兼容性和注册表检查。

点卡片打开插件页，「版本」列出所有版本及兼容性，DSH 接受的版本都能装（包括旧版和预发布版）。

> **索引是第三方内容。** 标题、描述、图标、作者、来源都由索引决定；DSH 只检查文件格式，**不验证声明**。只加你信任的源，装之前核对确认框里的来源。

## 发布一个索引

索引是 UTF-8 JSON，默认 ≤ 128 MiB，以 2xx 返回且不重定向。放到 GitLab Pages、GitHub Pages 或 https 对象存储即可。

**图标两种方式：**

- 内联：base64 `data:` URL，不用额外请求，但索引变大
- 独立文件：一个 URL。相对路径相对索引 URL 解析——索引在 `https://market.example/dsh/index.json` 时，`"icon": "icons/foo.svg"` 加载 `https://market.example/dsh/icons/foo.svg`。把索引和 `icons/` 并排发布，任何主机都能用。跨源的绝对图标 URL 必须用 `https:`

**最小示例**（一个 npm 插件 + 一个 Git monorepo 插件）：

```json
{
  "format": 1,
  "title": { "en": "Team plugins", "zh": "团队插件" },
  "plugins": [
    {
      "name": "dsh-plugin-foo",
      "title": "Foo",
      "description": "Adds the foo tool",
      "icon": "icons/foo.svg",
      "author": "Jane Doe",
      "homepage": "https://github.com/jane/dsh-plugin-foo#readme",
      "repository": { "url": "https://github.com/jane/dsh-plugin-foo" },
      "versions": [
        { "version": "1.1.0", "publishTimestamp": 1790476800, "source": { "type": "npm" }, "engines": { "dsh": ">=0.2.0-rc.2" } },
        { "version": "1.0.0", "publishTimestamp": 1788000000, "source": { "type": "npm" } }
      ]
    },
    {
      "name": "@team/dsh-bar",
      "versions": [
        {
          "version": "0.3.0",
          "publishTimestamp": 1789000000,
          "source": {
            "type": "git",
            "url": "https://gitlab.example.com/team/dsh-plugins",
            "commit": "3f9c2e1d8a4b6c0e7f1a2b3c4d5e6f708192a3b4",
            "path": "packages/bar"
          }
        }
      ]
    }
  ]
}
```

违反规则时，DSH 拒绝**整个索引**，并在「管理索引源…」里该源下方显示原因和违规值的 JSON 路径。

## 用生成器自动建索引

仓库带一个参考生成器，从纯文本列表构建索引。每行写一个 npm 包名或 https Git 仓库 URL，空行和 `#` 开头的行忽略：

```text
@team/dsh-foo
https://gitlab.example.com/team/dsh-plugins
```

在 DSH 仓库里跑：

```sh
pnpm --filter @deepseek-ai/dsh-plugin-market-generator start \
  --input plugins.txt --output site/index.json --title "Team plugins"
```

生成器行为：

- npm 包：列出所有未弃用、非私有且声明了 `dsh.bundle` 的版本
- Git 仓库：在默认分支找 `package.json` 没设 `"private": true` 的组合包，列出 `vX.Y.Z`、`X.Y.Z`、`name@X.Y.Z` 标签处的版本，以及默认分支上的版本
- 标题、描述、图标、作者、主页取自每个插件的最高版本
- **只下载和读取文件，从不安装包或运行其代码**
- 缓存在列表旁的 `.plugin-market-cache`，复用未变的版本和提交
- 设 `GITHUB_TOKEN` 采集 star 数；没令牌就不发 GitHub 请求，但 npm 周下载量仍启用

发布输出目录（`/index.json` + `/icons/`）即可。

## 字段速查

**根级：**

| 字段 | 必填 | 含义 |
|---|---|---|
| `format` | 是 | 固定 `1` |
| `title` / `description` | 仅 title | `LocalizedText` |
| `metadata.categories` / `labels` | 否 | id → `{ "title": LocalizedText }` |
| `metadata.sortKeys` | 否 | id → `{ "title": …, "order": "asc"\|"desc" }` |
| `plugins` | 是 | 按发布者默认顺序 |

`LocalizedText` 是字符串，或 `{ "en": "Foo", "zh": "甲" }` 这样的对象（**必须含 `en`**）。

**插件级：** `name`（必填，索引内唯一）、`title` / `description`、`icon`（`data:` URL 或 URL，内联 ≤ 32 KiB）、`author`、`homepage`（绝对 http/https）、`repository`（`{url, directory?}`）、`metadata.*`、`versions`（必填，至少一个）。

**版本级：**

| 字段 | 必填 | 含义 |
|---|---|---|
| `version` | 是 | 精确 SemVer，插件内唯一 |
| `publishTimestamp` | 是 | Unix 秒 |
| `source` | 是 | npm：`{type:"npm", registry?}`；git：`{type:"git", url, commit(40位SHA), path?}` |
| `engines.dsh` | 否 | 可运行的 DSH 版本范围，缺省表示任意 |

> 排序建议统一键名：`github_stars`、`npm_weekly_downloads`（**周**下载量，不是月）。都是非负整数，缺失值排最后。零是有效值，不是缺失。

**安装映射：** npm 版本装为 `name@version`；Git 版本装为 `git+<url>.git#<commit>`，在子目录时追加 `&path:/<path>`。`engines.dsh` 应与包自身声明一致，DSH 安装时再查一次。
