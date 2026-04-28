# ElectoData Analytics Pro

**ElectoData Analytics Pro** est une plateforme web professionnelle de collecte, visualisation et analyse descriptive des données électorales dans le cadre d'une élection présidentielle.

Ce projet est adapté au TP **INF 232 EC2 - Analyse de données** : développer une application de collecte et d'analyse descriptive des données, exécutable sur un serveur en ligne.

## Fonctionnalités principales

- Accueil professionnel du projet
- Tableau de bord électoral
- Formulaire de collecte des résultats par bureau de vote
- Validation automatique des incohérences électorales
- Tableau des données collectées
- Export CSV
- Analyse descriptive : moyenne, médiane, variance, écart-type, min, max
- Tableaux de contingence : type de zone × candidat gagnant
- Analyse bivariée avec nuage de points
- Covariance et corrélation
- Régression linéaire simple : `Y = b0 + b1X`
- Coefficient de détermination `R²`
- Régression linéaire multiple
- Classification supervisée
- Classification non supervisée avec K-Means
- Thèmes DaisyUI
- Mode LocalStorage + mode Supabase PostgreSQL

## Technologies

- Next.js
- React
- TypeScript
- Tailwind CSS
- DaisyUI
- Recharts
- Supabase PostgreSQL
- Vercel pour le déploiement

## Lancer le projet en local

```bash
npm install
npm run dev
```

Ouvrir ensuite :

```txt
http://localhost:3000
```

## Base de données Supabase

Le projet fonctionne directement en mode démonstration avec **LocalStorage**. Pour utiliser une vraie base de données en ligne :

1. Créer un projet Supabase.
2. Ouvrir **SQL Editor**.
3. Copier le contenu du fichier :

```txt
supabase/schema.sql
```

4. L'exécuter.
5. Copier `.env.local.example` et le renommer en `.env.local`.
6. Ajouter les clés Supabase :

```env
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre-cle-anon-publique
```

7. Relancer le projet :

```bash
npm run dev
```

Si Supabase est bien configuré, la bannière indiquera :

```txt
Base de données Supabase connectée
```

## Déploiement sur Vercel

1. Pousser le projet sur GitHub.
2. Aller sur Vercel.
3. Importer le dépôt GitHub.
4. Ajouter les variables d'environnement Supabase dans **Project Settings > Environment Variables**.
5. Déployer.
6. Envoyer uniquement le lien de l'application au professeur.

## Structure du projet

```txt
electodata-analytics-pro/
├── app/
│   ├── dashboard/
│   ├── collecte/
│   ├── donnees/
│   ├── analyse-descriptive/
│   ├── regression/
│   ├── classification/
│   └── a-propos/
├── components/
├── hooks/
├── lib/
├── types/
└── supabase/
```

## Important

Les données fournies dans le projet sont des **données fictives de démonstration**. Elles servent uniquement à montrer le fonctionnement de la plateforme et les concepts statistiques.
