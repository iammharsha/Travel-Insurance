#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

BACKEND_PORT="${BACKEND_PORT:-3001}"
FRONTEND_PORT="${FRONTEND_PORT:-3000}"
API_BASE_URL="${NEXT_PUBLIC_API_BASE_URL:-http://localhost:${BACKEND_PORT}}"

(
  cd "$ROOT_DIR/Backend"
  npm install
  PORT="$BACKEND_PORT" npm run start:dev
) &
BACKEND_PID=$!

(
  cd "$ROOT_DIR/Frontend"
  npm install
  NEXT_PUBLIC_API_BASE_URL="$API_BASE_URL" PORT="$FRONTEND_PORT" npm run dev
) &
FRONTEND_PID=$!

trap 'kill $BACKEND_PID $FRONTEND_PID 2>/dev/null' EXIT
wait $BACKEND_PID $FRONTEND_PID
