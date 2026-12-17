# Tidiane SY — Cybersécurité & Développement Fullstack

Portfolio de Cheikh Ahmed Tidiane SY : avatar 3D, parcours, projets, rapports et chat IA.
En ligne : <https://tidiane-portfolio.vercel.app>

React 18 · TypeScript · Vite 5 · Three.js · GSAP · fonction serveur Vercel (Gemini).

---

## Démarrer

```bash
npm install
npm run dev       # développement (http://localhost:5173)
npm run build     # vérification TypeScript + build dans dist/
npm run preview   # aperçu du build
npm run lint
```

Le chat IA passe par la fonction serveur `api/chat.js`, qui n'est pas servie par `npm run dev`.
Pour le tester en local : `npx vercel dev` (avec `GEMINI_API_KEY` dans `.env`).

---

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Textes : à propos, parcours, « Ce que je fais », contact | `src/config.ts` |
| Les projets (cartes, pages `/projets/<slug>`) | `src/data/projects.ts` |
| Les rapports (section « Rapports ») | `src/data/reports.ts` |
| Les outils (section « Outils utilisés ») | `src/data/tools.ts` |
| Ce que le chat sait de moi (prompt) | `api/chat.js` (`SYSTEM_PROMPT`) |
| Le CV | `public/CV_Cheikh_Ahmed_Tidiane_SY.pdf` |

### Ajouter un projet

1. Ajouter un objet dans `src/data/projects.ts` (copier un projet existant).
2. Déposer les captures réelles dans `public/projets/<slug>/` (WebP conseillé, 1600 px de large maximum) et les référencer dans `captures`.
3. Remplir `liens` : un lien vide n'affiche pas de bouton, donc jamais de lien mort.

Les informations manquantes s'écrivent `todo("projet", "champ", "ce qu'il faut fournir")` : elles n'apparaissent pas en ligne, mais `npm run dev` les liste dans un encadré « À compléter » sur la page du projet. Pour tout retrouver : chercher `todo(` dans `src/data/projects.ts`.

---

## Rapports (Google Drive / Google Docs)

Un rapport s'affiche à deux endroits : sur la page du projet (`liens.rapport` dans `projects.ts`) et dans la section « Rapports » de la page Projets (`src/data/reports.ts` : titre, type, date, lien). La section n'apparaît que s'il y a au moins un rapport.

### Méthode recommandée : le PDF dans le site

1. Dans Google Docs : **Fichier → Télécharger → Document PDF**.
2. Déposer le fichier dans `public/rapports/<nom>.pdf`.
3. Mettre le lien `"/rapports/<nom>.pdf"`.

Le PDF s'ouvre dans un nouvel onglet. Rien ne dépend de Google : le rapport reste disponible même si le partage Drive change.

### Alternative : un lien Google Drive

1. Dans Drive : **Partager → Accès général → Tous les utilisateurs disposant du lien → Lecteur**.
2. Coller le lien tel quel (`…/view`, `…/edit` ou `open?id=…`).

Sur la page du projet, le site affiche un aperçu intégré (le lien est converti automatiquement en `…/preview`) et un bouton « Ouvrir le rapport ». À utiliser si le rapport change souvent ; sinon, préférer le PDF.

### ⚠️ Avant de publier un rapport

Retirer, ou ne publier qu'une version anonymisée :

- les noms de clients et d'organisations auditées ;
- les adresses IP réelles, noms d'hôtes et plans d'adressage ;
- les identifiants, mots de passe, clés et jetons (même expirés) ;
- les données personnelles (noms, e-mails, téléphones) ;
- les vulnérabilités non corrigées d'un système réel.

Vérifier aussi les métadonnées du PDF (auteur, commentaires, historique) et les captures d'écran.

---

## Chat IA (Gemini)

- La clé est lue **uniquement côté serveur** par `api/chat.js`, depuis les variables d'environnement Vercel. Le navigateur ne voit ni la clé ni le prompt.
- À configurer dans Vercel : **Settings → Environment Variables → `GEMINI_API_KEY`**, puis redéployer.
- Ne jamais créer de variable `VITE_*` pour une clé : Vite la copie dans le JavaScript envoyé au navigateur.
- Limites : 20 messages d'historique, 1 500 caractères par message, appels d'un autre domaine refusés, 8 requêtes par minute et 60 par jour pour une même adresse IP (variables `CHAT_RATE_PER_MINUTE`, `CHAT_RATE_PER_DAY`).
- La limite par IP est gardée en mémoire par instance de fonction : elle freine un abus ordinaire, sans être une garantie stricte. Pour une limite stricte, il faudrait un stockage partagé (par exemple Upstash Redis via la Marketplace Vercel).
- Modèle principal : `GEMINI_MODEL` (par défaut `gemini-3.5-flash-lite`, rapide et avec son propre quota gratuit). Si ce modèle est saturé (503), hors quota (429), introuvable, sans réponse ou plus lent que 20 s (`GEMINI_TIMEOUT_MS`), la fonction essaie `GEMINI_FALLBACK_MODEL` (par défaut `gemini-3.6-flash`). Si les deux échouent, le visiteur voit un message clair au lieu d'une attente sans fin.

---

## Avatar 3D

- Modèle chiffré `public/models/character.enc`, déchiffré à l'exécution (`src/components/Character/utils/decrypt.ts`), décodeur Draco dans `public/draco/`.
- Affiché sur ordinateur, tablette et téléphone. Sur petit écran : résolution plafonnée, 30 images/s, carte d'environnement réduite (`char_enviorment_mobile.hdr`), rendu suspendu quand l'avatar est hors écran.
- Sans WebGL, ou si le chargement échoue, une image fixe s'affiche : `public/images/avatar.webp`. Jamais de photo.
- L'écran de chargement attend l'avatar, se termine aussitôt en cas d'échec, et au plus tard après 10 secondes.

---

## Déploiement

Hébergé sur Vercel, relié au dépôt GitHub : chaque push sur `main` déploie la production, chaque autre branche crée un aperçu.
`vercel.json` renvoie toutes les routes (sauf `/api/`) vers `index.html` pour que `/projets/<slug>` fonctionne en accès direct.

Le dossier `deploy/` documente l'ancien hébergement sur VPS (tidiane.deadsec.tech, hors ligne) ; il n'est plus utilisé.

---

## Licence

MIT, voir [LICENSE](LICENSE).

**Cheikh Ahmed Tidiane SY**, Dakar
[GitHub](https://github.com/realtidiane) · [LinkedIn](https://www.linkedin.com/in/cheikh-tidiane-sy) · tidianepro.sn@gmail.com
