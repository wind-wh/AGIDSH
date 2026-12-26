/**
 * L0+ 动态观测（路线 A）标签与文案。zh / en 双语键保留（站点线上中文单语）。
 * 只描述「隔离沙箱里装得上吗、挂得上吗」的动态事实，不使用评分/安全担保措辞。
 */
export const L0PLUS_VERDICT = {
  ok: {
    zh: "装得上 · 起得来",
    en: "Installs & mounts",
    icon: "✓",
    descZh: "隔离环境 npm 安装成功，DSH 挂载探测或入口探测通过",
    descEn: "npm install succeeded in an isolated sandbox; DSH mount probe or CLI entry probe passed",
  },
  partial: {
    zh: "装得上 · 起不来",
    en: "Installs, probe failed",
    icon: "!",
    descZh: "npm 安装成功，但 DSH 挂载 / 入口探测未通过（版本兼容、无入口或探测失败）",
    descEn: "npm install succeeded, but the DSH mount probe or CLI entry probe did not pass",
  },
  blocked: {
    zh: "装不上",
    en: "Install failed",
    icon: "✕",
    descZh: "隔离环境安装失败（registry 无此包、peer 依赖冲突、安装脚本或超时）",
    descEn: "Install failed in the isolated sandbox (not found, peer conflict, script error or timeout)",
  },
  unchecked: {
    zh: "未观测",
    en: "Not probed",
    icon: "?",
    descZh: "尚未执行动态观测（无 npm 分发包 / 未排队 / 沙箱环境异常）",
    descEn: "Dynamic probe not run yet (no npm package / not queued / sandbox error)",
  },
};

export const L0PLUS_ERROR_LABELS = {
  no_npm: ["非 npm 分发包，路线 A 暂不观测", "No npm package; not covered by route A yet"],
  not_found: ["registry 无此包或版本", "Package/version not found on registry"],
  peer_conflict: ["peer 依赖冲突（严格安装 ERESOLVE）", "Peer dependency conflict (ERESOLVE)"],
  install_failed: ["安装在隔离环境失败", "Install failed in the sandbox"],
  install_timeout: ["安装超时", "Install timed out"],
  payload_missing: ["安装返回成功但未找到包目录", "Install returned OK but package dir is missing"],
  sandbox_error: ["沙箱执行异常", "Sandbox execution error"],
  sandbox_timeout: ["沙箱执行超时", "Sandbox execution timed out"],
  bad_target: ["观测目标配置无效", "Invalid target configuration"],
  prep_failed: ["观测工作目录准备失败", "Failed to prepare sandbox workdir"],
};

export function l0plusVerdictLabel(verdict, zh = true) {
  const v = L0PLUS_VERDICT[verdict] || L0PLUS_VERDICT.unchecked;
  return zh ? v.zh : v.en;
}

export function l0plusErrorLabel(code, fallback, zh = true) {
  const hit = L0PLUS_ERROR_LABELS[code];
  if (hit) return zh ? hit[0] : hit[1];
  return fallback || code || "";
}