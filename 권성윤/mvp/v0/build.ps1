# index.src.html 의 상대 경로 그림(../...)을 줄여서 파일 안에 넣고 index.html 하나로 만든다.
# 고칠 때는 index.src.html 을 고치고 이 스크립트를 다시 돌린다:  powershell -File build.ps1
# (진솔/design/build-prototype.ps1 을 바탕으로 함)
Add-Type -AssemblyName System.Drawing
$dir = $PSScriptRoot
$src = [IO.File]::ReadAllText("$dir\index.src.html", [Text.Encoding]::UTF8)
$jpeg = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), 86L
$cache = @{}
# ../ 로 시작하는 팀 그림과 img/ 폴더 그림(문화평 webp 시안을 png로 바꾼 것)을 넣는다
$out = [regex]::Replace($src, '(["''])((?:\.\./|img/)[^"'']+\.(?:png|jpg|jpeg|webp|mp4))\1', {
  param($m)
  $rel = $m.Groups[2].Value
  # webp(진솔 굿즈 목업)는 System.Drawing이 못 읽어서 그대로 넣는다
  if (-not $cache.ContainsKey($rel) -and $rel -like '*.webp') {
    $cache[$rel] = 'data:image/webp;base64,' + [Convert]::ToBase64String([IO.File]::ReadAllBytes([IO.Path]::GetFullPath((Join-Path $dir $rel))))
  }
  # 12/4: 문화평이 정리한 춘설차 상품 사진(img/pack-*.jpg)은 줄이거나 다시 저장하지 않고 그대로 넣는다
  if (-not $cache.ContainsKey($rel) -and $rel -like 'img/pack-*') {
    $cache[$rel] = 'data:image/jpeg;base64,' + [Convert]::ToBase64String([IO.File]::ReadAllBytes([IO.Path]::GetFullPath((Join-Path $dir $rel))))
  }
  # 12/4 문화평: 설이 이야기 영상(img/film-*.mp4)과 그 포스터(.jpg)도 다시 저장하지 않고 그대로 넣는다
  if (-not $cache.ContainsKey($rel) -and $rel -like 'img/film-*') {
    $mime = if ($rel -like '*.mp4') { 'video/mp4' } else { 'image/jpeg' }
    $cache[$rel] = "data:$mime;base64," + [Convert]::ToBase64String([IO.File]::ReadAllBytes([IO.Path]::GetFullPath((Join-Path $dir $rel))))
  }
  if (-not $cache.ContainsKey($rel)) {
    $img = [Drawing.Image]::FromFile([IO.Path]::GetFullPath((Join-Path $dir $rel)))
    # 스티커 시안(sticker_mockup)은 칼선 효과에 투명 배경이 필요해서 PNG 그대로 줄인다 (진솔 build-prototype.ps1 과 같게)
    # 첫 화면 설이(img/seoli-hero.png)도 사진 위에 올라가서 누끼(투명 배경)를 지킨다 (12/3)
    $keepAlpha = $rel -like '*sticker_mockup*' -or $rel -like '*img/seoli-hero*' -or $rel -like '*img/favicon-*'
    $max = if ($rel -like '*img/favicon-*') { 64 } elseif ($rel -like '*teafield*' -or $rel -like '*img/tea-*') { 1280 } elseif ($rel -like '*img/hanok-*' -or $rel -like '*img/gallery*') { 960 } elseif ($rel -like '*img/seoli-hero*') { 480 } elseif ($keepAlpha) { 220 } else { 480 }   # 배경 사진은 크게
    $k = [Math]::Min(1.0, $max / [Math]::Max($img.Width, $img.Height))
    $bmp = New-Object Drawing.Bitmap ([int]($img.Width*$k)), ([int]($img.Height*$k))
    $g = [Drawing.Graphics]::FromImage($bmp); $g.InterpolationMode = 'HighQualityBicubic'
    if ($keepAlpha) { $g.Clear([Drawing.Color]::Transparent) } else { $g.Clear([Drawing.Color]::White) }
    $g.DrawImage($img, 0, 0, $bmp.Width, $bmp.Height)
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
  $m.Groups[1].Value + $cache[$rel] + $m.Groups[1].Value
})
# 결과는 한 단계 위 mvp 폴더에 둔다 (12/3 v0/index.html → mvp/index.html 로 옮김)
$outPath = [IO.Path]::GetFullPath("$dir\..\index.html")
[IO.File]::WriteAllText($outPath, $out, (New-Object Text.UTF8Encoding $false))
"그림 $($cache.Count)개, $([Math]::Round((Get-Item $outPath).Length/1KB)) KB → $outPath"
