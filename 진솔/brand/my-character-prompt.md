# 진솔 캐릭터 프롬프트 — 설이 · 차 신선 (11/19)

- 작성: 진솔 · 2026-11-19
- 함께 보는 파일: `brand/character-guide.md` (설이 가이드), `brand/team-world-bible.md` (팀 세계관)
- 이미지는 모두 AI(제미나이)로 만들었다. 장면과 '어디서 왔나'는 모두 (상상)이다
- 이 파일의 예전 이름은 `two-shot-prompts.md`다

> **지킬 것**
> - 차 신선은 허백련 선생 본인이 아니다. 얼굴은 특정 인물이 아니라 전형적인 산신령으로 만든다 (`brand/brand-skill.md` 5장)
> - 실제 사람과 이미 있는 캐릭터를 닮게 그리지 않는다
> - 붉은 낙관은 설이 가슴에만 찍는다

| 캐릭터 | 이름 | 시트 이미지 | 투샷 이미지 |
|---|---|---|---|
| 다람쥐 | **설이** | `character-sheet.png` | `two-shot-1-tearoom.png`, `two-shot-3-teafield.png`, `two-shot-4-teapot.png`, `two-shot-5-porch.png` |
| 산신령 할아버지 | **차 신선** (설이는 **스승님**이라 부름) | `sage-sheet.png` | 〃 |

---

## 1. 설이

![설이 시트](character-sheet.png)

| 항목 | 내용 |
|---|---|
| 종류 | 다람쥐. 차 신선의 영물 제자 (상상) |
| 그림체 | 3D 피규어·소프트 비닐 느낌, 무광 클레이 질감, 몸 무늬만 수묵 붓 터치 |
| 대표 색 | 크림 `#F3EEE3` · 먹 `#222222` · 찻잎 연두 `#7CB342`, 낙관 빨강 `#B8322A`(가슴 도장) |
| 외형·소품 | 약 2등신, 빵빵한 볼, 이마 먹줄 3줄, 붓 꼬리(흰 털 → 먹 끝, 갈색 나무 띠), 가슴 낙관, 입에 문 찻잎 |
| 자세한 설정 | `brand/character-guide.md` |

### 1-1. 시트 요청문 (처음부터 만들 때)

```
캐릭터 설정 시트 한 장, 따뜻한 미색 한지 느낌의 단색 배경, 글자 없음.

캐릭터: '설이', 작고 통통한 다람쥐, 약 2등신, 머리가 크고 볼이 빵빵함.
말랑한 3D 피규어 질감, 무광. 몸은 크림색(#F3EEE3), 이마에 먹색(#222222) 붓 터치 줄무늬 3줄,
눈가에 먹색 아이라인, 등과 옆구리에도 붓으로 그은 듯한 먹 줄무늬.
크고 까만 눈에 작은 별 모양 하이라이트, 분홍 코, 귀 안쪽 분홍.
꼬리는 커다란 서예 붓 모양: 흰 털에서 끝으로 갈수록 먹색, 꼬리 뿌리에 갈색 나무 붓대 띠.
가슴에 작은 붉은 낙관 도장(#B8322A). 입에 찻잎 두세 장을 물고 있음. 옷 없음.

배치:
윗줄 — 전신 4방향: 정면, 3/4 측면, 완전 측면, 뒷면. 모두 같은 크기, 차렷 자세.
아랫줄 — 얼굴 클로즈업(활짝 웃음), 잠든 얼굴, 상반신(가슴 위, 찻잎을 앞발로 들고 미소), 얼굴 클로즈업(놀람).
모든 컷에서 비율·무늬·색·붓 꼬리가 똑같을 것. 부드러운 스튜디오 조명, 옅은 바닥 그림자.

피할 것: 실존 인물, 기존 애니메이션·게임·캐릭터 상품의 다람쥐나 햄스터와 닮은 모습,
옷, 글자, 워터마크, 사람 손, 사실적인 털 묘사.
```

### 1-2. 시트 수정 요청문 (상반신·잠든 얼굴 추가)

