# Téranga Blues (#221)

Blog d'essais et de chroniques écrit à Dakar par Papa Daouda Ndiaye (Traffy).

TÉRANGA a 7 lettres et BLUES en a 5 : les 7 touches blanches et les 5 touches noires d'une octave. Tout le design part de là.

## Démarrer

Il faut Node.js 20.9 ou plus récent.

```bash
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:3000. Copiez `.env.example` vers `.env.local` pour configurer les services.

| Variable | Rôle |
| --- | --- |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Commentaires. Sans elles, ils sont fermés en production. |
| `NEXT_PUBLIC_SITE_URL` | Adresse publique : liens canoniques, sitemap, RSS, images de partage. |
| `NEXT_PUBLIC_GOOGLE_ANALYTICS` | Identifiant GA4, facultatif. Chargé seulement si le lecteur accepte. |
| `REVALIDATION_SECRET` | Protège `/api/revalidate`. |

## Écrire un article

Depuis `/admin` (Decap CMS, connexion Netlify Identity, aperçu en direct), ou en créant un fichier `.mdx` dans `content/posts` :

```yaml
---
title: "Titre de l'article"
date: 2026-12-24
author: Traffy
excerpt: "Résumé de 50 à 300 caractères."
category: Société
tags: [jeunesse, Dakar]
coverImage: /images/uploads/photo.jpg # facultatif
citation: "Une phrase forte" # facultatif : affichée en grand sur l'accueil
draft: true # facultatif : visible en développement seulement
---
```

Le contenu est du Markdown (tableaux compris), sans composants React. Le temps de lecture est calculé automatiquement.

## Modérer les commentaires

1. Exécutez `supabase/comments.sql` dans l'éditeur SQL de Supabase. Le script peut être relancé sans risque.
2. Chaque commentaire arrive avec `approved = false`.
3. Dans Table Editor > `comments`, cochez `approved` pour le publier.

En développement sans Supabase, les commentaires vont dans `content/comments/*.json`. Ne les commitez pas : ils contiennent des emails.

## Lettre par email

Les inscriptions arrivent dans Netlify > Forms > `newsletter`. L'envoi n'est pas automatisé : exportez les adresses, ou branchez un service d'envoi sur `/feed.xml`.

## Organisation

```
app/              pages, API, sitemap, robots, flux RSS, images de partage
components/       Octave (clavier d'accueil), lecture audio, formulaires, commentaires
content/posts/    articles
lib/              articles, recherche, commentaires, réglages du site (site.ts)
public/admin/     Decap CMS : config.yml (champs), admin.css (habillage), apercu.js et apercu.css (aperçu)
supabase/         table des commentaires
```

Couleurs et typographies : `app/globals.css`. Réseaux sociaux et email : `lib/site.ts`.

## Mise en ligne

Netlify construit le site à chaque push sur `main` (voir `netlify.toml`). Vérifiez avant : `npm run lint` et `npm run build`.
