# 홈페이지 AI 그림 요청문 (12/3)

- 12/3 권성윤 결정: 사진이 없는 자리는 AI 그림으로 채운다. 페이지 아래에 "AI로 만들었어요"를 적는다
- 결은 Kiton처럼 조용한 고급스러움으로 간다. 자연광, 낮은 채도, 넓은 여백, 사람 얼굴은 넣지 않는다
- **실제 가게처럼 보이게 그리지 않는다.** 의재미술관 · 티 에디트의 실내 · 간판을 AI로 그리면 실제 장소로 오해할 수 있다. 장소 칸에는 찻잔 · 빛 · 산처럼 어디에나 있는 장면만 쓴다. 실제 장소 모습은 답사 사진으로 채운다
- 다 만든 그림은 이 폴더(`img/`)에 아래 파일 이름으로 넣는다. `index.src.html`에서 그림 경로만 바꾸면 된다

| 파일 이름 | 들어갈 자리 | 지금 채운 것 | 요청문 (영어) |
|---|---|---|---|
| `ai-uijae-cup.jpg` | 쉼터 · 의재미술관 카드 위 | 설이 그림 (seoli_21) | A single celadon-white tea bowl of pale green tea on a dark wooden table by a large window, soft morning light, misty mountain ridge blurred outside, ink-wash painting scroll faintly visible on the wall, quiet luxury, muted colors, minimal, no people, no text, no logos, 4:3 |
| `ai-teaedit-cup.jpg` | 쉼터 · 티 에디트 카드 위 | 설이 그림 (seoli_22) | A small glass teapot and two cups of amber and green tea on a linen cloth, late afternoon side light, warm wood and plaster tones, shallow depth of field, quiet luxury, minimal, no people, no text, no logos, 4:3 |
| `ai-forest-path.jpg` | 걷는 길 지도 뒤 | 직접 그린 길 그림 | A gentle uphill forest trail in a Korean mountain in early spring, stone steps and soft moss, light mist between trees, calm and airy, desaturated greens, wide landscape, no people, no text, 16:7 |
| `ai-cups-two.jpg` | 맛 카드 위 (선택) | 컵 그림 (SVG) | Two identical white porcelain tea bowls side by side from above, one pale green tea, one amber fermented tea, thin steam, ivory paper background, editorial still life, quiet luxury, no text, 16:9 |

## 12/3 추가: 맛 칸 찻잔 두 장 (권성윤 결정: AI 그림으로)

- 맛 칸은 카드가 두 장이라 그림도 한 장씩 따로 만든다. 두 장은 같은 잔 · 같은 각도 · 같은 빛으로 맞춘다
- 정사각형(1:1), 배경은 상아색으로 비워 둔다. 카드 위에서 컵 그림(SVG) 자리를 그대로 바꾼다

| 파일 이름 | 들어갈 자리 | 요청문 (영어) |
|---|---|---|
| `ai-cup-green.jpg` | 맛 칸 · 녹차 카드 앞면 | A single white porcelain tea bowl filled with pale yellow-green green tea, seen from a 45-degree angle, a few loose green tea leaves beside it, thin wisp of steam, soft natural window light from the left, plain ivory background with lots of empty space, editorial still life, quiet luxury, muted colors, no people, no text, no logos, square 1:1 |
| `ai-cup-fermented.jpg` | 맛 칸 · 발효차 카드 앞면 | The same white porcelain tea bowl, same angle and lighting, filled with clear amber-brown fermented tea, a few dark twisted tea leaves beside it, thin wisp of steam, soft natural window light from the left, plain ivory background with lots of empty space, editorial still life, quiet luxury, muted colors, no people, no text, no logos, square 1:1 |

- 차 색 기준: 녹차는 맑은 연두 · 옅은 노랑, 발효차는 맑은 호박색. 너무 진하거나 탁하면 다시 뽑는다

- 확인할 것: 그림 안에 글자 · 상표가 생기지 않았는지, 차 색이 실제 춘설녹차 · 발효차와 너무 다르지 않은지
