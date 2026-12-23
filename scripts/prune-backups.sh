#!/usr/bin/env bash
# R-21 prune-backups.sh — 清理 /opt/emdash/backups 下的临时/单次备份，把磁盘水位压回安全区。
# 默认只「演练」（打印将删除什么），加 --apply 才真正删除。
#
# 用法：
#   bash scripts/prune-backups.sh                         # 演练：保留 data.db.bak-* 与 *-src/dist-*.tgz 各最新 2 份
#   bash scripts/prune-backups.sh --apply                 # 执行删除
#   bash scripts/prune-backups.sh --apply --keep-db 2 --keep-code 2
#   bash scripts/prune-backups.sh --root /opt/emdash/backups --apply
#
# 不碰：backups/daily/snap-*（由 backup-daily.sh 自行轮转 KEEP=2，且它是每日全量备份）
set -euo pipefail

APPLY=0
KEEP_DB=2
KEEP_CODE=2
BK="/opt/emdash/backups"

while [ $# -gt 0 ]; do
  case "$1" in
    --apply) APPLY=1; shift ;;
    --keep-db) KEEP_DB="${2:?}"; shift 2 ;;
    --keep-code) KEEP_CODE="${2:?}"; shift 2 ;;
    --root) BK="${2:?}"; shift 2 ;;
    -h|--help) sed -n '2,14p' "$0"; exit 0 ;;
    *) echo "未知参数: $1" >&2; exit 2 ;;
  esac
done

[ -d "$BK" ] || { echo "备份目录不存在: $BK" >&2; exit 1; }
echo "== prune-backups $(date '+%F %T') | root=$BK | keep_db=$KEEP_DB keep_code=$KEEP_CODE apply=$APPLY =="
df -h "$BK" | tail -1 | awk '{print "磁盘水位（前）: used="$3" avail="$4" ("$5") on "$6}'

CANDIDATES=()

# 1) data.db.bak-*（单次 DB 备份）：按修改时间倒序，保留最新 KEEP_DB 份
mapfile -t DB_FILES < <(find "$BK" -maxdepth 1 -type f -name 'data.db.bak-*' -printf '%T@ %p\n' | sort -nr | cut -d' ' -f2-)
if [ "${#DB_FILES[@]}" -gt "$KEEP_DB" ]; then
  for f in "${DB_FILES[@]:$KEEP_DB}"; do CANDIDATES+=("$f"); done
fi

# 2) *-src-*.tgz / *-dist-*.tgz（发布时的源码/构建包）：同上，保留最新 KEEP_CODE 份
mapfile -t CODE_FILES < <(find "$BK" -maxdepth 1 -type f \( -name '*-src-*.tgz' -o -name '*-dist-*.tgz' \) -printf '%T@ %p\n' | sort -nr | cut -d' ' -f2-)
if [ "${#CODE_FILES[@]}" -gt "$KEEP_CODE" ]; then
  for f in "${CODE_FILES[@]:$KEEP_CODE}"; do CANDIDATES+=("$f"); done
fi

# 3) 异常残留：.work-* / 空目录 / 0 字节文件（只清 1 天以上）
while IFS= read -r f; do [ -n "$f" ] && CANDIDATES+=("$f"); done < <(find "$BK" -maxdepth 1 -type d -name '.work-*' -mtime +1 2>/dev/null || true)

if [ "${#CANDIDATES[@]}" -eq 0 ]; then
  echo "没有需要清理的临时备份（已符合 keep 规则）。"
else
  FREED=0
  for f in "${CANDIDATES[@]}"; do
    [ -e "$f" ] || continue
    KB=$(du -sk "$f" 2>/dev/null | cut -f1 || echo 0)
    FREED=$((FREED + KB))
    if [ "$APPLY" -eq 1 ]; then
      rm -rf -- "$f" && echo "已删: $f ($((KB / 1024))MB)"
    else
      echo "将删: $f ($((KB / 1024))MB)"
    fi
  done
  echo "合计约 $((FREED / 1024))MB；$( [ "$APPLY" -eq 1 ] && echo '已释放' || echo '加 --apply 才会真正删除' )"
fi

df -h "$BK" | tail -1 | awk '{print "磁盘水位（后）: used="$3" avail="$4" ("$5") on "$6}'
