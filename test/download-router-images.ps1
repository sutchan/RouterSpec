# Filename: download-router-images.ps1
# Version: v1.1.0
# Description: Download router product images from official websites

$ErrorActionPreference = "Continue"

# Target directory
$targetDir = "e:\Github\RouterSpec\public\routers"

# Ensure directory exists
if (-not (Test-Path $targetDir)) {
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
}

# Router images mapping - using reliable CDN URLs
$routerImages = @{
    "asus-rt-ax86u-pro.jpg" = @(
        "https://dlcdnimg.asus.com/websites/global/products/RT-AX86U%20Pro/img/RT-AX86U-Pro.png"
    )
    "tp-link-archer-be800.jpg" = @(
        "https://static.tp-link.com/upload/product/2023/202301/20230130/Archer%20BE800.jpg"
    )
    "netgear-rax120.jpg" = @(
        "https://www.downloads.netgear.com/files/GDC/RAX120/RAX120_01.png"
    )
    "xiaomi-ax9000.jpg" = @(
        "https://cdn.cnbj1.fds.api.mi-img.com/mi-com-product/fly-mic/xiaomi-router-ax9000/overview/m/section1-1.png"
    )
    "ubiquiti-udm-pro.jpg" = @(
        "https://cdn.ui.com/photos/udm-pro-front.png"
    )
    "mikrotik-rb5009.jpg" = @(
        "https://i.mt.lv/cdn/product_files/rb5009ug-s-in_main.png"
    )
}

function Download-Image {
    param (
        [string]$FileName,
        [array]$Urls
    )
    
    $targetPath = Join-Path $targetDir $FileName
    $downloaded = $false
    
    foreach ($url in $Urls) {
        try {
            Write-Host "Attempting to download from: $url"
            
            # Use WebClient for simpler download
            $webClient = New-Object System.Net.WebClient
            $webClient.Headers.Add("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")
            $webClient.Headers.Add("Accept", "image/webp,image/apng,image/*,*/*;q=0.8")
            $webClient.Headers.Add("Referer", [System.IO.Path]::GetDirectoryName($url))
            
            $webClient.DownloadFile($url, $targetPath)
            
            if ((Test-Path $targetPath) -and (Get-Item $targetPath).Length -gt 0) {
                Write-Host "Successfully downloaded: $FileName" -ForegroundColor Green
                $downloaded = $true
                break
            }
        }
        catch {
            Write-Host "Failed to download from $url : $($_.Exception.Message)" -ForegroundColor Yellow
        }
    }
    
    if (-not $downloaded) {
        Write-Host "Failed to download: $FileName from all sources" -ForegroundColor Red
    }
    
    return $downloaded
}

# Download all images
Write-Host "Starting router image download..." -ForegroundColor Cyan
Write-Host "Target directory: $targetDir"
Write-Host ""

$results = @{}
foreach ($fileName in $routerImages.Keys) {
    $results[$fileName] = Download-Image -FileName $fileName -Urls $routerImages[$fileName]
}

Write-Host ""
Write-Host "Download Summary:" -ForegroundColor Cyan
foreach ($fileName in $results.Keys) {
    $status = if ($results[$fileName]) { "SUCCESS" } else { "FAILED" }
    $color = if ($results[$fileName]) { "Green" } else { "Red" }
    Write-Host "  $fileName : $status" -ForegroundColor $color
}

# List downloaded files
Write-Host ""
Write-Host "Files in target directory:" -ForegroundColor Cyan
Get-ChildItem $targetDir -ErrorAction SilentlyContinue | ForEach-Object {
    Write-Host "  $($_.Name) - $([math]::Round($_.Length / 1KB, 2)) KB"
}
