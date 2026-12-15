-- 「쉬었茶 가랑께」 MVP 표 만들기 (문화평)
-- 바탕: 문화평/db/my-schema.md (초안, 2026-12-14)
-- 값은 넣지 않는다. 표 2개와 읽기·쓰기 정책만 만든다
-- Supabase 대시보드 > SQL Editor에 통째로 붙여 넣고 Run

-- ─────────────────────────────────────────────
-- 1. mvp_features : MVP 기능 1개 = 한 줄 (팀이 채운다)
-- ─────────────────────────────────────────────
create table if not exists public.mvp_features (
  feature_id  text primary key,                 -- 줄 번호 (예: MF01)
  feature_no  text,                             -- 스펙 기능 번호 (예: 3-5, F1 · F2 · F3)
  name        text not null,                    -- 기능 이름
  group_name  text,                             -- 묶음 (설계서의 group. group은 SQL 예약어라 이름을 바꿈)
  in_mvp      text not null
              check (in_mvp in ('넣는다', '일부만 넣는다', '뺀다')),
  reason      text,                             -- 그렇게 나눈 까닭
  minimum     text,                             -- MVP 최소형 ("뺀다"면 비움)
  next_order  integer check (next_order > 0)    -- 뺀 기능을 다시 살릴 순서 (넣는 기능은 비움)
);

comment on table public.mvp_features is 'MVP 기능 목록. 바탕: 문화평/data/list.csv';

-- ─────────────────────────────────────────────
-- 2. bookings : 방문자가 남긴 첫 시범 걷기 신청 1건 = 한 줄
--    열은 신청 페이지(문화평/mvp/index.html)가 저장하는 모양 그대로
-- ─────────────────────────────────────────────
create table if not exists public.bookings (
  booking_id  text primary key
              default ('B' || replace(gen_random_uuid()::text, '-', '')),  -- 페이지가 보내면 그 값, 안 보내면 자동
  program_id  text,                             -- 어떤 프로그램 신청인가
  date        text default '확인 필요',          -- 걷는 날. 아직 정해지지 않아 글로 둔다 (스펙 미정 33)
  people      integer not null check (people between 1 and 4),  -- 본인 포함 인원
  kids        integer check (kids >= 0),        -- 아이 수. 묻지 않으면 비움 (설계서 "정할 것")
  name        text not null check (length(trim(name)) > 0),        -- 이름 또는 별명 (개인정보)
  contact     text not null check (length(trim(contact)) > 0),     -- 휴대폰 번호 또는 인스타 아이디 (개인정보)
  heard_from  text not null
              check (heard_from in ('설이 인스타', '다른 인스타 계정', '지인 소개', '검색', '기타')),
  consent     boolean not null check (consent = true),             -- 개인정보 동의 없으면 저장 안 됨
  booked_on   date not null default current_date,
  status      text not null default '신청'
              check (status in ('신청', '확정', '취소', '다녀감'))
);

comment on table public.bookings is '첫 시범 걷기 신청. name·contact는 개인정보라 누구도 API로 읽을 수 없다';

-- ─────────────────────────────────────────────
-- 3. 정책 (RLS)
--    RLS를 켜면 정책으로 허락한 일만 된다. 정책이 없는 일(수정·삭제 등)은 모두 막힌다
-- ─────────────────────────────────────────────
alter table public.mvp_features enable row level security;
alter table public.bookings     enable row level security;

-- 3-1. mvp_features : 누구나 읽기만
drop policy if exists "누구나 기능 목록을 읽는다" on public.mvp_features;
create policy "누구나 기능 목록을 읽는다"
  on public.mvp_features
  for select
  to anon, authenticated
  using (true);

-- 3-2. bookings : 누구나 추가만 (읽기·수정·삭제는 막힘)
--      새 신청은 status '신청'으로만 들어올 수 있다 ('확정'·'다녀감'은 팀이 대시보드에서 바꾼다)
drop policy if exists "누구나 신청을 추가만 한다" on public.bookings;
create policy "누구나 신청을 추가만 한다"
  on public.bookings
  for insert
  to anon, authenticated
  with check (status = '신청' and consent = true);

-- 3-3. 권한도 정책과 같게 좁힌다 (Supabase 기본값은 anon에게 모든 권한을 준다)
revoke all on public.mvp_features from anon, authenticated;
revoke all on public.bookings     from anon, authenticated;
grant select on public.mvp_features to anon, authenticated;
grant insert on public.bookings     to anon, authenticated;
