#!/bin/sh
set -e

# ─── Runtime env defaults ────────────────────────────────────
# These prevent NextAuth from crashing on `new URL('')`
export NEXTAUTH_URL="${NEXTAUTH_URL:-http://localhost:3000}"
export NEXTAUTH_SECRET="${NEXTAUTH_SECRET:-please-set-a-real-secret}"

if [ "$GITHUB_CLIENT_ID" = "" ]; then
  echo "⚠  GITHUB_CLIENT_ID is not set — OAuth sign-in will be unavailable."
fi

echo "✓ NEXTAUTH_URL = $NEXTAUTH_URL"
echo "✓ Starting RepoCheck…"

exec node server.js