```
첨부한 캐릭터 시트를 그대로 유지하고, 아래 부분만 바꿔 줘.
캐릭터의 비율, 몸 색, 먹 줄무늬, 붓 꼬리, 가슴의 붉은 낙관, 배경색, 조명, 3D 피규어 질감은 절대 바꾸지 마.

- 아랫줄의 웅크려 자는 전신 컷은 얼굴만 보이는 잠든 얼굴 클로즈업으로 바꾸고,
  그 오른쪽에 상반신 컷을 하나 더 넣어서 아랫줄을 4컷(웃음 · 잠든 얼굴 · 상반신 · 놀람)으로 만들어 줘.
- 상반신 컷: 가슴 위까지 보이는 정면 구도, 두 앞발로 찻잎 한 장을 가슴 앞에 들고 살짝 미소, 가슴의 붉은 낙관이 보이게.

피할 것: 글자, 워터마크, 옷, 사람 손, 새 캐릭터 추가, 실존 인물이나 기존 캐릭터와 닮은 모습.
```

---

## 2. 차 신선

![차 신선 시트](sage-sheet.png)

| 항목 | 내용 |
|---|---|
| 종류 | 사람. 차를 대접하다 등선한 뒤 다시 내려온 산신령 느낌의 흰 수염 할아버지 (상상, `team-world-bible.md` 3-1) |
| 그림체 | 설이와 같은 3D 피규어, 무광 클레이 질감 |
| 몸 비율 | 약 3~3.5등신. 설이 머리가 스승 무릎 조금 위에 온다 |
| 얼굴·머리 | 가늘게 뜬 느긋한 미소, 발그레한 볼, 길게 늘어진 흰 눈썹, 가슴까지 오는 흰 수염(끝에 먹이 살짝 번진 붓털 느낌), 정수리 상투 |
| 옷 | 크림색 도포, 소매·자락 끝이 먹물에 번진 듯 회흑색, 연한 먹색 허리끈, 짚신 |
| 소품 | 흙빛 찻주전자와 찻잔, 허리춤 찻잎 주머니(연두), 발밑 옅은 구름 |
| 뺀 것 | 지팡이(기존 신선·마법사 캐릭터와 닮기 쉬움), 붉은색(설이 낙관과 겹침), 금색 장신구 |

### 2-1. 시트 요청문 (제미나이용, 설이 시트 첨부)

```
Using the attached character sheet of the squirrel "Seoli" as the style reference, create a new character sheet in exactly the same art style, lighting, and background.

Create a single landscape character turnaround sheet on a plain warm ivory background with a subtle Korean hanji paper texture. No text, no labels, no watermark.

The character is a kind, gentle old mountain sage — a "tea immortal" — in the archetypal style of a Korean mountain spirit (sansinryeong). He is a soft, stylized 3D vinyl figure with a matte clay texture, about 3 to 3.5 heads tall, with a slightly large head and a round, cozy body. His face must be a generic, archetypal mountain-sage face, not resembling any real or historical person.

Face: narrow, relaxed smiling eyes, a round nose, and rosy cheeks. Long, fluffy white eyebrows droop down past the sides of his eyes. A long white beard flows down to his chest, and its tips fade into soft charcoal ink (#222222), like the bristles of a calligraphy brush. His white hair is tied in a small topknot.

Outfit: a loose cream-colored robe (#F3EEE3) whose sleeves and hem look as if they were dipped in ink, fading into soft charcoal gray. A thin gray sash at the waist. Bare feet or straw sandals.

Props: he holds a small earthen teapot in one hand and a teacup in the other, with white steam rising from the cup. A small pouch with a few fresh green tea leaves (#7CB342) hangs at his waist. Faint white clouds, like tea steam, swirl softly around his feet to show he is an immortal. Use no red anywhere.

Layout:
Top row: four full-body views at the same scale — front, three-quarter, side profile, and back — each holding the teapot and teacup.
Bottom row, from left to right:
1. A half-body shot of him pouring tea into the cup with a warm smile.
2. A face close-up laughing heartily, his eyes curved like crescent moons.
3. A face close-up with his eyes gently closed, savoring the aroma of the tea.
4. A height comparison: the sage standing in front view next to Seoli, the squirrel from the attached image, also in front view. Seoli's head reaches just above the sage's knee. Both characters share the same style, texture, and lighting.

Keep his proportions, beard, robe pattern, and colors identical in every panel. Soft studio lighting with faint floor shadows.

Avoid: resemblance to any real or historical person, and resemblance to existing old-man, wizard, or immortal characters from animation, games, or films. No walking staff, no gold accessories, no red color, no text, no realistic skin wrinkles or realistic hair strands.
```

---

## 3. 투샷 (설이 × 차 신선)

### 결과 이미지 (2차 수정본)

