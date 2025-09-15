$baseUrl = "http://audiolang.info/it/audio/rualf/"
$start = 1
$end = 33

for ($i = $start; $i -le $end; $i++) {
    $file = "$i.mp3"
    $tail = "?_=$i"
    $url = $baseUrl + $file + $tail
    Write-Host "Downloading $file..."
    try {
        Invoke-WebRequest -Uri $url -OutFile $file
    } catch {
        Write-Host "Error downloading $file $_"
    }
}

Write-Host "All downloads complete."