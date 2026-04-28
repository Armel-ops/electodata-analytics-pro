-- ElectoData Analytics Pro - Schéma Supabase PostgreSQL
-- À exécuter dans Supabase > SQL Editor > New query

create extension if not exists "pgcrypto";

create table if not exists public.election_records (
  id uuid primary key default gen_random_uuid(),
  region text not null,
  department text not null,
  commune text not null,
  polling_station text not null,
  zone_type text not null check (zone_type in ('Urbaine', 'Rurale', 'Mixte')),
  registered integer not null check (registered >= 0),
  voters integer not null check (voters >= 0 and voters <= registered),
  null_votes integer not null check (null_votes >= 0 and null_votes <= voters),
  candidate_a integer not null check (candidate_a >= 0),
  candidate_b integer not null check (candidate_b >= 0),
  candidate_c integer not null check (candidate_c >= 0),
  young_rate numeric not null check (young_rate >= 0 and young_rate <= 100),
  urbanization_rate numeric not null check (urbanization_rate >= 0 and urbanization_rate <= 100),
  poverty_rate numeric not null check (poverty_rate >= 0 and poverty_rate <= 100),
  created_at timestamptz not null default now(),
  constraint coherent_ballots check ((candidate_a + candidate_b + candidate_c + null_votes) <= voters)
);

alter table public.election_records enable row level security;

-- Politique simple pour TP/démonstration : accès public avec clé anon.
-- Pour une vraie application sensible, remplacer par une authentification.
drop policy if exists "Allow public read" on public.election_records;
create policy "Allow public read" on public.election_records for select using (true);

drop policy if exists "Allow public insert" on public.election_records;
create policy "Allow public insert" on public.election_records for insert with check (true);

drop policy if exists "Allow public delete" on public.election_records;
create policy "Allow public delete" on public.election_records for delete using (true);
