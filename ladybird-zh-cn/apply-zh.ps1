$ErrorActionPreference = 'Stop'

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$dictPath = Join-Path $scriptDir 'zh-CN.json'
$tmplPath = Join-Path $scriptDir 'i18n-zh.template.js'

$lbShare = Join-Path $env:LOCALAPPDATA 'Programs\Ladybird\share\Lagom\ladybird'
$aboutDir = Join-Path $lbShare 'about-pages'

if (-not (Test-Path $aboutDir)) {
    Write-Error "未找到 Ladybird 安装目录：$aboutDir"
    exit 1
}
if (-not (Test-Path $dictPath)) {
    Write-Error "未找到中文词典：$dictPath"
    exit 1
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$dictJson = [IO.File]::ReadAllText($dictPath, $utf8NoBom).Trim()
# Validate basic JSON object shape (avoid PS 5.1 ConvertFrom-Json case-insensitive key bug)
if (-not ($dictJson.StartsWith('{') -and $dictJson.EndsWith('}'))) {
    Write-Error "zh-CN.json 不是合法的 JSON 对象"
    exit 1
}

$tmpl = [IO.File]::ReadAllText($tmplPath, $utf8NoBom)
$bundle = $tmpl.Replace('/*__ZH_DICT_PLACEHOLDER__*/ {}', $dictJson)

$targetJs = Join-Path $lbShare 'i18n-zh.js'
[IO.File]::WriteAllText($targetJs, $bundle, $utf8NoBom)

$injectTag = '<script src="resource://ladybird/i18n-zh.js"></script>'
$patched = 0
$skipped = 0

Get-ChildItem -Path $aboutDir -Filter '*.html' | Where-Object { $_.Name -ne 'licenses.html' } | ForEach-Object {
    $html = [IO.File]::ReadAllText($_.FullName, $utf8NoBom)
    if ($html.Contains($injectTag)) {
        $skipped++
        return
    }
    if ($html -match '</body>') {
        $newHtml = $html -replace '</body>', "        $injectTag`r`n    </body>"
    } else {
        $newHtml = $html + "`r`n$injectTag`r`n"
    }
    [IO.File]::WriteAllText($_.FullName, $newHtml, $utf8NoBom)
    $patched++
}

Write-Output "PASS | JS=$targetJs | PATCHED_HTML=$patched | ALREADY_PATCHED=$skipped"