| 파일 | 내용 | 남은 점 |
|---|---|---|
| `sage-sheet.png` | 차 신선 캐릭터 시트 (전신 4방향, 상반신, 얼굴 2, 설이와 키 비교) | 키 비교 컷의 설이 꼬리가 붓 모양보다 일반 꼬리에 가까움 |
| `two-shot-1-tearoom.png` | ① 다실에서 차 건네기 | 낙관이 가슴과 발에 두 개, 붓 꼬리가 몸보다 지나치게 큼 |
| `two-shot-3-teafield.png` | ③ 봄 차밭에서 첫 잎 모으기 | 붓 꼬리가 몸보다 지나치게 큼 |
| `two-shot-4-teapot.png` | ④ 차 따르는 법을 배우는 설이 | 거의 시트와 같음 |
| `two-shot-5-porch.png` | ⑤ 하루 끝, 나란히 쉬기 | 낙관이 설이가 아니라 스승 옷에 찍힘 |

![차 신선 시트](sage-sheet.png)

| | |
|---|---|
| ![① 다실](two-shot-1-tearoom.png) | ![③ 차밭](two-shot-3-teafield.png) |
| ![④ 찻주전자](two-shot-4-teapot.png) | ![⑤ 툇마루](two-shot-5-porch.png) |

### 보내는 법

1. 설이 시트(`brand/character-sheet.png`)와 차 신선 시트를 둘 다 첨부한다.
2. **공통 앞부분** 뒤에 장면 하나를 이어 붙여 보낸다.

### 공통 앞부분

```
Using the two attached character sheets as references — the squirrel "Seoli" and the old mountain sage "tea immortal" — create one scene illustration with both characters, keeping their designs, proportions, colors, and soft matte 3D vinyl-figure style exactly the same as the sheets. Seoli's head reaches just above the sage's knee. Soft natural lighting, gentle depth of field, landscape 16:9. No text, no watermark, no other people.
```

### 장면

| 번호 | 장면 | 쓰기 좋은 곳 |
|---|---|---|
| ① | 다실에서 차 건네기 | 표지, 대표 이미지 |
| ② | 숲길에서 손님 맞이하러 나서기 | 길 안내, 방문 유도 |
| ③ | 봄 차밭에서 첫 잎 모으기 | 봄 시즌, 가족객 |
| ④ | 차 따르는 법을 배우는 설이 | 설이의 꿈(성장 이야기) |
| ⑤ | 하루 끝, 나란히 쉬기 | 지친 현대인 대상 콘텐츠 |

#### ① 다실에서 차 건네기

```
Scene: inside a small, quiet traditional Korean tea room with paper sliding doors and a low wooden table. The sage sits cross-legged and pours tea into a cup with a calm smile. Seoli sits on the table edge holding a tea leaf, looking up at him with sparkling eyes. Steam rises from the cup. Warm afternoon light through the paper doors.
```

#### ② 숲길에서 손님 맞이하러 나서기

```
Scene: at the doorway of a tea room on a misty mountain slope. The sage stands inside the door holding his teapot, gently nodding. Seoli is already outside on the forest path, turning back with one paw raised as if saying "I'll bring them!", its brush tail swaying. Tea fields and pine forest fade into soft mist behind.
```

#### ③ 봄 차밭에서 첫 잎 모으기

```
Scene: a terraced green tea field on a mountainside in early spring, with traces of melting snow. Seoli's cheeks are stuffed full of fresh tea leaves while it holds up one more leaf proudly. The sage stands beside it laughing heartily, his eyes curved like crescent moons, holding a small bamboo basket.
```

#### ④ 차 따르는 법을 배우는 설이

```
Scene: in the tea room, Seoli stands on the low table trying to lift the sage's teapot with both paws, wobbling with effort and a determined face. The sage sits beside it, one hand hovering just beneath the teapot to catch it, smiling patiently.
```

#### ⑤ 하루 끝, 나란히 쉬기

```
Scene: on the wooden porch of the tea room at dusk, the mountain glowing orange and soft purple. The sage sits with his eyes gently closed, holding a warm teacup. Seoli is curled up asleep against his robe, hugging its brush tail. A thin line of steam rises from the cup.
```

### 잘 안 나올 때 이어서 보낼 수정 요청

| 문제 | 수정 요청 |
|---|---|
| 둘의 그림체가 다름 | `Make both characters the same matte clay vinyl-figure style as in the attached sheets.` |
| 설이가 너무 큼 | `Make Seoli smaller: its head should reach just above the sage's knee.` |
| 배경이 너무 화려함 | `Simplify the background: fewer objects, softer colors, more empty space.` |

