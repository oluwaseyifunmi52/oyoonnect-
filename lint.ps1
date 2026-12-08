& {
    Push-Location $PSScriptRoot
    try {
        npx eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0 2>&1
    } finally {
        Pop-Location
    }
}