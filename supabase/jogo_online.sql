-- Jogadores no jogo (Link Start) para o selo "online" da wiki.
-- Rode uma vez no SQL Editor do Supabase. Quem grava é o bot da Miku Maphia,
-- com a chave secreta (sb_secret_), que ignora o RLS. O site só lê.
create table if not exists public.jogo_online (
  id smallint primary key default 1 check (id = 1),
  jogando integer not null check (jogando >= 0),
  atualizado timestamptz not null default now()
);

alter table public.jogo_online enable row level security;

drop policy if exists "todos leem" on public.jogo_online;
create policy "todos leem" on public.jogo_online
  for select to anon, authenticated using (true);

revoke insert, update, delete on public.jogo_online from anon, authenticated;
grant select on public.jogo_online to anon, authenticated;
