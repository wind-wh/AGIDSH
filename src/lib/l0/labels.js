/** L0 结论与原因标签（zh / en）。未知 code 时回退到数据里的中文 label。 */
export const L0_VERDICT = {
  pass: { zh: "通过", en: "Passed", icon: "✓", descZh: "扫描范围内未见注意/风险项", descEn: "No caution/risk items found in scanned scope" },
  warn: { zh: "注意", en: "Caution", icon: "!", descZh: "有需要留意的项（动态执行、敏感路径、安装脚本、缺许可证等）", descEn: "Needs attention (dynamic execution, sensitive paths, install scripts, missing license, etc.)" },
  risk: { zh: "风险", en: "Risk", icon: "✕", descZh: "命中高危规则或复核升级，建议先看清证据再决定", descEn: "High-risk pattern or escalated on review — read the evidence first" },
  unchecked: { zh: "未检", en: "Unchecked", icon: "?", descZh: "仓库不可达/无文件，尚未取得可扫描内容", descEn: "Repository unreachable or no scannable files" },
};

export const L0_COVERAGE = {
  full: { zh: "全量扫描", en: "Full scan" },
  sampled: { zh: "抽样扫描", en: "Sampled" },
  none: { zh: "未扫描", en: "Not scanned" },
};

export const L0_REASON_LABELS = {
  malware_string: ["恶意/挖矿/反弹Shell特征", "Malware / miner / reverse shell"],
  private_key_literal: ["硬编码私钥", "Hardcoded private key"],
  remote_pipe_install: ["安装脚本远程管道执行", "Remote pipe-to-shell in install script"],
  remote_pipe_shell: ["脚本远程管道执行", "Remote pipe-to-shell in script"],
  eval_decoded_payload: ["eval 执行 Base64 内容", "eval() on Base64 payload"],
  obfuscated_remote_exec: ["混淆 + 动态执行/远程加载", "Obfuscation + dynamic exec"],
  credential_exfil_combo: ["敏感路径 + 网络 + 编码组合", "Sensitive path + network + encoding combo"],
  credential_literal: ["疑似硬编码凭据", "Hardcoded credential"],
  sensitive_path: ["访问敏感路径", "Sensitive path access"],
  dynamic_exec: ["动态执行（eval / Function / vm）", "Dynamic execution (eval / Function / vm)"],
  obfuscation: ["代码混淆特征", "Code obfuscation"],
  install_script: ["安装生命周期脚本", "Install lifecycle script"],
  system_mod: ["修改系统配置", "System config modification"],
  archived: ["仓库已归档", "Repository archived"],
  noLicense: ["无许可证", "No license"],
  noManifest: ["缺少包清单/技能清单", "Missing manifest"],
  noPackageOrSkill: ["无 package.json / SKILL.md", "No package.json / SKILL.md"],
  binary: ["含二进制可执行文件", "Bundled binary executable"],
  keyFiles: ["仓库含私钥/敏感文件", "Sensitive key files in repo"],
  newOwner: ["作者账号较新（<30 天）", "New author account (<30 days)"],
};

export function l0VerdictLabel(verdict, zh = true) {
  const v = L0_VERDICT[verdict] || L0_VERDICT.unchecked;
  return zh ? v.zh : v.en;
}

export function l0ReasonLabel(code, fallback, zh = true) {
  const hit = L0_REASON_LABELS[code];
  if (hit) return zh ? hit[0] : hit[1];
  return fallback || code || "";
}

export function l0CoverageLabel(coverage, zh = true) {
  const c = L0_COVERAGE[coverage] || L0_COVERAGE.none;
  return zh ? c.zh : c.en;
}
