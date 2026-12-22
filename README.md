# Ancre : site Jekyll

Site de présentation d’Ancre, entreprise de création de sites web avec Jekyll :
accueil, huit solutions de sites (vitrine, catalogue, documentation, portfolio,
page unique, blog, association, laboratoire), méthode, explication du site
statique, formulaire de contact et mentions légales.

Le site est écrit pour **Jekyll 3.10 et GitHub Pages** : un seul plugin
(`jekyll-sitemap`), pas de JavaScript indispensable, pas de service externe,
pas de cookie. La police (Archivo) est hébergée dans le dossier du site.

> Les textes de ce site sont une première version écrite à partir du brief.
> Les huit solutions sont des **propositions à élaguer** : gardez celles que
> vous voulez vraiment vendre. Aucun prix, aucun délai et aucune référence
> client n’ont été inventés ; ajoutez-les si vous le souhaitez.

---

## 1. Voir le site sur votre ordinateur

Il faut Ruby (version 3 conseillée) et Bundler. Sous Windows, installer Ruby
avec RubyInstaller (version « avec Devkit »).

```bash
bundle install
bundle exec jekyll serve
```

Puis ouvrir <http://localhost:4000>. Après toute modification de `_config.yml`,
arrêter (Ctrl + C) et relancer la commande.

En local, un bandeau jaune rappelle ce qui reste à configurer (voir ci-dessous).
Il disparaît tout seul une fois le site configuré.

---

## 2. Avant la mise en ligne

Tant que ces points ne sont pas faits, le site demande aux moteurs de recherche
de **ne pas l’indexer** (balise `noindex` et `robots.txt` fermé). C’est voulu :
cela évite de publier par erreur un site incomplet.

1. **Adresse du site** : dans `_config.yml`, remplacer `url: "https://ancre.example"`
   par l’adresse définitive (sans chemin ni « / » à la fin). Si le site est
   publié dans un sous-dossier, renseigner aussi `baseurl`. Exemple pour
   `https://compte.github.io/ancre/` : `url: "https://compte.github.io"` et
   `baseurl: "/ancre"`.
2. **Formulaire de contact** : le site étant statique, un service externe reçoit
   les messages et les envoie par e-mail ; votre adresse n’apparaît jamais sur
   le site. Le modèle est prévu pour Formspree :
   - créer un compte et un formulaire chez Formspree ;
   - copier l’adresse du formulaire dans `_config.yml`, rubrique `contact`
     (`form_action`) ;
   - envoyer un message de test, puis consulter la réception ;
   - avec un autre service, adapter `contact.html` : les champs `_subject`,
     `_next` et `_gotcha` sont des conventions de Formspree.
3. **Mentions légales** : remplacer tous les « À COMPLÉTER » de
   `_data/site.yml` (éditeur, statut, SIREN, adresse, directeur de la
   publication, coordonnées de l’hébergeur) et vérifier le nom de l’hébergeur et
   du service de formulaire. Mettre à jour `legal_updated` à chaque
   modification.
4. **Coordonnées directes** : en France, les mentions légales d’un site
   professionnel doivent en principe indiquer l’identité et les coordonnées de
   l’éditeur (adresse, téléphone ; l’administration cite aussi l’adresse e-mail)
   et celles de l’hébergeur (nom, adresse, téléphone). Un formulaire complète ces
   coordonnées, il ne les remplace pas forcément. Les champs `phone` et `email`
   de `_data/site.yml` sont vides : renseignez-les selon votre situation. Ce
   fichier n’est pas un avis juridique : faites valider les mentions et la
   politique de confidentialité si vous avez un doute.
5. **Relire les engagements écrits sur le site** (section 7 ci-dessous).
6. Lancer `bundle exec jekyll build` une fois, sans erreur, avant de publier
   (voir la section 8 : ce point n’a pas pu être testé à la création).

---

## 3. Publier avec GitHub Pages

1. Créer un dépôt GitHub et y envoyer le contenu de ce dossier.
2. Dans le dépôt : Settings, Pages, « Deploy from a branch », branche `main`,
   dossier `/ (root)`.
3. Pour un nom de domaine à vous : renseigner le domaine dans la même page,
   créer un fichier `CNAME` à la racine contenant ce nom, puis régler le DNS chez
   le registrar selon l’aide de GitHub.

Avec l’offre gratuite de GitHub, GitHub Pages est disponible pour les dépôts
**publics** : les fichiers du site sont donc visibles de tous. Les dépôts privés
demandent une offre payante. D’autres hébergeurs de fichiers statiques
conviennent aussi ; dans ce cas, mettre à jour l’hébergeur dans `_data/site.yml`.

---

## 4. Où modifier quoi