---

### 설이 고정 문장

1차 투샷에서 설이가 시트와 다르게 나왔다. 다음부터는 **공통 앞부분 바로 뒤에** 이 문장을 붙인다.

| 1차에서 틀린 점 | 고정 문장에서 잡는 부분 |
|---|---|
| 붓 꼬리·나무 띠가 사라짐 (4장 모두) | 꼬리 = 붓, 나무 띠는 항상 보이게 |
| 낙관이 발·꼬리에 찍힘 | 낙관은 가슴 가운데 하나만 |
| 이마 먹줄이 옅거나 너구리 눈 띠로 바뀜 | 이마 굵은 먹줄 3줄, 눈 띠 금지 |
| 얼굴이 갸름해짐 | 아래로 퍼진 빵빵한 볼 |

```
Seoli must match the attached sheet exactly:
- a chubby squirrel about 2 heads tall, cream body, very puffy round cheeks that bulge outward below the eyes
- three bold black ink brush strokes on the forehead, black ink eyeliner, ink brush stripes on the back and sides
- big glossy black eyes with a small white star-shaped highlight
- short triangular ears with black ink tips
- the tail is a large calligraphy brush: white bristles fading to a black ink tip, with a dark brown wooden band wrapped around the base of the tail. This wooden band must always be visible.
- one small red square seal stamp in the center of the chest only. Never on the tail, feet, or anywhere else.
Do not make Seoli look like a raccoon, fox, or cat.
```

### 1차 투샷 고치기 (1~4번)

**첨부 순서**: 고칠 사진 → 설이 시트(`brand/character-sheet.png`). 4번만 다시 뽑는 것이라 설이 시트와 차 신선 시트를 첨부한다.

| 번호 | 장면 | 할 일 |
|---|---|---|
| 1 | 다실에서 찻주전자 드는 설이 (장면 ④) | 고치기 |
| 2 | 툇마루에서 잠든 설이 (장면 ⑤) | 고치기 |
| 3 | 다실에서 차 따르는 스승, 찻잎 든 설이 (장면 ①) | 고치기 |
| 4 | 봄 차밭 (장면 ③) | 다시 뽑기. 설이가 너구리처럼 나옴 |

#### 1번: 다실에서 찻주전자 드는 설이

```
Edit the first attached image. Keep the scene, the sage, the table, the background, the lighting, and Seoli's pose and struggling expression exactly the same. Only redraw Seoli so it matches the second attached character sheet:
- make the face rounder with very puffy round cheeks that bulge outward below the eyes
- three bold black ink brush strokes on the forehead, black ink eyeliner, big glossy black eyes with a small white star highlight
- the tail is a large calligraphy brush: white bristles fading to a black ink tip, with a dark brown wooden band wrapped around the base of the tail, clearly visible
- one small red square seal stamp in the center of the chest only; remove the seal from the foot
Do not make Seoli look like a cat.
```

#### 2번: 툇마루에서 잠든 설이

```
Edit the first attached image. Keep the scene, the sage, the mountain sunset, the porch, the lighting, and Seoli's sleeping pose exactly the same. Only redraw Seoli so it matches the second attached character sheet:
- Seoli is curled up asleep against the sage, hugging its tail
- the tail is a large calligraphy brush: white bristles fading to a black ink tip, with a dark brown wooden band wrapped around the base of the tail, clearly visible
- remove the red seals from the tail; place one small red square seal stamp in the center of the chest only, if the chest is visible
- three bold black ink brush strokes on the forehead, very puffy round cheeks
```

#### 3번: 다실에서 차 따르는 스승과 찻잎 든 설이

```
Edit the first attached image. Keep the scene, the sage pouring tea, the table, the background, the lighting, and Seoli's sitting pose exactly the same. Only redraw Seoli so it matches the second attached character sheet:
- keep Seoli holding the tea leaf near its mouth
- three bold black ink brush strokes on the forehead, black ink eyeliner, very puffy round cheeks, big glossy black eyes with a small white star highlight
- the tail is a large calligraphy brush: white bristles fading to a black ink tip, with a dark brown wooden band wrapped around the base of the tail, clearly visible
- one small red square seal stamp in the center of the chest only; remove the seal from the foot
```

#### 4번: 봄 차밭 (다시 뽑기)

