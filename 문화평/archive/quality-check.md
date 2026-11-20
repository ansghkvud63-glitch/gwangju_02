# 메타데이터 품질 점검 (11/17)

- 대상 파일: `문화평/archive/all-metadata.csv` (46행, 팀원 4명 my-metadata.csv를 합친 파일). CSV는 고치지 않았다
- 대상(장소·가게)은 CSV에 열이 없어서 각 정리 파일의 제목과 요약을 보고 대표 대상을 하나씩 정했다. 인물·작품·상품·일반 지식 자료는 대상에서 뺐다

## ① 빈칸이 있거나 자료기준일이 '미표시'인 행 (11건)

| 파일명 | 해당 열 | 수집자 |
|---|---|---|
| image-heobaekryeon-chrysanthemum.md | 자료기준일 (미표시) | 문화평 |
| image-heobaekryeon-eagle-painting.md | 자료기준일 (미표시) | 문화평 |
| image-yellow-tea-processing.md | 자료기준일 (미표시) | 문화평 |
| image-uijae-forest-lounge.md | 자료기준일 (미표시) | 진솔 |
| image-uijae-lit-gallery.md | 자료기준일 (미표시) | 진솔 |
| image-uijae-misty-hill.md | 자료기준일 (미표시) | 진솔 |
| image-uijae-studio-corner.md | 자료기준일 (미표시) | 진솔 |
| image-boseong-snowy-tea-garden.md | 자료기준일 (미표시) | 권성윤 |
| image-mudeungsan-autumn-path.md | 자료기준일 (미표시) | 권성윤 |
| image-storytelling-gwangju-tour.md | 자료기준일 (미표시) | 권성윤 |
| post-gwangju-tea-meditation-cafe.md | 자료기준일 (미표시) | 권성윤 |

- 빈칸인 칸은 0개, 자료기준일 '미표시'는 11개다

## ② 중복 후보 (50쌍)

