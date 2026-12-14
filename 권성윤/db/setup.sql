-- 쉬었茶 가랑께 홈페이지 표 만들기 (Supabase · PostgreSQL)
-- 작성: 권성윤 · 2026-12-14
-- 바탕: 권성윤/db/my-schema.md
--   items : 사이트에 보이는 것 1개 (설계서 1장)
--   likes : 방문자가 남기는 한 잔 기록 1건 (설계서 2장 tea_notes를 likes 이름으로 만듦)
-- 값은 넣지 않아요. 표 · 제약 · 보안 정책만 만들어요.
-- Supabase 대시보드 > SQL Editor에 붙여 넣고 Run 한 번이면 돼요. 다시 돌려도 오류가 나지 않게 썼어요.


-- ─────────────────────────────────────────────
-- 1. items: 사이트에 보이는 것 1개
-- ─────────────────────────────────────────────
create table if not exists public.items (
  id            bigint generated always as identity primary key,  -- 표가 채워요
  name          text   not null,                                    -- 화면 카드 이름 그대로
  description   text,                                               -- 카드 이름 아래 한 줄
  price_won     integer check (price_won is null or price_won >= 0),-- 가격(원). 화면에 없으면 비움
  seller        text,                                               -- 버튼이 데려가는 판매처
  url           text,                                               -- 판매 페이지 주소
  section       text   not null check (section in ('춘설차', '설이 굿즈')),  -- 화면의 어느 칸인가
  team_item_id  text                                                -- 팀 shop_items 번호 (있는 것만)
);

comment on table  public.items is '사이트에 보이는 것 1개 (권성윤/db/my-schema.md 1장)';
comment on column public.items.team_item_id is '팀 design/data-tables.md shop_items 번호. 예: T01';


-- ─────────────────────────────────────────────
-- 2. likes: 방문자가 남기는 한 잔 기록 1건
--    이름 · 연락처 · IP 칸은 일부러 만들지 않아요
-- ─────────────────────────────────────────────
create table if not exists public.likes (
  id             bigint generated always as identity primary key,  -- 표가 채워요
  created_at     timestamptz not null default now(),                -- 남긴 시각. 표가 채워요
  tea            text not null check (tea in ('춘설녹차', '춘설발효차', '모르겠어요')),
  place          text not null check (place in ('의재미술관 1층 카페', '티 에디트', '집', '설이네 마루')),
  rested         text not null check (rested in ('네', '조금', '아니요')),      -- 쉬어 갔다고 느꼈나요
  heard_from     text check (heard_from is null or heard_from in ('인스타', '지인', '지나가다', '검색', '기타')),
  channel        text check (channel is null or char_length(channel) <= 100),   -- 사이트가 자동으로 넣는 채널 값
  came_by        text not null check (came_by in ('노트 카드 QR', '사이트')),
  remember_name  text check (remember_name is null or remember_name in ('맞음', '틀림', '모름')),
  note           text check (note is null or char_length(note) <= 100)          -- 한 줄 (선택)
);

comment on table  public.likes is '방문자가 남기는 한 잔 기록 1건 (권성윤/db/my-schema.md 2장 tea_notes). 개인 정보 칸 없음';
comment on column public.likes.rested is '쉬어 갔다고 느꼈나요: 네 / 조금 / 아니요';
comment on column public.likes.remember_name is '차 이름을 기억하나요: 맞음 / 틀림 / 모름';


-- ─────────────────────────────────────────────
-- 3. 보안: 행 단위 보안(RLS)을 켜고, 필요한 것만 열어요
--    RLS를 켜면 정책이 없는 동작은 모두 막혀요
-- ─────────────────────────────────────────────
alter table public.items enable row level security;
alter table public.likes enable row level security;

-- items: 누구나 읽기만 (넣기 · 고치기 · 지우기 정책 없음 = 막힘)
drop policy if exists "items 누구나 읽기" on public.items;
create policy "items 누구나 읽기"
  on public.items
  for select
  to anon, authenticated
  using (true);

-- likes: 누구나 추가만 (읽기 · 고치기 · 지우기 정책 없음 = 막힘)
drop policy if exists "likes 누구나 추가" on public.likes;
create policy "likes 누구나 추가"
  on public.likes
  for insert
  to anon, authenticated
  with check (true);


-- ─────────────────────────────────────────────
-- 4. 권한: 정책과 같은 범위만 남기고 나머지는 거둬요 (두 겹으로 막기)
--    Supabase는 처음에 anon · authenticated에 모든 권한을 줘요
-- ─────────────────────────────────────────────
revoke all on public.items from anon, authenticated;
grant  select on public.items to anon, authenticated;

revoke all on public.likes from anon, authenticated;
grant  insert on public.likes to anon, authenticated;

-- 확인용 (돌린 뒤 따로 실행해 보기)
-- select tablename, policyname, cmd, roles from pg_policies where schemaname = 'public' and tablename in ('items', 'likes');
