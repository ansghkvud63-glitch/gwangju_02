# 내가 맡은 표 — shop_items · menu_items (권성윤)

- 작성: 2026-11-20 · 예시 파일: `my-sample-shop_items.csv`, `my-sample-menu_items.csv`
- 홈페이지 쇼핑의 세 갈래(애프터눈티 · 차 · 캐릭터 굿즈)와 목테일을 표 하나로 합쳤다
- 바탕 파일
  - `권성윤/design/my-products.md`: 애프터눈티, 목테일 9종, 설이 인형·키링·포토부스
  - `문화평/design/my-products.md`: 판매처 춘설차 7개, 미니 팩, 설이 다도 굿즈 3개 (출처 `문화평/reviews/sources.md` 8절)
- 값은 위 두 파일에 있는 것만 넣었다. 없는 칸은 "확인 필요"

# 표 2개

| 표 이름 | 한 줄이 무엇인가 | 지금 있나 |
|---|---|---|
| shop_items | 파는 것 1개 (상품 · 메뉴 · 굿즈) | 있음 (24줄: 애프터눈티 1 · 차 8 · 목테일 9 · 캐릭터 굿즈 6) |
| menu_items | 목테일 1잔의 레시피 정보 | 있음 (9줄, 7·8·9번은 시음회 뒤 확정) |

# shop_items 의 열

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| item_id | 번호. 앞 글자가 갈래 (A 애프터눈티 · T 차 · M 목테일 · G 굿즈) | T01 |
| category | 쇼핑 갈래 | 차 |
| name | 이름 (판매처 표기 그대로) | 춘설녹차 티백 묘품 24g (1.2g x 20개) |
| kind | 실제 상품 / 직접 구성 | 실제 상품 |
| seller | 판매처 | 의재미술관 아트샵 춘설차 |
| price_won | 가격(원) | 18000 |
| unit | 가격 단위 | 1개 · 1인 · 1잔 · 1병 · 1장 |
| price_status | 판매가 / 가안 / 확인 필요 | 판매가 |
| status | 연계 희망(협의 전) / 준비 중 / 시음회 뒤 확정 / 뺌 | 연계 희망(협의 전) |
| url | 판매 페이지 주소 (없으면 "없음") | https://smartstore.naver.com/uijaemuseum/products/5569813982 |
| checked_on | 가격을 확인하거나 가안을 정한 날짜 | 2026-11-20 |
| team_product_id | 문화평 products 표의 번호 (→ products) | P01 |
| source | 값을 가져온 파일 | 문화평/design/my-products.md |

# menu_items 의 열

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| item_id | 목테일 번호 (→ shop_items) | M01 |
| base | 베이스와 재료 | 녹차 냉침 + 토닉워터 + 레몬 |
| season | 내는 계절 | 연중 |
| caffeine | 카페인 있음 / 없음 | 있음 |

# 표가 이어지는 곳

- menu_items.item_id → shop_items.item_id
- shop_items.team_product_id → products.product_id (`문화평/design/data-tables.md`)
  - 문화평 예시에 번호가 나온 5개(P01~P05)만 넣었다. 나머지는 "확인 필요"

# 확인 필요

- T04 설이 첫 잔 미니 팩: 문화평 파일에 "5,000원 안팎(가안, 확인 필요)"뿐이라 가격 칸을 비웠다
- T06~T08: 판매처 목록에서 값은 봤지만 상품별 주소는 팀 파일에 없다
- G02(설이·차 신선 키링)와 G06(설이 아크릴 열쇠고리)이 겹친다. 하나로 합칠지 팀 확인
- 굿즈 가격 · 제작처, 기획전 판매 장소는 아직 정하지 않았다
- caffeine: `권성윤/design/my-products.md`에 "카페인 없는 메뉴는 6번뿐"이라 6번만 "없음"
- M07~M09는 재료가 베이스까지만 적혀 있어 나머지는 지어내지 않았다
