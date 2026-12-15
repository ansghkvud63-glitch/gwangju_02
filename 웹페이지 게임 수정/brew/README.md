# 설이네 마루 (우려요 탭) 고치는 법

- 작성: 권성윤 · 2026-12-10 · 고침: 문화평 · 2026-12-10 (차 신선 · 오목눈이 · 차 우리기 단순화 · 인증샷)
- 홈페이지 '우려요' 탭의 3D 마루 · 미니게임 원본이에요. `index.html`에 들어간 게임은 여기 파일을 합쳐 넣은 거예요.
- **`index.html` 안의 게임 코드를 직접 고치지 말고, 이 폴더 파일을 고친 다음 합치기를 돌려 주세요.** 직접 고치면 다음 합치기 때 덮어써져요.

## 파일

| 파일 | 내용 |
|---|---|
| `game.js` | 3D 마루 전체 (three.js 0.160). 정자 · 자리 · 설이 · 같이 접속 · 미니게임 |
| `section.html` | 우려요 탭 화면 (들어가기 버튼 · 안내 글) |
| `style.css` | 우려요 탭 꾸밈 |
| `inject.py` | 위 세 파일을 `index.html`에 합쳐 넣는 스크립트. `game.js` 안의 `'@img/파일'`은 `img/` 그림 데이터로 바꿔 넣는다 |
| `img/` | NPC 그림: `sage.png`(차 신선) · `omok.png`(집배원 오목눈이). 설이 그림: `seoli-sit.png` · `seoli-run.png` · `seoli-run-left.png` · `seoli-back.png` · `seoli-bowl.png` · `seoli-bowl-left.png` |

## game.js에서 자주 고칠 곳 ('찾을 말'로 찾아요)

| 고칠 것 | 찾을 말 | 줄 |
|---|---|---|
| 자리 위치 (0~3 설이네 마루 · 4 혼자 자리 · 5~10 큰 마루) | `var SEATS` | 126 |
| 설이네 마루 꾸미기 (현판 · 청사초롱 · 병풍) | `1. 설이네 마루 꾸미기` | 215 |
| 대숲 혼자 자리 위치 | `var SX` | 242 |
| 단청 큰 마루 위치 | `var BX` | 278 |
| 차 우리기 단계 · 설이 말 | `앉기 · 차 우리기 단계` | 391 |
| 이모티콘 목록 | `var EMO_G` | 491 |
| 미니게임 (눈 찻잎 받기 · 따르기) | `놀이: 눈 찻잎 받기` | - |
| 찻잎 주머니 (하루 5번 · 가진 찻잎) | `var LEAF_DAY` | - |
| 차 우리기 6단계 · 물 30초 · 우리기 10초 | `var BOIL_SEC` | - |
| 마시기 · 다른 사람에게 주기 | `function doneStep` | - |
| 받은 차 숫자 (머리 위 🍵) | `function teaBadge` | - |
| 차 신선 · 오목눈이 위치 · 크기 | `var NPCS` | - |
| 차 신선 말 | `function sageTalk` | - |
| 오목눈이 보내기 (카카오톡 · 인스타 · 유튜브) | `var CH =` | - |
| 초대 링크 · UTM | `function inviteUrl` | - |
| 인증샷 | `function takeShot` | - |
| 마우스 커서 따라 뛰는 설이 (홈페이지 전체) | `function cursorSeoli` · CSS `.seoli-cur` | - |
| 한/영 상관없이 키 읽기 | `function keyOf` | - |
| 키보드 단축키 (E · Space · 숫자 · Esc · P · M · R · T · C) | `function actBtns` · `addEventListener('keydown'` | - |
| 점프 · 달리기 빠르기(1.3배) | `function jump` · `var RUN_SPEED` | - |
| 뒷모습 · 달리는 그림 | `var runTex` · `look = ` | - |
| 카메라 휠 확대 · 끌어서 돌리기 · 클릭해서 걸어가기 | `var view =` · `function clickAt` | - |
| 지나갈 수 없는 나무 · 구조물 | `var TREES` · `var OBST` | - |
| 머리 위 설이 말풍선 | `function sayTick` | - |
| 효과음 (물 끓는 소리 등) | `var sfx` | - |
| 찻잎 받기 바구니 · 놀이 중 나가기 | `var headBasket` · `function quitGame` | - |
| 배경음악 (가락 · 화음 · 빠르기) | `배경음악:` (`var MEL` · `var CHORD` · `BPM`) | - |
| 왼쪽 달리기 그림 · 밥그릇 설이 그림 | `var RUN_L_IMG` | - |
| 밥그릇 설이 (차 3번 받으면 · Z) | `var SKIN_TEA` · `function toggleSkin` | - |
| 통나무집 위치 · 크기 · 낮은 화덕 · 지붕 안쪽 | `var CX = 32` (`PIT_R` · `roofPiece` · `ceilAt`) | - |
| 모닥불 모양 · 소리 · 불멍 | `function fireTick` · `function fireStart` · `fire: function` | - |
| 놀이 설명 접기 (3초) · 오른쪽 위 나가기 | `function howTip` · `#bgExit` | - |
| 눈 쌓인 겨울 (땅 · 지붕 · 나무 위 눈) | `var snowM` · `function snowCap` · `var snowTex` | - |
| 크리스마스 트리 위치 · 크기 | `var TRX` (`TREE_T` · `TREE_S`) | - |
| 겨울 선물 8가지 · 얻는 조건 | `var XM` · `function gainX` | - |
| 눈 굴리기 · 눈사람 크기(3층) · 쌓기 · 회수 | `var SM_R` · `function rollTick` · `function snowTalk` · `function snowOk` | - |
| 트리 장식 모양 (전구 · 별 · 방울 · 지팡이 사탕) | `function decoBuild` | - |

