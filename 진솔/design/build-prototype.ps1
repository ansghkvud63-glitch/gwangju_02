# my-prototype.src.html 의 상대 경로 이미지(../...)를 줄여서 파일 안에 넣고 my-prototype.html 하나로 만든다.
# 고칠 때는 src 파일을 고치고 이 스크립트를 다시 돌린다:  powershell -File build-prototype.ps1
Add-Type -AssemblyName System.Drawing
$dir = $PSScriptRoot
$src = [IO.File]::ReadAllText("$dir\my-prototype.src.html", [Text.Encoding]::UTF8)
$jpeg = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), 86L
$cache = @{}

function Get-DataUri([string]$rel) {
  if (-not $cache.ContainsKey($rel)) {
    $path = [IO.Path]::GetFullPath((Join-Path $dir $rel))
    $img = [Drawing.Image]::FromFile($path)
    # 스티커 시안(sticker_mockup)은 칼선 효과에 투명 배경이 필요해서 PNG 그대로 줄인다
    $keepAlpha = $rel -like '*sticker_mockup*'
    $max = if ($rel -like '*two-shot*' -or $rel -like '*teafield*') { 1400 } elseif ($keepAlpha) { 300 } else { 480 }
    $k = [Math]::Min(1.0, $max / [Math]::Max($img.Width, $img.Height))
    $w = [int]($img.Width * $k); $h = [int]($img.Height * $k)
    $bmp = New-Object Drawing.Bitmap $w, $h
    $g = [Drawing.Graphics]::FromImage($bmp)
    if ($keepAlpha) { $g.Clear([Drawing.Color]::Transparent) } else { $g.Clear([Drawing.Color]::White) }
    $g.InterpolationMode = 'HighQualityBicubic'
    $g.DrawImage($img, 0, 0, $w, $h)
    $ms = New-Object IO.MemoryStream
    if ($keepAlpha) {
      $bmp.Save($ms, [Drawing.Imaging.ImageFormat]::Png)
      $cache[$rel] = 'data:image/png;base64,' + [Convert]::ToBase64String($ms.ToArray())
    } else {
      $bmp.Save($ms, $jpeg, $ep)
      $cache[$rel] = 'data:image/jpeg;base64,' + [Convert]::ToBase64String($ms.ToArray())
    }
    $g.Dispose(); $bmp.Dispose(); $img.Dispose()
  }
  $cache[$rel]
}

# "../x.png" (HTML) 와 '../x.png' (스크립트) 둘 다 바꾼다
$out = [regex]::Replace($src, '(["''])(\.\./[^"'']+\.(?:png|jpg|jpeg))\1', {
  param($m) $m.Groups[1].Value + (Get-DataUri $m.Groups[2].Value) + $m.Groups[1].Value
})
[IO.File]::WriteAllText("$dir\my-prototype.html", $out, (New-Object Text.UTF8Encoding $false))
"이미지 $($cache.Count)개, $([Math]::Round((Get-Item "$dir\my-prototype.html").Length/1KB)) KB"
