#!/usr/bin/env python3
"""物理清理 ec_blog_posts / ec_ai_news 中已软删的旧站文章及其子表关联。

默认 dry-run（只读，不修改任何数据）：
    python3 scripts/cleanup-legacy-posts.py

执行清理（先做 SQLite 在线一致性备份并 quick_check，再单事务删除）：
    python3 scripts/cleanup-legacy-posts.py --apply

安全约束：
  - 仅删除 deleted_at IS NOT NULL 的行；活跃行（如 liang-wenfeng-quotes）绝不触碰。
  - 外键为 NO ACTION，严格按「先子表后主表」顺序删除，提交前 PRAGMA foreign_key_check 不新增违规。
  - content_taxonomies / revisions 等严格按 collection + 待删 id 精确匹配，绝不影响 plugins 数据。
"""
import argparse
import datetime
import json
import os
import sqlite3
import sys


def collect_plan(cur):
    blog_del = cur.execute("SELECT COUNT(*) FROM ec_blog_posts WHERE deleted_at IS NOT NULL").fetchone()[0]
    ai_del = cur.execute("SELECT COUNT(*) FROM ec_ai_news WHERE deleted_at IS NOT NULL").fetchone()[0]
    blog_keep = cur.execute("SELECT COUNT(*) FROM ec_blog_posts WHERE deleted_at IS NULL").fetchone()[0]
    ai_keep = cur.execute("SELECT COUNT(*) FROM ec_ai_news WHERE deleted_at IS NULL").fetchone()[0]
    blog_slugs_keep = [r[0] for r in cur.execute("SELECT slug FROM ec_blog_posts WHERE deleted_at IS NULL ORDER BY slug").fetchall()]

    return {
        "blog_soft_deleted": blog_del,
        "ai_news_soft_deleted": ai_del,
        "blog_active_keep": blog_keep,
        "ai_news_active_keep": ai_keep,
        "active_slugs_keep": blog_slugs_keep,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--db", default="/opt/emdash/data.db")
    ap.add_argument("--backup-dir", default="/opt/emdash/backups")
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--no-backup", action="store_true", help="跳过本脚本内备份（调用方已在停机前完成一致备份时使用）")
    args = ap.parse_args()

    # 只读基线（含 dry-run 计划与全库外键基线）
    ro = sqlite3.connect(f"file:{args.db}?mode=ro", uri=True, timeout=30)
    ro.execute("PRAGMA busy_timeout=30000")
    cur = ro.cursor()
    plan = collect_plan(cur)
    fk_before = len(cur.execute("PRAGMA foreign_key_check").fetchall())

    detail_before = {}
    for col, tbl, idcol, collcol in [
        ("blog_posts", "content_taxonomies", "entry_id", "collection"),
        ("ai_news", "content_taxonomies", "entry_id", "collection"),
        ("blog_posts", "revisions", "entry_id", "collection"),
        ("ai_news", "revisions", "entry_id", "collection"),
        ("blog_posts", "_emdash_media_usage_sources", "content_id", "collection_slug"),
        ("ai_news", "_emdash_media_usage_sources", "content_id", "collection_slug"),
        ("blog_posts", "_emdash_media_usage_work", "content_id", "collection_slug"),
        ("ai_news", "_emdash_media_usage_work", "content_id", "collection_slug"),
        ("blog_posts", "_emdash_revision_prune_queue", "entry_id", "collection"),
        ("ai_news", "_emdash_revision_prune_queue", "entry_id", "collection"),
    ]:
        main_tbl = "ec_blog_posts" if col == "blog_posts" else "ec_ai_news"
        n = cur.execute(
            f"SELECT COUNT(*) FROM {tbl} WHERE {collcol} = ? AND {idcol} IN "
            f"(SELECT id FROM {main_tbl} WHERE deleted_at IS NOT NULL)",
            (col,),
        ).fetchone()[0]
        detail_before[f"{tbl}:{col}"] = n

    ro.close()

    summary = {
        "mode": "apply" if args.apply else "dry-run",
        "soft_deleted_to_delete": {
            "ec_blog_posts": plan["blog_soft_deleted"],
            "ec_ai_news": plan["ai_news_soft_deleted"],
            "total_main_rows": plan["blog_soft_deleted"] + plan["ai_news_soft_deleted"],
        },
        "child_rows_to_delete": detail_before,
        "active_kept_before": {"ec_blog_posts": plan["blog_active_keep"], "ec_ai_news": plan["ai_news_active_keep"]},
        "active_slugs_kept": plan["active_slugs_keep"],
        "fk_violations_before": fk_before,
    }

    if not args.apply:
        print(json.dumps(summary, ensure_ascii=False, indent=2))
        return

    # 主表删除严格按 deleted_at IS NOT NULL 限定，事务内再核对活跃行数不变。

    if not args.no_backup:
        ts = datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
        backup_path = os.path.join(args.backup_dir, f"data.db.bak-legacy-clean-{ts}")
        src = sqlite3.connect(f"file:{args.db}?mode=ro", uri=True, timeout=60)
        dst = sqlite3.connect(backup_path)
        src.backup(dst)
        dst.close()
        src.close()
        chk = sqlite3.connect(f"file:{backup_path}?mode=ro", uri=True)
        qc = chk.execute("PRAGMA quick_check").fetchone()[0]
        chk.close()
        if qc != "ok":
            raise RuntimeError(f"Backup quick_check failed: {qc} ({backup_path})")
        summary["backup_file"] = backup_path
        summary["backup_bytes"] = os.path.getsize(backup_path)
        summary["backup_quick_check"] = qc

    conn = sqlite3.connect(args.db, timeout=60, isolation_level=None)
    conn.execute("PRAGMA busy_timeout=30000")
    conn.execute("PRAGMA foreign_keys=ON")
    deleted = {}
    try:
        conn.execute("BEGIN IMMEDIATE")
        conn.execute("CREATE TEMP TABLE _del_entries (collection TEXT NOT NULL, id TEXT NOT NULL, PRIMARY KEY (collection, id))")
        conn.execute("INSERT INTO _del_entries SELECT 'blog_posts', id FROM ec_blog_posts WHERE deleted_at IS NOT NULL")
        conn.execute("INSERT INTO _del_entries SELECT 'ai_news', id FROM ec_ai_news WHERE deleted_at IS NOT NULL")
        conn.execute("CREATE TEMP TABLE _del_revs (id TEXT PRIMARY KEY)")

        def del_child(tbl, collcol, idcol, col):
            sql = (
                f"DELETE FROM {tbl} WHERE {collcol} = ? AND {idcol} IN "
                f"(SELECT id FROM _del_entries WHERE collection = ?)"
            )
            deleted[f"{tbl}:{col}"] = conn.execute(sql, (col, col)).rowcount

        for col in ("blog_posts", "ai_news"):
            del_child("content_taxonomies", "collection", "entry_id", col)
        for col in ("blog_posts", "ai_news"):
            del_child("_emdash_media_usage_sources", "collection_slug", "content_id", col)
            del_child("_emdash_media_usage_work", "collection_slug", "content_id", col)
            del_child("_emdash_revision_prune_queue", "collection", "entry_id", col)

        # 收集待删 revision id 并校验：没有任何保留行引用这些 revision
        for col, tbl in (("blog_posts", "ec_blog_posts"), ("ai_news", "ec_ai_news")):
            conn.execute(
                f"INSERT INTO _del_revs SELECT r.id FROM revisions r WHERE r.collection = ? "
                f"AND r.entry_id IN (SELECT id FROM _del_entries WHERE collection = ?)",
                (col, col),
            )
        referenced = conn.execute(
            "SELECT COUNT(*) FROM _del_revs d WHERE d.id IN ("
            " SELECT draft_revision_id FROM ec_blog_posts WHERE id NOT IN (SELECT id FROM _del_entries WHERE collection='blog_posts')"
            " UNION SELECT live_revision_id FROM ec_blog_posts WHERE id NOT IN (SELECT id FROM _del_entries WHERE collection='blog_posts')"
            " UNION SELECT draft_revision_id FROM ec_ai_news WHERE id NOT IN (SELECT id FROM _del_entries WHERE collection='ai_news')"
            " UNION SELECT live_revision_id FROM ec_ai_news WHERE id NOT IN (SELECT id FROM _del_entries WHERE collection='ai_news')"
            ")"
        ).fetchone()[0]
        if referenced:
            raise RuntimeError(f"Abort: {referenced} revisions still referenced by kept entries")

        # 顺序关键：ec_blog_posts / ec_ai_news 的 live_revision_id/draft_revision_id 外键引用 revisions(id)（NO ACTION），
        # 必须先删主表文章行解除引用，再删 revisions 子表记录，否则 FK IMMEDIATE 检查会拒绝删 revisions。
        deleted["ec_blog_posts"] = conn.execute("DELETE FROM ec_blog_posts WHERE deleted_at IS NOT NULL").rowcount
        deleted["ec_ai_news"] = conn.execute("DELETE FROM ec_ai_news WHERE deleted_at IS NOT NULL").rowcount
        deleted["revisions:blog_posts+ai_news"] = conn.execute("DELETE FROM revisions WHERE id IN (SELECT id FROM _del_revs)").rowcount

        # 终态断言
        after = collect_plan(conn.cursor())
        if after["blog_soft_deleted"] != 0 or after["ai_news_soft_deleted"] != 0:
            raise RuntimeError("Soft-deleted rows remain after delete")
        if after["blog_active_keep"] != plan["blog_active_keep"] or after["ai_news_active_keep"] != plan["ai_news_active_keep"]:
            raise RuntimeError("Active row count changed unexpectedly")
        fk_after = len(conn.execute("PRAGMA foreign_key_check").fetchall())
        if fk_after > fk_before:
            raise RuntimeError(f"New FK violations introduced: before={fk_before} after={fk_after}")

        conn.execute("DROP TABLE _del_revs")
        conn.execute("DROP TABLE _del_entries")
        conn.execute("COMMIT")

        # 事务外：合并 FTS 索引碎片段 + 收缩 WAL（失败只告警，不影响已提交数据）
        fts_opt = {}
        for fts in ("_emdash_fts_blog_posts", "_emdash_fts_ai_news"):
            try:
                conn.execute(f"INSERT INTO {fts}({fts}) VALUES('optimize')")
                fts_opt[fts] = "ok"
            except Exception as e:
                fts_opt[fts] = f"warn: {e}"
        conn.execute("PRAGMA wal_checkpoint(TRUNCATE)")
        summary["deleted_applied"] = deleted
        summary["active_after"] = {"ec_blog_posts": after["blog_active_keep"], "ec_ai_news": after["ai_news_active_keep"]}
        summary["fk_violations_after"] = fk_after
        summary["fts_optimize"] = fts_opt
    except Exception as e:
        try:
            conn.execute("ROLLBACK")
        except Exception:
            pass
        summary["error"] = str(e)
        summary["rolled_back"] = True
        print(json.dumps(summary, ensure_ascii=False, indent=2))
        sys.exit(1)
    finally:
        conn.close()

    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