```
Using the two attached character sheets as references — the squirrel "Seoli" and the old mountain sage "tea immortal" — create one scene illustration with both characters, keeping their designs, proportions, colors, and soft matte 3D vinyl-figure style exactly the same as the sheets. Seoli's head reaches just above the sage's knee. Soft natural lighting, gentle depth of field, landscape 16:9. No text, no watermark, no other people.

Seoli must match the attached sheet exactly:
- a chubby squirrel about 2 heads tall, cream body, very puffy round cheeks that bulge outward below the eyes
- three bold black ink brush strokes on the forehead, black ink eyeliner, ink brush stripes on the back and sides
- big glossy black eyes with a small white star-shaped highlight, eyes open
- short triangular ears with black ink tips
- the tail is a large calligraphy brush: white bristles fading to a black ink tip, with a dark brown wooden band wrapped around the base of the tail. This wooden band must always be visible.
- one small red square seal stamp in the center of the chest only.
Do not make Seoli look like a raccoon, fox, or cat. No dark mask band around the eyes.

Scene: a terraced green tea field on a mountainside in early spring, with traces of melting snow and soft mist. Seoli's cheeks are stuffed full of fresh tea leaves while it holds up one more leaf proudly. The sage stands beside it laughing heartily, his eyes curved like crescent moons, holding a small bamboo basket full of tea leaves.
```

#### 꼬리가 한 번에 안 바뀔 때

같은 대화창에 이어서 보낸다.

```
Make Seoli's tail look exactly like a giant calligraphy brush with a dark brown wooden band at the base, as in the reference sheet.
```

### 2차 결과 남은 점 고치기

**첨부 순서**: 고칠 이미지 → 설이 시트(`brand/character-sheet.png`). ④ `two-shot-4-teapot.png`는 그대로 쓴다.

| 파일 | 고칠 점 |
|---|---|
| `two-shot-1-tearoom.png` | 낙관 2개(가슴·발), 꼬리가 너무 큼 |
| `two-shot-3-teafield.png` | 꼬리가 너무 큼 |
| `two-shot-5-porch.png` | 낙관이 스승 옷에 찍힘, 설이 이마 먹줄 |
| `sage-sheet.png` | 키 비교 컷의 설이 꼬리 |

#### ① 다실 (`two-shot-1-tearoom.png`)

```
Edit the first attached image. Keep the scene, the sage, the table, the background, the lighting, and Seoli's pose and face exactly the same. Only fix these two things on Seoli:
- remove the red seal from Seoli's foot; keep only one small red square seal in the center of the chest
- make the calligraphy-brush tail much smaller, about the same size as Seoli's body, like in the second attached character sheet. Keep the white bristles, black ink tip, and dark brown wooden band.
```

#### ③ 차밭 (`two-shot-3-teafield.png`)

```
Edit the first attached image. Keep the scene, the sage, the tea field, the lighting, and Seoli's pose and face exactly the same. Only fix Seoli's tail:
- make the calligraphy-brush tail much smaller, about the same size as Seoli's body, curving up behind its back like in the second attached character sheet
- keep the white bristles, black ink tip, and dark brown wooden band
```

#### ⑤ 툇마루 (`two-shot-5-porch.png`)

```
Edit the first attached image. Keep the scene, both characters' poses, the mountain sunset, and the lighting exactly the same. Only fix these things:
- remove the red seal stamp from the sage's robe completely; the sage has no red seal anywhere
- Seoli is curled up asleep; add one small red square seal on Seoli's chest only if the chest is visible, otherwise no seal
- add three bold black ink brush strokes on Seoli's forehead, matching the second attached character sheet
```

#### 차 신선 시트 (`sage-sheet.png`)

```
Edit the first attached image. Keep every panel exactly the same. Only fix Seoli in the bottom-right height comparison panel so it matches the second attached character sheet:
- the tail is a calligraphy brush: white bristles fading to a black ink tip, with a dark brown wooden band at the base, curving up behind its back, about the same size as its body
- one small red square seal in the center of the chest only
- keep Seoli's height, pose, and position the same
```

#### 잘 안 바뀔 때

| 문제 | 이어서 보낼 문장 |
|---|---|
| 꼬리가 여전히 큼 | `Make Seoli's tail even smaller, no taller than Seoli's head and body combined.` |
| 낙관이 엉뚱한 곳에 다시 생김 | `There must be exactly one red seal in the whole image, only on Seoli's chest.` |
