# 내가 맡은 표 — shop_items · menu_items · programs · packages (권성윤)

- 작성: 2026-11-20 · 예시 파일: `my-sample-shop_items.csv`, `my-sample-menu_items.csv`, `my-sample-programs.csv`, `my-sample-packages.csv`
- 홈페이지 쇼핑의 세 갈래(애프터눈티 · 차 · 캐릭터 굿즈)와 목테일을 표 하나로 합쳤다
- 바탕 파일
  - `권성윤/design/my-products.md`: 애프터눈티, 목테일 9종, 설이 인형·키링·포토부스
  - `문화평/design/my-products.md`: 판매처 춘설차 7개, 미니 팩, 설이 다도 굿즈 3개 (출처 `문화평/reviews/sources.md` 8절)
- 값은 위 파일에 있는 것만 넣었다. 없는 칸은 "확인 필요". 비어 있던 가격만 시장가를 찾아 가안으로 정했다(아래 "가격 정한 근거")

# 표 4개

| 표 이름 | 한 줄이 무엇인가 | 지금 있나 |
|---|---|---|
| shop_items | 파는 것 1개 (상품 · 메뉴 · 굿즈) | 있음 (24줄: 애프터눈티 1 · 차 8 · 목테일 9 · 캐릭터 굿즈 6) |
| menu_items | 목테일 1잔의 레시피 정보 | 있음 (9줄, 7·8·9번은 시음회 뒤 확정) |
| programs | 기획 프로그램(액티비티) 1개 | 있음 (6줄. 홈페이지 프로그램 I~VI만 남기고 국악 사운드 배스·햇차 오픈런·첫눈 찻자리·차나무 입양은 뺐다) |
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

- 바탕: `권성윤/chunseol-program-master.md` 3·5장 (①~⑥ 순서 그대로 PG01~PG06. 2026-11-23: PG01 디스코 제외, PG05 다도익선을 PG05A~E 5종으로 나눔, PG03에 싱잉볼 명상)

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
| price_status | 가안(팀 파일 값) / 가안(시장가: 이번에 시장가로 정함) | 가안 |
| priority | 1순위(대표) · 2순위(상시) · 3순위(시즌·확장) | 1순위 |
| homepage_no | 홈페이지 `index-v6.html` 프로그램 번호 | I |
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

- T04 설이 첫 잔 미니 팩: 문화평 파일의 "5,000원 안팎(가안)"을 그대로 5000으로 넣었다
- T06~T08: 판매처 목록에서 값은 봤지만 상품별 주소는 팀 파일에 없다
- G02(설이·차 신선 키링)와 G06(설이 아크릴 열쇠고리)이 겹친다. 하나로 합칠지 팀 확인
- 굿즈 제작처 · 기획전 판매 장소는 아직 정하지 않았다. 굿즈 가격은 제작 단가를 받으면 다시 본다
- caffeine: `권성윤/design/my-products.md`에 "카페인 없는 메뉴는 6번뿐"이라 6번만 "없음"
- M07~M09는 재료가 베이스까지만 적혀 있어 나머지는 지어내지 않았다
- PG04 무등 찻자리 걸리는 시간은 순서표(10 · 60~70 · 40 · 15 · 30 · 10분)를 더한 값이다
- PG01(디스코)은 2026-11-23에 뺐다. 목테일은 프로그램에 묶지 않고 shop_items M01~M09 메뉴로 따로 판다
- PK03 밤 메뉴의 "0% 카페인 매실"은 shop_items M06(보리·결명자 블렌드)과 재료가 달라 같은 메뉴인지 확인 필요
- 프로그램 장소는 국립공원 경계 · 입산 시간 · 행사 허가를 확인해야 한다 (`program-schedules.md` 확인 리스트)
- PK02 오후 작업실: 국악 사운드 배스를 빼서 65,000원에서 55,000원으로 내렸다

# 가격 정한 근거 (2026-11-20 검색)

비어 있던 가격만 정했다. 모두 가안이다.

| 번호 | 이름 | 정한 값 | 시장 값 | 이렇게 정한 이유 |
|---|---|---|---|---|
| PG03 | 모닝 트레일 러닝 + 명상 | 20,000~25,000원 (3km · 5km) | 차 명상 원데이 45분 2만 원(크몽), 내장산 트레일러닝 대회 11km 5만 원 · 18km 6만 원 | 대회보다 짧고 기념품이 없다. 명상 클래스값에 콜드브루 춘설 한 병(7,000원)을 더한 수준 |
| PG04 | 무등 찻자리 | 30,000원 | 서울 티 테라피 60분 1인 10만 원, 차 명상 2만 원 | 호스트 · 춘설빵 · 내 그림 라벨 찻통이 들어 있다. 고가 다도 체험과 명상 클래스 사이 |
| PG05 | 다도익선 | 10,000원 | 의재미술관 기존 다도 체험 4,900원(`chunseol-program-master.md`) | 가족 대상이라 낮게 둔다. 기존 공공 프로그램과 구분되는 기획형이라 그보다 조금 높게 |
| PG06 | 춘설 족욕 | 10,000원 | 족욕 카페 차 포함 12,000원, 제주 족욕 입장권 정가 12,000원 · 할인 8,000원 | 15분짜리라 카페 이용값보다 조금 낮게. 패키지에 들어가면 따로 받지 않는다 |
| G01 | 설이 인형 | 25,000원 | 국립중앙박물관 키링 15,000~20,000원 | 키링보다 큰 2등신 인형이라 그보다 높게 |
| G02 · G06 | 키링 | 12,000원 | 국립중앙박물관 키링 15,000~20,000원 | 아직 알려지지 않은 캐릭터라 국립 박물관 굿즈보다 낮게 |
| G03 | 포토부스 사진 | 5,000원 | 인생네컷 기본 4,000원 · 프레임 5,000원(2022년 기사) | 캐릭터 프레임이라 프레임 사진값 |
| G04 | 종이모형 키트 | 12,000원 | 전통 DIY 키트 1,200~15,300원(G마켓) | 상자 · 도면이 있는 큰 키트 쪽 |
| G05 | 그림엽서 | 3,000원 | 박물관 엽서 가격은 찾지 못함 | 시장 근거가 약하다. 제작 단가를 받으면 다시 본다 |

출처
- 크몽 차 명상 원데이: https://kmong.com/gig/315673
- 내장산 트레일러닝 대회: https://dnublog.co.kr/2025/10/10/2025-정읍-내장산-트레일러닝-신청-방법부터-꿀팁까지-선착순마감/
- 서울 티 테라피: https://experiences.myrealtrip.com/products/3827558
- 족욕 카페: https://daangn.com/kr/local-profile/애니마리-ob155mp93emn/ · 제주 족욕: https://www.waug.com/ko/activities/137362
- 국립중앙박물관 키링: https://www.huffingtonpost.kr/article/259130 · https://www.wishbucket.io/items/3246922
- 인생네컷: https://www.sidae.com/article/2022050212594248412
- DIY 키트: https://item.gmarket.co.kr/Item?goodsCode=3097723019
