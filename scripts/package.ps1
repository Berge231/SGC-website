$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$outputDirectory = Join-Path $projectRoot 'submission'
New-Item -ItemType Directory -Force -Path $outputDirectory | Out-Null
$archive = Join-Path $outputDirectory 'SGC-local-submission.zip'
Push-Location $projectRoot
try {
    node scripts/submission-demo.mjs
    if ($LASTEXITCODE -ne 0) { throw 'Could not prepare the demonstration database.' }
} finally { Pop-Location }
$included = @('app','components','data','database','demo','lib','public','scripts','tests','docs','package.json','package-lock.json','tsconfig.json','next.config.ts','postcss.config.mjs','eslint.config.mjs','README.md','AGENTS.md','.gitignore','SUBMISSION_AUDIT.md')
$paths = $included | ForEach-Object { Join-Path $projectRoot $_ }
Compress-Archive -LiteralPath $paths -DestinationPath $archive -Force
Write-Output "Created $archive. Includes the fictional demo database and demo login passwords. Live storage, private credentials, node_modules and .next remain excluded."
