# Runs the PathFinder backend (FastAPI/uvicorn) and frontend (Vite) together.
# Each opens in its own PowerShell window so their logs stay separate.
#
# Usage:
#   .\run.ps1

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot

$venvPython = Join-Path $root ".venv\Scripts\python.exe"
if (Test-Path $venvPython) {
    $pythonCmd = "`"$venvPython`""
} else {
    $pythonCmd = "python"
}

Write-Host "Starting backend (uvicorn) on http://127.0.0.1:8000 ..."
Start-Process powershell -ArgumentList @(
    "-NoExit", "-Command",
    "Set-Location `"$root`"; $pythonCmd -m uvicorn backend.main:app --reload --port 8000"
)

Write-Host "Starting frontend (Vite) on http://localhost:5173 ..."
Start-Process powershell -ArgumentList @(
    "-NoExit", "-Command",
    "Set-Location `"$root\frontend`"; npm run dev"
)

Write-Host "Both processes launched in separate windows. Close those windows to stop them."
