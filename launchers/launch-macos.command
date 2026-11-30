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
  *) echo "Usage: $0 [claude|chatgpt|gemini|grok|copilot|mistral|deepseek] [chrome|edge|brave] [profile-directory]" >&2; exit 2 ;;
esac
case "${2:-chrome}" in
 chrome) app="Google Chrome" ;;
 edge) app="Microsoft Edge" ;;
 brave) app="Brave Browser" ;;
 *) echo "Choose chrome, edge or brave." >&2; exit 2 ;;
esac
for directory in /Applications "$HOME/Applications"; do
  binary="$directory/$app.app/Contents/MacOS/$app"
  if [ -x "$binary" ]; then
    if [ -n "${3:-}" ]; then
      exec "$binary" "--profile-directory=$3" "--app=$url" --window-size=420,680
    fi
    exec "$binary" "--app=$url" --window-size=420,680
  fi
done
echo "$app not installed." >&2; exit 1
