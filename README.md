# Ancre : site Jekyll bilingue (français et anglais)

Site de présentation d’Ancre, entreprise de création de sites web avec Jekyll :
accueil, huit solutions de sites (vitrine, catalogue, documentation, portfolio,
page unique, blog, association, laboratoire), méthode, explication du site
statique, formulaire de contact et mentions légales. Tout le site existe **en
français** (adresses à la racine, `/`) **et en anglais** (adresses sous `/en/`),
avec un sélecteur de langue FR | EN dans l’en-tête.

Le site est écrit pour **Jekyll 3.10 et GitHub Pages** : un seul plugin
(`jekyll-sitemap`), pas de plugin de traduction, pas de cookie déposé par le site
lui-même, du JavaScript seulement pour le formulaire de contact. La police
(Archivo) est hébergée dans le dossier du site. Le formulaire de contact passe
par **Web3Forms**, avec la vérification anti-robot **hCaptcha** (section 2).

> Les textes de ce site sont une première version écrite à partir du brief.
> Les huit solutions sont des **propositions à élaguer** : gardez celles que
> vous voulez vraiment vendre. Aucun prix, aucun délai et aucune référence
> client n’ont été inventés ; ajoutez-les si vous le souhaitez. Le texte anglais
> est une traduction du texte français : une relecture par une personne de langue
> anglaise est conseillée avant la mise en ligne.

---

## 1. Voir le site sur votre ordinateur

Il faut Ruby (version 3 conseillée) et Bundler. Sous Windows, installer Ruby
avec RubyInstaller (version « avec Devkit »).

```bash
bundle install
bundle exec jekyll serve
```

Puis ouvrir <http://localhost:4000> (français) et <http://localhost:4000/en/>
(anglais). Après toute modification de `_config.yml`, arrêter (Ctrl + C) et
relancer la commande.

En local, un bandeau jaune rappelle ce qui reste à configurer (voir ci-dessous).
Il disparaît tout seul une fois le site configuré.

---

## 2. Avant la mise en ligne

Tant que l’adresse du site (point 1) et la clé du formulaire (point 2) ne sont pas
renseignées, le site demande aux moteurs de recherche de **ne pas l’indexer**
(balise `noindex` et `robots.txt` fermé). C’est voulu : cela évite de publier par
erreur un site incomplet.

1. **Adresse du site** : dans `_config.yml`, remplacer `url: "https://ancre.example"`
   par l’adresse définitive (sans chemin ni « / » à la fin). Si le site est
   publié dans un sous-dossier, renseigner aussi `baseurl`. Exemple pour
   `https://compte.github.io/ancre/` : `url: "https://compte.github.io"` et
   `baseurl: "/ancre"`. Cette adresse sert aussi aux balises `hreflang`, aux
   images de partage et au champ `redirect` du formulaire.
