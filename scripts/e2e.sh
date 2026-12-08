#!/usr/bin/env bash
# Local smoke tests against PRODUCTION builds. Two separate builds, because
# blog content is prerendered at build time:
#   1. default build  -> zero-post state + common checks
#   2. BLOG_TEST_FIXTURES=1 build -> labelled test-fixture layout/draft checks
# Browser: CHROMIUM_PATH if set, else /usr/bin/chromium if present, else Playwright's own
# browser (run `npx playwright install chromium` once). See playwright.config.ts.
# SITE_URL below is LOCAL TEST CONFIGURATION only (example.com is a placeholder domain).
# Ports: free ports are picked at run time, so a busy 3100/3101 can't break the run.
set -euo pipefail
cd "$(dirname "$0")/.."
export SITE_URL="https://example.com"
PIDS=()
cleanup() { for p in "${PIDS[@]:-}"; do [ -n "$p" ] && kill -- -"$p" 2>/dev/null || true; done; rm -rf .next-e2e-zero .next-e2e-fx; }
trap cleanup EXIT

run() { # mode dist port fixtures
  local mode=$1 dist=$2 port=$3 fx=$4
  NEXT_DIST_DIR=$dist BLOG_TEST_FIXTURES=$fx npx next build >/dev/null
  # setsid: own process group, so the whole server tree (npm + next-server) can be stopped.
  NEXT_DIST_DIR=$dist BLOG_TEST_FIXTURES=$fx PORT=$port setsid npm start >/tmp/e2e-$mode.log 2>&1 &
  local pid=$!
  PIDS+=("$pid")
  if curl -sf "http://127.0.0.1:$port/" >/dev/null; then echo "port $port already in use" >&2; exit 1; fi
  for _ in $(seq 1 40); do curl -sf "http://127.0.0.1:$port/" >/dev/null && break; sleep 0.5; done
  E2E_MODE=$mode E2E_BASE_URL=http://127.0.0.1:$port npx playwright test
  kill -- -$pid 2>/dev/null || true
}

node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/generate-build-info.ts >/dev/null
free_port() { node -e 'const s=require("net").createServer().listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})'; }
run zero .next-e2e-zero "$(free_port)" ""
run fixtures .next-e2e-fx "$(free_port)" 1
rm -rf .next-e2e-zero .next-e2e-fx
