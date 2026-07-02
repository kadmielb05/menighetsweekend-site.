$projectPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectPath

$port = 5500
$url = "http://localhost:$port"

$python = Get-Command python -ErrorAction SilentlyContinue
if (-not $python) {
    Write-Host "Fant ikke Python. Installer Python og prov igjen."
    exit 1
}

$isListening = $false
try {
    $connection = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction Stop | Select-Object -First 1
    if ($connection) {
        $isListening = $true
    }
} catch {
    $isListening = $false
}

if (-not $isListening) {
    Start-Process powershell -ArgumentList @(
        '-NoExit',
        '-Command',
        "Set-Location '$projectPath'; python -m http.server $port"
    )
}

Start-Process $url
Write-Host "Nettsiden er apnet: $url"
