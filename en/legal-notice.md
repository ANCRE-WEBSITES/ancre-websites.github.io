---
layout: page
lang: en
ref: legal
title: "Legal notice"
permalink: /en/legal-notice/
description: "Legal notice of the Ancre website: publisher, host, intellectual property, personal data protection, cookies."
prose: true
no_cta: true
---
{%- assign s = site.data.site -%}
{%- assign l = s.legal -%}
{%- assign t = site.data.en.ui -%}
{%- assign d = s.legal_updated | date: "%-d" -%}
{%- assign m = s.legal_updated | date: "%-m" | minus: 1 -%}
{%- assign y = s.legal_updated | date: "%Y" -%}
{%- assign captcha = true -%}
{%- if site.contact.captcha == false -%}{%- assign captcha = false -%}{%- endif -%}

*This English text is a translation of the French legal notice (“<span lang="fr">mentions légales</span>”), which is the reference version. Last updated: {{ d }} {{ t.months[m] }} {{ y }}*

## 1. Site publisher {#publisher}

<table class="legal-table">
  <tbody>
  <tr><th scope="row">Publisher</th><td>{{ l.owner | default: t.legal.owner }}</td></tr>
  <tr><th scope="row">Legal status</th><td>{{ l.status.en | default: t.legal.status }}</td></tr>
  <tr><th scope="row">SIREN (company number)</th><td>{{ l.siren | default: t.legal.siren }}</td></tr>
  <tr><th scope="row">Address</th><td>{{ l.address | default: t.legal.address }}</td></tr>
  {%- if l.phone and l.phone != "" %}
  <tr><th scope="row">Telephone</th><td>{{ l.phone }}</td></tr>
  {%- endif %}
  {%- if l.email and l.email != "" %}
  <tr><th scope="row">Email</th><td>{{ l.email }}</td></tr>
  {%- endif %}
  <tr><th scope="row">Publication director</th><td>{{ l.publication_director | default: t.legal.director }}</td></tr>
  <tr><th scope="row">Contact</th><td><a href="{{ '/en/contact/' | relative_url }}">Contact form of the site</a></td></tr>
  </tbody>
</table>

## 2. Hosting {#hosting}

The site is hosted by {{ l.host_name }}, {{ l.host_address.en }}, telephone: {{ l.host_phone | default: t.legal.host_phone }} – <a href="{{ l.host_url }}" rel="noopener">{{ l.host_url }}</a>.

## 3. Intellectual property {#intellectual-property}

All the content of this site (texts, diagrams, logo) is the property of its publisher. Any reproduction, performance or distribution, in whole or in part, without prior written permission is prohibited.

The Archivo typeface is distributed under the SIL Open Font License 1.1. The site is built with Jekyll, free software.

## 4. Liability {#liability}

The information published on this site is given for guidance and may be changed without notice. It does not constitute a firm offer: only a written quote binds the publisher.

## 5. Personal data {#personal-data}

The data entered in the contact form (name, email address, company or organisation, type of site, message) is used only to reply to your request and, if a project follows, to manage it. The data controller is the publisher of the site.

{% if captcha %}**Anti-bot check.** Sending the form is protected by hCaptcha, a service of Intuition Machines, Inc. (United States) provided through Web3Forms. It loads only when you start filling in the form. To tell visitors from robots, it analyses technical data about your browsing (IP address, interactions with the page, browser characteristics); according to its privacy policy, this data is processed in the United States. The publisher of the site does not receive this data. See the <a href="https://www.hcaptcha.com/privacy" rel="noopener">hCaptcha privacy policy</a>.{% endif %}

- **Recipients**: the publisher and its form-handling provider, {{ l.form_processor.en }}, which acts as a processor and may process this data outside the European Union.
- **Retention**: the time needed to deal with your request, then three years at most after the last exchange. The form provider may keep a copy, for a period that is limited in the service settings.
- **Your rights**: access, rectification, erasure, restriction, objection and portability. To exercise them, write to the publisher through the [contact form]({{ '/en/contact/' | relative_url }}).
- **Complaints**: you may lodge a complaint with the CNIL, the French data protection authority (<a href="https://www.cnil.fr" rel="noopener">www.cnil.fr</a>).

## 6. Cookies and audience measurement {#cookies}

This site uses no cookies and no audience-measurement tool. Fonts are hosted on the site itself: {% if captcha %}when a page opens, {% endif %}no resource is loaded from an external service.

{% if captcha %}One exception: on the contact page, the hCaptcha anti-bot check loads when you start filling in the form. It is served by Web3Forms and hCaptcha, which may store cookies or technical identifiers on your device that it needs in order to work (for example <code>hmt_id</code>). As long as you do not fill in the form, nothing is loaded.{% endif %}

When you send the contact form, your information is passed to the form service named above, which applies its own privacy policy.