2. **Formulaire de contact (Web3Forms)** : le site étant statique, un service
   externe reçoit les messages et les envoie par e-mail ; l’adresse de réception
   n’apparaît nulle part sur le site ni dans le dépôt.
   - La clé d’accès (`access_key`) est déjà renseignée dans `_config.yml`,
     rubrique `contact`. **L’adresse qui reçoit les messages est liée à cette clé
     chez Web3Forms, au moment où la clé a été créée** : elle ne s’écrit pas dans
     le code. Vérifier chez Web3Forms que la clé a bien été créée avec l’adresse
     de l’entreprise ; pour changer d’adresse, il faut une nouvelle clé, à
     recopier dans `_config.yml`. Cette adresse n’est volontairement écrite dans
     aucun fichier du site : le dépôt est public avec l’offre gratuite de GitHub.
   - **La clé est publique** : elle se lit dans le code de la page, et c’est
     normal avec Web3Forms. Elle ne permet pas de lire vos messages ; elle permet
     seulement d’en envoyer à votre adresse. Quelqu’un peut donc s’en servir pour
     vous écrire en masse. Protections en place : le filtrage anti-spam du
     service, une case piège invisible (`botcheck`) et la vérification
     anti-robot hCaptcha (puce suivante). Autre protection possible : la
     restriction de la clé à votre nom de domaine (offre payante). Voir la
     documentation de Web3Forms.
   - **hCaptcha (vérification anti-robot)** : la case est fournie par Web3Forms
     (clé partagée : aucun compte hCaptcha à créer). **Deux réglages doivent
     rester identiques** : l’option hCaptcha du tableau de bord Web3Forms (déjà
     activée) et `contact.captcha: true` dans `_config.yml`. Si vous désactivez
     l’un, désactivez l’autre (`captcha: false`) : le formulaire redevient un
     formulaire sans case, qui fonctionne aussi sans JavaScript, et les phrases
     du pied de page et des mentions légales s’adaptent seules. Le script de
     Web3Forms (adresse dans `contact.captcha_script`) n’est pas chargé avec la
     page : `assets/js/main.js` l’ajoute au premier clic ou à la première frappe
     dans le formulaire, pour que la simple lecture de la page de contact
     n’envoie rien à Web3Forms ni à hCaptcha. Pour le charger dès l’ouverture de
     la page, ajouter l’appel `loadCaptcha();` dans la condition `if (captchaOn)`
     de `main.js`. Limites à connaître : section 6.
   - **Envoyer un message de test depuis le site en ligne**, puis vérifier la
     réception (et le dossier des courriers indésirables). Vérifier aussi que la
     case hCaptcha apparaît au premier clic dans le formulaire, dans au moins deux
     navigateurs. Ces tests n’ont pas pu être faits à la création du site
     (section 9).
   - **Limites de l’offre gratuite**, à confirmer sur la page des tarifs de
     Web3Forms au moment de la mise en ligne : environ 250 envois par mois,
     historique de 30 jours, redirection personnalisée limitée à votre propre
     domaine.
   - **Conservation des messages** : Web3Forms garde une copie des envois (trois
     ans par défaut). Dans les réglages du formulaire chez Web3Forms, choisir la
     durée la plus courte acceptable ; les mentions légales indiquent que cette
     durée est limitée dans les réglages du service.
   - **Avec JavaScript**, l’envoi se fait sans quitter la page et un message
     s’affiche en cas d’erreur. **Sans JavaScript**, le formulaire avec hCaptcha
     ne peut pas partir : le bouton reste inactif et une phrase l’explique. Avec
     `captcha: false`, le formulaire part directement vers Web3Forms et le
     visiteur revient sur la page de remerciement grâce au champ caché `redirect`
     (adresse absolue, construite à partir de `url` et `baseurl`).
   - Pour un autre service de formulaire : adapter `_includes/contact-form.html`
     (champs cachés) et la rubrique « formulaire » de `assets/js/main.js`.
3. **Mentions légales** : remplacer tous les « À COMPLÉTER » (« TO BE COMPLETED »
   en anglais) en renseignant `_data/site.yml` : éditeur, statut (une valeur par
   langue), SIREN, adresse, directeur de la publication, téléphone de
   l’hébergeur. Vérifier aussi le nom de l’hébergeur et le service de formulaire
   (`form_processor`). Mettre à jour `legal_updated` (date au format AAAA-MM-JJ,
   affichée dans chaque langue) à chaque modification. **La version française
   fait foi** ; la page anglaise le dit : faites valider les deux.
4. **Coordonnées directes** : en France, les mentions légales d’un site
   professionnel doivent en principe indiquer l’identité et les coordonnées de
   l’éditeur (adresse, téléphone ; l’administration cite aussi l’adresse e-mail)
   et celles de l’hébergeur (nom, adresse, téléphone). Un formulaire complète ces
   coordonnées, il ne les remplace pas forcément. Les champs `phone` et `email`
   de `_data/site.yml` sont vides : renseignez-les selon votre situation. Une
   adresse e-mail renseignée ici **devient publique** (elle apparaît dans les
   mentions légales et dans le dépôt). Ce fichier n’est pas un avis juridique :
   faites valider les mentions et la politique de confidentialité si vous avez un
   doute.
5. **Relire les engagements écrits sur le site** (section 8 ci-dessous).
6. Lancer `bundle exec jekyll build` une fois, sans erreur, avant de publier
   (voir la section 9 : ce point n’a pas pu être testé à la création).

