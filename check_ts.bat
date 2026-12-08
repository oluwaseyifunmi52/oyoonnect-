cd /d "%~dp0"
node_modules\.bin\tsc --noEmit 2>&1
echo TypeCheck exit code: %errorlevel%