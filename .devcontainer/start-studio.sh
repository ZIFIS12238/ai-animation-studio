#!/usr/bin/env bash
# Install locked dependencies and launch the private Codespaces preview.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../engines/papermotion"
port=5299
log="${TMPDIR:-/tmp}/ai-animation-studio-5299.log"
pnpm_cmd=(npm exec --yes --package=pnpm@11.1.3 -- pnpm)
if [[ "${1:-}" == install ]]; then
  "${pnpm_cmd[@]}" install --frozen-lockfile
  exit
fi
if curl -fsS --max-time 2 "http://127.0.0.1:$port/studio.html" >/dev/null 2>&1; then
  echo "Studio already running on port $port"
  exit
fi
if [[ ! -x node_modules/.bin/vite ]]; then
  "${pnpm_cmd[@]}" install --frozen-lockfile
fi
if [[ -n "${CODESPACE_NAME:-}" && -n "${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:-}" ]]; then
  export __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS="$CODESPACE_NAME-$port.$GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN"
fi
nohup node_modules/.bin/vite --host 0.0.0.0 --port "$port" --strictPort >"$log" 2>&1 </dev/null &
pid=$!
for _ in {1..40}; do
  if curl -fsS --max-time 2 "http://127.0.0.1:$port/studio.html" >/dev/null 2>&1; then
    echo "Studio ready: port $port, /studio.html"
    exit
  fi
  if ! kill -0 "$pid" 2>/dev/null; then break; fi
  sleep 1
done
cat "$log" >&2
exit 1
