& {
    Push-Location $PSScriptRoot
    try {
        npx tsc --noEmit 2>&1
    } finally {
        Pop-Location
    }
}