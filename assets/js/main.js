/* ==========================================================================
   ANCRE : petits compléments facultatifs.
   Le site fonctionne sans ce fichier, sauf le formulaire de contact quand la vérification
   anti-robot est activée (réglage contact.captcha) : elle a besoin de JavaScript. Il ajoute :
     1. la présélection du type de site dans le formulaire (?solution=blog)
     2. un lien « # » sur les titres de section, pour partager un passage précis
     3. l’affichage du poids réel de la page, dans le pied de page
     4. l’accès au clavier des tableaux qui défilent sur un écran étroit
     5. l’envoi du formulaire de contact sans quitter la page, et le chargement différé
        de sa vérification anti-robot (hCaptcha, fournie par Web3Forms)
   Les textes affichés par ce fichier (français ou anglais) viennent de la page :
   ils sont lus dans l’attribut data-i18n de <body>, rempli depuis _data/<langue>/ui.yml.
   ========================================================================== */
(function () {
  "use strict";

  /* Textes de la langue de la page ---------------------------------------------- */
  var texts = {};
  try {
    texts = JSON.parse(document.body.getAttribute("data-i18n") || "{}");
  } catch (e) {
    texts = {};
  }
  function say(key, fallback) {
    return texts[key] || fallback;
  }

  /* 1. Formulaire : présélectionner le type de site demandé dans l’adresse ---- */
  var select = document.getElementById("solution");
  if (select && window.URLSearchParams) {
    try {
      var wanted = new URLSearchParams(window.location.search).get("solution");
      if (wanted) {
        for (var i = 0; i < select.options.length; i++) {
          if (select.options[i].value === wanted) {
            select.selectedIndex = i;
            break;
          }
        }
      }
    } catch (e) {
      /* adresse illisible : on garde le choix par défaut */
    }
  }

  /* 2. Liens d’ancrage sur les titres de section ------------------------------- */
  var zones = document.querySelectorAll("[data-anchors]");
  for (var z = 0; z < zones.length; z++) {
    var titles = zones[z].querySelectorAll("h2[id]");
    for (var t = 0; t < titles.length; t++) {
      var title = titles[t];
      var link = document.createElement("a");
      link.className = "anchor-link";
      link.href = "#" + title.id;
      link.textContent = "#";
      link.setAttribute(
        "aria-label",
        say("anchor", "Lien vers la section \u00AB\u00A0%s\u00A0\u00BB").replace(
          "%s",
          title.textContent.replace(/\s+/g, " ").trim()
        )
      );
      title.appendChild(link);
    }
  }

  /* 3. Poids réel de la page ---------------------------------------------------- */
  function formatWeight(bytes) {
    var nbsp = "\u00A0";
    if (bytes >= 1048576) {
      return (
        (bytes / 1048576).toFixed(1).replace(".", say("decimal", ",")) +
        nbsp +
        say("mb", "Mo")
      );
    }
    return Math.max(1, Math.round(bytes / 1024)) + nbsp + say("kb", "Ko");
  }

  function showWeight() {
    var target = document.querySelector("[data-weight]");
    if (!target || !window.performance || !performance.getEntriesByType) {
      return;
    }
    var total = 0;
    var entries = performance
      .getEntriesByType("navigation")
      .concat(performance.getEntriesByType("resource"));
    for (var n = 0; n < entries.length; n++) {
      total += entries[n].encodedBodySize || 0;
    }
    var out = target.querySelector("strong");
    if (total > 0 && out) {
      out.textContent = formatWeight(total);
      target.hidden = false;
    }
  }

  /* 4. Tableaux qui défilent : les rendre utilisables au clavier ----------------- */
  var wraps = document.querySelectorAll(".table-wrap");
  function checkScroll() {
    for (var k = 0; k < wraps.length; k++) {
      var w = wraps[k];
      if (w.scrollWidth > w.clientWidth + 1) {
        w.setAttribute("tabindex", "0");
        w.setAttribute("role", "region");
        w.setAttribute("aria-label", w.getAttribute("data-label") || say("table", "Tableau"));
      } else {
        w.removeAttribute("tabindex");
        w.removeAttribute("role");
        w.removeAttribute("aria-label");
      }
    }
  }
  if (wraps.length) {
    checkScroll();
    window.addEventListener("resize", function () {
      window.requestAnimationFrame(checkScroll);
    });
  }

  if (document.readyState === "complete") {
    setTimeout(showWeight, 0);
  } else {
    window.addEventListener("load", function () {
      setTimeout(showWeight, 0);
    });
  }

  /* 5. Formulaire de contact : envoi sans quitter la page --------------------------
     Les messages sont reçus par Web3Forms. Avec la vérification anti-robot hCaptcha
     (réglage contact.captcha de _config.yml), rien n’est chargé chez un tiers tant que
     le visiteur n’a pas commencé à remplir le formulaire : au premier clic ou à la
     première frappe, le script de Web3Forms (adresse dans data-captcha-src) est ajouté
     à la page ; il fait apparaître la case dans <div class="h-captcha"> et y place le
     jeton de vérification (champ « h-captcha-response »), qui part avec le message.
     La réponse de Web3Forms est lue ici : en cas de succès on ouvre la page de
     remerciement (data-thanks), sinon un message s’affiche, la case est remise à zéro
     et le texte saisi reste dans le formulaire. Sans réglage captcha, le formulaire
     part aussi sans JavaScript (champ caché « redirect »). */
  var form = document.getElementById("contact-form");
  var canSend =
    form &&
    window.fetch &&
    window.Promise &&
    window.FormData &&
    typeof FormData.prototype["delete"] === "function";

  var captchaBox = form ? form.querySelector(".h-captcha") : null;
  var captchaSrc = form ? form.getAttribute("data-captcha-src") : null;
  var captchaOn = !!(captchaBox && captchaSrc);
  var captchaState = "idle"; /* idle, loading, loaded ou failed */
  var captchaLoadedAt = 0;

  var loadCaptcha = function () {
    if (!captchaOn || captchaState !== "idle") {
      return;
    }
    captchaState = "loading";
    /* Sur un écran très étroit, la case normale (303 px) déborderait : version compacte. */
    if (form.clientWidth && form.clientWidth < 310) {
      captchaBox.setAttribute("data-size", "compact");
    }
    var script = document.createElement("script");
    script.src = captchaSrc;
    script.async = true;
    script.onload = function () {
      captchaState = "loaded";
      captchaLoadedAt = Date.now();
    };
    script.onerror = function () {
      captchaState = "failed";
    };
    document.body.appendChild(script);
  };

  /* Jeton du visiteur : null si la case n’est pas (encore) affichée, "" si elle n’est pas cochée. */
  var captchaToken = function () {
    var field = form.querySelector('[name="h-captcha-response"]');
    return field ? field.value : null;
  };

  /* Un jeton ne sert qu’une fois : après un échec, la case revient à zéro. */
  var resetCaptcha = function () {
    if (captchaOn && window.hcaptcha && typeof window.hcaptcha.reset === "function") {
      try {
        window.hcaptcha.reset();
      } catch (e) {
        /* la case reviendra à zéro au rechargement de la page */
      }
    }
  };

  if (form && !canSend && captchaOn) {
    var note = document.getElementById("form-status");
    if (note) {
      note.className = "form__status form__status--error";
      note.textContent = say(
        "unsupported",
        "Ce navigateur est trop ancien pour envoyer le formulaire. Utilisez une version \u00E0 jour de votre navigateur."
      );
    }
  }

  if (canSend) {
    var box = document.getElementById("form-status");
    var button = form.querySelector('button[type="submit"]');
    var buttonLabel = button ? button.textContent : "";

    if (captchaOn) {
      if (button) {
        button.disabled = false; /* inactif dans le HTML tant que ce script n’a pas pris le relais */
      }
      form.addEventListener("focusin", loadCaptcha);
      form.addEventListener("input", loadCaptcha);
      form.addEventListener("change", loadCaptcha);
    }

    var show = function (text, isError) {
      if (!box) {
        return;
      }
      box.className = "form__status" + (isError ? " form__status--error" : "");
      box.textContent = text;
    };

    var release = function () {
      if (button) {
        button.disabled = false;
        button.textContent = buttonLabel;
      }
    };

    var fail = function (key, json) {
      var detail = json && (json.message || (json.body && json.body.message));
      if (detail && window.console && console.warn) {
        console.warn("Web3Forms : " + detail);
      }
      resetCaptcha();
      release();
      show(
        say(key, "Le message n\u2019a pas pu \u00EAtre envoy\u00E9. R\u00E9essayez dans un instant."),
        true
      );
    };

    var succeed = function () {
      show(say("success", "Merci, votre message est envoy\u00E9."), false);
      var thanks = form.getAttribute("data-thanks");
      if (thanks) {
        window.location.assign(thanks);
      } else {
        form.reset();
        resetCaptcha();
        release();
      }
    };

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      /* Case piège cochée : c’est un robot, on n’envoie rien. */
      var trap = form.elements["botcheck"];
      if (trap && trap.checked) {
        return;
      }
      if (button && button.disabled) {
        return;
      }

      /* Vérification anti-robot : sans jeton, Web3Forms refuserait le message. */
      if (captchaOn && !captchaToken()) {
        loadCaptcha(); /* remplissage automatique du navigateur : aucun champ n’a pris le focus */
        if (captchaToken() === "") {
          show(
            say(
              "captcha",
              "Confirmez que vous n\u2019\u00EAtes pas un robot en cochant la case de v\u00E9rification, puis envoyez \u00E0 nouveau."
            ),
            true
          );
        } else if (
          captchaState === "failed" ||
          (captchaState === "loaded" && Date.now() - captchaLoadedAt > 6000)
        ) {
          show(
            say(
              "captcha_load",
              "La v\u00E9rification anti-robot n\u2019a pas pu s\u2019afficher. Une extension ou la protection contre le pistage de votre navigateur la bloque peut-\u00EAtre : autorisez-la pour ce site, ou essayez un autre navigateur. Copiez votre message avant de recharger la page."
            ),
            true
          );
        } else {
          show(
            say(
              "captcha_wait",
              "La v\u00E9rification anti-robot se charge. Quand la case appara\u00EEt, cochez-la, puis envoyez \u00E0 nouveau."
            ),
            false
          );
        }
        return;
      }

      var data = new FormData(form);
      data["delete"]("redirect"); /* la redirection ne sert qu’au formulaire sans JavaScript */

      if (button) {
        button.disabled = true;
        button.textContent = say("sending", "Envoi en cours\u2026");
      }
      show(say("sending", "Envoi en cours\u2026"), false);

      var options = { method: "POST", headers: { Accept: "application/json" }, body: data };
      var timer = null;
      if (window.AbortController) {
        var controller = new AbortController();
        options.signal = controller.signal;
        timer = setTimeout(function () {
          controller.abort();
        }, 20000);
      }

      fetch(form.action, options)
        .then(function (response) {
          if (timer) {
            clearTimeout(timer);
          }
          return response.json().then(
            function (json) {
              return { ok: response.ok, status: response.status, json: json };
            },
            function () {
              return { ok: response.ok, status: response.status, json: null };
            }
          );
        })
        .then(
          function (result) {
            if (result.ok && result.json && result.json.success === true) {
              succeed();
            } else {
              /* 429 : trop d’envois ; message citant le captcha : jeton refusé ou expiré */
              var why = (result.json && result.json.message) || "";
              var key = "error";
              if (result.status === 429) {
                key = "error_rate";
              } else if (captchaOn && /captcha/i.test(why)) {
                key = "captcha";
              }
              fail(key, result.json);
            }
          },
          function () {
            if (timer) {
              clearTimeout(timer);
            }
            fail("error_network", null);
          }
        );
    });
  }
})();
