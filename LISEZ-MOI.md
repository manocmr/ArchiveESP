# Archives de l'ESP : guide de mise en ligne

Ce dossier est le site complet. Il n'a besoin d'aucune installation : tu le déposes tel quel sur un hébergeur.
Les documents et les comptes sont gérés par Supabase (gratuit à cette échelle).

Contenu du dossier :
- `index.html`, `style.css`, `app.js` : le site (les matières sont dans `app.js`, liste `PLAN`)
- `fonts/`, `vendor/`, `logo.png` : polices, bibliothèque Supabase et logo, hébergés avec le site
- `_headers` : règles de sécurité et de cache (lues par Cloudflare Pages et Netlify)
- `supabase.sql` : à exécuter une fois dans Supabase

## 1. Créer la base de données (15 minutes)

1. Crée un compte sur supabase.com, puis un projet. Choisis la région la plus proche (Europe).
2. **SQL Editor** : colle tout `supabase.sql`, clique **Run**. Ça crée la table, le stockage et toutes les règles de sécurité.
3. **Project Settings > API** : note le **Project URL** et la clé **anon public**.
   Cette clé peut être publique : ce sont les règles du SQL qui protègent les données.
4. **Authentication > Email Templates** : ouvre les modèles **Confirm signup** et **Magic Link**.
   Dans chacun, ajoute une ligne `Ton code de connexion : {{ .Token }}`. Sans cela, l'étudiant ne reçoit que le lien.
5. **Authentication > SMTP Settings** : configure un service d'envoi (Brevo ou Resend, offres gratuites).
   C'est indispensable : l'envoi par défaut de Supabase est limité à très peu d'e-mails par heure.
6. **Authentication > URL Configuration** : mets l'adresse finale du site dans **Site URL** (étape 3 ci-dessous).

## 2. Brancher le site

Dans `app.js`, bloc `CONFIG` au début :
- `SUPABASE_URL` et `SUPABASE_ANON_KEY` : les deux valeurs notées à l'étape 1.3.
- `ALLOWED_DOMAIN` : `esp.mr` par défaut. Si les e-mails étudiants sont différents (ou en `@etu.esp.mr`),
  change-le aussi dans `supabase.sql` (cherche `@esp.mr`) avant de l'exécuter.
- `CONTACT_EMAIL` : l'adresse des administrateurs, pour le lien « Signaler un problème » (facultatif).

## 3. Mettre le site en ligne

**Cloudflare Pages (recommandé)** : *Workers & Pages > Create > Pages > Upload assets*, glisse le dossier.
Il applique `_headers`, donc la protection du navigateur (CSP) est active.
Tu obtiens une adresse en `.pages.dev`, que tu reportes dans Supabase (étape 1.6).
Pour `archives.esp.mr` : demande à la personne qui gère `esp.mr` d'ajouter un enregistrement DNS (CNAME)
vers l'adresse Pages, puis ajoute le domaine dans Cloudflare Pages.

GitHub Pages marche aussi, mais il ignore `_headers` : le site fonctionne, sans l'en-tête de sécurité CSP.

## 4. Vérifier avant d'annoncer le site

1. Ouvre le site sans être connecté : tu vois les matières, aucun bouton d'ajout.
2. Connecte-toi avec ton e-mail ESP : tu reçois un code, tu l'entres, le bouton d'ajout apparaît.
3. Ajoute un petit PDF, ouvre-le, puis supprime-le.
4. Essaie une adresse Gmail : la connexion doit être refusée.
5. Quand tout marche, décommente le bloc 4 de `supabase.sql` et exécute-le : il refuse la création de comptes hors `@esp.mr`.

## 5. Modération au quotidien

- Masquer un document : **Table Editor > documents**, mets `hidden` à `true` sur la ligne.
- Le supprimer pour de bon : supprime la ligne, puis le fichier dans **Storage > documents**.
- Chaque étudiant est limité à 20 documents par 24 h, 25 Mo par fichier, formats courants seulement.
- Les e-mails des étudiants ne sont jamais affichés ni lisibles par les visiteurs.
- Sauvegarde : **Database > Backups** (selon l'offre) ou un export du tableau `documents` de temps en temps.
- Un projet Supabase gratuit est mis en pause après environ une semaine sans activité : visite le site régulièrement ou prévois la reprise.

## Ajouter une filière ou modifier les matières

Le site a 6 filières (GC-HE, GE, GM, IRT, MPG, SID) dans la liste `FILIERES` de `app.js`.
Les plans d'études de l'IRT, du MPG et du SID sont complets, celui du GE a les semestres 1 et 2 (`PLAN_IRT`, `PLAN_MPG`, `PLAN_SID`, `PLAN_GE`). GC-HE et GM affichent « Bientôt disponible ». Pour une filière partielle, ajoute un texte `note:"..."` dans `FILIERES`.
Pour activer une filière : écris son plan sur le même modèle que `PLAN_IRT`
(semestre > pôle > module (UE) > matière `[code, nom, crédits, CM, TD, TP]`, les heures ne sont pas affichées),
puis remplace `plan:null` de la filière par ce plan. Les rubriques sont dans `CATS`.
Le semestre 6 (stages, PFE) n'est pas inclus.

## Limites connues

- Les fichiers sont lisibles par toute personne qui a le lien : le site n'impose pas de connexion pour consulter.
- Pas de signalement intégré (le lien « Signaler un problème » ouvre un e-mail) ni de commentaires.
- Les sous-domaines comme `@etu.esp.mr` ne sont pas acceptés tant que le SQL n'est pas adapté.
