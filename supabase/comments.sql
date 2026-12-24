-- Table des commentaires pour Téranga Blues
-- Exécutez ce script dans l'éditeur SQL de votre projet Supabase.

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  author text not null check (char_length(author) between 2 and 60),
  email text not null,
  comment text not null check (char_length(comment) between 10 and 1500),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

-- Si la table existait déjà avec l'ancien réglage (publication automatique)
alter table public.comments alter column approved set default false;

create index if not exists comments_slug_approved_idx
  on public.comments (slug, approved, created_at desc);

-- Active Row Level Security (les lectures/écritures passent par l'API serveur Next.js avec SUPABASE_SERVICE_ROLE_KEY)
alter table public.comments enable row level security;

-- Empêche toute exposition directe de la colonne email via la clé publique anon
revoke all on public.comments from anon, authenticated;

grant select, insert, update, delete on public.comments to service_role;

-- Modération : Table Editor > comments, puis cocher « approved » pour publier.
-- File d'attente :
--   select created_at, slug, author, comment from public.comments
--   where not approved order by created_at desc;
