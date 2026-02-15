$url = "https://hyrup.in/hyrup%20logo.png"
$output = "c:\Users\jaiad\Hyrup Clone\hyrup-client\public\hyrup-logo.png"
$dir = Split-Path $output
if (-not (Test-Path $dir)) {
    New-Item -ItemType Directory -Force -Path $dir
}
Invoke-WebRequest -Uri $url -OutFile $output
Write-Host "Downloaded logo to $output"
