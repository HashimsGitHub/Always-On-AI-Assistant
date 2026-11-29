# Always-On-AI-Assistant

**Developer: Hashim Hilal**

A dependency-free Manifest V3 extension and desktop launcher toolkit for ChatGPT, Claude and Gemini. Use your existing browser login; no API keys, account proxy, server, npm or compilation.

## Install

1. Clone or download this repository and extract it.
2. Open `chrome://extensions` (Chrome), `edge://extensions` (Edge) or `brave://extensions` (Brave).
3. Enable Developer mode, click **Load unpacked**, and select the repository root (the directory containing manifest.json).
4. In that same browser profile, sign in to chatgpt.com, claude.ai and gemini.google.com normally. Refresh any already-open provider tabs.
5. Pin the extension through the browser Extensions menu, then click its icon and choose a provider. The extension creates a 420 × 680 popup.
6. Use the floating ☰ menu to restore full UI, switch providers or enable dimming. Alt + Shift + C toggles compact mode when the page has keyboard focus. Settings are shared across supported pages in this browser profile and survive restarts.

Compact mode is on by default for all supported tabs, not just popups. Restore full UI for account settings, new chats or model selection. No message content or credentials are stored by the extension; only two local preferences. The providers still receive messages normally and their limits, terms and subscriptions apply.

## Launchers

The scripts use Chromium app-window mode, not a separately installed PWA or a headless browser. Install the extension in the browser/profile used by your launcher. No new user-data directory is created. Without a profile argument Chromium selects its usual profile; specify the directory (for example Default or Profile 1) when needed. Find it in chrome://version, edge://version or brave://version.

### Windows

From a terminal in the repository root:

```bat
launchers\launch-windows.bat chatgpt
launchers\launch-windows.bat gemini edge "Profile 1"
```

PowerShell alternative:

```powershell
.\launchers\launch-windows.ps1 -Provider claude -Browser chrome -Profile Default
```

If execution policy blocks the downloaded scripts, inspect them and use Unblock-File for trusted downloaded files if appropriate, or use the toolbar popup instead. Do not change system-wide execution policy. The launcher searches standard installation directories.

For always-on-top, install Microsoft PowerToys, enable Always On Top, focus the overlay window, and press **Win + Ctrl + T**. Press again to unpin. Create a shortcut to the BAT file if desired.

### Linux

```sh
chmod +x launchers/launch-linux.sh
./launchers/launch-linux.sh chatgpt
./launchers/launch-linux.sh claude brave-browser "Profile 1"
```

Edit launchers/compact-ai.desktop: replace both /ABSOLUTE/PATH placeholders with the actual parent directory of the clone. Copy it to ~/.local/share/applications/ to appear in your launcher. On desktops supporting it, right-click the window title bar (or Alt+Space) and choose Always on Top / Keep Above Others. Availability depends on the desktop compositor and window manager.

### macOS

```sh
chmod +x launchers/launch-macos.command
./launchers/launch-macos.command gemini chrome
./launchers/launch-macos.command claude edge "Profile 1"
```

Double-click the command file in Finder for the default Claude/Chrome configuration. macOS does not generally provide a native always-on-top control for arbitrary Chromium windows. A third-party window utility that specifically supports floating standard windows is needed, if compatible with your macOS version; otherwise use Split View or a separate Space.

## Browser limitations

Toolbar popups have more reliable same-window cross-provider navigation than installed, origin-scoped PWAs. The menu uses same-tab location.assign; Chromium may redirect cross-origin app-window navigation into a normal browser tab or expose an origin bar. App mode can retain OS title bars and window size can be adjusted or ignored by the window manager. Dimming is page opacity, not native transparent desktop glass. Always-on-top is an OS/window-manager feature, not a capability of MV3.

Provider sites change frequently; semantic selectors in src/styles.css are best-effort, not guaranteed across every locale or provider rollout. Use the full UI switch if login, a dialog, or the composer is obscured. The observer restores the overlay if a SPA replaces its body; CSS applies to new matching nodes automatically. No polling, scraping, prompt interception or remote code.

## Manual acceptance checks

In Chrome, Edge and Brave, repeat on Windows, Linux and macOS where available:
- Load unpacked without errors; verify icons and popup.
- Sign in normally and launch each of the three providers from the toolbar.
- At 420px and 400px width, send a prompt, scroll and attach a file; verify input and thread remain usable.
- Toggle full mode using menu and keyboard; verify navigation and model controls return.
- Reload and start a new chat; verify settings persist and only one menu exists.
- Switch providers; check whether browser app-window origin restrictions apply.
- Toggle dim, focus another window and return; verify opacity restores.
- Test each platform launcher and optional profile argument.
- Pin using your operating system's supported method.

This is an initial implementation; live logged-in provider/browser/OS acceptance testing is required before calling it production-verified.
