& {
    Push-Location $PSScriptRoot
    try {
        grep -n "svg" src/components/help/ReportButton.tsx src/components/help/SupportAmountSelector.tsx
    } finally {
        Pop-Location
    }
}