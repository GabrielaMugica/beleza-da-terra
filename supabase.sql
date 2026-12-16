-- ============================================================
-- Beleza da Terra — banco de dados do cartão fidelidade
-- ------------------------------------------------------------
-- COMO USAR: no painel do Supabase, abra "SQL Editor",
-- clique em "New query", cole TODO este arquivo e clique em
-- "Run". Só precisa rodar uma vez. Se rodar de novo, ele não
-- quebra (foi feito para ser idempotente = pode repetir).
--
-- A ideia de segurança, em português simples:
-- * Cada cliente logada só consegue VER as próprias visitas.
-- * Ninguém consegue se dar carimbo pelo navegador.
-- * Só quem estiver na tabela "administradores" (a equipe do
--   salão) consegue adicionar carimbo ou resgatar prêmio,
--   usando as funções no final deste arquivo.
-- ============================================================

-- ------------------------------------------------------------
-- 1) Tabela de visitas (cada linha = 1 carimbo)
-- ------------------------------------------------------------
create table if not exists public.visitas (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users(id) on delete cascade,
  dia        date not null default (now() at time zone 'America/Campo_Grande')::date,
  resgatada  boolean not null default false,  -- true depois que o prêmio é resgatado
  unique (user_id, dia)                       -- no máximo 1 carimbo por dia por cliente
);

-- Se a tabela já existia de uma versão anterior, garante a coluna nova
alter table public.visitas add column if not exists resgatada boolean not null default false;

-- Liga a "fechadura" por linha (Row Level Security)
alter table public.visitas enable row level security;

-- Cliente logada pode apenas LER (select). Nada de inserir,
-- alterar ou apagar pelo navegador — nem as próprias visitas.
revoke all on public.visitas from anon, authenticated;
grant select on public.visitas to authenticated;

-- Política: cada cliente só enxerga as visitas dela mesma
drop policy if exists "ver as proprias visitas" on public.visitas;
create policy "ver as proprias visitas" on public.visitas
  for select to authenticated
  using (user_id = auth.uid());

-- Remove a política antiga que deixava a cliente se carimbar
drop policy if exists "registrar a visita de hoje" on public.visitas;

-- ------------------------------------------------------------
-- 2) Tabela de administradores (a equipe do salão)
-- ------------------------------------------------------------
-- Depois de rodar este arquivo, cadastre os e-mails da equipe
-- aqui (veja o passo a passo no README). Exemplo:
--   insert into public.administradores (email) values ('seu@email.com');
create table if not exists public.administradores (
  email text primary key
);

alter table public.administradores enable row level security;
-- Ninguém acessa esta tabela pelo site; só pelo painel do Supabase
revoke all on public.administradores from anon, authenticated;

-- ------------------------------------------------------------
-- 3) Funções seguras usadas pela "Área da equipe" do site
-- ------------------------------------------------------------
-- "security definer" = a função roda com permissão do banco,
-- mas primeiro ela confere se quem chamou é administrador.

-- A pessoa logada é da equipe?
create or replace function public.sou_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.administradores
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- Adiciona o carimbo de hoje para a cliente (pelo e-mail dela)
-- e devolve quantos carimbos ela tem no cartão atual.
create or replace function public.adicionar_carimbo(email_cliente text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  cliente_id uuid;
  hoje date := (now() at time zone 'America/Campo_Grande')::date;
  total integer;
begin
  if not public.sou_admin() then
    raise exception 'sem_permissao';
  end if;

  select id into cliente_id from auth.users
  where lower(email) = lower(trim(email_cliente));
  if cliente_id is null then
    raise exception 'cliente_nao_encontrada';
  end if;

  begin
    insert into public.visitas (user_id, dia) values (cliente_id, hoje);
  exception when unique_violation then
    raise exception 'ja_carimbado_hoje';
  end;

  select count(*) into total from public.visitas
  where user_id = cliente_id and resgatada = false;
  return total;
end;
$$;

-- Resgata o prêmio: marca os 6 carimbos mais antigos como
-- resgatados, e o cartão da cliente recomeça do zero.
create or replace function public.resgatar_premio(email_cliente text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  cliente_id uuid;
  total integer;
begin
  if not public.sou_admin() then
    raise exception 'sem_permissao';
  end if;

  select id into cliente_id from auth.users
  where lower(email) = lower(trim(email_cliente));
  if cliente_id is null then
    raise exception 'cliente_nao_encontrada';
  end if;

  select count(*) into total from public.visitas
  where user_id = cliente_id and resgatada = false;
  if total < 6 then
    raise exception 'cartao_incompleto';
  end if;

  update public.visitas set resgatada = true
  where id in (
    select id from public.visitas
    where user_id = cliente_id and resgatada = false
    order by dia asc
    limit 6
  );
end;
$$;

-- Só pessoas logadas podem chamar as funções
-- (e dentro delas ainda há a conferência de administrador)
revoke all on function public.sou_admin() from public, anon;
revoke all on function public.adicionar_carimbo(text) from public, anon;
revoke all on function public.resgatar_premio(text) from public, anon;
grant execute on function public.sou_admin() to authenticated;
grant execute on function public.adicionar_carimbo(text) to authenticated;
grant execute on function public.resgatar_premio(text) to authenticated;

-- ============================================================
-- Pronto! Depois de rodar, não esqueça de cadastrar o e-mail
-- da equipe como administrador (passo no README.md).
-- ============================================================
