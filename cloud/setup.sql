-- ¿Qué tal? accounts for Supabase. Paste everything into SQL Editor and press Run (once).
-- The result shows a one-time setup code. Use it in the app to create the parent account.
-- Passwords are stored only as bcrypt hashes. The tables cannot be read from outside;
-- the app can only call the qt_ functions below.
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.qt_accounts(
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(name) between 1 and 20),
  pw text not null,
  levels text[] not null default '{A1}',
  admin boolean not null default false,
  state jsonb not null default '{}',
  fails int not null default 0,
  locked_until timestamptz,
  created_at timestamptz not null default now(),
  seen_at timestamptz);
create table if not exists public.qt_sessions(
  token text primary key,
  account uuid not null references public.qt_accounts(id) on delete cascade,
  expires timestamptz not null);
create table if not exists public.qt_setup_code(code text not null, tries int not null default 0);
alter table public.qt_accounts enable row level security;
alter table public.qt_sessions enable row level security;
alter table public.qt_setup_code enable row level security;
revoke all on public.qt_accounts, public.qt_sessions, public.qt_setup_code from public, anon, authenticated;

-- internal helpers
create or replace function public.qt__hash(t text) returns text language sql immutable set search_path='' as
$$ select encode(extensions.digest(coalesce(t,''),'sha256'),'hex') $$;
create or replace function public.qt__who(t text) returns public.qt_accounts language sql stable security definer set search_path='' as
$$ select a.* from public.qt_accounts a join public.qt_sessions s on s.account=a.id where s.token=public.qt__hash(t) and s.expires>now() $$;
create or replace function public.qt__levels(l text[]) returns text[] language sql immutable set search_path='' as
$$ select coalesce(array_agg(x order by x),'{}') from unnest(array['A1','A2','B1','B2','C1','C2']) x where x=any(l) $$;
create or replace function public.qt__open(a public.qt_accounts) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare t text:=encode(extensions.gen_random_bytes(32),'hex');
begin
  delete from public.qt_sessions where expires<now();
  insert into public.qt_sessions values(public.qt__hash(t),a.id,now()+interval '180 days');
  update public.qt_accounts set fails=0,locked_until=null,seen_at=now() where id=a.id;
  return jsonb_build_object('token',t,'name',a.name,'levels',a.levels,'admin',a.admin,'state',a.state);
end $$;

-- first parent account, needs the setup code, works once
create or replace function public.qt_setup(code text,name text,pw text) returns jsonb language plpgsql security definer set search_path='' as $$
declare c public.qt_setup_code; a public.qt_accounts;
begin
  select * into c from public.qt_setup_code limit 1 for update;
  if not found or exists(select 1 from public.qt_accounts) then return '{"error":"done"}'; end if;
  if c.tries>=20 then return '{"error":"locked"}'; end if;
  if c.code<>upper(trim(qt_setup.code)) then update public.qt_setup_code set tries=tries+1; return '{"error":"code"}'; end if;
  if char_length(trim(qt_setup.name)) not between 1 and 20 then return '{"error":"name"}'; end if;
  if char_length(qt_setup.pw) not between 6 and 72 then return '{"error":"short"}'; end if;
  insert into public.qt_accounts(name,pw,levels,admin)
    values(lower(trim(qt_setup.name)),extensions.crypt(qt_setup.pw,extensions.gen_salt('bf',10)),'{A1,A2,B1,B2,C1,C2}',true) returning * into a;
  delete from public.qt_setup_code;
  return public.qt__open(a);
end $$;

create or replace function public.qt_login(name text,pw text) returns jsonb language plpgsql security definer set search_path='' as $$
declare a public.qt_accounts;
begin
  select * into a from public.qt_accounts x where x.name=lower(trim(qt_login.name)) for update;
  if not found then perform extensions.crypt(coalesce(qt_login.pw,''),extensions.gen_salt('bf',10)); return '{"error":"login"}'; end if;
  if a.locked_until>now() then return '{"error":"locked"}'; end if;
  if a.pw is distinct from extensions.crypt(coalesce(qt_login.pw,''),a.pw) then
    update public.qt_accounts x set fails=case when a.fails>=7 then 0 else a.fails+1 end,
      locked_until=case when a.fails>=7 then now()+interval '10 minutes' end where x.id=a.id;
    return '{"error":"login"}';
  end if;
  return public.qt__open(a);
end $$;

create or replace function public.qt_logout(token text) returns void language sql security definer set search_path='' as
$$ delete from public.qt_sessions s where s.token=public.qt__hash(qt_logout.token) $$;

create or replace function public.qt_me(token text) returns jsonb language plpgsql security definer set search_path='' as $$
declare a public.qt_accounts:=public.qt__who(token);
begin
  if a.id is null then return '{"error":"session"}'; end if;
  update public.qt_accounts set seen_at=now() where id=a.id;
  return jsonb_build_object('name',a.name,'levels',a.levels,'admin',a.admin,'state',a.state);
end $$;

