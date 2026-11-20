# 내가 맡은 표 — shop_items · menu_items · programs · packages (권성윤)

- 작성: 2026-11-20 · 예시 파일: `my-sample-shop_items.csv`, `my-sample-menu_items.csv`, `my-sample-programs.csv`, `my-sample-packages.csv`
- 홈페이지 쇼핑의 세 갈래(애프터눈티 · 차 · 캐릭터 굿즈)와 목테일을 표 하나로 합쳤다
- 바탕 파일
  - `권성윤/design/my-products.md`: 애프터눈티, 목테일 9종, 설이 인형·키링·포토부스
  - `문화평/design/my-products.md`: 판매처 춘설차 7개, 미니 팩, 설이 다도 굿즈 3개 (출처 `문화평/reviews/sources.md` 8절)
- 값은 위 두 파일에 있는 것만 넣었다. 없는 칸은 "확인 필요"

# 표 4개

| 표 이름 | 한 줄이 무엇인가 | 지금 있나 |
|---|---|---|
| shop_items | 파는 것 1개 (상품 · 메뉴 · 굿즈) | 있음 (24줄: 애프터눈티 1 · 차 8 · 목테일 9 · 캐릭터 굿즈 6) |
| menu_items | 목테일 1잔의 레시피 정보 | 있음 (9줄, 7·8·9번은 시음회 뒤 확정) |
| programs | 기획 프로그램(액티비티) 1개 | 있음 (10줄, 4~10번은 시간·가격 확인 필요) |
| packages | 프로그램을 묶은 일정 상품 1개 | 있음 (4줄: 반나절 2 · 클러빙 2) |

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

# programs 의 열

- 바탕: `권성윤/chunseol-program-master.md` 3·5장 (①~⑩ 순서 그대로 PG01~PG10)

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| program_id | 프로그램 번호 | PG01 |
| name | 이름 | 해 질 녘 사일런트 디스코 + 춘설 목테일 |
| name_en | 홈페이지 영문 이름 | Dusk Tea Disco |
| time_slot | 시간대 (무등산의 24시간 표) | 해 질 녘~밤 |
| time | 여는 시간 · 시기 | 17:30~20:30 |
| duration | 걸리는 시간 | 3시간 |
| place | 장소 | 증심사 상가지구 카페 테라스 또는 의재미술관 정원(확인 필요) |
| capacity | 정원 | 40~80명 |
| price_min_won · price_max_won | 가격 범위(원) | 25000 · 35000 |
| price_status | 가안 / 확인 필요 | 가안 |
| priority | 1순위(대표) · 2순위(상시) · 3순위(시즌·확장) | 1순위 |
| homepage_no | 홈페이지 `index-v6.html` 프로그램 번호 (없으면 "없음") | I |
| item_id | 프로그램에 들어가는 상품 (→ shop_items) | M05 |
| source | 값을 가져온 파일 | 권성윤/chunseol-program-master.md |

# packages 의 열

- 바탕: `권성윤/program-schedules.md` A-1 · A-2 · B-1 · B-2

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| package_id | 일정 상품 번호 | PK01 |
| name | 이름 | 아침 출근 |
| kind | 오전형 반나절 / 오후형 반나절 / 1박 2일 / 평일 아침 | 오전형 반나절 |
| target | 누구에게 | 5060 전환기 직장인·은퇴자 · 아침형 여행객 |
| time | 시작~끝 | 08:30~13:00 |
| price_min_won · price_max_won | 1인 가격 범위(원) | 59000 · 59000 |
| price_note | 가격에 들어간 것 | 한상 35000원 포함 · 가안 |
| capacity | 정원 | 12명 |
| program_ids | 들어가는 프로그램, `;`로 나눔 (→ programs) | PG04;PG05;PG06 |
| item_ids | 들어가는 상품, `;`로 나눔 (→ shop_items) | A01 |
| source | 값을 가져온 파일 | 권성윤/program-schedules.md |

# 표가 이어지는 곳

- packages.program_ids → programs.program_id
- packages.item_ids · programs.item_id → shop_items.item_id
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
- PG04 무등 찻자리 걸리는 시간은 순서표(10 · 60~70 · 40 · 15 · 30 · 10분)를 더한 값이다
- PG01 목테일 1잔은 9종 중 무엇인지 정해지지 않아 item_id를 비웠다
- PK03 밤 메뉴의 "0% 카페인 매실"은 shop_items M06(보리·결명자 블렌드)과 재료가 달라 같은 메뉴인지 확인 필요
- 프로그램 장소는 국립공원 경계 · 입산 시간 · 행사 허가를 확인해야 한다 (`program-schedules.md` 확인 리스트)
