cd /d "%~dp0"
git status
EXIT_CODE=%ERRORLEVEL%
echo Git exit: %EXIT_CODE%