---

## 3. Publier avec GitHub Pages

1. Créer un dépôt GitHub et y envoyer le contenu de ce dossier.
2. Dans le dépôt : Settings, Pages, « Deploy from a branch », branche `main`,
   dossier `/ (root)`.
3. Pour un nom de domaine à vous : renseigner le domaine dans la même page,
   créer un fichier `CNAME` à la racine contenant ce nom, puis régler le DNS chez
   le registrar selon l’aide de GitHub.

Avec l’offre gratuite de GitHub, GitHub Pages est disponible pour les dépôts
**publics** : les fichiers du site sont donc visibles de tous, y compris la clé
du formulaire (publique par conception) et tout ce qui est écrit dans
`_data/site.yml`. Les dépôts privés demandent une offre payante. D’autres
hébergeurs de fichiers statiques conviennent aussi ; dans ce cas, mettre à jour
l’hébergeur dans `_data/site.yml`.

---

## 4. Version anglaise : comment ça marche

Aucun plugin de traduction n’est utilisé (GitHub Pages n’en accepte pas). Le
mécanisme tient en quatre règles :

1. **Chaque page porte `lang:` (`fr` ou `en`) et `ref:`**, un identifiant commun
   à la page et à sa traduction. Une page sans `lang:` est française
   (`_config.yml`, rubrique `defaults`).
2. **Le sélecteur de langue** (`_includes/lang-switch.html`) et les balises
   `hreflang` (`_includes/head.html`) cherchent la page de même `ref:` dans
   l’autre langue ; à défaut, le lien mène à l’accueil de cette langue.
3. **Les textes d’interface** (menu, boutons, formulaire, pied de page, textes du
   JavaScript, mois de la date…) sont dans `_data/fr/ui.yml` et `_data/en/ui.yml`,
   avec les mêmes clés. Les atouts, la méthode, la FAQ, les options et le menu
   existent aussi en un fichier par langue (`_data/fr/…`, `_data/en/…`).
4. **Les adresses** : français à la racine (`/methode/`), anglais sous `/en/`
   (`/en/method/`).

### Traduire ou modifier une page

- Page française `methode.html` ↔ page anglaise `en/method.html` : même `ref: method`,
  `lang:` et `permalink:` différents (`/methode/`, `/en/method/`).
- Une solution = un fichier par langue : `_solutions/fr/vitrine.md` et
  `_solutions/en/business-website.md` (même `ref: solution-business`).
- Pour **ajouter une solution** : créer un fichier dans `_solutions/fr/` et son
  équivalent dans `_solutions/en/` avec le même `ref:`, des `order:` cohérents et un
  `svg:` (voir section 5). Si une solution n’existe que dans une langue, elle
  s’affiche dans cette langue seulement et son sélecteur de langue renvoie vers
  l’accueil de l’autre.
- **Typographie** : les fichiers français portent des espaces insécables avant
  `:` `;` `?` `!` et dans les guillemets « » ; les fichiers anglais n’en portent
  pas. Ne pas copier la ponctuation française dans un texte anglais, ni l’inverse.

### Ajouter une troisième langue

1. Ajouter la langue dans `_data/languages.yml` (`code`, `label`, `name`, `home`).
2. Copier `_data/en/` vers `_data/<code>/` et traduire les fichiers ; renseigner
   `og_image` dans `ui.yml` ; ajouter la langue aux champs `fr` / `en` de
   `_data/site.yml` (statut, adresse de l’hébergeur, service de formulaire).
3. Copier les pages de `en/` vers `<code>/` (`lang`, `permalink`, même `ref`) et
   les solutions vers `_solutions/<code>/`.
4. Vérifier que la police contient les caractères de la langue (section 7) et
   créer l’image de partage (`assets/img/og-image-<code>.png`, 1200 × 630).
5. La page 404 est écrite à la main en français et en anglais : y ajouter un bloc.

---

## 5. Où modifier quoi

