cd /d "%~dp0"
npx tsc --noEmit 2>error_log.txt
type error_log.txt