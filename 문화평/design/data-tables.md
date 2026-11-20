# 데이터 표 설계 — 「쉬었茶 가랑께」 기획전 홈페이지 (문화평)

- 작성: 2026-11-20 · 쓰는 곳: `design/screen-spec.md`의 칸 4~8(상품 카드, 안내)
- 예시 값은 팀 파일에 실제로 있는 것만 넣었다. 자료에 없는 칸은 "확인 필요"로 두었다
- 바탕 파일: `design/my-products.md`, `design/page-plan.md`, `reviews/sources.md` 8절, `brand/character-guideline.md`

# 표 4개

| 표 이름 | 한 줄이 무엇인가 | 지금 있나 |
|---|---|---|
| products | 상품 1개 | 있음 (11개: 판매처 상품 7개 + 직접 구성 4개) |
| bundles | 상품 묶음 1개 | 있음 (4개) |
| characters | 캐릭터 1명 | 있음 (2명) |
| seller_answers | 판매처 1곳의 답 1건 | 데이터 필요 (아직 협의하지 않았다) |

# products 의 열

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| product_id | 상품 번호 | P01 |
| name | 상품 이름 (판매처 표기 그대로) | 춘설녹차 티백 묘품 24g (1.2g x 20개) |
| kind | 실제 상품 / 직접 구성 | 실제 상품 |
| seller | 판매처 이름 | 의재미술관 아트샵 춘설차 |
| shop | 파는 곳 | 네이버 스마트스토어 |
| price | 판매가(원). 화면에는 보이지 않는다 | 18000 |
| url | 판매 페이지 주소 | https://smartstore.naver.com/uijaemuseum/products/5569813982 |
| bundle_id | 들어가는 묶음 (→ bundles) | B1 |
| status | 연계 희망(협의 전) / 준비 중 / 뺌 | 연계 희망(협의 전) |
| checked_on | 판매 페이지에서 가격을 확인한 날짜 | 2026-11-20 |

- 이어 주는 열: bundle_id → bundles.bundle_id
- 뺀 상품은 bundle_id를 비우고 status를 "뺌"으로 둔다

# products 예시 5줄 (주소 열은 줄임)

```
P01,춘설녹차 티백 묘품 24g (1.2g x 20개),실제 상품,
 의재미술관 아트샵 춘설차,네이버 스마트스토어,18000,…/5569813982,B1,연계 희망(협의 전),2026-11-20
P02,춘설발효차 티백 24g (1.2g x 20개),실제 상품,
 의재미술관 아트샵 춘설차,네이버 스마트스토어,18000,…/5569823766,B1,연계 희망(협의 전),2026-11-20
P03,춘설차 티백 선물세트 (24g+24g),실제 상품,
 의재미술관 아트샵 춘설차,네이버 스마트스토어,39000,…/5569861297,B2,연계 희망(협의 전),2026-11-20
P04,춘설녹차 잎차 신품 40g,실제 상품,
 의재미술관 아트샵 춘설차,네이버 스마트스토어,120000,…/5569682074,,뺌,2026-11-20
P05,설이 첫 잔 미니 팩,직접 구성,
 확인 필요,확인 필요,확인 필요,확인 필요,B3,준비 중,확인 필요
```

- P04: 2026-11-20 판매처 목록에서 품절, 값이 가장 높아 뺐다 (`design/my-products.md` 뺀 것)
- P05: 가격은 팀 파일에 "5,000원 안팎(가안)"뿐이라 확정 값이 아니다. 판매처·판매 페이지는 아직 없다

# bundles 의 열

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| bundle_id | 묶음 번호 | B1 |
| name | 묶음 이름 | 산길 끝에 한 잔 |
| screen_no | 홈페이지 칸 번호 (`design/screen-spec.md`) | 4 |
| character_id | 한마디를 하는 캐릭터 (→ characters) | C1 |
| line | 캐릭터 한마디 (`design/page-plan.md` 문장 그대로) | 다리 쉬는 동안 춘설차 한 잔 하소. 녹차든 발효차든 자네 맴(마음) 가는 대로 고르소. |
| button | 버튼 글 | 사러 가기 |

- 이어 주는 열: character_id → characters.character_id
- products.bundle_id가 이 표를 가리킨다

# bundles 예시 4줄 (묶음이 4개뿐이다)

```
B1,산길 끝에 한 잔,4,C1,
 "다리 쉬는 동안 춘설차 한 잔 하소. 녹차든 발효차든 자네 맴(마음) 가는 대로 고르소.",사러 가기
B2,채워서 돌아가는 선물,5,C1,
 "자네 몫만 챙기지 말고 한 봉 더 가져가게. 집에서도 쉬었다 가야 쓰네잉.",사러 가기
B3,설이가 건넨 첫 잔,6,C2,
 "처음이믄 세 잔만 맛보고 가씨요. (하얀 끝 찻잎을 손에 쏙 쥐여주며) 춘설차가 맞으믄 그때 더 챙기믄 되어요.",준비 중
B4,설이 다도 굿즈,7,C2,
 "책상에 나 하나 올려 두씨요. (종이 설이를 살며시 내밀며) 바쁠 때 보믄 춘설차 한 잔 생각날 거여요.",준비 중
```

# characters 의 열

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| character_id | 캐릭터 번호 | C1 |
| name | 이름 | 차 신선 |
| role | 하는 일 | 다실에서 차를 건넨다 |
| tone | 말투 규칙 요약 (`brand/brand-skill.md` 2장) | 두 문장 이하, 광주 사투리 어미, '자네'·'양반' 호칭 |
| image | 대표 그림 파일 | 문화평/design/web/img/sage-with-seori.webp |

# characters 예시 2줄 (캐릭터가 2명뿐이다)

```
C1,차 신선,다실에서 차를 건넨다,
 "두 문장 이하, 광주 사투리 어미, '자네'·'양반' 호칭",문화평/design/web/img/sage-with-seori.webp
C2,설이,산길에서 지친 사람을 데려온다,
 "감탄사로 시작, 괄호 행동 묘사, 지친 사람 앞에서는 한 톤 낮춤",문화평/brand/sheets/seori-sheet-3d.webp
```

# seller_answers 의 열 (데이터 필요 — 값은 비운다)

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| answer_id | 답 번호 | |
| seller | 판매처 이름 | |
| product_id | 물어본 상품 (→ products) | |
| asked_on | 물어본 날짜 | |
| question | 물어본 것 (연계 · 상품 사진 사용 · 티백 소분 판매 등) | |
| answer | 받은 답 | |
| answered_on | 답을 받은 날짜 | |

- 이어 주는 열: product_id → products.product_id
- 답이 들어오면 products.status와 화면의 "연계 희망(협의 전)" 문구를 바꾼다

# 화면에서 쓰는 곳

| 칸 (`design/screen-spec.md`) | 쓰는 표와 열 |
|---|---|
| 4, 5 상품 카드 | products.name · seller · url · status, bundles.line |
| 6, 7 직접 구성 카드 | products.name · kind · status, bundles.line · button |
| 8 안내 | products.checked_on, seller_answers.answer (없으면 "연계 희망(협의 전)") |
