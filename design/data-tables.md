# 데이터 표 설계 — 「쉬었茶 가랑께」 기획전 홈페이지 (팀 공통)

- 정리: 2026-11-20 · 진솔, 권성윤, 문화평이 각자 만든 표를 합쳤어요
- 바탕 파일
  - 권성윤: `권성윤/design/my-data-table.md` (shop_items · menu_items · programs · packages)
  - 문화평: `문화평/design/data-tables.md` (products · bundles · characters · seller_answers)
  - 진솔: `진솔/design/my-data-tables.md` (products · programs · courses · course_steps · bookings)
- 예시 파일: `design/sample/표이름.csv` (엑셀에서 한글이 깨지지 않게 저장)
- 예시 값은 팀 파일에 실제로 있는 것만 넣었어요. 자료에 없는 칸은 "확인 필요"예요
- 가격은 판매 중인 춘설차만 2026-11-20 판매가이고, 나머지는 모두 가안이에요

## 합칠 때 정한 것

| 겹친 것 | 공통으로 쓰는 것 | 이유 |
|---|---|---|
| 상품 표 3개 (문화평 products, 권성윤 shop_items, 진솔 products) | **shop_items** 하나 | 차 · 목테일 · 애프터눈티 · 굿즈를 한 표에 담고 있어요. 진솔 새 상품 4개(T09~T12)를 더했어요. 문화평 products 번호는 `team_product_id` 열로 남겨요 |
| 프로그램 표 2개 (권성윤 10→6줄, 진솔 5줄) | 권성윤 **programs 6줄** (PG01~PG06) | 번호가 같고, 권성윤 표가 가장 최근(홈페이지 프로그램 I~VI)이에요 |
| 진솔 courses와 권성윤 packages | **packages** | 「아침 출근」 · 「오후 작업실」이 같은 일정 상품이에요 |
| 진솔 course_steps | **package_steps** | 시간표 한 줄을 packages에 이어요 |

## 표 9개

| 표 이름 | 한 줄이 무엇인가 | 지금 있나 | 예시 파일 |
|---|---|---|---|
| shop_items | 파는 것 1개 (차 · 목테일 · 애프터눈티 · 굿즈) | 있음 (28줄) | `sample/shop_items.csv` |
| menu_items | 목테일 1잔의 레시피 | 있음 (9줄) | `sample/menu_items.csv` |
| programs | 기획 프로그램 1개 | 있음 (6줄) | `sample/programs.csv` |
| packages | 프로그램을 묶은 일정 상품 1개 | 있음 (4줄) | `sample/packages.csv` |
| package_steps | 일정 상품 시간표 한 줄 | 있음 (예시 5줄) | `sample/package_steps.csv` |
| characters | 캐릭터 1명 | 있음 (2줄) | `sample/characters.csv` |
| bundles | 홈페이지 상품 묶음 칸 1개 | 있음 (4줄) | `sample/bundles.csv` |
| seller_answers | 판매처 1곳의 답 1건 | **데이터 필요** (아직 협의 전) | `sample/seller_answers.csv` (열만) |
| bookings | 예약 1건 | **데이터 필요** (예약을 아직 받지 않음) | `sample/bookings.csv` (열만) |

## 표가 이어지는 곳

```
packages ──program_ids──▶ programs ──item_id──▶ shop_items ◀──item_id── menu_items
   │  └──item_ids──────────────────────────────▶ shop_items
   ▼
package_steps (package_id, program_id, item_id)

bundles ──character_id──▶ characters
seller_answers ──item_id──▶ shop_items
bookings ──package_id / program_id──▶ packages / programs
```

- `;`로 여러 번호를 이어 적는 열: packages.program_ids · packages.item_ids
- shop_items.team_product_id → 문화평 products 번호 (P01~P05만 있음)

## shop_items의 열

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| item_id | 번호. 앞 글자가 갈래 (A 애프터눈티 · T 차 · M 목테일 · G 굿즈) | T01 |
| category | 쇼핑 갈래 | 차 |
| name | 이름 (판매처 표기 그대로) | 춘설녹차 티백 묘품 24g (1.2g x 20개) |
| kind | 실제 상품 / 직접 구성 | 실제 상품 |
| seller | 판매처 | 의재미술관 아트샵 춘설차 |
| price_won | 가격(원) | 18000 |
| unit | 가격 단위 | 1개 · 1인 · 1잔 · 1병 · 1장 |
| price_status | 판매가 / 가안 / 가안(시장가) / 확인 필요 | 판매가 |
| status | 연계 희망(협의 전) / 준비 중 / 디자인 시안 / 시음회 뒤 확정 / 뺌 | 연계 희망(협의 전) |
| url | 판매 페이지 주소 (없으면 "없음") | https://smartstore.naver.com/uijaemuseum/products/5569813982 |
| checked_on | 가격을 확인하거나 가안을 정한 날짜 | 2026-11-20 |
| team_product_id | 문화평 products 번호 | P01 |
| source | 값을 가져온 파일 | 문화평/design/my-products.md |

