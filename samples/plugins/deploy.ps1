# Installs the sample modules into Gizmo Server and restarts the service.
# Run in PowerShell as administrator. -Remove uninstalls the samples.
param([switch]$Remove)

$ErrorActionPreference = "Stop"
$plugins = "C:\Program Files\NETProjects\Gizmo Server\plugins"
$samples = "Gizmo.Samples.Hello", "Gizmo.Samples.TimePurchases"

# The service reports "Stopped" a little before its process exits,
# and until then the process keeps the module files locked.
$serverId = (Get-CimInstance Win32_Service -Filter "Name='GizmoService'").ProcessId
Stop-Service GizmoService
if ($serverId) { Wait-Process -Id $serverId -Timeout 30 -ErrorAction SilentlyContinue }

try {
    # the earlier test module is no longer needed
    if (Test-Path "$plugins\1Shot.Api") { Remove-Item "$plugins\1Shot.Api" -Recurse -Force; "Removed 1Shot.Api" }

    foreach ($name in $samples) {
        $target = Join-Path $plugins $name
        if (Test-Path $target) { Remove-Item $target -Recurse -Force }
        if (-not $Remove) {
            Copy-Item (Join-Path $PSScriptRoot "$name\bin\Release\net10.0") $target -Recurse
            "Installed $name"
        }
    }
}
finally {
    Start-Service GizmoService
    (Get-Service GizmoService).Status
}
