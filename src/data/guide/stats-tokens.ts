/**
 * {{stat:...}} 动态统计令牌渲染（16 号方案第 5.5 节）。
 * 服务端渲染调用；禁止把数值抄成静态字符串写进正文。
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { getSiteStats } from "../../utils/site-stats";
import { CURATED } from "../curation";
import { SCENES } from "../scenes";
import { LATEST_DSH_VERSION } from "../dsh-version";
import { OFFICIAL_DESKTOP } from "../official-desktop";
import l0Summary from "../l0-summary.json";

export const STAT_TOKEN_NAMES = [
	"pluginTotal",
	"curatedCount",
	"sceneCount",
	"l0Pass",
	"l0Warn",
	"l0Risk",
	"l0Unchecked",
	"latestDshVersion",
	"desktopInstallerVersion",
	"statsAsOf",
] as const;

export type StatTokenName = (typeof STAT_TOKEN_NAMES)[number];
export type StatTokenValues = Record<StatTokenName, string | number>;

const TOKEN_RE = /\{\{stat:([a-zA-Z0-9]+)\}\}/g;

export function findStatTokens(text: string): string[] {
	const out: string[] = [];
	let m: RegExpExecArray | null;
	TOKEN_RE.lastIndex = 0;
	while ((m = TOKEN_RE.exec(text))) out.push(m[1]);
	return out;
}

/** 纯函数：替换已知令牌；遇到未知令牌直接抛错（防止上线后原样显示 {{stat:xxx}}） */
export function renderStatTokens(text: string, values: StatTokenValues): string {
	return text.replace(TOKEN_RE, (_full, name: string) => {
		if (!Object.prototype.hasOwnProperty.call(values, name)) {
			throw new Error("未知统计令牌：" + name);
		}
		return String(values[name as StatTokenName]);
	});
}

export function findUnresolvedTokens(text: string): string[] {
	const m = text.match(/\{\{\s*stat:[^}]*\}\}/g);
	return m ?? [];
}

function queryLatestDshVersionFromDb(): string | null {
	try {
		const dbPath = process.env.EMDASH_DB_PATH || path.join(process.cwd(), "data.db");
		if (!fs.existsSync(dbPath)) return null;
		const db = new DatabaseSync(dbPath, { readOnly: true });
		try {
			const row = db.prepare("SELECT version FROM dsh_releases ORDER BY published_at DESC LIMIT 1").get() as { version?: string } | undefined;
			return row?.version ? String(row.version).replace(/^dsh-v/, "").replace(/^v/, "") : null;
		} finally {
			db.close();
		}
	} catch {
		return null;
	}
}

export function getStatTokenValues(): StatTokenValues {
	const site = getSiteStats();
	const l0 = (l0Summary as any).finalCounts || {};
	const sceneCount = SCENES.filter((s) => s.slug !== "entry").length;
	return {
		pluginTotal: site.plugins,
		curatedCount: CURATED.filter((c) => c.status === "curated").length,
		sceneCount,
		l0Pass: Number(l0.pass ?? 0),
		l0Warn: Number(l0.warn ?? 0),
		l0Risk: Number(l0.risk ?? 0),
		l0Unchecked: Number(l0.unchecked ?? 0),
		latestDshVersion: queryLatestDshVersionFromDb() || LATEST_DSH_VERSION,
		desktopInstallerVersion: OFFICIAL_DESKTOP.installerVersion,
		statsAsOf: OFFICIAL_DESKTOP.verifiedAt,
	};
}