## 고치고 확인하는 순서

1. 이 폴더 파일을 고쳐요.
2. `권성윤/mvp` 폴더에서 합치기를 돌려요.
   ```
   py brew/inject.py index.html
   ```
   `ok 5606559`처럼 글자 수가 나오면 된 거예요.
3. 확인: `AXC_team7` 폴더에서 `py -m http.server 8765`를 켜고, 브라우저에서 `http://localhost:8765/권성윤/mvp/index.html#brew`를 열어요.
   - 주소 끝에 `?dbg`를 붙이면 콘솔에서 `__seoli.go(x, z)` (순간 이동) · `__seoli.sit()` (앉기) · `__seoli.near()` · `__seoli.bag()` (찻잎 주머니, `bag().tt = 3`이면 새 모습을 받을 수 있어요) · `__seoli.st()` (지금 상태)를 쓸 수 있어요. 통나무집 모닥불은 `__seoli.go(30.1, .5)`. 차 신선은 `__seoli.go(-16.8, 3.6)`, 오목눈이는 `__seoli.go(21.3, 3.2)`.
4. 고친 파일(`brew/*`와 `index.html`)을 커밋 · 푸시해요. 메시지 앞에 `문화평:`을 붙여 주세요.
5. **배포는 성윤에게 말해 주세요.** 사이트(swieotcha-mvp.vercel.app)는 성윤 Vercel 계정으로 올라가요.

## 지켜 주세요

- 같이 접속 주소 · 공개 키(anon key)는 `game.js` 맨 위에 있어요. 공개용이라 괜찮지만, **service_role 키는 어디에도 넣지 마세요.**
- 같이 접속은 위치 · 자리 · 이모티콘 번호만 주고받아요. 글(채팅)을 주고받게 바꾸려면 먼저 팀에 말해 주세요. 거친 말 거르기 · 신고가 필요해져요.
- 설이 말은 말끝만 사투리(~랑께, ~라요), 이모지 없이, 효능 · 재촉 없이 써요.
- 자리 수(`SEATS`)를 바꾸면 같이 접속 검사(`s`가 자리 수보다 작은지)도 같이 맞춰져요. 따로 고칠 필요 없어요.
- 같이 접속 메시지에 '차 건네기'(`gift`: 받는 사람 id만)와 받은 차 수(`tg`)가 늘었어요. 글은 여전히 주고받지 않아요.
- 12/11: 같이 접속에 달리는 중(`r`: 0/1)과 점프(`jump`: id만)가 늘었어요. 역시 숫자뿐이에요.
- 12/11(3차): 같이 접속에 밥그릇 설이 모습(`k`: 0/1)과 불멍 중(`f`: 0/1)이 늘었어요. 역시 숫자뿐이에요.
- 12/14(4차): 같이 접속에 트리에 단 장식(`xt`: 0~15) · 내 눈사람(`sm`: [x, z, 층, 장식 번호, 놓였는지]) · 굴리는 눈덩이(`sb`: [x, z, 크기])가 늘었어요. 받는 쪽에서 범위를 다시 확인해요.
- 12/14(4차): **눈사람 이름(`sn`)은 글이에요.** 사람 이름(`nm`)과 똑같이 `cleanName`(한글 · 영문 · 숫자 8자, 거친 말 막기)으로 보내는 쪽 · 받는 쪽 둘 다 걸러요. 이름 말고 다른 글은 여전히 주고받지 않아요.
- 12/14(4차): 겨울 선물(`seoli.xmas`) · 내 눈사람(`seoli.snowman`)은 기기에 저장돼요. 다른 사람의 눈사람 · 장식은 그 사람이 접속해 있을 때만 보여요.
- 그림 `img/seoli-run-left.png`(달리기 좌우반전) · `img/seoli-bowl.png` · `img/seoli-bowl-left.png`(진솔 `emoticons/seoli_20.png` 누끼)도 합칠 때 들어가요. three.js 스프라이트는 크기를 음수로 줘도 뒤집히지 않아서 왼쪽 그림을 따로 둬요.
- 그림 `img/seoli-run.png`(진솔 달리는 설이 누끼) · `img/seoli-back.png`(문화평 3D 시트 뒷모습 누끼)도 합칠 때 index.html 안에 들어가요.
- 차 신선에게는 붉은색을 쓰지 않아요 (`brand/character-prompt.md`). 그림을 바꿀 때도 지켜 주세요.
