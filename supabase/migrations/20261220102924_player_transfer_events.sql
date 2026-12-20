create table public.player_transfer_events (
  person_slug text not null references public.people(slug) on update cascade,
  sequence_no smallint not null check (sequence_no > 0),
  event_type text not null check (event_type in ('arrival','departure','loan','academy','return')),
  period_label text not null check (btrim(period_label) <> ''),
  detail text not null check (btrim(detail) <> ''),
  source_url text not null check (source_url ~ '^https://www[.]chelseafc[.]com/en/(news/article|teams/profile)/[a-zA-Z0-9_-]+$'),
  checked_at date not null,
  visibility text not null default 'private' check (visibility in ('public','private')),
  primary key (person_slug,sequence_no),
  unique (person_slug,event_type,period_label,detail)
);
comment on table public.player_transfer_events is 'Selected official career events in editorial order. Period labels do not imply effective membership dates.';
alter table public.player_transfer_events enable row level security;
revoke all on public.player_transfer_events from public, anon, authenticated;
grant select on public.player_transfer_events to anon, authenticated;
create policy public_transfer_events on public.player_transfer_events for select to anon, authenticated
using (visibility = 'public' and exists (select 1 from public.public_people p where p.slug = person_slug));
