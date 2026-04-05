param(
  [Parameter(Mandatory = $true)]
  [string]$Title,

  [Parameter(Mandatory = $true)]
  [string]$TargetDir,

  [string]$FileName
)

$ErrorActionPreference = "Stop"

if (-not $FileName) {
  $FileName = ($Title -replace '[\\/:*?"<>|]', '' -replace '\s+', '-')
}

$root = Split-Path -Parent $PSScriptRoot
$templatePath = Join-Path $root "templates\article-template.md"
$dirPath = Join-Path $root $TargetDir
$filePath = Join-Path $dirPath "$FileName.md"

if (-not (Test-Path $templatePath)) {
  throw "模板不存在: $templatePath"
}

if (-not (Test-Path $dirPath)) {
  New-Item -ItemType Directory -Path $dirPath -Force | Out-Null
}

if (Test-Path $filePath) {
  throw "文件已存在: $filePath"
}

$content = Get-Content -Encoding UTF8 $templatePath -Raw
$content = $content.Replace("{{TITLE}}", $Title).Replace("{{DATE}}", (Get-Date -Format "yyyy-MM-dd"))
Set-Content -Path $filePath -Value $content -Encoding UTF8

Write-Output "已创建: $filePath"
