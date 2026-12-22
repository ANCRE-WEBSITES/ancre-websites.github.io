/* ==========================================================================
   ANCRE : petits compléments facultatifs.
   Le site fonctionne entièrement sans ce fichier ; il ajoute seulement :
     1. la présélection du type de site dans le formulaire (?solution=blog)
     2. un lien « # » sur les titres de section, pour partager un passage précis
     3. l’affichage du poids réel de la page, dans le pied de page
     4. l’accès au clavier des tableaux qui défilent sur un écran étroit
     5. l’envoi du formulaire de contact sans quitter la page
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
     Les messages sont reçus par Web3Forms. Sans JavaScript (ou avec un très vieux
     navigateur), le formulaire part normalement et Web3Forms renvoie vers la page de
     remerciement indiquée par le champ caché « redirect ». Avec JavaScript, la réponse
     est lue ici : en cas de succès on ouvre la page de remerciement (data-thanks),
     sinon un message d’erreur s’affiche et le texte saisi reste dans le formulaire. */
  var form = document.getElementById("contact-form");
  var canSend =
    form &&
    window.fetch &&
    window.Promise &&
    window.FormData &&
    typeof FormData.prototype["delete"] === "function";

  if (canSend) {
    var box = document.getElementById("form-status");
    var button = form.querySelector('button[type="submit"]');
    var buttonLabel = button ? button.textContent : "";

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
              fail(result.status === 429 ? "error_rate" : "error", result.json);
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
