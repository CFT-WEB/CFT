-- CFT: chat a support. Spusti cele v Supabase -> SQL Editor.
create table if not exists public.cft_chat (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  username text not null,
  body text not null check (char_length(btrim(body)) between 1 and 500),
  created_at timestamptz not null default now()
);
create table if not exists public.cft_support (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  username text not null,
  body text not null check (char_length(btrim(body)) between 1 and 1000),
  reply text check (char_length(reply) <= 1000),
  created_at timestamptz not null default now()
);
alter table public.cft_chat enable row level security;
alter table public.cft_support enable row level security;

create policy chat_read on public.cft_chat for select using (true);
create policy chat_write on public.cft_chat for insert to authenticated
  with check (user_id = auth.uid() and username = (select p.username from public.pickem_profiles p where p.user_id = auth.uid()));
create policy chat_delete on public.cft_chat for delete to authenticated
  using (user_id = auth.uid() or exists (select 1 from public.pickem_settings s where s.id = 1 and s.admin_user_id = auth.uid()));

create policy support_read on public.cft_support for select to authenticated
  using (user_id = auth.uid() or exists (select 1 from public.pickem_settings s where s.id = 1 and s.admin_user_id = auth.uid()));
create policy support_write on public.cft_support for insert to authenticated
  with check (user_id = auth.uid() and reply is null and username = (select p.username from public.pickem_profiles p where p.user_id = auth.uid()));
create policy support_reply on public.cft_support for update to authenticated
  using (exists (select 1 from public.pickem_settings s where s.id = 1 and s.admin_user_id = auth.uid()));
create policy support_delete on public.cft_support for delete to authenticated
  using (exists (select 1 from public.pickem_settings s where s.id = 1 and s.admin_user_id = auth.uid()));
