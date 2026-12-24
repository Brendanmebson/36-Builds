#!/bin/bash
# Commit and push every project repo that has changes.
# Usage: ./sync-all.sh "commit message"   (or: ./sync-all.sh --dry-run)
ROOT="$(cd "$(dirname "$0")" && pwd)"
DRY=0; MSG=""
[ "$1" = "--dry-run" ] && DRY=1 || MSG="${1:-Update}"
SEC=""
if [ -f "$ROOT/.env" ]; then
  SEC=$(grep -E '^[A-Z_]*(KEY|PASS|SECRET|TOKEN|URL)[A-Z_]*=' "$ROOT/.env" | cut -d= -f2- | tr -d "\"'" | awk 'length($0)>=12')
fi
changed=0; failed=0
for d in "$ROOT"/[0-1][0-9]-*/*/; do
  [ -d "$d/.git" ] || continue
  cd "$d"; name=$(basename "$d")
  [ -z "$(git status --porcelain)" ] && continue
  git add -A
  git rm -rq --cached --ignore-unmatch .env 2>/dev/null
  # block secrets
  if [ -n "$SEC" ] && git diff --cached -U0 | grep -qF -f <(echo "$SEC"); then
    echo "BLOCKED $name: staged changes contain a value from the root .env"; git reset -q; failed=$((failed+1)); continue
  fi
  if [ $DRY = 1 ]; then echo "would push $name ($(git diff --cached --numstat | wc -l | tr -d ' ') files)"; git reset -q; changed=$((changed+1)); continue; fi
  git commit -q -m "$MSG" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"
  if git push -q origin HEAD 2>/dev/null; then echo "pushed $name"; changed=$((changed+1)); else echo "FAILED $name"; failed=$((failed+1)); fi
done
echo "done: $changed pushed/changed, $failed failed/blocked"
