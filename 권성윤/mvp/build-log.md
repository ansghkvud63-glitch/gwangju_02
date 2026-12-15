# build-log · 권성윤 MVP

- 배포 주소: https://swieotcha-mvp.vercel.app
- 파일: `권성윤/mvp/index.html` (12/3에 처음 배포한 주소)
- 표: Supabase `items` (상품 목록, 누구나 읽기만) · `likes` (한 잔 기록, 누구나 넣기만)

## 12/14

- 내 목록을 `권성윤/data/list.csv`로 정리했다 (춘설차 상품 3 · 설이 굿즈 4)
- Supabase에 `items` · `likes` 표를 만들고 (`db/setup.sql`), 목록 7줄을 넣었다 (`db/seed.sql`)
- 화평 게임 4차 수정을 반영했다 (크리스마스 · 눈사람 · 트리 · 겨울 선물 · 통나무집 화덕)
- 게임 말풍선이 오른쪽 위 버튼 줄과 겹치지 않게 고쳤다
- 만나요 설이네 이야기를 글 대신 진솔 웹툰(프롤로그 5컷 · 1화 7컷)으로 바꿨다
- 웹툰 회차 제목 위 한자 장식을 뺐다
- 웹툰 그림(webp 12장)이 배포되게 `vercel.json` · `.vercelignore`를 고쳤다
- 데려가요 · 설이 굿즈 카드 글을 목록 파일 대신 Supabase `items` 표에서 불러오게 바꿨다
- 데려가요에 "설이와 한 잔, 어떠셨나요?" 칸을 더해, 누른 것이 Supabase `likes` 표에 한 줄씩 쌓이게 했다
- 다시 배포하고 휴대폰 화면에서 눌러 `likes` 표에 쌓이는지 확인했다
