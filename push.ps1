$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
$message = if ($args[0]) { $args[0] } else { "Update: $timestamp" }

git add .
git commit -m $message
git push origin main

Write-Host "`n✅ Pushed to GitHub: $message" -ForegroundColor Green
