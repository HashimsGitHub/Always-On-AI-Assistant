#!/bin/sh
set -eu
case "${1:-claude}" in
  claude) url=https://claude.ai/ ;;
  chatgpt) url=https://chatgpt.com/ ;;
  gemini) url=https://gemini.google.com/ ;;
  grok) url=https://grok.com/ ;;
  copilot) url=https://copilot.microsoft.com/ ;;
  mistral) url=https://chat.mistral.ai/ ;;
  deepseek) url=https://chat.deepseek.com/ ;;
  *) echo "Usage: $0 [claude|chatgpt|gemini|grok|copilot|mistral|deepseek] [browser-command] [profile-directory]" >&2; exit 2 ;;
esac
browser=${2:-}
if [ -z "$browser" ]; then
  for candidate in google-chrome google-chrome-stable microsoft-edge microsoft-edge-stable brave-browser brave chromium chromium-browser; do
    if command -v "$candidate" >/dev/null 2>&1; then browser=$candidate; break; fi
  done
fi
if [ -z "$browser" ]; then echo "Install Chrome, Edge, Brave or Chromium first." >&2; exit 1; fi
if [ -n "${3:-}" ]; then
  exec "$browser" "--profile-directory=$3" "--app=$url" --window-size=420,680
fi
exec "$browser" "--app=$url" --window-size=420,680