### shop_items 예시 5줄 (전체 28줄은 `sample/shop_items.csv`)

```
A01,애프터눈티,의재 티 살롱 한 상,직접 구성,기획전 현장(장소 확인 필요),35000,1인,가안,준비 중,없음,2026-11-20,확인 필요,권성윤/design/my-products.md
T01,차,춘설녹차 티백 묘품 24g (1.2g x 20개),실제 상품,의재미술관 아트샵 춘설차,18000,1개,판매가,연계 희망(협의 전),https://smartstore.naver.com/uijaemuseum/products/5569813982,2026-11-20,P01,문화평/design/my-products.md
T11,차,설이의 쉼표 티백 3입 합,직접 구성,확인 필요,7000~9000,1개,가안,준비 중,없음,2026-11-20,확인 필요,진솔/design/my-sample-products.csv PR03
M01,목테일,춘설 토닉 (시그니처),직접 구성,기획전 현장(장소 확인 필요),9000,1잔,가안,준비 중,없음,2026-11-20,확인 필요,권성윤/design/my-products.md
G01,캐릭터 굿즈,설이 인형,직접 구성,기획전 현장(장소 확인 필요),25000,1개,가안(시장가),준비 중,없음,확인 필요,확인 필요,권성윤/design/my-products.md
```

## menu_items의 열

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| item_id | 목테일 번호 (→ shop_items) | M01 |
| base | 베이스와 재료 | 녹차 냉침 + 토닉워터 + 레몬 |
| season | 내는 계절 | 연중 |
| caffeine | 카페인 있음 / 없음 | 있음 |

### menu_items 예시 5줄

```
M01,녹차 냉침 + 토닉워터 + 레몬,연중,있음
M02,녹차 냉침 + 무등산 수박즙 + 탄산,여름,있음
M03,발효차 냉침 + 유자청 + 탄산,가을~겨울,있음
M05,12시간 냉침 녹차,연중,있음
M06,보리·결명자 블렌드 + 탄산,연중,없음
```

## programs의 열

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| program_id | 프로그램 번호 (`권성윤/chunseol-program-master.md` ①~⑥) | PG04 |
| name | 이름 | 무등 찻자리 |
| name_en | 홈페이지 영문 이름 | Mudeung Tea Seat |
| time_slot | 시간대 | 오전 |
| time | 여는 시간 · 시기 | 확인 필요 |
| duration | 걸리는 시간 | 165~175분(순서별 시간 합) |
| place | 장소 | 버스 종점 → 산 중턱 → 의재미술관 |
| capacity | 정원 | 확인 필요 |
| price_min_won · price_max_won | 가격 범위(원) | 30000 · 30000 |
| price_status | 가안 / 가안(시장가) | 가안(시장가) |
| priority | 1순위(대표) · 2순위(상시) · 3순위(시즌·확장) | 2순위 |
| homepage_no | 홈페이지 프로그램 번호 | IV |
| item_id | 들어가는 상품 (→ shop_items) | 없음 |
| source | 값을 가져온 파일 | 권성윤/chunseol-program-master.md |

### programs 예시 5줄 (전체 6줄은 `sample/programs.csv`)

