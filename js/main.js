/* =========================================================================
   IM ORIENT – Hauptlogik
   -------------------------------------------------------------------------
   - Mehrsprachigkeit (DE/EN) inkl. localStorage
   - Menü-Rendering aus MENU_DATA
   - Öffnungszeiten-Tabelle + Live-Status ("Jetzt geöffnet / Geschlossen")
   - Cookie-Banner (Akzeptieren / Ablehnen, localStorage)
   - Google-Maps Consent-Laden
   - Mobiles Navigationsmenü
   ========================================================================= */
(function () {
  "use strict";

  var LS_LANG = "imorient_lang";
  var LS_COOKIE = "imorient_cookie_consent";
  var DEFAULT_LANG = "de";

  var state = {
    lang: DEFAULT_LANG,
  };

  /* ---------- Hilfsfunktionen ---------- */

  function t(key) {
    var dict = TRANSLATIONS[state.lang] || TRANSLATIONS[DEFAULT_LANG];
    return (dict && dict[key] !== undefined) ? dict[key] : key;
  }

  function pad(n) {
    return n < 10 ? "0" + n : "" + n;
  }

  function minutesToTime(min) {
    var m = min % (24 * 60);
    return pad(Math.floor(m / 60)) + ":" + pad(m % 60);
  }

  /* ---------- Sprache anwenden ---------- */

  function applyTranslations() {
    // Textinhalte
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    // Attribute, Format: "attr:key, attr2:key2"
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length === 2) {
          el.setAttribute(parts[0].trim(), t(parts[1].trim()));
        }
      });
    });
    document.documentElement.lang = state.lang;
  }

  function setLang(lang, persist) {
    if (!TRANSLATIONS[lang]) lang = DEFAULT_LANG;
    state.lang = lang;
    if (persist) {
      try { localStorage.setItem(LS_LANG, lang); } catch (e) {}
    }
    applyTranslations();
    renderMenu();
    renderHours();
    updateLiveStatus();
    updateLangToggleUI();
  }

  function updateLangToggleUI() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function initLang() {
    var saved = null;
    try { saved = localStorage.getItem(LS_LANG); } catch (e) {}
    setLang(saved || DEFAULT_LANG, false);
  }

  /* ---------- Menü rendern ---------- */

  function renderMenu() {
    var root = document.getElementById("menu-grid");
    if (!root || typeof MENU_DATA === "undefined") return;
    var lang = state.lang;
    var html = "";

    MENU_DATA.forEach(function (cat) {
      html += '<article class="menu-card reveal">';
      html += '<header class="menu-card__head">';
      html += '<span class="menu-card__icon" aria-hidden="true">' + cat.icon + "</span>";
      html += '<h3 class="menu-card__title">' + escapeHtml(cat.title[lang]) + "</h3>";
      html += "</header>";
      if (cat.note && cat.note[lang]) {
        html += '<p class="menu-card__note">' + escapeHtml(cat.note[lang]) + "</p>";
      }
      html += '<ul class="menu-list">';

      cat.items.forEach(function (item) {
        html += '<li class="menu-item">';
        html += '<div class="menu-item__top">';
        html += '<span class="menu-item__name">' + escapeHtml(item.name[lang]);
        (item.tags || []).forEach(function (tag) {
          html += ' <span class="menu-tag menu-tag--' + tag + '">' + escapeHtml(t("tag." + tag)) + "</span>";
        });
        html += "</span>";
        html += '<span class="menu-item__dots" aria-hidden="true"></span>';
        html += '<span class="menu-item__price">' + escapeHtml(item.price) + "</span>";
        html += "</div>";
        html += '<p class="menu-item__desc">' + escapeHtml(item.desc[lang]) + "</p>";
        html += "</li>";
      });

      html += "</ul></article>";
    });

    root.innerHTML = html;
    observeReveals();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- Öffnungszeiten ---------- */

  function getTodayIndex() {
    return new Date().getDay(); // 0 = Sonntag
  }

  function renderHours() {
    var body = document.getElementById("hours-rows");
    if (!body || typeof OPENING_HOURS === "undefined") return;
    var lang = state.lang;
    var today = getTodayIndex();

    // In Anzeige-Reihenfolge Mo..So
    var order = [1, 2, 3, 4, 5, 6, 0];
    var html = "";

    order.forEach(function (dayIdx) {
      var row = OPENING_HOURS.find(function (h) { return h.day === dayIdx; });
      if (!row) return;
      var isToday = dayIdx === today;
      html += '<tr class="' + (isToday ? "is-today" : "") + '">';
      html += "<th scope=\"row\">" + escapeHtml(row.label[lang]);
      if (isToday) {
        html += ' <span class="today-pill">' + escapeHtml(t("hours.today")) + "</span>";
      }
      html += "</th>";
      var timeStr = minutesToTime(row.open) + " – " + minutesToTime(row.close);
      html += "<td>" + timeStr + "</td>";
      html += "</tr>";
    });

    body.innerHTML = html;
  }

  function getOpenState(now) {
    // Berücksichtigt Öffnungszeiten, die über Mitternacht reichen.
    var day = now.getDay();
    var mins = now.getHours() * 60 + now.getMinutes();

    function rowFor(d) {
      return OPENING_HOURS.find(function (h) { return h.day === d; });
    }

    // Heutiger Tag
    var todayRow = rowFor(day);
    if (todayRow && mins >= todayRow.open && mins < todayRow.close) {
      return { open: true, until: todayRow.close };
    }
    // Schließzeit aus gestrigem Tag, die über Mitternacht reicht (close > 24*60)
    var prevDay = (day + 6) % 7;
    var prevRow = rowFor(prevDay);
    if (prevRow && prevRow.close > 24 * 60) {
      var overflow = prevRow.close - 24 * 60;
      if (mins < overflow) {
        return { open: true, until: prevRow.close };
      }
    }
    // Nächste Öffnung finden (heute später oder folgende Tage)
    if (todayRow && mins < todayRow.open) {
      return { open: false, nextOpen: todayRow.open, sameDay: true };
    }
    for (var i = 1; i <= 7; i++) {
      var nextRow = rowFor((day + i) % 7);
      if (nextRow) {
        return { open: false, nextOpen: nextRow.open, sameDay: false };
      }
    }
    return { open: false };
  }

  function updateLiveStatus() {
    var badge = document.getElementById("live-status");
    if (!badge || typeof OPENING_HOURS === "undefined") return;
    var now = new Date();
    var st = getOpenState(now);
    var dot = '<span class="status-dot" aria-hidden="true"></span>';

    if (st.open) {
      badge.className = "status-badge status-badge--open";
      var until = minutesToTime(st.until);
      var clk = t("hours.clock");
      badge.innerHTML = dot + "<span>" + t("hours.open") + " · " +
        t("hours.closesAt") + " " + until + (clk ? " " + clk : "") + "</span>";
    } else {
      badge.className = "status-badge status-badge--closed";
      var label = t("hours.closed");
      if (st.nextOpen !== undefined) {
        var clk2 = t("hours.clock");
        label += " · " + t("hours.opensAt") + " " + minutesToTime(st.nextOpen) +
          (clk2 ? " " + clk2 : "");
      }
      badge.innerHTML = dot + "<span>" + label + "</span>";
    }
  }

  /* ---------- Scroll-Reveal Animationen ---------- */

  var revealObserver = null;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    document.querySelectorAll(".reveal:not(.is-visible)").forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- Mobiles Menü ---------- */

  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var menu = document.getElementById("nav-menu");
    if (!toggle || !menu) return;

    function close() {
      menu.classList.remove("is-open");
      toggle.classList.remove("is-active");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    }
    function open() {
      menu.classList.add("is-open");
      toggle.classList.add("is-active");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("nav-open");
    }

    toggle.addEventListener("click", function () {
      if (menu.classList.contains("is-open")) close();
      else open();
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* ---------- Navbar Scroll-Effekt ---------- */

  function initNavbarScroll() {
    var nav = document.getElementById("navbar");
    if (!nav) return;
    function onScroll() {
      nav.classList.toggle("is-scrolled", window.scrollY > 20);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Sprach-Toggle ---------- */

  function initLangToggle() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-lang-btn"), true);
      });
    });
  }

  /* ---------- Cookie-Banner ---------- */

  function initCookieBanner() {
    var banner = document.getElementById("cookie-banner");
    if (!banner) return;
    var consent = null;
    try { consent = localStorage.getItem(LS_COOKIE); } catch (e) {}

    if (!consent) {
      // Erst nach kurzem Delay einblenden (sanfter Auftritt)
      setTimeout(function () { banner.classList.add("is-visible"); }, 600);
    }

    function decide(value) {
      try { localStorage.setItem(LS_COOKIE, value); } catch (e) {}
      banner.classList.remove("is-visible");
    }

    var acceptBtn = document.getElementById("cookie-accept");
    var declineBtn = document.getElementById("cookie-decline");
    if (acceptBtn) acceptBtn.addEventListener("click", function () { decide("accepted"); });
    if (declineBtn) declineBtn.addEventListener("click", function () { decide("declined"); });
  }

  /* ---------- Google Maps Consent ---------- */

  function initMapConsent() {
    var placeholder = document.getElementById("map-consent");
    var loadBtn = document.getElementById("map-load");
    var frameWrap = document.getElementById("map-frame");
    if (!placeholder || !loadBtn || !frameWrap) return;

    loadBtn.addEventListener("click", function () {
      var src = frameWrap.getAttribute("data-src");
      if (src) {
        var iframe = document.createElement("iframe");
        iframe.src = src;
        iframe.loading = "lazy";
        iframe.referrerPolicy = "no-referrer-when-downgrade";
        iframe.title = t("contact.mapTitle");
        iframe.setAttribute("allowfullscreen", "");
        frameWrap.appendChild(iframe);
      }
      placeholder.style.display = "none";
      frameWrap.classList.add("is-loaded");
    });
  }

  /* ---------- Footer-Jahr ---------- */

  function initYear() {
    var el = document.getElementById("footer-year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ---------- Init ---------- */

  function init() {
    initLangToggle();
    initLang();
    initMobileNav();
    initNavbarScroll();
    initCookieBanner();
    initMapConsent();
    initYear();
    observeReveals();
    // Live-Status minütlich aktualisieren
    setInterval(updateLiveStatus, 60 * 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
