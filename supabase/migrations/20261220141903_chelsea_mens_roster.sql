create table public.chelsea_mens_roster (
  checked_on date not null,
  person_id uuid not null references public.people(id),
  status text not null check (status in ('first_team','loan','departed')),
  squad_number smallint check (squad_number between 1 and 99),
  destination text,
  source_url text not null check (source_url like 'https://www.chelseafc.com/en/%'),
  primary key (checked_on, person_id),
  unique (checked_on, squad_number),
  check ((status = 'first_team' and destination is null) or
    (status <> 'first_team' and squad_number is null and destination is not null and btrim(destination) <> ''))
);
comment on table public.chelsea_mens_roster is 'Complete dated directory snapshots, not effective transfer dates. Includes archived players.';
alter table public.chelsea_mens_roster enable row level security;
revoke all on public.chelsea_mens_roster from public, anon, authenticated;
grant select on public.chelsea_mens_roster to anon, authenticated;
create policy read_public_roster on public.chelsea_mens_roster for select to anon, authenticated
using (exists (select 1 from public.public_people p where p.id = person_id));
