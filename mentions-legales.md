---
layout: page
lang: fr
ref: legal
title: "Mentions légales"
permalink: /mentions-legales/
description: "Mentions légales du site Ancre : éditeur, hébergeur, propriété intellectuelle, protection des données personnelles, cookies."
prose: true
no_cta: true
---
{%- assign s = site.data.site -%}
{%- assign l = s.legal -%}
{%- assign t = site.data.fr.ui -%}
{%- assign d = s.legal_updated | date: "%-d" -%}
{%- assign m = s.legal_updated | date: "%-m" | minus: 1 -%}
{%- assign y = s.legal_updated | date: "%Y" -%}
{%- assign captcha = true -%}
{%- if site.contact.captcha == false -%}{%- assign captcha = false -%}{%- endif -%}

*Dernière mise à jour : {% if d == "1" %}1er{% else %}{{ d }}{% endif %} {{ t.months[m] }} {{ y }}*

## 1. Éditeur du site {#editeur}

<table class="legal-table">
  <tbody>
  <tr><th scope="row">Éditeur</th><td>{{ l.owner | default: t.legal.owner }}</td></tr>
  <tr><th scope="row">Statut</th><td>{{ l.status.fr | default: t.legal.status }}</td></tr>
  <tr><th scope="row">SIREN</th><td>{{ l.siren | default: t.legal.siren }}</td></tr>
  <tr><th scope="row">Adresse</th><td>{{ l.address | default: t.legal.address }}</td></tr>
  {%- if l.phone and l.phone != "" %}
  <tr><th scope="row">Téléphone</th><td>{{ l.phone }}</td></tr>
  {%- endif %}
  {%- if l.email and l.email != "" %}
  <tr><th scope="row">E-mail</th><td>{{ l.email }}</td></tr>
  {%- endif %}
  <tr><th scope="row">Directeur de la publication</th><td>{{ l.publication_director | default: t.legal.director }}</td></tr>
  <tr><th scope="row">Contact</th><td><a href="{{ '/contact/' | relative_url }}">Formulaire de contact du site</a></td></tr>
  </tbody>
</table>

## 2. Hébergement {#hebergement}

Le site est hébergé par {{ l.host_name }}, {{ l.host_address.fr }}, téléphone : {{ l.host_phone | default: t.legal.host_phone }} – <a href="{{ l.host_url }}" rel="noopener">{{ l.host_url }}</a>.

## 3. Propriété intellectuelle {#propriete}

L’ensemble des contenus de ce site (textes, schémas, logo) est la propriété de son éditeur. Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite préalable est interdite.

La police de caractères Archivo est distribuée sous licence SIL Open Font License 1.1. Le site est construit avec Jekyll, logiciel libre.

## 4. Responsabilité {#responsabilite}

Les informations publiées sur ce site sont données à titre indicatif et peuvent être modifiées sans préavis. Elles ne constituent pas une offre ferme : seul un devis écrit engage l’éditeur.

## 5. Données personnelles {#donnees-personnelles}

Les données saisies dans le formulaire de contact (nom, adresse e-⁠mail, entreprise ou organisation, type de site, message) sont utilisées uniquement pour répondre à votre demande et, si un projet en découle, en assurer le suivi. Le responsable du traitement est l’éditeur du site.

{% if captcha %}**Vérification anti-robot.** L’envoi du formulaire est protégé par hCaptcha, un service de la société Intuition Machines, Inc. (États-Unis), mis à disposition par Web3Forms. Il ne se charge que lorsque vous commencez à remplir le formulaire. Pour distinguer un visiteur d’un robot, il analyse des données techniques sur votre navigation (adresse IP, interactions avec la page, caractéristiques du navigateur) ; selon sa politique de confidentialité, ces données sont traitées aux États-Unis. L’éditeur du site ne reçoit pas ces données. Voir la <a href="https://www.hcaptcha.com/privacy" rel="noopener">politique de confidentialité de hCaptcha</a>.{% endif %}

- **Destinataires** : l’éditeur et son prestataire de gestion de formulaires, {{ l.form_processor.fr }}, qui agit en qualité de sous-traitant et peut traiter ces données hors de l’Union européenne.
- **Durée de conservation** : le temps nécessaire au traitement de votre demande, puis trois ans au plus après le dernier échange. Le prestataire de formulaires peut en conserver une copie, dont la durée est limitée dans les réglages du service.
- **Vos droits** : accès, rectification, effacement, limitation, opposition et portabilité. Pour les exercer, écrivez à l’éditeur par le [formulaire de contact]({{ '/contact/' | relative_url }}).
- **Réclamation** : vous pouvez saisir la CNIL (<a href="https://www.cnil.fr" rel="noopener">www.cnil.fr</a>).

## 6. Cookies et mesure d’audience {#cookies}

Ce site n’utilise aucun cookie et aucun outil de mesure d’audience. Les polices de caractères sont hébergées sur le site lui-même : {% if captcha %}à l’ouverture d’une page, {% endif %}aucune ressource n’est chargée depuis un service externe.

{% if captcha %}Une exception : sur la page de contact, la vérification anti-robot hCaptcha se charge lorsque vous commencez à remplir le formulaire. Elle est servie par Web3Forms et par hCaptcha, qui peuvent enregistrer sur votre appareil des cookies ou des identifiants techniques nécessaires à son fonctionnement (par exemple <code>hmt_id</code>). Tant que vous ne remplissez pas le formulaire, rien n’est chargé.{% endif %}

Lorsque vous envoyez le formulaire de contact, vos informations sont transmises au service de formulaire indiqué ci-dessus, qui applique sa propre politique de confidentialité.
