param(
  [Parameter(Mandatory = $true)]
  [string]$SourceFile,

  [Parameter(Mandatory = $true)]
  [string]$TargetDir,

  [Parameter(Mandatory = $true)]
  [string]$Title,

  [string]$FileName
)

$ErrorActionPreference = "Stop"

if (-not $FileName) {
  $FileName = ($Title -replace '[\\/:*?"<>|]', '' -replace '\s+', '-')
}

$root = Split-Path -Parent $PSScriptRoot
$dirPath = Join-Path $root $TargetDir
$outputPath = Join-Path $dirPath "$FileName.md"

if (-not (Get-Command pandoc -ErrorAction SilentlyContinue)) {
  throw "未检测到 pandoc。请先安装 pandoc，再运行这个脚本。"
}

if (-not (Test-Path $SourceFile)) {
  throw "源文件不存在: $SourceFile"
}

if (-not (Test-Path $dirPath)) {
  New-Item -ItemType Directory -Path $dirPath -Force | Out-Null
}

$frontmatter = @"
---
title: $Title
icon: note
article: true
date: $(Get-Date -Format 'yyyy-MM-dd')
---

"@

$tempFile = Join-Path $env:TEMP "$FileName-body.md"

pandoc $SourceFile -t gfm -o $tempFile

$body = Get-Content -Encoding UTF8 $tempFile -Raw
Set-Content -Path $outputPath -Value ($frontmatter + $body) -Encoding UTF8
Remove-Item $tempFile -Force

Write-Output "已转换: $outputPath"
