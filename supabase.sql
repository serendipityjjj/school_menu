-- Supabase > SQL Editor 에 붙여 넣고 실행하세요. (이름 칸은 일부러 만들지 않습니다)
create table if not exists surveys (group_no int primary key, category text not null, questions jsonb not null, created_at timestamptz default now());
create table if not exists responses (id bigint generated always as identity primary key, group_no int not null, a1 text, a2 text, a3 int, created_at timestamptz default now());
create table if not exists plans (group_no int primary key, plan jsonb not null, created_at timestamptz default now());
create table if not exists reviews (id bigint generated always as identity primary key, from_group int not null, to_group int not null, checks text, stars int check (stars between 1 and 5), comment text check (char_length(comment) <= 80), created_at timestamptz default now());

alter table surveys enable row level security;
alter table responses enable row level security;
alter table plans enable row level security;
alter table reviews enable row level security;

-- 수업용: 누구나 읽고 추가할 수 있게 (지우기는 불가)
create policy "read" on surveys for select using (true);
create policy "write" on surveys for insert with check (true);
create policy "update" on surveys for update using (true);
create policy "read" on responses for select using (true);
create policy "write" on responses for insert with check (true);
create policy "read" on plans for select using (true);
create policy "write" on plans for insert with check (true);
create policy "update" on plans for update using (true);
create policy "read" on reviews for select using (true);
create policy "write" on reviews for insert with check (true);