```
PG01,해 질 녘 사일런트 디스코 + 춘설 목테일,Dusk Tea Disco,해 질 녘~밤,17:30~20:30,3시간,증심사 상가지구 카페 테라스 또는 의재미술관 정원(확인 필요),40~80명,25000,35000,가안,1순위,I,확인 필요,권성윤/chunseol-program-master.md
PG03,모닝 트레일 러닝 + 명상,Trail Run,새벽~아침,확인 필요,확인 필요,차밭 순환 3km · 숲길 5km(거리 확인 필요),페이서 1명당 10~12명,20000,25000,가안(시장가),2순위,III,M05,권성윤/chunseol-program-master.md
PG04,무등 찻자리,Mudeung Tea Seat,오전,확인 필요,165~175분(순서별 시간 합),버스 종점 → 산 중턱 → 의재미술관,확인 필요,30000,30000,가안(시장가),2순위,IV,없음,권성윤/chunseol-program-master.md
PG05,다도익선,Tea × Museum,낮,확인 필요,확인 필요,의재미술관,확인 필요,10000,10000,가안(시장가),2순위,V,없음,권성윤/chunseol-program-master.md
PG06,춘설 족욕,Tea Foot Bath,오후,확인 필요,15분,의재미술관 또는 제휴 카페(확인 필요),확인 필요,10000,10000,가안(시장가),2순위,VI,없음,권성윤/chunseol-program-master.md
```

## packages의 열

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

### packages 예시 4줄 (일정 상품이 4개뿐이에요)

```
PK01,아침 출근,오전형 반나절,5060 전환기 직장인·은퇴자 · 아침형 여행객,08:30~13:00,59000,59000,한상 35000원 포함 · 가안,12명,PG04;PG05;PG06,A01,권성윤/program-schedules.md
PK02,오후 작업실,오후형 반나절,2030 커플 · 여행객 · 가족,13:30~17:30,55000,55000,해설·클래스·한상 포함 · 사운드 배스를 빼서 65000원에서 내림 · 가안,12~16명,PG05,A01,권성윤/program-schedules.md
PK03,산에서 놀고 도심에서 잔다,1박 2일,2030 여행객 · 금요일 퇴근 후 KTX로 오는 직장인,1일차 15:00 ~ 2일차 09:00,59000,79000,숙박 별도 · 가안,디스코 40~80명 / 레이브 30~50명,PG01;PG02;PG06;PG03(선택),A01(선택);M01;M02(여름);0% 카페인 매실(확인 필요),권성윤/program-schedules.md
PK04,출근 전 한 시간,평일 아침,광주 직장인,06:30~07:40,15000,25000,월 4회권 별도 · 가안,30~50명,PG02;PG03(선택),M05,권성윤/program-schedules.md
```

## package_steps의 열

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| step_id | 시간표 줄 번호 | PK01-03 |
| package_id | 어느 일정 상품 (→ packages) | PK01 |
| time | 시각 | 09:50 |
| program_id | 이 시간에 하는 프로그램 (→ programs). 없으면 비움 | PG04 |
| item_id | 이 시간에 나오는 상품 (→ shop_items). 없으면 비움 | |
| text | 화면에 보이는 글 | 동네 차인이 보온병으로 춘설차를 내려 줘요 |
| source | 값을 가져온 파일 | 진솔/design/my-landing.src.html 朝 코스 |

### package_steps 예시 5줄

```
PK01-01,PK01,08:30,,,"증심사 버스 종점에 모여 휴대폰 맡기기, 충전 카드 적기",진솔/design/my-landing.src.html 朝 코스
PK01-03,PK01,09:50,PG04,,동네 차인이 보온병으로 춘설차를 내려 줘요,진솔/design/my-landing.src.html 朝 코스
PK01-06,PK01,11:40,,A01,보자기를 풀면 춘설차 3종과 남도 다과,진솔/design/my-landing.src.html 朝 코스
PK01-07,PK01,12:30,PG06,,찻잎 우린 따뜻한 물에 15분,진솔/design/my-landing.src.html 朝 코스
PK02-03,PK02,14:20,PG05,,의재정원 한 바퀴와 찻잎 스탬프 보물찾기,진솔/design/my-landing.src.html 午 코스
```

## characters의 열

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| character_id | 캐릭터 번호 | C1 |
| name | 이름 | 차 신선 |
| role | 하는 일 | 다실에서 차를 건넨다 |
| tone | 말투 규칙 요약 | 두 문장 이하, 광주 사투리 어미, '자네'·'양반' 호칭 |
| image | 대표 그림 파일 | 문화평/design/web/img/sage-with-seori.webp |

### characters 예시 2줄 (캐릭터가 2명뿐이에요)

```
C1,차 신선,다실에서 차를 건넨다,"두 문장 이하, 광주 사투리 어미, '자네'·'양반' 호칭",문화평/design/web/img/sage-with-seori.webp
C2,설이,산길에서 지친 사람을 데려온다,"감탄사로 시작, 괄호 행동 묘사, 지친 사람 앞에서는 한 톤 낮춤",문화평/brand/sheets/seori-sheet-3d.webp
```