| Pour changer…                                  | Fichier                                                  |
| ---------------------------------------------- | -------------------------------------------------------- |
| Titre, accroche et sections de l’accueil       | `index.html` (FR) et `en/index.html` (EN)                |
| Slogan, description, boutons, pied de page     | `_data/fr/ui.yml` et `_data/en/ui.yml`                   |
| Les six atouts de l’accueil                    | `_data/<langue>/avantages.yml`                           |
| Les cinq étapes de la méthode                  | `_data/<langue>/methode.yml`                             |
| Les questions fréquentes                       | `_data/<langue>/faq.yml`                                 |
| Les options qui s’ajoutent à toute solution    | `_data/<langue>/options.yml`                             |
| Le menu principal                              | `_data/<langue>/nav.yml`                                 |
| Une solution (textes, pages, à savoir)         | `_solutions/fr/<nom>.md` et `_solutions/en/<nom>.md`     |
| Page « Site statique »                         | `site-statique.html` et `en/static-site.html`            |
| Page « Méthode » (hors étapes)                 | `methode.html` et `en/method.html`                       |
| Formulaire de contact (champs, textes)         | `_includes/contact-form.html` et `ui.yml` (rubrique `form`) |
| Clé du formulaire et réglage hCaptcha          | `_config.yml` (rubrique `contact`)                       |
| Mentions légales                               | `_data/site.yml`, `mentions-legales.md` et `en/legal-notice.md` |
| Pied de page                                   | `_includes/footer.html` et `ui.yml` (rubrique `footer`)  |
| Langues proposées                              | `_data/languages.yml`                                    |
| Couleurs, tailles, espacements                 | `assets/css/style.css` (rubrique 1)                      |
| Adresse du site                                | `_config.yml`                                            |

**Typographie française** : mettre une espace insécable avant `:` `;` `?` `!`
et à l’intérieur des guillemets « », pour éviter qu’un signe se retrouve seul
en début de ligne (touche Maj + Espace ou Alt + Espace selon le clavier, ou
copier-coller le caractère).

### Ce que contient un fichier `_solutions/<langue>/<nom>.md`

```yaml
---
lang: fr                       # langue de la page (fr ou en)
ref: solution-business         # identifiant commun aux traductions de cette solution
title: "Site vitrine"          # titre de la page et de la vignette
order: 1                       # place dans les listes
svg: vitrine                   # schéma : assets/img/solutions/vitrine.svg (même schéma dans les deux langues)
permalink: /solutions/vitrine/ # adresse de la page (/en/solutions/… en anglais)
tagline: "…"                   # une phrase, affichée sur la vignette
description: "…"               # description pour les moteurs de recherche (environ 150 caractères)
for: [ … ]                     # « Pour qui »
pages: [ … ]                   # « Pages et sections »
editable: [ … ]                # « Ce que vous pouvez modifier vous-même »
good_to_know: "…"              # « À savoir »
---
Deux courts paragraphes de présentation, en Markdown.
```

Ajouter le schéma d’une nouvelle solution dans `assets/img/solutions/` (un SVG de
320 × 220, ou réutiliser un schéma existant avec `svg:`). La solution apparaît
ensuite automatiquement sur l’accueil, dans la liste des solutions, dans le pied
de page, dans le formulaire et dans « Autres solutions ». Pour **retirer** une
solution : supprimer ses deux fichiers (un par langue) ; vérifier seulement les
textes qui la citent.

---

## 6. Formulaire : fonctionnement et données personnelles

- Le formulaire envoie ses données à Web3Forms (méthode POST, `https://api.web3forms.com/submit`)
  avec la clé d’accès, le sujet du message, la langue du visiteur (`language`) et
  les champs saisis (nom, e-mail, organisation, type de site, message). L’e-mail du
  visiteur devient l’adresse de réponse du message reçu.
- **Avec JavaScript** (`assets/js/main.js`) : envoi sans quitter la page, puis
  ouverture de la page de remerciement (`/remerciement/` ou `/en/thank-you/`).
  En cas d’échec (clé refusée, jeton hCaptcha refusé, trop d’envois, réseau
  coupé, délai de 20 secondes dépassé), un message s’affiche, la case hCaptcha est
  remise à zéro (un jeton ne sert qu’une fois), le texte saisi reste dans le
  formulaire et le bouton se réactive.
