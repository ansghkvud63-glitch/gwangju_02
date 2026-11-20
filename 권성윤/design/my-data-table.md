# 내가 맡은 표 — menu_items (권성윤)

- 작성: 2026-11-20 · 예시 파일: `my-sample-menu_items.csv`
- 바탕 파일: `권성윤/design/my-products.md` 2번 춘설 목테일(메뉴 9종 표)
- 쓰는 곳: 홈페이지 시안 `design/homepage/index-v6.html` 봄눈 장면의 목테일 메뉴

| 표 이름 | 한 줄이 무엇인가 | 지금 있나 |
|---|---|---|
| menu_items | 목테일 메뉴 1잔 | 있음 (9종, 7·8·9번은 시음회 뒤 확정) |

## 열

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| menu_id | 메뉴 번호 (my-products.md 표의 # 그대로) | M01 |
| name | 메뉴 이름 | 춘설 토닉 (시그니처) |
| base | 베이스와 재료 | 녹차 냉침 + 토닉워터 + 레몬 |
| season | 내는 계절 | 연중 |
| price_won | 1잔 가격(원) | 9000 |
| status | 가안 / 시음회 뒤 확정 | 가안 |
| caffeine | 카페인 있음 / 없음 | 있음 |
| product_id | 들어가는 상품 (→ products) | 확인 필요 |
| source | 값을 가져온 파일 | 권성윤/design/my-products.md |

## 이어 주는 열

- menu_items.product_id → products.product_id
- 지금 팀 products 표(`문화평/design/data-tables.md`)에는 '춘설 목테일' 줄이 없어서 값을 "확인 필요"로 두었다. products에 줄이 생기면 그 번호를 넣는다

## 예시 5줄에 대해

- 9종 중 계절·카페인·확정 여부가 서로 다른 1·2·3·6·7번을 골랐다
- 가격은 모두 가안이다 (`my-products.md` 머리말)
- caffeine: `my-products.md`에 "카페인 없는 메뉴는 6번뿐"이라고 적혀 있어 6번만 "없음"으로 두었다
- 7번은 재료가 "녹차 냉침"까지만 적혀 있다. 나머지 재료는 지어내지 않았다