## bundles의 열

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| bundle_id | 묶음 번호 | B1 |
| name | 묶음 이름 | 산길 끝에 한 잔 |
| screen_no | 홈페이지 칸 번호 (`문화평/design/screen-spec.md`) | 4 |
| character_id | 한마디를 하는 캐릭터 (→ characters) | C1 |
| line | 캐릭터 한마디 | 다리 쉬는 동안 춘설차 한 잔 하소. 녹차든 발효차든 자네 맴(마음) 가는 대로 고르소. |
| button | 버튼 글 | 사러 가기 |

### bundles 예시 4줄 (묶음이 4개뿐이에요)

```
B1,산길 끝에 한 잔,4,C1,"다리 쉬는 동안 춘설차 한 잔 하소. 녹차든 발효차든 자네 맴(마음) 가는 대로 고르소.",사러 가기
B2,채워서 돌아가는 선물,5,C1,"자네 몫만 챙기지 말고 한 봉 더 가져가게. 집에서도 쉬었다 가야 쓰네잉.",사러 가기
B3,설이가 건넨 첫 잔,6,C2,"처음이믄 세 잔만 맛보고 가씨요. (하얀 끝 찻잎을 손에 쏙 쥐여주며) 춘설차가 맞으믄 그때 더 챙기믄 되어요.",준비 중
B4,설이 다도 굿즈,7,C2,"책상에 나 하나 올려 두씨요. (종이 설이를 살며시 내밀며) 바쁠 때 보믄 춘설차 한 잔 생각날 거여요.",준비 중
```

## seller_answers의 열 (데이터 필요 — 값은 비워요)

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| answer_id | 답 번호 | |
| seller | 판매처 이름 | |
| item_id | 물어본 상품 (→ shop_items) | |
| asked_on | 물어본 날짜 | |
| question | 물어본 것 (연계 · 상품 사진 사용 · 티백 소분 판매 등) | |
| answer | 받은 답 | |
| answered_on | 답을 받은 날짜 | |

- 문화평 표에서는 product_id(→ products)였는데, 상품 표를 shop_items로 합쳐서 item_id로 바꿨어요
- 답이 들어오면 shop_items.status와 화면의 "연계 희망(협의 전)" 문구를 바꿔요

## bookings의 열 (데이터 필요 — 값은 비워요)

| 열 이름 | 뜻 | 예시 값 |
|---|---|---|
| booking_id | 예약 번호 | |
| package_id | 예약한 일정 상품 (→ packages). 단품 예약이면 비움 | |
| program_id | 예약한 프로그램 (→ programs) | |
| date | 오는 날 | |
| people | 인원 | |
| kids | 아이 수 | |
| booked_on | 예약한 날 | |
| status | 예약 / 취소 / 우천 대체 | |

- 이름과 연락처는 이 표에 넣지 않아요. 개인정보를 어떻게 받을지 정해지면 따로 정해요

## 아직 정하지 못한 것

| # | 무엇 | 지금 상태 |
|---|---|---|
| 1 | 3입 미니 상품이 두 줄 | T04 「설이 첫 잔 미니 팩」(5,000원)과 T11 「설이의 쉼표 티백 3입 합」(7,000~9,000원). 이름 · 구성 · 가격을 하나로 |
| 2 | 키링이 두 줄 | G02 「설이·차 신선 키링」과 G06 「설이 아크릴 열쇠고리」 |
| 3 | 선물세트 | 판매 중 T03 티백 선물세트(39,000원)와 새 선물세트 T09 · T10(큰 상자 · 작은 상자)의 구성 |
| 4 | 뺀 프로그램 | 국악 사운드 배스 · 햇차 오픈런 · 첫눈 찻자리 · 차나무 입양은 programs에서 뺐는데, 진솔 랜딩페이지에는 아직 聽 · 春 · 雪 · 樹로 보여요 |
| 5 | 사일런트 디스코 · 모닝 레이브 | 소음 문제를 정하지 못했는데 programs에서는 1순위 |
| 6 | 가격을 홈페이지에 보일지 | 문화평 화면 설계서는 "가격은 칸에 넣지 않는다", 권성윤 홈페이지 시안은 가격(가안)을 보여 줌 |
| 7 | 목테일 · 메뉴 | M07~M09는 시음회 뒤 확정. PK03의 "0% 카페인 매실"이 M06과 같은 메뉴인지 |
