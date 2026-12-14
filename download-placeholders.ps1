# Download placeholder images using picsum.photos
$images = @(
    "heroSoftServe.jpg",
    "menuSoftServeDuo.jpg",
    "caramelLatteBoba.jpg",
    "taCreationMenu.jpg",
    "creationPistacheCup.jpg",
    "brownSugarBoba.jpg",
    "hibiscusBerryBoba.jpg",
    "agrumesTheVertBoba.jpg",
    "shopPrepEssaouira.jpg",
    "storefrontEssaouira.jpg",
    "menuToppingsBar.jpg",
    "essaouiraCoastalVibe.jpg"
)

$outputDir = "public\images"
$success = 0
$failed = 0

Write-Host "Downloading placeholder images..."
Write-Host ""

foreach ($filename in $images) {
    $outputPath = Join-Path $outputDir $filename
    # Using picsum for placeholder images (600x800 for product photos)
    $url = "https://picsum.photos/600/800"
    
    try {
        Write-Host "Downloading $filename..." -NoNewline
        Invoke-WebRequest -Uri $url -OutFile $outputPath -UseBasicParsing
        Write-Host " Success" -ForegroundColor Green
        $success++
        Start-Sleep -Milliseconds 200
    }
    catch {
        Write-Host " Failed" -ForegroundColor Red
        $failed++
    }
}

Write-Host ""
Write-Host "Downloaded $success placeholder images"
Write-Host "Replace these with your actual product images later"
