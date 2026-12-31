import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "install/providers",
    "section": "install",
    "slug": "providers",
    "canonical": "/dsharness-guide/install/providers/",
    "title": "模型配置：DeepSeek 接口与第三方模型接入",
    "titleTag": "DeepSeek Harness 模型配置与第三方接口接入指南 - AGIDSH",
    "description": "按 0.4.1-alpha.1 官方 providers 文档核对模型配置要点：DeepSeek 密钥只写存储、四种 API 协议、模型探测、Provider ID 永久规则、辅助模型与会话日志上传及常见报错处理步骤。",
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
      "text": "模型配置变更在下一次请求时生效，不需要重启服务器；设置 → 模型的 DeepSeek API 卡片提供 API 密钥输入字段。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F2",
      "text": "API 密钥是只写的：保存后页面只收到脱敏描述符，永远收不到明文密钥；密钥本体存放在 $DSH_HOME/.credentials.yaml，settings 只保留凭据引用。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F3",
      "text": "已保存密钥的脱敏预览保留第一个连字符或下划线前的标识，以及密钥前五位和后四位；若中间不足八个字符可隐藏，则整串与标识全部显示为点。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F4",
      "text": "使用默认端点且保存密钥后，DeepSeek 模型列表跟随 DeepSeek API 发布列表，首次需要时加载、使用中约每十分钟在后台刷新一次，加载失败退回内置模型列表。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F5",
      "text": "一旦手动编辑「模型」一节就改用自定义列表、不再跟随发布列表；点击「恢复默认」会重新跟随并重新加载。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F6",
      "text": "「添加模型提供商」默认展示内置第三方提供商目录，例如 anthropic、openai、Kimi 对应的 moonshotai、GLM 对应的 zai，选中后填密钥即可保存。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F7",
      "text": "密钥留空时客户端会尝试读取列出的环境变量作为后备认证；页面提示只检查变量是否存在，不验证凭据真伪，也不测试连接。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F8",
      "text": "自定义模型 API 协议选择框提供四种：OpenAI Chat Completions、OpenAI Responses、Anthropic Messages 和 Gemini API，在 cordis.patch.yml 中分别存为 openai-completions、openai-responses、anthropic-messages 和 google-generative-ai。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F9",
      "text": "一个提供商只使用一种协议；网关同时提供两种协议时需要建两个提供商；Gemini API 的基础 URL 需包含 API 版本（如 /v1beta）。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F10",
      "text": "Provider ID 是永久的：请求、已保存会话、模型默认值与凭据引用都会使用它；如需重命名只能新增一个提供商并删除旧的，显示名称与基础 URL 等其他字段可改。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F11",
      "text": "「获取可用模型」探测：两种 OpenAI 协议用 Bearer 密钥请求 GET {baseURL}/models；Anthropic Messages 用 x-api-key 请求 GET /v1/models；Gemini API 用 x-goog-api-key 请求 GET {baseURL}/models。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F12",
      "text": "探测响应需要包含 data 数组或 models 对象才能被解析；探测失败、返回 401 或格式不符时，手动输入模型 ID 的效果与探测勾选完全相同。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F13",
      "text": "直接编辑的配置文件路径为 $DSH_HOME/profiles/<profile>/cordis.patch.yml；用 dsh web 启动时 <profile> 就是 web；浏览器与服务器同机时可点设置页「打开配置文件」。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F14",
      "text": "网关密钥与地址正确却拒绝每个请求时，常见原因是请求形状差异：openai-completions 路由可在 compat 中设 maxTokensField: max_tokens，Responses 路由可设 supportsDeveloperRole: false。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F15",
      "text": "Cordis 配置覆盖会替换完整条目配置：手动编辑已有覆盖项时必须保留其他 provider 与字段，漏写的字段会被覆盖掉而不是合并保留。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F16",
      "text": "官方排错列出的模型相关错误码包括 MISSING_CREDENTIAL（缺凭据）、UNKNOWN_MODEL（模型未配置）、CLIENT_UPGRADE_REQUIRED（模型要求更新版本客户端）与 UNSUPPORTED_REASONING_EFFORT（不支持的推理档位）。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F17",
      "text": "compatibility 开关（compat 下的字段）留空不写值会被拒绝而不是忽略；名称不被当前协议接受时也会报错并列出可用字段。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "id": "F18",
      "text": "在设置里选择模型也会把它设为新会话的默认模型；已经发过请求的会话保留其自身日志中记录的模型；若默认模型指向已删除的提供商会阻止输入。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "id": "F19",
      "text": "在设置 → 模型 → 辅助模型中选择共用的默认辅助模型与推理等级；在配置档的 cordis.patch.yml 中设置 auxiliary-model 行的 config.model 与 config.reasoningEffort。",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "id": "F20",
      "text": "辅助模型默认值 automatic 按顺序查询 config.candidates：默认先查账号提供的 deepseek-flash，再查 API 密钥提供的 deepseek-flash；仅当提供方不存在或未列出该模型时才继续下一个候选，全部未命中时任务使用主模型。DeepSeek 远程目录不可用时可使用缓存或内置目录；缺少必需主模型时返回 AUXILIARY_MODEL_UNAVAILABLE。",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "id": "F21",
      "text": "辅助模型覆盖四类任务：session-title（会话标题）、timeline-report（时间线报告）、translation（翻译）与 auto-review（自动审查）；基础组合包为每项任务保留独立的 auxiliary-model-<任务名> 行，任务之间不能互相引用；任务配置的 model 设为 primary 跟随当前对话主模型，设为 auxiliary 跟随共享辅助模型，要固定模型则指定提供方和模型。",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/llm/auxiliary-model/README.zh.md",
      "sourcePath": "packages/llm/auxiliary-model/README.zh.md",
      "blobSha": "0c202656d9c619e4ee485bed9766bdcdf3db07c9"
    },
    {
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "id": "F22",
      "text": "任务行显式指定的 reasoningEffort 适用于任何模型来源，所选模型不支持该等级时在请求发送前返回 UNSUPPORTED_REASONING_EFFORT；未指定时标题和翻译默认使用模型支持的最低等级并忽略共用等级，时间线和自动审查仅在跟随辅助模型时继承共用等级，模型不支持继承等级时记录警告并沿用适配器默认值。",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/llm/auxiliary-model/README.zh.md",
      "sourcePath": "packages/llm/auxiliary-model/README.zh.md",
      "blobSha": "0c202656d9c619e4ee485bed9766bdcdf3db07c9"
    },
    {
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "id": "F23",
      "text": "会话标题、时间线报告和使用所选模型的翻译默认使用共享辅助模型，内容可能发送到其他提供方并在该处计费，时间线报告还会发送对话历史；自动审查默认使用主模型，更换审查模型后新模型决定是否允许工具以完全访问权限运行。",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "id": "F24",
      "text": "设置 → 通用设置 → 数据管理 → 在使用官方模型 API 时上传 Session Log 默认开启：开启时携带活跃会话 ID 且符合条件的 DeepSeek 请求除任务输入外还可能包含待上传的会话事件与环境信息，适用于标题、时间线报告和自动审查，模型翻译请求不携带会话 ID；关闭后额外日志上传停止，各项任务仍向所选提供商发送自身输入。",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    },
    {
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "id": "F25",
      "text": "在 DeepSeek 编辑器中添加的模型默认同时勾选文本和图片并保存这两项；推理等级中 off 行的 API 参数值可以留空，只有端点需要用某个特定值（例如 none）关闭思考时才填写。",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "7bcdba3f338dbd3f02c4459d3fb5dcd6917a40b4"
    }
  ],
  "quickFacts": [
    {
      "label": "配置入口",
      "value": "设置 → 模型 → DeepSeek API 卡片（或「添加模型提供商」）",
      "factRef": "F1"
    },
    {
      "label": "密钥落盘位置",
      "value": "$DSH_HOME/.credentials.yaml（只写存储，页面只见脱敏预览）",
      "factRef": "F2"
    },
    {
      "label": "生效条件",
      "value": "保存后下一次请求生效，无需重启 Host 或服务器",
      "factRef": "F1"
    },
    {
      "label": "四种 API 协议",
      "value": "openai-completions / openai-responses / anthropic-messages / google-generative-ai",
      "factRef": "F8"
    },
    {
      "label": "Provider ID 规则",
      "value": "创建后不可改名，重命名需新建并删除旧项",
      "factRef": "F10"
    },
    {
      "label": "配置文件路径",
      "value": "$DSH_HOME/profiles/web/cordis.patch.yml（web profile）",
      "factRef": "F13"
    },
    {
      "label": "网关兼容开关",
      "value": "maxTokensField: max_tokens 与 supportsDeveloperRole: false",
      "factRef": "F14"
    },
    {
      "label": "辅助模型入口",
      "value": "设置 → 模型 → 辅助模型（共享默认）＋各插件设置页签（分任务覆盖）",
      "factRef": "F19"
    }
  ],
  "doc": [
    {
      "id": "deepseek-key-setup",
      "heading": "配置 DeepSeek 官方密钥与模型列表跟随规则",
      "conclusionZh": "填入 DeepSeek API 密钥保存即生效，密钥本体写入凭据文件，界面只显示脱敏信息。",
      "appliesLine": "适用：Web UI 与桌面客户端 cross · 版本 0.3.0-rc.5 · 官方 providers 文档核对（2026-12-25）",
      "steps": [
        "打开「设置 → 模型」，找到 DeepSeek API 卡片。",
        "在 API 密钥字段粘贴你的密钥并点击保存（密钥从 DeepSeek 开放平台 platform.deepseek.com 获取）。",
        "保存后立即发一条测试消息验证：模型路由下一次请求就会使用新配置，不需要重启服务器。",
        "默认端点下模型列表自动跟随 DeepSeek 发布列表（约 10 分钟后台刷新一次）；手动改过「模型」列表后想恢复自动跟随，点「恢复默认」。"
      ],
      "boundaries": [
        "密钥只写：保存后不能在界面上查看或复制完整明文，只能点「更换 API 密钥」整体替换。",
        "脱敏预览最多露出前 5 位与后 4 位（若长度不够中间至少藏 8 位则全打点）。",
        "内置模型卡片显示的是内置列表，新发布的模型可能只出现在会话顶部的模型选择器里。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F4",
        "F5"
      ]
    },
    {
      "id": "third-party-providers",
      "heading": "添加内置第三方提供商与环境变量后备",
      "conclusionZh": "内置目录已收录 Anthropic、OpenAI、Kimi（moonshotai）、GLM（zai）等常见提供商，选 ID 填密钥即可。",
      "appliesLine": "适用：Web UI 与桌面客户端 cross · 版本 0.3.0-rc.5",
      "steps": [
        "点「添加模型提供商」，卡片默认停在「第三方模型提供商」页签。",
        "在下拉里按提供商 ID 选择对应项（例如 Kimi 选 moonshotai，GLM 选 zai），不要凭公司中文名猜。",
        "输入 API 密钥并保存；已安装目录会自动提供端点地址、协议和模型列表。",
        "如果服务器上已经配好了环境变量，密钥框可以留空并保存，客户端会按配置读取环境变量后备。"
      ],
      "boundaries": [
        "页面上的绿色/黄色认证提示只代表有没有检测到环境变量，不检查密钥是否有效，也不向服务商发测试请求。",
        "清除已保存密钥后若没有环境变量后备，该提供商将处于无认证状态。"
      ],
      "factRefs": [
        "F6",
        "F7"
      ]
    },
    {
      "id": "custom-api-protocols",
      "heading": "自定义模型 API：四种协议与永久 Provider ID",
      "conclusionZh": "中转站、公司网关或自建服务切到「自定义模型 API」，协议必须与网关实际接口一致。",
      "appliesLine": "适用：Web UI 与桌面客户端 cross · 版本 0.3.0-rc.5",
      "steps": [
        "在提供商卡片切到「自定义模型 API」，填写小写 Provider ID、显示名称、基础 URL 与 API 密钥。",
        "按网关真实接口选协议：OpenAI Chat Completions、OpenAI Responses、Anthropic Messages 或 Gemini API。",
        "填至少一个模型 ID（或先保存后用「获取可用模型」探测），然后点保存。",
        "如果同一个网关同时提供 Chat Completions 与 Responses 两种接口，分别建两个提供商，每个各用一种协议。"
      ],
      "commands": [
        "# cordis.patch.yml 中自定义提供商的常见结构示例（路径：$DSH_HOME/profiles/web/cordis.patch.yml）",
        "- id: llm-pi-ai",
        "  config:",
        "    providers:",
        "      my-gateway:",
        "        apiKeyEnv: GATEWAY_API_KEY",
        "        api: openai-completions",
        "        baseURL: https://gateway.example/v1",
        "        models:",
        "          - id: legacy-chat"
      ],
      "boundaries": [
        "Provider ID 一旦创建不可直接改名（被会话日志和凭据引用绑定），改名需求通过新建+删除实现。",
        "Gemini API 的 baseURL 要带上版本段（例如 https://gateway.example/v1beta）。",
        "cordis.patch.yml 覆盖的是整个条目配置，手动编辑已有条目时保留原有的其他 providers 字段。"
      ],
      "factRefs": [
        "F8",
        "F9",
        "F10",
        "F15"
      ]
    },
    {
      "id": "discover-models-endpoints",
      "heading": "「获取可用模型」探测的接口与鉴权方式",
      "conclusionZh": "探测请求按所选协议拼装不同的路径与请求头，格式不匹配时直接手填模型 ID 即可。",
      "appliesLine": "适用：Web UI 与桌面客户端 cross · 版本 0.3.0-rc.5",
      "steps": [
        "展开提供商的「模型」一节，点「获取可用模型」。",
        "客户端使用当前表单的 API 地址、协议和密钥（已保存的提供商用已存储密钥）发起列表请求。",
        "在弹出的可搜索选择框里勾选要添加的模型并点「更新列表」；探测到的结果在点保存前不会写入磁盘。",
        "若提示没有 data 数组或 models 对象，说明端点返回格式不在探测支持范围内，直接在模型列表里手输模型 ID。"
      ],
      "commands": [
        "# 各协议探测端点对照（供手工 curl 排查时参考）",
        "# OpenAI Chat Completions / OpenAI Responses: GET {baseURL}/models  Header: Authorization: Bearer <key>",
        "# Anthropic Messages:                          GET /v1/models        Header: x-api-key: <key>",
        "# Gemini API:                                  GET {baseURL}/models  Header: x-goog-api-key: <key>"
      ],
      "boundaries": [
        "探测返回 401 时先查密钥或鉴权头是否匹配该协议，不要反复重试。",
        "内置列表由安装目录回答；探测网关真实模型请用自定义提供商。"
      ],
      "factRefs": [
        "F11",
        "F12"
      ]
    },
    {
      "id": "cordis-patch-file",
      "heading": "直接修改 cordis.patch.yml、推理等级与图片输入",
      "conclusionZh": "表单里放不下的兼容开关与推理档位写在 profile 的 cordis.patch.yml 里，下一次请求重读。",
      "appliesLine": "适用：Web UI 与桌面客户端 cross · 版本 0.3.0-rc.5",
      "steps": [
        "打开配置文件：设置页顶部点「打开配置文件」（要求浏览器与服务器在同一台机器），或用编辑器打开 $DSH_HOME/profiles/web/cordis.patch.yml。",
        "使用自定义 profile 启动时把路径里的 web 换成实际 profile 名称；不确定组合后配置可先用 dsh --dump-config 只读查看。",
        "图片输入在模型的「模型选项 → 输入类型」里勾选「图片」（对应 YAML 的 input: [text, image]，DeepSeek 直连字段名为 inputModalities）；DeepSeek 编辑器中新增模型默认同时勾选文本和图片。",
        "推理等级在「模型选项 → 推理等级」里按档位映射 API 参数值；off 行参数值可留空，端点需要特定值（如 none）时才填；模型至少保留一个非 off 档位。"
      ],
      "boundaries": [
        "input 是对端点能力的声明，端点不支持图片时写了也会被拒。",
        "改后下一次请求生效；含被拒图片的旧会话需开新会话验证。"
      ],
      "factRefs": [
        "F13",
        "F15",
        "F18",
        "F25"
      ]
    },
    {
      "id": "provider-troubleshooting",
      "heading": "常见模型配置报错对照",
      "conclusionZh": "401、max_tokens 字段名、developer 角色与推理关闭参数是网关接入最常见的四个坑。",
      "appliesLine": "适用：Web UI 与桌面客户端 cross · 版本 0.3.0-rc.5",
      "steps": [
        "遇到 MISSING_CREDENTIAL：去模型页保存密钥，或确认所引用的环境变量在当前服务进程里真实存在。",
        "密钥和地址都正确但每个请求都被网关拒绝：在 openai-completions 路由设 compat.maxTokensField: max_tokens（有些服务端只认 max_tokens）。",
        "带推理的模型在 Responses 路由报角色错误：设 compat.supportsDeveloperRole: false（这类网关不收 developer 角色系统提示）。",
        "报 UNSUPPORTED_REASONING_EFFORT 或 off 参数被拒：在该模型的 reasoningEfforts 中删掉它不支持的 off 行并重新选择推理等级。"
      ],
      "boundaries": [
        "compat 下的每个开关必须给明确值（true/false 或字段名），冒号后留空会被直接拒绝。",
        "不同协议支持的 compat 开关不同，把别的协议开关抄过来也会报未知字段错误。"
      ],
      "factRefs": [
        "F14",
        "F16",
        "F17"
      ]
    },
    {
      "id": "auxiliary-models",
      "heading": "辅助模型：共享默认、分任务覆盖与会话日志上传",
      "conclusionZh": "标题、翻译、时间线报告默认走共享辅助模型，自动审查默认用主模型；每项任务可在插件设置里单独指定模型与推理等级。",
      "appliesLine": "适用：Web UI 与桌面客户端 cross · 版本 0.4.1-alpha.1",
      "steps": [
        "打开 设置 → 模型 → 辅助模型，选择共享的默认模型与推理等级；默认 automatic 按 candidates 顺序查找，示例顺序是账号提供的 deepseek-flash 再是 API 密钥提供的 deepseek-flash。",
        "在配置档的 cordis.patch.yml 里修改 auxiliary-model 行的 config.model、config.reasoningEffort 与 config.candidates；基础组合包为 session-title、timeline-report、translation、auto-review 各保留一条 auxiliary-model-<任务名> 偏好行。",
        "单任务覆盖：打开 插件 → 选择已启用插件 → 设置 页签；或在对应 auxiliary-model-<任务名> 行写 config.model（primary 跟随主模型，auxiliary 跟随共享辅助模型，固定模型则写提供方和模型）。会话标题的两种策略共用 auxiliary-model-session-title。",
        "推理等级：任务行显式 reasoningEffort 对任何模型来源生效；未指定时标题和翻译取模型支持的最低等级，时间线报告和自动审查仅在跟随辅助模型时继承共享等级。",
        "会话日志上传：设置 → 通用设置 → 数据管理 → 在使用官方模型 API 时上传 Session Log 默认开启；如需阻止额外上传可关闭，关闭后各任务仍向所选提供商发送自身输入。"
      ],
      "boundaries": [
        "任务配置之间不能互相引用；任务插件停用后其偏好行仍保留。",
        "所选模型不支持指定或继承的推理等级时，请求会在发送前失败或记录警告后使用适配器默认值。",
        "辅助模型可能把标题、时间线报告与翻译内容发送到其他提供方并计费；必应与谷歌使用各自的翻译服务。"
      ],
      "factRefs": [
        "F19",
        "F20",
        "F21",
        "F22",
        "F23",
        "F24"
      ]
    }
  ],
  "screens": [
    {
      "id": "s01-protocol-t2",
      "act": "起",
      "template": "T2",
      "title": "按网关协议与现象选兼容开关",
      "summary": "选择你使用的 API 协议和遇到的网关报错现象，查看对应的配置写法。",
      "bullets": [
        "协议决定可用 compat 字段",
        "改动下一次请求即生效"
      ],
      "factRefs": [
        "F8",
        "F14",
        "F17"
      ],
      "docAnchor": "provider-troubleshooting",
      "body": {
        "controls": [
          {
            "id": "api",
            "label": "网关 API 协议",
            "options": [
              "openai-completions",
              "openai-responses",
              "anthropic-messages",
              "google-generative-ai"
            ]
          },
          {
            "id": "sym",
            "label": "当前遇到的现象",
            "parentControlId": "api",
            "options": [
              "max-tokens",
              "role-dev",
              "auth-401",
              "ok"
            ],
            "optionsByParent": {
              "openai-completions": [
                "max-tokens",
                "role-dev",
                "auth-401",
                "ok"
              ],
              "openai-responses": [
                "role-dev",
                "max-tokens",
                "auth-401",
                "ok"
              ],
              "anthropic-messages": [
                "auth-401",
                "ok"
              ],
              "google-generative-ai": [
                "auth-401",
                "ok"
              ]
            }
          }
        ],
        "optionLabels": {
          "openai-completions": "OpenAI Chat Completions (openai-completions)",
          "openai-responses": "OpenAI Responses (openai-responses)",
          "anthropic-messages": "Anthropic Messages (anthropic-messages)",
          "google-generative-ai": "Gemini API (google-generative-ai)",
          "max-tokens": "网关提示输出上限字段名不对",
          "role-dev": "推理模型报 developer 角色不被接受",
          "auth-401": "获取可用模型或请求返回 401",
          "ok": "只想确认基础 URL 写法"
        },
        "rules": [
          {
            "id": "r-oc-mt",
            "when": {
              "api": "openai-completions",
              "sym": "max-tokens"
            },
            "available": true,
            "resultZh": "openai-completions 默认用 max_completion_tokens 作为输出上限字段，部分兼容网关只认 max_tokens。",
            "actionZh": "在 cordis.patch.yml 该 provider 下加 compat: { maxTokensField: max_tokens }。",
            "factRef": "F14"
          },
          {
            "id": "r-oc-role",
            "when": {
              "api": "openai-completions",
              "sym": "role-dev"
            },
            "available": true,
            "resultZh": "非 api.openai.com 的 openai-completions 默认发送 system 角色；若网关反过来要求 developer 角色可显式开启。",
            "actionZh": "在该路由 compat 下设置 supportsDeveloperRole: true。",
            "factRef": "F14"
          },
          {
            "id": "r-or-role",
            "when": {
              "api": "openai-responses",
              "sym": "role-dev"
            },
            "available": true,
            "resultZh": "Responses 协议下声明推理能力的模型会把系统提示以 developer 角色发出，许多网关会拒绝。",
            "actionZh": "在该路由 compat 下设置 supportsDeveloperRole: false。",
            "factRef": "F14"
          },
          {
            "id": "r-or-mt",
            "when": {
              "api": "openai-responses",
              "sym": "max-tokens"
            },
            "available": true,
            "resultZh": "字段名修正开关主要作用于 openai-completions 路由，Responses 协议请优先核对接口版本与网关文档。",
            "actionZh": "确认网关确实实现了 /responses 端点；若网关只兼容 Chat Completions，改用 openai-completions 建提供商。",
            "factRef": "F9"
          },
          {
            "id": "r-auth-openai",
            "when": {
              "api": "openai-completions",
              "sym": "auth-401"
            },
            "available": false,
            "resultZh": "OpenAI 两种协议探测模型使用 Bearer 头请求 GET {baseURL}/models，返回 401 通常是密钥错误或缺失。",
            "actionZh": "核对密钥是否粘贴完整，或检查环境变量后备是否为空。",
            "factRef": "F11"
          },
          {
            "id": "r-auth-or",
            "when": {
              "api": "openai-responses",
              "sym": "auth-401"
            },
            "available": false,
            "resultZh": "OpenAI Responses 探测同样走 Bearer 鉴权的 GET {baseURL}/models，401 优先查密钥。",
            "actionZh": "检查密钥有效性；网关不提供 /models 列表时直接手动输入模型 ID。",
            "factRef": "F11"
          },
          {
            "id": "r-auth-am",
            "when": {
              "api": "anthropic-messages",
              "sym": "auth-401"
            },
            "available": false,
            "resultZh": "Anthropic Messages 探测使用 x-api-key 请求头请求 GET /v1/models，不是 Authorization Bearer。",
            "actionZh": "确认网关兼容 Anthropic x-api-key 鉴权方式，或手动添加模型 ID 后测试对话。",
            "factRef": "F11"
          },
          {
            "id": "r-auth-gg",
            "when": {
              "api": "google-generative-ai",
              "sym": "auth-401"
            },
            "available": false,
            "resultZh": "Gemini API 探测使用 x-goog-api-key 请求头请求 {baseURL}/models。",
            "actionZh": "确认 baseURL 包含正确的 API 版本段（如 /v1beta）且密钥有效。",
            "factRef": "F11"
          },
          {
            "id": "r-base-gg",
            "when": {
              "api": "google-generative-ai",
              "sym": "ok"
            },
            "available": true,
            "resultZh": "Gemini API 的基础 URL 需包含 API 版本段，cordis.patch.yml 中协议名为 google-generative-ai。",
            "actionZh": "示例 baseURL：https://gateway.example/v1beta。",
            "factRef": "F8"
          },
          {
            "id": "r-base-am",
            "when": {
              "api": "anthropic-messages",
              "sym": "ok"
            },
            "available": true,
            "resultZh": "Anthropic Messages 协议存为 anthropic-messages，模型探测走 /v1/models 与 x-api-key。",
            "actionZh": "基础 URL 填网关根地址（由适配器拼 /v1 路径），按网关文档核对。",
            "factRef": "F8"
          },
          {
            "id": "r-base-ok1",
            "when": {
              "api": "openai-completions",
              "sym": "ok"
            },
            "available": true,
            "resultZh": "OpenAI Chat Completions 协议在配置文件中存为 openai-completions。",
            "actionZh": "基础 URL 通常填到 /v1 一层，如 https://gateway.example/v1。",
            "factRef": "F8"
          },
          {
            "id": "r-base-ok2",
            "when": {
              "api": "openai-responses",
              "sym": "ok"
            },
            "available": true,
            "resultZh": "OpenAI Responses 协议存为 openai-responses。",
            "actionZh": "Provider ID 小写且创建后不可改名，保存前确认拼写。",
            "factRef": "F10"
          }
        ]
      }
    },
    {
      "id": "s02-config-location-t3",
      "act": "承",
      "template": "T3",
      "title": "密钥、引用与界面设置分别存在哪里",
      "summary": "把配置相关条目归入正确的存储位置，避免手动把密钥写进会同步的配置文件。",
      "bullets": [
        "密钥本体进凭据文件",
        "settings 只存引用"
      ],
      "factRefs": [
        "F2",
        "F13",
        "F15"
      ],
      "docAnchor": "cordis-patch-file",
      "body": {
        "groups": [
          {
            "id": "cred",
            "label": ".credentials.yaml（凭据文件）"
          },
          {
            "id": "patch",
            "label": "cordis.patch.yml（profile 配置）"
          },
          {
            "id": "ui",
            "label": "界面只读或派生信息"
          }
        ],
        "items": [
          {
            "id": "i1",
            "label": "API 密钥明文本体",
            "groupId": "cred"
          },
          {
            "id": "i2",
            "label": "baseURL 与 api 协议名",
            "groupId": "patch"
          },
          {
            "id": "i3",
            "label": "页面上的密钥脱敏预览（前 5 后 4）",
            "groupId": "ui"
          },
          {
            "id": "i4",
            "label": "models 列表的 input 图片模态声明",
            "groupId": "patch"
          },
          {
            "id": "i5",
            "label": "settings 里保存的凭据引用（非密钥本身）",
            "groupId": "patch"
          },
          {
            "id": "i6",
            "label": "compat 下的 maxTokensField 开关",
            "groupId": "patch"
          },
          {
            "id": "i7",
            "label": "密钥草稿输入框眼睛按钮切换的明文",
            "groupId": "ui"
          },
          {
            "id": "i8",
            "label": "provider ID 与 baseURL、models 条目",
            "groupId": "patch"
          }
        ]
      }
    },
    {
      "id": "s03-id-and-models-q1",
      "act": "承",
      "template": "Q1",
      "title": "Provider ID 与模型列表的两条硬规则",
      "summary": "核对 Provider ID 能否改名，以及模型列表什么时候跟随官方发布。",
      "bullets": [
        "ID 永久绑定会话与凭据",
        "手动改列表即脱离跟随"
      ],
      "factRefs": [
        "F4",
        "F5",
        "F10"
      ],
      "docAnchor": "custom-api-protocols",
      "body": {
        "questions": [
          {
            "id": "p-q1",
            "prompt": "想把已建好的自定义提供商 Provider ID 从 gw-a 改成 gw-b，正确做法是什么？",
            "options": [
              "直接在设置里把 ID 文本改掉保存",
              "新增一个 Provider ID 为 gw-b 的提供商，迁移模型后删除旧的 gw-a",
              "在 cordis.patch.yml 里只改 key 名称不动引用"
            ],
            "correctIndex": 1,
            "explanation": "官方明确 Provider ID 永久，被会话、默认值和凭据引用使用，改名只能新建并删旧。",
            "factId": "F10"
          },
          {
            "id": "p-q2",
            "prompt": "保存 DeepSeek 密钥后，为什么模型选择器里出现了官方新模型而卡片「模型」里没列出来？",
            "options": [
              "卡片显示的是内置模型列表，新模型只进模型选择器",
              "保存没有生效，必须重启电脑",
              "密钥格式错误导致只加载了一半模型"
            ],
            "correctIndex": 0,
            "explanation": "官方文档说明默认跟随发布列表时卡片显示内置模型，新发布模型出现在模型选择器中。",
            "factId": "F4"
          }
        ]
      }
    },
    {
      "id": "s04-model-trouble-t4",
      "act": "转",
      "template": "T4",
      "title": "模型配置故障侦探",
      "summary": "根据报错原文与现象，选出最贴近根因的第一步处理。",
      "bullets": [
        "区分缺凭据与缺模型",
        "探测失败可手填"
      ],
      "factRefs": [
        "F11",
        "F12",
        "F14",
        "F16"
      ],
      "docAnchor": "provider-troubleshooting",
      "body": {
        "scenarios": [
          {
            "id": "psc1",
            "title": "报错 MISSING_CREDENTIAL",
            "symptom": "请求一发出就失败，提示 MISSING_CREDENTIAL，环境里明明设过变量名。",
            "factRef": "F16",
            "options": [
              {
                "label": "确认变量名与 provider 配置引用一致，并确认服务进程能读到该变量",
                "correct": true,
                "explain": "页面提示只看变量是否存在，服务进程环境未必包含你在另一个终端临时 export 的变量。"
              },
              {
                "label": "重装整个桌面客户端",
                "correct": false,
                "explain": "缺凭据与安装包完整性无关，重装解决不了环境变量传递问题。"
              }
            ]
          },
          {
            "id": "psc2",
            "title": "获取可用模型提示「既没有 data 数组也没有 models 对象」",
            "symptom": "密钥和地址填了，点探测后弹格式提示。",
            "factRef": "F12",
            "options": [
              {
                "label": "直接手动输入模型 ID 保存，格式和探测勾选等价",
                "correct": true,
                "explain": "官方明确手动录入模型与探测添加效果相同。"
              },
              {
                "label": "把 API 协议改成 Gemini 再试",
                "correct": false,
                "explain": "协议选错会让请求路径与鉴权头全部不匹配，问题更严重。"
              }
            ]
          },
          {
            "id": "psc3",
            "title": "默认模型提供商被删后输入框被锁住",
            "symptom": "输入框上方只显示「选择模型」，无法打字发送。",
            "factRef": "F18",
            "options": [
              {
                "label": "在模型选择器里重新选一个已配置的模型",
                "correct": true,
                "explain": "默认值指向已删除提供商时客户端会阻止输入直到重选。"
              },
              {
                "label": "删除 .credentials.yaml 文件",
                "correct": false,
                "explain": "问题出在默认模型指向失效，与凭据文件无关。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "s05-discover-flow-q1",
      "act": "合",
      "template": "Q1",
      "title": "自测密钥存储与探测请求头",
      "summary": "两道题核对密钥存储位置与各协议探测鉴权方式。",
      "bullets": [
        "只写存储不进 settings 明文",
        "三种鉴权头各不同"
      ],
      "factRefs": [
        "F2",
        "F11"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "p-q3",
            "prompt": "保存后的 API 密钥明文存储在哪个位置？",
            "options": [
              "$DSH_HOME/.credentials.yaml，settings 里只留引用",
              "浏览器 localStorage 明文",
              "显示名称字段旁边"
            ],
            "correctIndex": 0,
            "explanation": "密钥写入凭据文件，页面只拿脱敏描述符。",
            "factId": "F2"
          },
          {
            "id": "p-q4",
            "prompt": "自定义提供商使用 Anthropic Messages 协议时，点「获取可用模型」会用什么鉴权头？",
            "options": [
              "Authorization: Bearer",
              "x-api-key 请求 GET /v1/models",
              "x-goog-api-key"
            ],
            "correctIndex": 1,
            "explanation": "Anthropic Messages 探测固定用 x-api-key 请求 /v1/models。",
            "factId": "F11"
          }
        ]
      }
    },
    {
      "id": "s06-profile-cmd-q1",
      "act": "合",
      "template": "Q1",
      "title": "核对 profile 路径与生效时机",
      "summary": "确认你找得到 cordis.patch.yml 并知道什么时候生效。",
      "bullets": [
        "dsh web 对应 web profile",
        "下次请求即生效"
      ],
      "factRefs": [
        "F1",
        "F13"
      ],
      "docAnchor": "cordis-patch-file",
      "body": {
        "questions": [
          {
            "id": "p-q5",
            "prompt": "用普通方式执行 dsh web 启动后，对应的提供商 profile 配置文件完整路径是什么？",
            "options": [
              "~/.dsh/cordis.patch.yml",
              "$DSH_HOME/profiles/web/cordis.patch.yml",
              "安装目录里的 package.json"
            ],
            "correctIndex": 1,
            "explanation": "dsh web 等价于 --profile web，profile 文件在 profiles/web/ 下。",
            "factId": "F13"
          },
          {
            "id": "p-q6",
            "prompt": "在设置页改完第三方模型的 baseURL 并保存后，需要做什么才会生效？",
            "options": [
              "重启整台电脑",
              "卸载并重装客户端",
              "直接发起下一次请求即可，无需重启"
            ],
            "correctIndex": 2,
            "explanation": "适配器在每次请求前重新读取配置，模型变更下一次请求生效。",
            "factId": "F1"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "MISSING_CREDENTIAL",
      "cause": "提供商没有已保存的密钥覆盖，或引用的环境变量在服务进程环境里不存在。",
      "firstStep": "在设置 → 模型里直接保存密钥，或确认环境变量对启动 DSH 的进程可见。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F16",
        "F7"
      ]
    },
    {
      "symptom": "UNKNOWN_MODEL",
      "cause": "当前选择的模型 ID 没有配置在该提供商的 models 列表中。",
      "firstStep": "在提供商模型列表中添加该模型 ID，或在模型选择器切换到已配置的模型。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F16"
      ]
    },
    {
      "symptom": "密钥与地址正确，网关却拒绝每个请求",
      "cause": "兼容网关对 OpenAI 请求字段或消息角色有特殊限制（max_completion_tokens 或 developer 角色）。",
      "firstStep": "在 cordis.patch.yml 的对应路由下加 compat.maxTokensField: max_tokens 或 compat.supportsDeveloperRole: false。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F14"
      ]
    },
    {
      "symptom": "获取可用模型返回 401 或格式解析失败",
      "cause": "401 是鉴权问题；格式失败是端点未返回 data 数组或 models 对象。",
      "firstStep": "401 核对密钥与协议请求头；格式失败直接手动添加模型 ID。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F11",
        "F12"
      ]
    }
  ],
  "quiz": [
    {
      "question": "保存 API 密钥后为什么界面上只能看到脱敏预览？",
      "answer": "密钥按只写设计存储在 $DSH_HOME/.credentials.yaml，settings 只保存凭据引用，服务端只给页面返回脱敏描述符，明文不会回传前端。",
      "factRefs": [
        "F2",
        "F3"
      ]
    },
    {
      "question": "自定义模型 API 的四种协议在 cordis.patch.yml 里分别叫什么名字？",
      "answer": "openai-completions、openai-responses、anthropic-messages、google-generative-ai。一个提供商只用一种协议，网关支持多种时需分开建提供商。",
      "factRefs": [
        "F8",
        "F9"
      ]
    },
    {
      "question": "「获取可用模型」探测失败时还能添加模型吗？",
      "answer": "能。探测只是便利手段，端点返回 401、空列表或非标准 JSON 时，直接在模型列表手动输入模型 ID 即可，效果与探测勾选一致。",
      "factRefs": [
        "F11",
        "F12"
      ]
    },
    {
      "question": "手动编辑 cordis.patch.yml 时最容易踩的覆盖坑是什么？",
      "answer": "Cordis 配置覆盖会替换完整条目配置而不是深合并单个字段；编辑已有 providers 条目时必须保留原有的其他 provider 和字段，compat 开关也不能留空值。",
      "factRefs": [
        "F15",
        "F17"
      ]
    }
  ],
  "faq": [
    {
      "question": "桌面端里也能按这个方法配置模型吗？",
      "answer": "模型提供商、密钥与 profile 配置逻辑是共用的；桌面端通过应用菜单「设置...」（快捷键 Ctrl+逗号）打开设置面板，文件层同样落在共享的 ~/.dsh 目录下。",
      "factRefs": [
        "F1",
        "F13"
      ]
    },
    {
      "question": "把模型页某个提供商里的模型顺序拖乱了怎么取消？",
      "answer": "拖动模型行（需先收起展开的行）后点「取消」会放弃本次顺序修改；已保存的顺序会成为模型选择器的排列顺序。",
      "factRefs": [
        "F18"
      ]
    },
    {
      "question": "Provider ID 为什么不能用中文或随时改？",
      "answer": "官方要求小写 Provider ID，并把它写进请求、已保存会话、模型默认值与凭据引用里，因此设为永久标识；显示名称可以随时改。",
      "factRefs": [
        "F10"
      ]
    },
    {
      "question": "第三方提供商密钥留空保存为什么有时能用？",
      "answer": "密钥留空时客户端会读取该提供商列出的环境变量做后备认证；如果对应环境变量在服务运行环境里真实存在就能通过认证。",
      "factRefs": [
        "F7"
      ]
    },
    {
      "question": "开启辅助模型后，对话内容会发给其他提供商吗？",
      "answer": "会话标题、时间线报告和使用所选模型的翻译默认走共享辅助模型，内容可能发送到其他提供方并在那里计费，时间线报告还会发送对话历史；自动审查默认使用主模型。可在 设置 → 通用设置 → 数据管理 关闭「在使用官方模型 API 时上传 Session Log」，但关闭后各任务仍会向所选提供商发送自身输入。",
      "factRefs": [
        "F23",
        "F24"
      ]
    }
  ]
};
