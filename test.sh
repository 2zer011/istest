#!/usr/bin/env bash
# Chay thu local: server tai cong 2011 va mo trinh duyet.
cd "$(dirname "$0")" || exit 1
PORT=2011
URL="http://localhost:$PORT"
PY=python3; command -v python3 >/dev/null 2>&1 || PY=python

( sleep 1
  if   command -v xdg-open >/dev/null 2>&1; then xdg-open "$URL"
  elif command -v open >/dev/null 2>&1; then open "$URL"
  elif command -v termux-open-url >/dev/null 2>&1; then termux-open-url "$URL"
  elif command -v cmd.exe >/dev/null 2>&1; then cmd.exe /c start "" "$URL"
  else echo "Mo trinh duyet va vao: $URL"; fi
) &

$PY -m http.server $PORT
