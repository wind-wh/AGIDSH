/**
 * 小深蓝对话的服务端存储：匿名会话、消息、点赞/点踩记录（SQLite，与站点共用 data.db）。
 * 表在首次使用时惰性创建；不记录在浏览器之外可关联到个人的信息，仅保存匿名 client id。
 */
import { DatabaseSync } from "node:sqlite";
import { findDbPath } from "./engine";

type Msg = { id: number; role: "user" | "assistant"; content: string; results: any[]; meta: any; created_at: number };

const G = globalThis as any;

function getDb(): DatabaseSync {
	if (G.__agidshXslDb) return G.__agidshXslDb;
	const db = new DatabaseSync(findDbPath());
	try {
		db.exec("PRAGMA busy_timeout = 4000;");
	} catch {}
	db.exec(`
		CREATE TABLE IF NOT EXISTS xsl_sessions (
			id TEXT PRIMARY KEY,
			client TEXT NOT NULL,
			title TEXT NOT NULL DEFAULT '',
			created_at INTEGER NOT NULL,
			updated_at INTEGER NOT NULL
		);
		CREATE INDEX IF NOT EXISTS idx_xsl_sessions_client ON xsl_sessions(client, updated_at DESC);
		CREATE TABLE IF NOT EXISTS xsl_messages (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			session_id TEXT NOT NULL,
			role TEXT NOT NULL,
			content TEXT NOT NULL DEFAULT '',
			results TEXT NOT NULL DEFAULT '[]',
			meta TEXT NOT NULL DEFAULT '{}',
			created_at INTEGER NOT NULL
		);
		CREATE INDEX IF NOT EXISTS idx_xsl_messages_session ON xsl_messages(session_id, id);
		CREATE TABLE IF NOT EXISTS xsl_feedback (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			message_id INTEGER NOT NULL,
			session_id TEXT NOT NULL DEFAULT '',
			client TEXT NOT NULL DEFAULT '',
			rating INTEGER NOT NULL,
			created_at INTEGER NOT NULL,
			UNIQUE(message_id, client)
		);
		CREATE INDEX IF NOT EXISTS idx_xsl_feedback_msg ON xsl_feedback(message_id);
	`);
	G.__agidshXslDb = db;
	return db;
}

export function ensureSession(id: string, client: string, title: string): void {
	const db = getDb();
	const now = Date.now();
	db.prepare(
		`INSERT INTO xsl_sessions (id, client, title, created_at, updated_at) VALUES (?, ?, ?, ?, ?)
		 ON CONFLICT(id) DO UPDATE SET updated_at = excluded.updated_at,
		   title = CASE WHEN xsl_sessions.title = '' THEN excluded.title ELSE xsl_sessions.title END`,
	).run(id, client, title.slice(0, 80), now, now);
}

export function touchSession(id: string): void {
	try {
		getDb().prepare("UPDATE xsl_sessions SET updated_at = ? WHERE id = ?").run(Date.now(), id);
	} catch {}
}

export function addMessage(sessionId: string, role: "user" | "assistant", content: string, results: any[] = [], meta: any = {}): number {
	const info = getDb()
		.prepare("INSERT INTO xsl_messages (session_id, role, content, results, meta, created_at) VALUES (?, ?, ?, ?, ?, ?)")
		.run(sessionId, role, String(content || ""), JSON.stringify(results || []), JSON.stringify(meta || {}), Date.now());
	return Number(info.lastInsertRowid);
}

export function getHistory(sessionId: string, limit = 8): { role: "user" | "assistant"; content: string }[] {
	const rows = getDb()
		.prepare("SELECT role, content FROM xsl_messages WHERE session_id = ? ORDER BY id DESC LIMIT ?")
		.all(sessionId, limit) as any[];
	return rows.reverse().map((r) => ({ role: r.role === "assistant" ? "assistant" : "user", content: String(r.content || "") }));
}

export function listSessions(client: string, limit = 12): { id: string; title: string; updated_at: number; count: number }[] {
	const rows = getDb()
		.prepare(
			`SELECT s.id, s.title, s.updated_at,
			        (SELECT COUNT(*) FROM xsl_messages m WHERE m.session_id = s.id) AS count
			 FROM xsl_sessions s WHERE s.client = ? ORDER BY s.updated_at DESC LIMIT ?`,
		)
		.all(client, Math.max(1, Math.min(50, limit))) as any[];
	return rows.map((r) => ({ id: String(r.id), title: String(r.title || ""), updated_at: Number(r.updated_at) || 0, count: Number(r.count) || 0 }));
}

export function getSessionMessages(client: string, sessionId: string, limit = 100): { session: { id: string; title: string; updated_at: number } | null; messages: Msg[] } {
	const db = getDb();
	const s = db.prepare("SELECT id, title, updated_at FROM xsl_sessions WHERE id = ? AND client = ?").get(sessionId, client) as any;
	if (!s) return { session: null, messages: [] };
	const rows = db
		.prepare("SELECT id, role, content, results, meta, created_at FROM xsl_messages WHERE session_id = ? ORDER BY id ASC LIMIT ?")
		.all(sessionId, Math.max(1, Math.min(200, limit))) as any[];
	const messages: Msg[] = rows.map((r) => {
		let results: any[] = [];
		let meta: any = {};
		try {
			results = JSON.parse(r.results || "[]");
		} catch {}
		try {
			meta = JSON.parse(r.meta || "{}");
		} catch {}
		return { id: Number(r.id), role: r.role === "assistant" ? "assistant" : "user", content: String(r.content || ""), results, meta, created_at: Number(r.created_at) || 0 };
	});
	return { session: { id: String(s.id), title: String(s.title || ""), updated_at: Number(s.updated_at) || 0 }, messages };
}

export function deleteSession(client: string, sessionId: string): boolean {
	const db = getDb();
	const s = db.prepare("SELECT id FROM xsl_sessions WHERE id = ? AND client = ?").get(sessionId, client);
	if (!s) return false;
	db.prepare("DELETE FROM xsl_messages WHERE session_id = ?").run(sessionId);
	db.prepare("DELETE FROM xsl_sessions WHERE id = ? AND client = ?").run(sessionId, client);
	return true;
}

export function saveFeedback(input: { message_id: number; session_id: string; client: string; rating: number }): boolean {
	const db = getDb();
	const msg = db.prepare("SELECT id FROM xsl_messages WHERE id = ?").get(input.message_id);
	if (!msg) return false;
	db.prepare(
		`INSERT INTO xsl_feedback (message_id, session_id, client, rating, created_at) VALUES (?, ?, ?, ?, ?)
		 ON CONFLICT(message_id, client) DO UPDATE SET rating = excluded.rating, created_at = excluded.created_at`,
	).run(input.message_id, input.session_id, input.client, input.rating, Date.now());
	return true;
}
