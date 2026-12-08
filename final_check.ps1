& {
    Push-Location $PSScriptRoot
    try {
        npx tsc --noEmit 2>&1
        echo "=== TYPECHECK PASSED ==="
    } finally {
        Pop-Location
    }
}