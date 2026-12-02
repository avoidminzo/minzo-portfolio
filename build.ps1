# Minzo portfolio build script
# Edits go in .\src\  ->  this script writes minified files to the site root.
# Run:  powershell -ExecutionPolicy Bypass -File .\build.ps1

Set-Location $PSScriptRoot

Write-Host "Minifying JavaScript..."
npx --yes terser src/app.js --compress --mangle --comments false -o app.js
npx --yes terser src/projects.js --compress --mangle --comments false -o projects.js

Write-Host "Minifying CSS..."
npx --yes clean-css-cli -o styles.css src/styles.css

Write-Host "Copying HTML..."
Copy-Item src/index.html index.html -Force

Write-Host "Build complete. Root files are ready to deploy."
