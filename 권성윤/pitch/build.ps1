# deck.html 의 그림(진솔 폴더 상대 경로)을 모두 파일 안에 넣어 deck-onefile.html 한 파일로 만든다.
# 고칠 때는 deck.html 을 고치고 다시 돌린다:  powershell -File build.ps1
Add-Type -AssemblyName System.Drawing
$dir = $PSScriptRoot
$src = [IO.File]::ReadAllText("$dir\deck.html", [Text.Encoding]::UTF8)
$jpeg = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), 86L
$cache = @{}
$out = [regex]::Replace($src, '(url\(|src="|poster=")([^")]+\.(?:png|jpg|jpeg|webp|mp4))', {
  param($m)
  $rel = $m.Groups[2].Value
  if (-not $cache.ContainsKey($rel)) {
    $full = [IO.Path]::GetFullPath((Join-Path $dir $rel))
    if ($rel -like '*.webp') {
      $cache[$rel] = 'data:image/webp;base64,' + [Convert]::ToBase64String([IO.File]::ReadAllBytes($full))
    } elseif ($rel -like '*.mp4') {
      # 12/4 문화평 설이 찻방 영상: 원본 그대로 넣는다 (약 8MB)
      $cache[$rel] = 'data:video/mp4;base64,' + [Convert]::ToBase64String([IO.File]::ReadAllBytes($full))
    } elseif ($rel -like '*v3m-*') {
      # 12/4 휴대폰 화면 캡처(3배, 1170x2532)는 글씨가 뭉개지지 않게 PNG 그대로 넣는다
      $cache[$rel] = 'data:image/png;base64,' + [Convert]::ToBase64String([IO.File]::ReadAllBytes($full))
    } else {
      $img = [Drawing.Image]::FromFile($full)
      # 투명 배경이 있는 PNG(설이 누끼 · 스티커)는 PNG로, 휴대폰 화면 캡처는 JPEG로, 사진은 JPEG로 줄인다
      $alpha = $rel -like '*.png' -and $rel -notlike '*v2m-*' -and $rel -notlike '*v3m-*'
      $max = if ($rel -like '*turnaround*') { 3000 } elseif ($rel -like '*v2m-*' -or $rel -like '*v3m-*') { 1688 } elseif ($alpha) { 700 } else { 1920 }
      $k = [Math]::Min(1.0, $max / [Math]::Max($img.Width, $img.Height))
      $bmp = New-Object Drawing.Bitmap ([int]($img.Width*$k)), ([int]($img.Height*$k))
      $g = [Drawing.Graphics]::FromImage($bmp); $g.InterpolationMode = 'HighQualityBicubic'
      if ($alpha) { $g.Clear([Drawing.Color]::Transparent) } else { $g.Clear([Drawing.Color]::White) }
      $g.DrawImage($img, 0, 0, $bmp.Width, $bmp.Height)
      $ms = New-Object IO.MemoryStream
      if ($alpha) { $bmp.Save($ms, [Drawing.Imaging.ImageFormat]::Png); $cache[$rel] = 'data:image/png;base64,' + [Convert]::ToBase64String($ms.ToArray()) }
      else { $bmp.Save($ms, $jpeg, $ep); $cache[$rel] = 'data:image/jpeg;base64,' + [Convert]::ToBase64String($ms.ToArray()) }
      $g.Dispose(); $bmp.Dispose(); $img.Dispose()
    }
  }
  $m.Groups[1].Value + $cache[$rel]
})
$outPath = "$dir\deck-onefile.html"
[IO.File]::WriteAllText($outPath, $out, (New-Object Text.UTF8Encoding $false))
"그림 $($cache.Count)개, $([Math]::Round((Get-Item $outPath).Length/1KB)) KB → $outPath"