create or replace function public.qt_save(token text,state jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare a public.qt_accounts:=public.qt__who(token);
begin
  if a.id is null then return '{"error":"session"}'; end if;
  if jsonb_typeof(qt_save.state) is distinct from 'object' or octet_length(qt_save.state::text)>1000000 then return '{"error":"state"}'; end if;
  update public.qt_accounts x set state=qt_save.state,seen_at=now() where x.id=a.id;
  return '{"ok":true}';
end $$;

create or replace function public.qt_password(token text,old text,new text) returns jsonb language plpgsql security definer set search_path='' as $$
declare a public.qt_accounts:=public.qt__who(token);
begin
  if a.id is null then return '{"error":"session"}'; end if;
  if a.locked_until>now() then return '{"error":"locked"}'; end if;
  if a.pw is distinct from extensions.crypt(coalesce(qt_password.old,''),a.pw) then
    update public.qt_accounts x set fails=case when a.fails>=7 then 0 else a.fails+1 end,
      locked_until=case when a.fails>=7 then now()+interval '10 minutes' end where x.id=a.id;
    return '{"error":"old"}';
  end if;
  if coalesce(char_length(qt_password.new),0) not between 6 and 72 then return '{"error":"short"}'; end if;
  update public.qt_accounts x set pw=extensions.crypt(qt_password.new,extensions.gen_salt('bf',10)),fails=0 where x.id=a.id;
  delete from public.qt_sessions s where s.account=a.id and s.token<>public.qt__hash(qt_password.token);
  return '{"ok":true}';
end $$;

-- parent only
create or replace function public.qt_list(token text) returns jsonb language plpgsql security definer set search_path='' as $$
declare a public.qt_accounts:=public.qt__who(token);
begin
  if a.id is null then return '{"error":"session"}'; end if;
  if not a.admin then return '{"error":"admin"}'; end if;
  return (select jsonb_agg(jsonb_build_object('name',x.name,'levels',x.levels,'admin',x.admin,'seen',x.seen_at,
    'done',(select count(*) from jsonb_each(case when jsonb_typeof(x.state->'done')='object' then x.state->'done' else '{}' end)),
    'days',case when jsonb_typeof(x.state->'days')='array' then jsonb_array_length(x.state->'days') else 0 end) order by x.admin desc,x.created_at) from public.qt_accounts x);
end $$;

-- pw null keeps the password; a new name needs one
create or replace function public.qt_put(token text,name text,pw text,levels text[]) returns jsonb language plpgsql security definer set search_path='' as $$
declare a public.qt_accounts:=public.qt__who(token); n text:=lower(trim(qt_put.name)); l text[]:=public.qt__levels(qt_put.levels); x public.qt_accounts;
begin
  if a.id is null then return '{"error":"session"}'; end if;
  if not a.admin then return '{"error":"admin"}'; end if;
  if coalesce(char_length(n),0) not between 1 and 20 then return '{"error":"name"}'; end if;
  if l='{}' then return '{"error":"levels"}'; end if;
  if qt_put.pw is not null and char_length(qt_put.pw) not between 6 and 72 then return '{"error":"short"}'; end if;
  select * into x from public.qt_accounts q where q.name=n for update;
  if found then
    update public.qt_accounts q set levels=case when q.admin then q.levels else l end,fails=0,locked_until=null,
      pw=case when qt_put.pw is null then q.pw else extensions.crypt(qt_put.pw,extensions.gen_salt('bf',10)) end where q.id=x.id;
    if qt_put.pw is not null then delete from public.qt_sessions s where s.account=x.id and s.token<>public.qt__hash(qt_put.token); end if;
  else
    if qt_put.pw is null then return '{"error":"short"}'; end if;
    if (select count(*) from public.qt_accounts)>=50 then return '{"error":"full"}'; end if;
    insert into public.qt_accounts(name,pw,levels) values(n,extensions.crypt(qt_put.pw,extensions.gen_salt('bf',10)),l);
  end if;
  return '{"ok":true}';
end $$;

create or replace function public.qt_delete(token text,name text) returns jsonb language plpgsql security definer set search_path='' as $$
declare a public.qt_accounts:=public.qt__who(token);
begin
  if a.id is null then return '{"error":"session"}'; end if;
  if not a.admin then return '{"error":"admin"}'; end if;
  delete from public.qt_accounts x where x.name=lower(trim(qt_delete.name)) and not x.admin;
  return '{"ok":true}';
end $$;

revoke all on function public.qt__hash(text),public.qt__who(text),public.qt__levels(text[]),public.qt__open(public.qt_accounts) from public,anon,authenticated;
grant execute on function public.qt_setup(text,text,text),public.qt_login(text,text),public.qt_logout(text),public.qt_me(text),public.qt_save(text,jsonb),
  public.qt_password(text,text,text),public.qt_list(text),public.qt_put(text,text,text,text[]),public.qt_delete(text,text) to anon,authenticated;

insert into public.qt_setup_code(code) select upper(encode(extensions.gen_random_bytes(5),'hex'))
  where not exists(select 1 from public.qt_accounts) and not exists(select 1 from public.qt_setup_code);
notify pgrst,'reload schema';
select coalesce((select code from public.qt_setup_code limit 1),'已经设置过家长账号') as "设置码";
