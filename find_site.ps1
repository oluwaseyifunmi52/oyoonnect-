& {
    Push-Location $PSScriptRoot
    try {
        dir "src" -Recurse -Filter "site*" -File 2>$null
    } finally {
        Pop-Location
    }
}