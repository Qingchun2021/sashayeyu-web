param(
  [string]$Message = "更新网站内容"
)

$ErrorActionPreference = "Stop"

git add .
git commit -m $Message
git push

Write-Output "已提交并推送。"
