param(
    [Parameter(Mandatory=$true)][ValidateSet('run','review')][string]$Action,
    [string]$Role,
    [string]$TaskFile,
    [string[]]$ContextFile = @(),
    [string]$RunId,
    [ValidateSet('geprueft','zurueckgegeben','eskaliert')][string]$Status,
    [string]$Note,
    [int]$MaxTokens = 4096
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$runs = Join-Path $root 'laeufe'
New-Item -ItemType Directory -Path $runs -Force | Out-Null
if ($Action -eq 'review') {
    if (-not $RunId -or -not $Status -or -not $Note) { throw 'RunId, Status und Note erforderlich.' }
    $path = Join-Path $runs "$RunId.json"
    $record = Get-Content -LiteralPath $path -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($record.status -ne 'antwort_erhalten') { throw 'Nur eingegangene Antworten können geprüft werden.' }
    $record.status = $Status
    $record.review = @{ at = (Get-Date).ToUniversalTime().ToString('o'); note = $Note }
    $record | ConvertTo-Json -Depth 12 | Set-Content -LiteralPath $path -Encoding UTF8
    Write-Output $path
    return
}
if (-not $Role -or -not $TaskFile) { throw 'Role und TaskFile erforderlich.' }
if ($MaxTokens -lt 128 -or $MaxTokens -gt 16384) { throw 'MaxTokens muss zwischen 128 und 16384 liegen.' }
$roles = Get-Content -LiteralPath (Join-Path $root 'rollen.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$instruction = $roles.PSObject.Properties[$Role]
if ($null -eq $instruction) { throw "Unbekannte Rolle: $Role" }
$task = Get-Content -LiteralPath $TaskFile -Raw -Encoding UTF8
$contexts = foreach ($file in $ContextFile) {
    "--- $((Resolve-Path -LiteralPath $file).Path) ---`n$(Get-Content -LiteralPath $file -Raw -Encoding UTF8)"
}
$id = (Get-Date -Format 'yyyyMMdd-HHmmss') + '-' + [guid]::NewGuid().ToString('N').Substring(0,8)
$path = Join-Path $runs "$id.json"
$record = [ordered]@{ id=$id; created_at=(Get-Date).ToUniversalTime().ToString('o'); role=$Role; model='qwen/qwen3.5-9b'; task=$task; context_files=@($ContextFile); status='angelegt'; review=$null }
$record | ConvertTo-Json -Depth 12 | Set-Content -LiteralPath $path -Encoding UTF8
$system = 'Du arbeitest am Abschluss- und Portfolio-Projekt Logistik Reporting. Bearbeite nur den Auftrag. Erfinde keine Quellen, Freigaben oder Testausführungen. Nenne Ergebnis, Begründung, Annahmen, tatsächliche Prüfungen und offene Punkte. Du kannst keine Entscheidungen des Auftraggebers ersetzen. Rolle: ' + $instruction.Value
$body = @{ model='qwen/qwen3.5-9b'; temperature=0.2; top_p=0.9; max_tokens=$MaxTokens; messages=@(@{role='system';content=$system},@{role='user';content=($task + "`n`nKontextdateien:`n" + ($contexts -join "`n`n"))}) } | ConvertTo-Json -Depth 8
try {
    $response = Invoke-RestMethod -Uri 'http://127.0.0.1:1234/v1/chat/completions' -Method Post -ContentType 'application/json' -Body $body -TimeoutSec 300
    $record.status = 'antwort_erhalten'
    $record.answer = $response.choices[0].message.content
    $record.finish_reason = $response.choices[0].finish_reason
    $record.usage = $response.usage
} catch {
    $record.status = 'fehler'
    $record.error = $_.Exception.Message
    $record | ConvertTo-Json -Depth 12 | Set-Content -LiteralPath $path -Encoding UTF8
    throw
}
$record | ConvertTo-Json -Depth 12 | Set-Content -LiteralPath $path -Encoding UTF8
Write-Output "Auftrag $id gespeichert. Prüfung ausstehend."
Write-Output $record.answer