- **hCaptcha** : au premier clic ou à la première frappe dans le formulaire, le
  script charge la case ; le jeton qu’elle produit (champ `h-captcha-response`)
  part avec le message. Sans jeton, rien n’est envoyé et un message demande de
  cocher la case. Si la case ne s’affiche pas (script bloqué par une extension ou
  par la protection contre le pistage du navigateur), un message l’explique. Sur
  un écran de moins de 310 px de large, la version compacte de la case est
  demandée.
- **Sans JavaScript** : avec hCaptcha, le bouton reste inactif et une phrase
  l’explique ; avec `captcha: false`, envoi normal du formulaire et retour sur la
  page de remerciement par le champ `redirect`.
- Une case piège invisible (`botcheck`) filtre une partie des robots : si elle est
  cochée, le script n’envoie rien ; avec `captcha: false` et sans JavaScript,
  c’est Web3Forms qui reconnaît la case piège et écarte l’envoi.
- La page « Mentions légales » décrit le traitement des données (finalité,
  destinataires, durée de conservation, droits). La durée de conservation
  indiquée (trois ans au plus après le dernier échange) est à confirmer ou à
  adapter. Web3Forms est exploité depuis l’Inde et peut traiter les données hors
  de l’Union européenne : lire ses conditions et son accord de traitement des
  données avant de l’utiliser en production.
- Le site n’utilise ni cookie ni outil de mesure d’audience. Si vous en ajoutez
  un, mettre à jour la page « Mentions légales » **et** la phrase du pied de page.
- **Ce que change hCaptcha pour les visiteurs** : tant qu’ils ne remplissent pas
  le formulaire, rien n’est chargé chez un tiers. Dès qu’ils commencent, leur
  navigateur contacte Web3Forms puis hCaptcha (société Intuition Machines,
  États-Unis), qui analyse des données techniques (adresse IP, interactions avec
  la page) et peut enregistrer des cookies ou identifiants techniques (par exemple
  `hmt_id`). Les mentions légales (rubriques « Données personnelles » et
  « Cookies ») et le pied de page de la page de contact le disent. **Ces textes
  reprennent la politique publiée par hCaptcha au moment de la rédaction : à
  faire valider par vous ou par un juriste, et à revoir si elle change.** Ils ne
  constituent pas un avis juridique ; la question de savoir s’il faut recueillir
  un consentement avant de charger hCaptcha est une question juridique, à
  trancher avant la mise en ligne.
- **Accessibilité et blocages** : hCaptcha peut proposer des épreuves d’images
  difficiles à résoudre (Web3Forms le signale dans sa documentation) ; hCaptcha
  dispose d’un dispositif d’accessibilité, non vérifié ici avec la clé partagée
  de Web3Forms. Un visiteur dont le navigateur bloque hCaptcha ne peut pas envoyer
  de message, et le site n’affiche volontairement aucune adresse e-mail. Pour
  offrir une autre voie, renseigner `legal.email` dans `_data/site.yml` (l’adresse
  sera alors publique, comme le dépôt avec l’offre gratuite de GitHub).

---

## 7. Couleurs, logo, police

- **Palette** (variables en tête de `style.css`) : bleu de Prusse `#10283D`,
  jaune `#F2B705`, blanc froid `#F3F5F2`, bleu-gris clair `#DCE8E8`. Les
  contrastes des couples de couleurs utilisés ont été calculés (tous au moins
  6:1 pour le texte, hors boutons désactivés). Après un changement de couleur,
  refaire ce calcul.
- **Logo** : l’ancre est dessinée en SVG (`_includes/anchor.html`), la chaîne est
  une image répétée (`assets/img/chain-*.svg`). Les icônes (`favicon.*`,
  `apple-touch-icon.png`, `logo-512.png`) et les images de partage (`og-image.png`
  en français, `og-image-en.png` en anglais, 1200 × 630) sont des images fixes, à
  refaire en cas de changement de couleur ou de slogan.
