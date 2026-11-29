@echo off
setlocal
powershell.exe -NoProfile -File "%~dp0launch-windows.ps1" %*
exit /b %ERRORLEVEL%
