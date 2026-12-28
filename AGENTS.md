# AGENTS.md

Site vitrine de Canopée, l'entreprise de charpente, couverture et zinguerie de
Jonas Jean à Crest (Drôme). Site statique de deux pages, `index.html` et
`mentions-legales.html` : HTML et CSS servis par Vite, sans framework ni CMS.
Projet personnel de Timothé pour un proche.

- Écrire du code : lire `../home/docs/front-conventions.md`. Cible Baseline :
  *Widely available*.
- Choisir la prochaine tâche : lire
  `ROADMAP.md`. Cocher l'item dans le commit qui le termine.
- Rédiger ou modifier un contenu, travailler le SEO ou le GEO : lire
  `ACTIVITE.md`, la source des faits sur l'entreprise, avec les réponses de
  Jonas et les règles de rédaction. Une réponse vide reste une question à poser :
  ne pas inventer un fait sur l'entreprise.
- `CONTENU.md` est l'archive du Google Sites d'origine, pour retrouver un texte
  initial. Les textes à jour sont dans `index.html`.

`ROADMAP.md` et `ACTIVITE.md` sont lus par Jonas : les écrire en français
courant, sans jargon, et le tutoyer. Sur le site, l'entreprise parle à la
première personne et vouvoie.

## Branche et déploiement

- `main` est la seule branche. Un push met en production
  https://canopee-bois.fr (Netlify) : pousser seulement sur demande explicite.
- Le domaine appartient à Jonas. Sa zone DNS et ses emails (MX) sont chez OVH :
  un changement de DNS doit conserver les MX, sinon `contact@canopee-bois.fr`
  ne reçoit plus rien.

## Vérifier un changement

Ni lint ni tests : lancer `pnpm build`, puis relire la page avec `pnpm preview`
en mobile et en desktop (points de rupture à 720 px et 900 px).

`pnpm preview` n'applique pas `public/_headers`. La CSP y limite tout à
`'self'` : un script ou un style inline, une police, une carte ou un
formulaire tiers marchent en local et sont bloqués en production. Adapter la
CSP dans le même commit.

## Pièges

- `role="list"` sur les listes sans puces est voulu : Safari avec VoiceOver ne
  les annonce plus comme listes à cause de `list-style: none`.
- Le visuel « Bienvenue ! » est décoratif, son `alt` reste vide.
- Coordonnées, métiers et zone sont répétés dans `index.html` (texte visible,
  liens `tel:` / `mailto:`, balises meta et Open Graph, JSON-LD) et dans
  `mentions-legales.html`. Horaires, zone et délais d'urgence le sont aussi
  dans plusieurs sections de l'accueil. L'en-tête et le pied de page sont copiés dans les
  deux pages. Les changer partout à la fois.
- Une nouvelle page doit être ajoutée à `input` dans `vite.config.js`, sinon
  elle marche en `pnpm dev` et manque au build.
- Toute collecte de données (cookie, mesure d'audience, formulaire) rend
  fausse la section « Données personnelles » de `mentions-legales.html` : la
  mettre à jour dans le même commit.
- `public/` reçoit les fichiers à URL fixe (favicons, `og-image.jpg`), tout le
  reste va dans `src/assets/`. Ne pas créer `public/assets/` : `/assets/*` est
  mis en cache un an.
- `hero-banner.jpg`, `presentation.jpg` et `carte-drome.png` sont les originaux
  des `.webp` : la page ne les charge pas, mais ils servent à les régénérer
  (aucun script, conversion à la main).
- Karla est auto-hébergée (RGPD) et réduite au latin : un caractère hors de
  l'`unicode-range` de `style.css` s'affiche en Arial.
- Couleurs, tailles et espacements passent par les custom properties de `:root`
  dans `style.css`. L'orange `#f47610` n'a pas assez de contraste sur blanc
  pour du texte : le garder pour le décor.