- **Police** : Archivo, licence SIL Open Font License 1.1
  (`assets/fonts/OFL.txt`). Le fichier est une version allégée de la police
  variable (graisse 400 à 800, largeur 100 à 125 %) qui ne contient que le
  français et l’anglais : U+0020-007E, U+00A0-00FF, U+0152-0153, U+2013-2014,
  U+2018-201A, U+201C-201E, U+2022, U+2026, U+2039-203A, U+20AC, U+2122, U+2212.
  Pour ajouter d’autres langues, régénérer ce fichier à partir
  d’Archivo (<https://github.com/Omnibus-Type/Archivo>) avec `pyftsubset` (outil
  `fonttools`).
- **Mouvement** : la seule animation est la chute de la chaîne et de l’ancre sur
  l’accueil. Elle est supprimée pour les personnes qui ont demandé moins de
  mouvement dans leur système.

---

## 8. Engagements écrits sur le site : à valider par vous

Le site parle au nom d’Ancre. Ces phrases engagent l’entreprise ; vérifiez que
vous voulez et pouvez les tenir, et modifiez-les sinon. Elles existent dans les
deux langues : modifier une phrase d’un côté suppose de la modifier de l’autre.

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
- **Sites en plusieurs langues** : la FAQ présente ce site comme un exemple de
  site en français et en anglais. Les sites livrés demandent un travail de
  traduction qui n’est pas inclus d’office : le préciser dans le devis.
- **Options** (`_data/<langue>/options.yml`) : autre langue, recherche dans le
  site, formulaire de contact, carte, galerie, lettre d’information, prise de
  rendez-vous, bouton de paiement.
  Ne garder que ce qui sera réellement proposé.
- **Fonctions décrites dans les solutions** : par exemple « plusieurs personnes
  peuvent publier » (association), « la publication peut être confiée à Ancre »
  (blog), « Les images sont redimensionnées et compressées avant la mise en
  ligne » (portfolio).
- **Coûts** : « Seul le nom de domaine se renouvelle chaque année » (atouts ;
  la FAQ le redit autrement). Exact avec un hébergement gratuit et un
  formulaire dans la limite de l’offre gratuite du service choisi (environ
  250 envois par mois chez Web3Forms) ; faux dès qu’un hébergeur, un service de
  formulaire ou une option payante entre en jeu. Sur l’offre gratuite de GitHub,
  les fichiers sont publics (la FAQ le dit).
- **Réponse sous délai** : la page de contact dit seulement qu’Ancre répond par
  e-mail, sans délai. Ajoutez un délai si vous pouvez le garantir.
- **« Sûr »** (atouts) : « ni base de données ni page d’administration à
  attaquer ». Vrai pour un site Jekyll livré tel quel ; moins simple si un
  service tiers (formulaire, paiement, agenda) est ajouté.
- **« Aucun cookie, aucun traceur, aucune ressource externe »** (pied de page et
  mentions légales) : exact sur toutes les pages sauf la page de contact, dont le
  pied de page précise que hCaptcha se charge quand le visiteur commence à remplir
  le formulaire (les mentions légales le disent aussi). À modifier si vous
  ajoutez une carte, une vidéo ou un outil d’audience.
- **Conservation des messages** (mentions légales) : « trois ans au plus après le
  dernier échange », et durée limitée dans les réglages du service de
  formulaire : à régler chez Web3Forms (section 2).

---

## 9. Ce qui a été vérifié, et ce qui ne l’a pas été

**Vérifié à la création**, sur une émulation de Jekyll 3.10 (le moteur de
GitHub Pages) et dans Chrome :

- construction des 31 pages HTML (15 en français, 15 en anglais, la page 404) et de
  `robots.txt`, sans erreur ni adresse en double, avec le site non configuré,
  configuré (adresse réelle), avec une clé de formulaire absente ou à remplacer,
  et avec un `baseurl` de sous-dossier ;
- 1 301 liens et ressources, aucun cassé ; HTML valide (`html-validate`, 0
  remarque) ;
- accessibilité automatique (axe-core) : 0 anomalie sur 31 pages × 4 largeurs
  d’écran ; contrastes calculés ; aucun défilement horizontal de 320 à 768 px
  ni avec le texte agrandi à 200 % ;