| Pour changer…                                  | Fichier                                     |
| ---------------------------------------------- | ------------------------------------------- |
| Titre, accroche et sections de l’accueil       | `index.html`                                |
| Les six atouts de l’accueil                    | `_data/avantages.yml`                       |
| Les cinq étapes de la méthode                  | `_data/methode.yml`                         |
| Les questions fréquentes                       | `_data/faq.yml`                             |
| Les options qui s’ajoutent à toute solution    | `_data/options.yml`                         |
| Une solution (textes, pages, à savoir)         | `_solutions/<nom>.md`                       |
| Le menu principal                              | `_data/nav.yml`                             |
| Page « Site statique »                         | `site-statique.html`                        |
| Page « Méthode » (hors étapes)                 | `methode.html`                              |
| Formulaire de contact                          | `contact.html`                              |
| Mentions légales                               | `_data/site.yml` et `mentions-legales.md`   |
| Pied de page                                   | `_includes/footer.html`                     |
| Couleurs, tailles, espacements                 | `assets/css/style.css` (rubrique 1)         |
| Titre, description et adresse du site          | `_config.yml`                               |

**Typographie française** : mettre une espace insécable avant `:` `;` `?` `!`
et à l’intérieur des guillemets « », pour éviter qu’un signe se retrouve seul
en début de ligne (touche Maj + Espace ou Alt + Espace selon le clavier, ou
copier-coller le caractère).

### Ce que contient un fichier `_solutions/<nom>.md`

```yaml
---
title: "Site vitrine"          # titre de la page et de la vignette
order: 1                       # place dans les listes
svg: vitrine                   # schéma : assets/img/solutions/vitrine.svg
permalink: /solutions/vitrine/ # adresse de la page
tagline: "…"                   # une phrase, affichée sur la vignette
description: "…"               # description pour les moteurs de recherche (environ 150 caractères)
for: [ … ]                     # « Pour qui »
pages: [ … ]                   # « Pages et sections »
editable: [ … ]                # « Ce que vous pouvez modifier vous-même »
good_to_know: "…"              # « À savoir »
---
Deux courts paragraphes de présentation, en Markdown.
```

### Ajouter une solution

1. Copier un fichier de `_solutions/`, le renommer, modifier son contenu et son
   `permalink`.
2. Ajouter son schéma dans `assets/img/solutions/` (un SVG de 320 × 220, ou
   réutiliser un schéma existant avec `svg:`).
3. Elle apparaît automatiquement sur l’accueil, dans la liste des solutions, dans
   le pied de page, dans le formulaire et dans « Autres solutions ».

Pour **retirer** une solution : supprimer son fichier. Les liens vers elle
disparaissent d’eux-mêmes ; vérifier seulement les textes qui la citent.

---

## 5. Formulaire : fonctionnement et données personnelles

- Le formulaire envoie ses données au service configuré (méthode POST) puis
  renvoie le visiteur vers `/remerciement/`.
- Un champ piège invisible (`_gotcha`) filtre une partie des robots.
- La page « Mentions légales » décrit le traitement des données (finalité,
  destinataires, durée de conservation, droits). La durée de conservation
  indiquée (trois ans au plus après le dernier échange) est à confirmer ou à
  adapter. Le service de formulaire étant souvent situé hors de l’Union
  européenne, vérifier ses conditions de traitement des données avant de
  l’utiliser.
- Le site n’utilise ni cookie ni outil de mesure d’audience. Si vous en ajoutez
  un, mettre à jour la page « Mentions légales » **et** la phrase du pied de page.

---

## 6. Couleurs, logo, police

- **Palette** (variables en tête de `style.css`) : bleu de Prusse `#10283D`,
  jaune `#F2B705`, blanc froid `#F3F5F2`, bleu-gris clair `#DCE8E8`. Les
  contrastes des couples de couleurs utilisés ont été calculés (tous au moins
  6:1 pour le texte). Après un changement de couleur, refaire ce calcul.
- **Logo** : l’ancre est dessinée en SVG (`_includes/anchor.html`), la chaîne est
  une image répétée (`assets/img/chain-*.svg`). Les icônes (`favicon.*`,
  `apple-touch-icon.png`, `logo-512.png`) et l’image de partage (`og-image.png`,
  1200 × 630) sont des images fixes, à refaire en cas de changement de couleur.
- **Police** : Archivo, licence SIL Open Font License 1.1
  (`assets/fonts/OFL.txt`). Le fichier est une version allégée de la police
  variable (graisse 400 à 800, largeur 100 à 125 %) qui ne contient que le
  français : U+0020-007E, U+00A0-00FF, U+0152-0153, U+2013-2014, U+2018-201A,
  U+201C-201E, U+2022, U+2026, U+2039-203A, U+20AC, U+2122, U+2212. Pour ajouter
  d’autres langues, régénérer ce fichier à partir d’Archivo
  (<https://github.com/Omnibus-Type/Archivo>) avec `pyftsubset` (outil
  `fonttools`).
- **Mouvement** : la seule animation est la chute de la chaîne et de l’ancre sur
  l’accueil. Elle est supprimée pour les personnes qui ont demandé moins de
  mouvement dans leur système.

---

## 7. Engagements écrits sur le site : à valider par vous

