-- 내 목록(권성윤/data/list.csv)을 items 표에 넣기
-- 작성: 권성윤 · 2026-12-14 · 먼저 setup.sql로 표를 만든 뒤 실행해요
-- id는 표가 채워요. 빈칸은 null로 넣어요
-- section: list.csv 위 3줄은 '춘설차', 아래 4줄은 '설이 굿즈' (데려가요 · 설이 굿즈 칸)
-- team_item_id: 팀 design/data-tables.md에서 확인된 춘설녹차 티백(T01)만 넣고 나머지는 null
-- 두 번 돌리면 같은 줄이 또 들어가요. 다시 넣으려면 맨 아래 주석의 delete를 먼저 돌려요

insert into public.items (name, description, price_won, seller, url, section, team_item_id) values
  ('춘설녹차 티백 묘품', '맑고 풋풋하게 · 티백 20개', 18000, '의재미술관 스마트스토어', 'https://smartstore.naver.com/uijaemuseum/products/5569813982', '춘설차', 'T01'),
  ('춘설발효차 티백', '구수하고 둥글게 · 티백 20개', 18000, '의재미술관 스마트스토어', 'https://smartstore.naver.com/uijaemuseum/products/5569823766', '춘설차', null),
  ('춘설차 티백 선물세트', '녹차 + 발효차 · 선물 상자', 39000, '의재미술관 스마트스토어', 'https://smartstore.naver.com/uijaemuseum/products/5569861297', '춘설차', null),
  ('설이 아크릴 키링', null, null, null, null, '설이 굿즈', null),
  ('설이 마실 키링', null, null, null, null, '설이 굿즈', null),
  ('설이 인형 키링', null, null, null, null, '설이 굿즈', null),
  ('설이 이모티콘', '네이버 OGQ 마켓 · 24종', null, '네이버 OGQ 마켓', 'https://ogqmarket.naver.com/artworks/sticker/detail?artworkId=66154d31e0b1b', '설이 굿즈', null);

-- 확인: select name, price_won, section from public.items order by id;
-- 비우기(다시 넣을 때만): delete from public.items;