- 296 contrôles dans Chrome, dans les deux langues (254 en construisant le site
  avec `captcha: false`) : formulaire (champs obligatoires, présélection du type
  de site par `?solution=…`, case piège), **envoi simulé** vers Web3Forms (succès,
  clé refusée, réponse en échec, réponse qui n’est pas du JSON, trop d’envois,
  réseau coupé, délai dépassé, double envoi, case piège cochée), **hCaptcha
  simulé** (aucune requête hors du site à l’ouverture de la page de contact,
  chargement au premier clic, case non cochée, jeton expiré, script bloqué, case
  jamais affichée, jeton refusé par Web3Forms, remise à zéro après un échec,
  version compacte à 320 px, ordre de tabulation), page sans JavaScript (bouton
  inactif et explication ; envoi natif simulé avec `captcha: false`), navigation
  au clavier et contours de focus, lien d’évitement, questions fréquentes, page
  404, mouvement réduit, requêtes limitées au site ;
- sélecteur de langue : 15 paires de pages avec exactement la même structure
  HTML, liens FR ↔ EN réciproques, `hreflang`, `lang`, `og:locale` et image de
  partage de chaque langue ;
- tous les caractères affichés existent dans la police (seul le caractère
  invisible U+2060, qui évite une coupure dans « e-mail », n’y figure pas).

**Non vérifié** :

- un vrai `bundle exec jekyll build` : Jekyll n’a pas pu être installé dans
  l’environnement de création. À lancer une fois chez vous (section 2, point 6) ;
- l’envoi réel d’un message à Web3Forms : le service n’était pas joignable
  depuis l’environnement de création, donc la clé n’a pas pu être testée, ni
  l’adresse qui lui est associée. Les réponses de Web3Forms ont été simulées
  d’après sa documentation (succès, erreur de validation, trop d’envois) ; la forme
  exacte de ses réponses pour un envoi refusé comme spam n’est pas documentée, le
  script affiche alors un message d’erreur générique ;
- **hCaptcha réel** : ni Web3Forms ni hCaptcha n’étaient joignables depuis
  l’environnement de création. La case a été remplacée par une simulation qui
  imite ce que fait le script de Web3Forms (case dans `.h-captcha`, champ
  `h-captcha-response`, `hcaptcha.reset()`), d’après sa documentation et la lecture
  de son script. Non vérifié : l’affichage réel de la case quand le script est
  ajouté après le chargement de la page, son comportement dans Firefox avec la
  protection renforcée contre le pistage, dans Safari et avec un lecteur d’écran,
  et l’acceptation du jeton par Web3Forms. À essayer sur le site publié, dans au
  moins deux navigateurs, avant d’annoncer le site ;
- la publication sur GitHub Pages ;
- Firefox et Safari, un lecteur d’écran (NVDA, VoiceOver) et un vrai téléphone ;
- la relecture du texte anglais par une personne de langue anglaise.

---

## Structure du dossier

```
_config.yml           configuration (adresse du site, clé du formulaire)
_data/languages.yml   langues proposées (code, libellé, accueil)
_data/site.yml        informations de l’entreprise pour les mentions légales
_data/fr/, _data/en/  textes d’interface (ui), menu, atouts, méthode, FAQ, options
_includes/            morceaux de page (en-tête, pied de page, sélecteur de langue,
                      formulaire, logo, vignette…)
_layouts/             modèles de page (page, solution, défaut)
_solutions/fr/, en/   les huit solutions (une page par fichier et par langue)
assets/css/style.css  feuille de style unique
assets/js/main.js     compléments facultatifs (envoi du formulaire, présélection,
                      liens « # », poids de la page)
assets/fonts/         police Archivo (allégée) et sa licence
assets/img/           logo, icônes, chaîne, images de partage, schémas des solutions
index.html, solutions.html, methode.html, site-statique.html,
contact.html, remerciement.html, mentions-legales.md    pages françaises
en/                   pages anglaises (index, solutions, method, static-site,
                      contact, thank-you, legal-notice)
404.html, robots.txt
```