Le site parle au nom d’Ancre. Ces phrases engagent l’entreprise ; vérifiez que
vous voulez et pouvez les tenir, et modifiez-les sinon.

- **Propriété et remise des fichiers** : « Les fichiers du site vous
  appartiennent », « Vous recevez tous les fichiers », « livrés dans un dossier
  ordinaire ». À formaliser dans le devis ou le contrat (cession de droits,
  éléments fournis par des tiers).
- **Nom de domaine « enregistré à votre nom »** (méthode, étape 5).
- **Devis écrit** avant le projet (méthode, étape 1, page de contact).
- **Modifications confiées à Ancre** (FAQ : « vous pouvez demander les
  modifications à Ancre » ; page « Méthode » ; page « Site statique ») : cela
  suppose un service après livraison ; en définir les conditions et le prix.
- **Que se passe-t-il si Ancre cesse son activité** (FAQ) : l’engagement est de
  remettre tous les fichiers.
- **Qualité annoncée** : « contrastes, navigation au clavier et taille du texte
  sont vérifiés », « titres, descriptions, plan du site et adresses lisibles »,
  « adaptation au téléphone ». Vrai pour ce site ; à tenir pour chaque site
  livré.
- **Options** (`_data/options.yml`) : autre langue, recherche dans le site,
  formulaire de contact, carte, galerie, lettre d’information, prise de
  rendez-vous, bouton de paiement.
  Ne garder que ce qui sera réellement proposé.
- **Fonctions décrites dans les solutions** : par exemple « plusieurs personnes
  peuvent publier » (association), « la publication peut être confiée à Ancre »
  (blog), « Les images sont redimensionnées et compressées avant la mise en
  ligne » (portfolio).
- **Coûts** : « Seul le nom de domaine se renouvelle chaque année » (atouts ;
  la FAQ le redit autrement). Exact avec un hébergement gratuit et un
  formulaire dans la limite de l’offre gratuite du service choisi ; faux dès
  qu’un hébergeur, un service de formulaire ou une option payante entre en jeu.
  Sur l’offre gratuite de GitHub, les fichiers sont publics (la FAQ le dit).
- **Réponse sous délai** : la page de contact dit seulement qu’Ancre répond par
  e-mail, sans délai. Ajoutez un délai si vous pouvez le garantir.
- **« Sûr »** (atouts) : « ni base de données ni page d’administration à
  attaquer ». Vrai pour un site Jekyll livré tel quel ; moins simple si un
  service tiers (formulaire, paiement, agenda) est ajouté.
- **« Aucun cookie, aucun traceur, aucune ressource externe »** (pied de page et
  mentions légales) : exact pour ce site tel que livré.

---

## 8. Ce qui a été vérifié, et ce qui ne l’a pas été

**Vérifié à la création**, sur une émulation de Jekyll 3.10 (le moteur de
GitHub Pages) et dans Chrome :

- construction des 16 pages HTML (accueil, solutions, huit pages de solution,
  méthode, site statique, contact, remerciement, mentions légales, 404) et de
  `robots.txt`, sans erreur ni adresse en double, avec le site non configuré,
  configuré, et avec un `baseurl` de sous-dossier ;
- 590 liens et ressources, aucun cassé ; HTML valide (`html-validate`, 0
  remarque) ;
- accessibilité automatique (axe-core) : 0 anomalie sur 16 pages × 4 largeurs
  d’écran ; contrastes calculés ; aucun défilement horizontal de 320 à 768 px
  ni avec le texte agrandi à 200 % ;
- 48 contrôles dans Chrome : formulaire (champs obligatoires, présélection du type
  de site par `?solution=…`, champ piège), navigation au clavier et contours de
  focus, lien d’évitement, questions fréquentes, page 404, mouvement réduit,
  site utilisable sans JavaScript, toutes les requêtes limitées au site ;
- tous les caractères affichés existent dans la police.

**Non vérifié** :

- un vrai `bundle exec jekyll build` : Jekyll n’a pas pu être installé dans
  l’environnement de création. À lancer une fois chez vous (section 2, point 6) ;
- l’envoi réel d’un message (aucun identifiant de formulaire n’est renseigné) ;
- la publication sur GitHub Pages ;
- Firefox et Safari, un lecteur d’écran (NVDA, VoiceOver) et un vrai téléphone.

---

## Structure du dossier

```
_config.yml           configuration (adresse du site, formulaire)
_data/                textes et données (atouts, méthode, FAQ, options, menu, mentions légales)
_includes/            morceaux de page (en-tête, pied de page, logo, vignette…)
_layouts/             modèles de page (page, solution, défaut)
_solutions/           les huit solutions (une page par fichier)
assets/css/style.css  feuille de style unique
assets/js/main.js     compléments facultatifs (présélection, liens « # », poids de la page)
assets/fonts/         police Archivo (allégée) et sa licence
assets/img/           logo, icônes, chaîne, image de partage, schémas des solutions
index.html, solutions.html, methode.html, site-statique.html,
contact.html, remerciement.html, mentions-legales.md, 404.html, robots.txt
```
