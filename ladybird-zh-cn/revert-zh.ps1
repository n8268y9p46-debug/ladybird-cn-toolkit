$ErrorActionPreference = 'Stop'

$lbShare = Join-Path $env:LOCALAPPDATA 'Programs\Ladybird\share\Lagom\ladybird'
$aboutDir = Join-Path $lbShare 'about-pages'
$targetJs = Join-Path $lbShare 'i18n-zh.js'
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

$reverted = 0
if (Test-Path $aboutDir) {
    Get-ChildItem -Path $aboutDir -Filter '*.html' | ForEach-Object {
        $html = [IO.File]::ReadAllText($_.FullName, $utf8NoBom)
        if ($html -match 'resource://ladybird/i18n-zh\.js') {
            $clean = [regex]::Replace($html, '\s*<script src="resource://ladybird/i18n-zh\.js"></script>\r?\n?', "`r`n")
            [IO.File]::WriteAllText($_.FullName, $clean, $utf8NoBom)
            $reverted++
        }
    }
}

if (Test-Path $targetJs) {
    Remove-Item $targetJs -Force
}

Write-Output "REVERT_PASS | REVERTED_HTML=$reverted"