| 파일명 2개 | 이유 | 수집자 |
|---|---|---|
| image-uijae-museum-entrance.md, image-uijae-museum-ramp.md | 종류(사진)와 대상(의재미술관) 같음 | 문화평 |
| image-uijae-museum-entrance.md, image-uijae-forest-lounge.md | 종류(사진)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| image-uijae-museum-entrance.md, image-uijae-lit-gallery.md | 종류(사진)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| image-uijae-museum-entrance.md, image-uijae-misty-hill.md | 종류(사진)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| image-uijae-museum-entrance.md, image-uijae-studio-corner.md | 종류(사진)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| image-uijae-museum-ramp.md, image-uijae-forest-lounge.md | 종류(사진)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| image-uijae-museum-ramp.md, image-uijae-lit-gallery.md | 종류(사진)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| image-uijae-museum-ramp.md, image-uijae-misty-hill.md | 종류(사진)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| image-uijae-museum-ramp.md, image-uijae-studio-corner.md | 종류(사진)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-heobaekryeon-ink-world.md, post-uijae-forest-museum.md | 종류(글)와 대상(의재미술관) 같음 | 문화평 |
| post-heobaekryeon-ink-world.md, post-uijae-forest-view-tea.md | 종류(글)와 대상(의재미술관) 같음 | 문화평 |
| post-heobaekryeon-ink-world.md, post-mudeung-friends-trip.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-heobaekryeon-ink-world.md, post-uijae-autumn-visit.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-heobaekryeon-ink-world.md, post-uijae-city-tea-exhibit.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-heobaekryeon-ink-world.md, post-uijae-gwangju-pick.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-heobaekryeon-ink-world.md, post-uijae-rainy-visit.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-uijae-forest-museum.md, post-uijae-forest-view-tea.md | 종류(글)와 대상(의재미술관) 같음 | 문화평 |
| post-uijae-forest-museum.md, post-mudeung-friends-trip.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-uijae-forest-museum.md, post-uijae-autumn-visit.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-uijae-forest-museum.md, post-uijae-city-tea-exhibit.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-uijae-forest-museum.md, post-uijae-gwangju-pick.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-uijae-forest-museum.md, post-uijae-rainy-visit.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-uijae-forest-view-tea.md, post-mudeung-friends-trip.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-uijae-forest-view-tea.md, post-uijae-autumn-visit.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-uijae-forest-view-tea.md, post-uijae-city-tea-exhibit.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-uijae-forest-view-tea.md, post-uijae-gwangju-pick.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| post-uijae-forest-view-tea.md, post-uijae-rainy-visit.md | 종류(글)와 대상(의재미술관) 같음 | 문화평, 진솔 |
| video-chunseol-tea-field-night.md, video-mudeungsan-art-stay-tourism.md | 종류(영상)와 대상(무등산 춘설차 밭·춘설헌 (동구 관광 계획)) 같음 | 문화평, 권성윤 |
| image-uijae-forest-lounge.md, image-uijae-lit-gallery.md | 종류(사진)와 대상(의재미술관) 같음 | 진솔 |
| image-uijae-forest-lounge.md, image-uijae-misty-hill.md | 종류(사진)와 대상(의재미술관) 같음 | 진솔 |
| image-uijae-forest-lounge.md, image-uijae-studio-corner.md | 종류(사진)와 대상(의재미술관) 같음 | 진솔 |
| image-uijae-lit-gallery.md, image-uijae-misty-hill.md | 종류(사진)와 대상(의재미술관) 같음 | 진솔 |
| image-uijae-lit-gallery.md, image-uijae-studio-corner.md | 종류(사진)와 대상(의재미술관) 같음 | 진솔 |
| image-uijae-misty-hill.md, image-uijae-studio-corner.md | 종류(사진)와 대상(의재미술관) 같음 | 진솔 |
| post-mudeung-friends-trip.md, post-uijae-autumn-visit.md | 종류(글)와 대상(의재미술관) 같음 | 진솔 |
| post-mudeung-friends-trip.md, post-uijae-city-tea-exhibit.md | 종류(글)와 대상(의재미술관) 같음 | 진솔 |
| post-mudeung-friends-trip.md, post-uijae-gwangju-pick.md | 종류(글)와 대상(의재미술관) 같음 | 진솔 |
| post-mudeung-friends-trip.md, post-uijae-rainy-visit.md | 종류(글)와 대상(의재미술관) 같음 | 진솔 |
| post-uijae-autumn-visit.md, post-uijae-city-tea-exhibit.md | 종류(글)와 대상(의재미술관) 같음 | 진솔 |
| post-uijae-autumn-visit.md, post-uijae-gwangju-pick.md | 종류(글)와 대상(의재미술관) 같음 | 진솔 |
| post-uijae-autumn-visit.md, post-uijae-rainy-visit.md | 종류(글)와 대상(의재미술관) 같음 | 진솔 |
| post-uijae-city-tea-exhibit.md, post-uijae-gwangju-pick.md | 종류(글)와 대상(의재미술관) 같음 | 진솔 |
| post-uijae-city-tea-exhibit.md, post-uijae-rainy-visit.md | 종류(글)와 대상(의재미술관) 같음 | 진솔 |
| post-uijae-gwangju-pick.md, post-uijae-rainy-visit.md | 종류(글)와 대상(의재미술관) 같음 | 진솔 |
| video-jeungsimsa-uijae-tour.md, video-uijae-architecture-shorts.md | 종류(영상)와 대상(의재미술관) 같음 | 진솔 |
| video-jeungsimsa-uijae-tour.md, video-uijae-museum-tour.md | 종류(영상)와 대상(의재미술관) 같음 | 진솔 |
| video-jeungsimsa-uijae-tour.md, video-uijae-tea-bread-shorts.md | 종류(영상)와 대상(의재미술관) 같음 | 진솔 |
| video-uijae-architecture-shorts.md, video-uijae-museum-tour.md | 종류(영상)와 대상(의재미술관) 같음 | 진솔 |
| video-uijae-architecture-shorts.md, video-uijae-tea-bread-shorts.md | 종류(영상)와 대상(의재미술관) 같음 | 진솔 |
| video-uijae-museum-tour.md, video-uijae-tea-bread-shorts.md | 종류(영상)와 대상(의재미술관) 같음 | 진솔 |

- URL이 같은 쌍은 0쌍이다. 나머지는 같은 곳을 다룬 자료라 내용(방문 시기·관점)이 다를 수 있어, 지울지는 내용을 보고 정한다

## ③ 저작권이 '확인필요'인 행의 수집자별 개수

| 수집자 | 확인필요 수 |
|---|---|
| 문화평 | 12 |
| 진솔 | 10 |
| 권성윤 | 9 |
| 길이지 | 1 |
| **합계** | **32** |
