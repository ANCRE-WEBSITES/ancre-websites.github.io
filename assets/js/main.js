/* ==========================================================================
   ANCRE : petits compléments facultatifs.
   Le site fonctionne entièrement sans ce fichier ; il ajoute seulement :
     1. la présélection du type de site dans le formulaire (?solution=blog)
     2. un lien « # » sur les titres de section, pour partager un passage précis
     3. l’affichage du poids réel de la page, dans le pied de page
     4. l’accès au clavier des tableaux qui défilent sur un écran étroit
   ========================================================================== */
(function () {
  "use strict";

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
        "Lien vers la section «\u00A0" + title.textContent.replace(/\s+/g, " ").trim() + "\u00A0»"
      );
      title.appendChild(link);
    }
  }

  /* 3. Poids réel de la page ---------------------------------------------------- */
  function formatWeight(bytes) {
    var nbsp = "\u00A0";
    if (bytes >= 1048576) {
      return (bytes / 1048576).toFixed(1).replace(".", ",") + nbsp + "Mo";
    }
    return Math.max(1, Math.round(bytes / 1024)) + nbsp + "Ko";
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
        w.setAttribute("aria-label", w.getAttribute("data-label") || "Tableau");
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
})();
