# 채널별 UTM 공유 링크 · 2026-12-09

홈페이지(https://swieotcha-mvp.vercel.app/)를 어디에 올리든 **아래 링크를 그대로 복사해서** 써요.
어드민 대시보드 "채널별 퍼널 (UTM)" 표가 이 이름으로 묶여요.

## 이름 규칙

- 전부 소문자, 띄어쓰기 대신 `-`예요. `Instagram` · `insta` · `인스타`로 쓰면 표에서 다른 채널로 갈라져요.
- `utm_source` = 어느 서비스 (instagram · kakao · youtube · dcinside · qr · email · pitch · team)
- `utm_medium` = 그 안의 어느 자리 (bio · story · dm · chat · shorts · post · card · proposal · slide · test)
- `utm_campaign` = `날짜(MMDD)-주제` (예: `1209-event`). 계속 쓰는 QR 같은 건 날짜 없이 `seoli-card`처럼 써요.
- 새 링크가 필요하면 어드민 아래 "링크 만들기" 칸에서 만들고, 이 표에 한 줄 더해요.

## 링크 목록

| # | 채널 · 자리 | 언제 쓰나 | source | medium | campaign | 링크 |
|---|---|---|---|---|---|---|
| 1 | 인스타 프로필 링크 | 첫 줄 세 게시물 올리는 동안 프로필에 걸어 둠 | instagram | bio | 1209-grid | https://swieotcha-mvp.vercel.app/?utm_source=instagram&utm_medium=bio&utm_campaign=1209-grid |
| 2 | 인스타 스토리 링크 스티커 · 이벤트 | 이벤트 게시물을 스토리로 공유할 때 | instagram | story | 1209-event | https://swieotcha-mvp.vercel.app/?utm_source=instagram&utm_medium=story&utm_campaign=1209-event |
| 3 | 인스타 스토리 링크 스티커 · 릴스 | 릴스(설이 찻방)를 스토리로 공유할 때 | instagram | story | 1209-reel | https://swieotcha-mvp.vercel.app/?utm_source=instagram&utm_medium=story&utm_campaign=1209-reel |
| 4 | 인스타 스토리 링크 스티커 · 카드뉴스 | 카드뉴스를 스토리로 공유할 때 | instagram | story | 1209-carousel | https://swieotcha-mvp.vercel.app/?utm_source=instagram&utm_medium=story&utm_campaign=1209-carousel |
| 5 | 인스타 DM 답장 | 이벤트 문의 · 당첨 안내 DM에 링크를 줄 때 | instagram | dm | 1209-event | https://swieotcha-mvp.vercel.app/?utm_source=instagram&utm_medium=dm&utm_campaign=1209-event |
| 6 | 카카오톡 공유 | 지인 · 단톡방에 홈페이지를 보낼 때 | kakao | chat | 1209-grid | https://swieotcha-mvp.vercel.app/?utm_source=kakao&utm_medium=chat&utm_campaign=1209-grid |
| 7 | 유튜브 숏츠 설명란 | 숏츠를 올릴 때 (_미정_: 계정 아직 없음) | youtube | shorts | 1209-reel | https://swieotcha-mvp.vercel.app/?utm_source=youtube&utm_medium=shorts&utm_campaign=1209-reel |
| 8 | 찻자리 노트 카드 QR | 찻잔 옆 카드 QR (인사 문구용 `from=card`와 `#shop` 그대로 둠) | qr | card | seoli-card | https://swieotcha-mvp.vercel.app/?from=card&utm_source=qr&utm_medium=card&utm_campaign=seoli-card#shop |
| 9 | 의재미술관 제안 메일 | 제안 메일 · 첨부 자료 안 링크 | email | proposal | 1209-uijae | https://swieotcha-mvp.vercel.app/?utm_source=email&utm_medium=proposal&utm_campaign=1209-uijae |
| 10 | 발표 자료 | 발표 덱 · 대본 · 데모에서 여는 링크 | pitch | slide | 1209-demo | https://swieotcha-mvp.vercel.app/?utm_source=pitch&utm_medium=slide&utm_campaign=1209-demo |
| 11 | 팀원 확인용 | 팀원이 홈페이지를 확인할 때는 항상 이 링크로 | team | test | - | https://swieotcha-mvp.vercel.app/?utm_source=team&utm_medium=test |
| 12 | 디시인사이드 글 | 디시 갤러리 글 · 댓글에 링크를 달 때 | dcinside | post | 1209-dc | https://swieotcha-mvp.vercel.app/?utm_source=dcinside&utm_medium=post&utm_campaign=1209-dc |

## 읽을 때 주의할 점

- **인스타 게시물 캡션 안 링크는 눌리지 않아요.** 그래서 게시물별로는 나눌 수 없고, 1번(프로필) 하나로 묶여요. 게시물별로 보고 싶으면 2~4번 스토리 링크 스티커를 써요.
- 9 · 10 · 11번은 실제 나들이객이 아니에요. 가설을 판단할 때는 어드민 표에서 `email` · `pitch` · `team` 줄을 빼고 봐요.
- utm 없이 올린 링크는 대부분 `direct`로 잡혀요. 인스타 · 카톡 앱 안 브라우저는 앞 페이지 주소를 잘 안 남기기 때문이에요.
- 8번 찻자리 카드는 이미 인쇄된 카드가 있으면 QR이 옛 주소(`?from=card`)예요. 그 경우 `direct` 또는 앞 페이지 주소로 잡혀요. 다음 인쇄부터 8번 링크로 QR을 다시 만들어요.
- 이 기록은 12/9에 새로 넣은 홈페이지 코드가 배포된 뒤 방문부터 쌓여요.

## 정할 것

- 유튜브 숏츠 계정을 만들지 (7번)
- 선물 카드 QR(캠페인 계획 ④)을 만들면 한 줄 더하기: `qr` · `gift-card` · `seoli-gift`
- 이벤트 날짜가 바뀌면 campaign 이름의 날짜도 맞춰 바꾸기
