#!/usr/bin/env bash
# NewHot DSH 插件 —— 停止本地开发用的 dsh web 实例。
#
# 杀掉目标端口上的监听进程，等待端口释放；仍然占用则强制 kill。
# 同时清理为该端口启动但已经脱离监听的 `dsh web` 进程，以及可选的本地 API。
# 日志文件保留，方便排查。
#
# 用法:
#   ./ops/stop-dev.sh                     # 停止 7924 端口 + 本地 API（profile web）
#   ./ops/stop-dev.sh --keep-api          # 只停 dsh web，本地 API 继续跑
#   ./ops/stop-dev.sh --port=8080 --profile=dev --api-port=8788
set -u

PORT=7924
PROFILE=web
API_PORT=8788
KEEP_API=0

DSH_HOME="${DSH_HOME:-$HOME/.dsh}"

for arg in "$@"; do
  case "$arg" in
    --port=*) PORT="${arg#*=}" ;;
    --profile=*) PROFILE="${arg#*=}" ;;
    --api-port=*) API_PORT="${arg#*=}" ;;
    --keep-api) KEEP_API=1 ;;
    *) echo "[stop-dev] unknown argument: $arg" >&2; exit 1 ;;
  esac
done

LOG_FILE="$DSH_HOME/logs/dsh-web-${PORT}.log"

pids_on_port() {
  lsof -ti "tcp:$1" -sTCP:LISTEN 2>/dev/null || true
}

stop_listener() {
  local pids
  pids="$(pids_on_port "$PORT")"
  [[ -z "$pids" ]] && return 0
  echo "[stop-dev] stopping: ${pids//$'\n'/ } on port $PORT"
  # shellcheck disable=SC2086 # pids are trusted lsof output
  kill -TERM $pids 2>/dev/null || true
  for _ in $(seq 1 32); do # up to 8s
    [[ -z "$(pids_on_port "$PORT")" ]] && return 0
    sleep 0.25
  done
  echo "[stop-dev] still busy, forcing kill…"
  # shellcheck disable=SC2046 # single pid line expected
  kill -KILL $(pids_on_port "$PORT") 2>/dev/null || true
  for _ in $(seq 1 20); do # up to 5s
    [[ -z "$(pids_on_port "$PORT")" ]] && return 0
    sleep 0.25
  done
  echo "[stop-dev] error: port $PORT still busy — kill the process manually." >&2
  return 1
}

# `dsh web` 的 CLI 进程可能比监听活得更久（例如它拉起了 daemon）；
# 把为该端口启动的这类进程一并停掉。
stop_dsh_web_processes() {
  local matches line pid
  matches="$(ps -axww -o pid=,command= | grep "dsh web" | grep -E -- "--port[ =]${PORT}(\b|$)" | grep -v grep || true)"
  [[ -z "$matches" ]] && return 0
  while IFS= read -r line; do
    pid="$(printf '%s\n' "$line" | awk '{print $1}')"
    [[ -z "$pid" ]] && continue
    echo "[stop-dev] stopping dsh web process: $pid"
    kill -TERM "$pid" 2>/dev/null || true
  done <<< "$matches"
}

# wrangler dev 会拉起 workerd 子进程；先停监听端口，再清理残留 CLI。
stop_local_api() {
  local pids
  pids="$(pids_on_port "$API_PORT")"
  if [[ -n "$pids" ]]; then
    echo "[stop-dev] stopping local API: ${pids//$'\n'/ } on port $API_PORT"
    # shellcheck disable=SC2086 # pids are trusted lsof output
    kill -TERM $pids 2>/dev/null || true
    for _ in $(seq 1 20); do
      [[ -z "$(pids_on_port "$API_PORT")" ]] && break
      sleep 0.25
    done
    [[ -n "$(pids_on_port "$API_PORT")" ]] && kill -KILL $(pids_on_port "$API_PORT") 2>/dev/null || true
  fi

  local matches line pid
  matches="$(ps -axww -o pid=,command= | grep "wrangler dev" | grep -E -- "--port[ =]${API_PORT}(\b|$)" | grep -v grep || true)"
  [[ -z "$matches" ]] && return 0
  while IFS= read -r line; do
    pid="$(printf '%s\n' "$line" | awk '{print $1}')"
    [[ -z "$pid" ]] && continue
    echo "[stop-dev] stopping wrangler dev process: $pid"
    kill -TERM "$pid" 2>/dev/null || true
  done <<< "$matches"
}

stop_listener || exit 1
stop_dsh_web_processes

echo "[stop-dev] dsh web stopped (profile: $PROFILE, port: $PORT)."
[[ -f "$LOG_FILE" ]] && echo "[stop-dev] log kept at: $LOG_FILE"

if [[ "$KEEP_API" -eq 0 ]]; then
  stop_local_api
  echo "[stop-dev] local API stopped."
fi
