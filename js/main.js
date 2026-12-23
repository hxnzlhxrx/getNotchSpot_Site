/* =========================================================================
   NotchSpot · Tema (con revelado circular), cabecera fija y menú móvil
   Sin cookies ni peticiones externas. Solo localStorage para tema/movimiento.
   ========================================================================= */
(function () {
  "use strict";

  var STORAGE_KEY = "ns-theme";
  var root = document.documentElement;
  var lightMql = window.matchMedia("(prefers-color-scheme: light)");

  function getActiveTheme() {
    var explicit = root.getAttribute("data-theme");
    if (explicit === "claro" || explicit === "oscuro") return explicit;
    return lightMql.matches ? "claro" : "oscuro";
  }

  function t(esText) {
    return window.nsI18n && typeof window.nsI18n.t === "function" ? window.nsI18n.t(esText) : esText;
  }

  function syncThemeButtons() {
    var active = getActiveTheme();
    var nextLabel = t(active === "oscuro" ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-label", nextLabel);
      btn.setAttribute("title", nextLabel);
      btn.setAttribute("data-active-theme", active);
    });
  }

  async function switchTheme(next, btn) {
    var apply = function () {
      root.dataset.theme = next;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
      syncThemeButtons();
    };

    if (btn && root.dataset.motion !== "quieto") {
      btn.classList.add("is-switching");
      window.setTimeout(function () { btn.classList.remove("is-switching"); }, 280);
    }

    if (!document.startViewTransition || root.dataset.motion !== "completo" || !btn) {
      apply();
      return;
    }

    var b = btn.getBoundingClientRect();
    var x = b.left + b.width / 2;
    var y = b.top + b.height / 2;
    var end = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    root.classList.add("vt-theme");
    var vt = document.startViewTransition(apply);
    vt.finished.finally(function () { root.classList.remove("vt-theme"); });
    try {
      await vt.ready;
      root.animate(
        { clipPath: ["circle(0 at " + x + "px " + y + "px)", "circle(" + end + "px at " + x + "px " + y + "px)"] },
        { duration: 520, easing: "cubic-bezier(0.05, 0.7, 0.1, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    } catch (e) {
      root.classList.remove("vt-theme");
    }
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = getActiveTheme() === "oscuro" ? "claro" : "oscuro";
      switchTheme(next, btn);
    });
  });

  if (typeof lightMql.addEventListener === "function") {
    lightMql.addEventListener("change", syncThemeButtons);
  }
  root.addEventListener("ns:langchange", syncThemeButtons);
  syncThemeButtons();

  /* ---------- Cabecera fija con hide-on-scroll ---------- */
  var header = document.querySelector("[data-header]");
  if (header) {
    var lastY = window.scrollY;
    var scrollRaf = 0;

    var updateHeader = function () {
      scrollRaf = 0;
      var y = Math.max(0, window.scrollY);
      header.classList.toggle("is-scrolled", y > 8);

      if (document.body.classList.contains("menu-open") || header.contains(document.activeElement)) {
        header.classList.remove("is-hidden");
        lastY = y;
        return;
      }

      var delta = y - lastY;
      if (y <= 80 || delta < -6) {
        header.classList.remove("is-hidden");
      } else if (delta > 8 && y > 96) {
        header.classList.add("is-hidden");
      }
      lastY = y;
    };

    window.addEventListener(
      "scroll",
      function () {
        if (!scrollRaf) scrollRaf = window.requestAnimationFrame(updateHeader);
      },
      { passive: true }
    );
    updateHeader();
  }

  /* ---------- Menú móvil a pantalla completa con foco controlado ---------- */
  var menu = document.getElementById("mobile-menu");
  var openBtn = document.querySelector("[data-menu-open]");
  var closeBtn = document.querySelector("[data-menu-close]");

  if (menu && openBtn && closeBtn) {
    var focusableSel = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function openMenu() {
      menu.classList.add("is-open");
      menu.removeAttribute("aria-hidden");
      menu.removeAttribute("inert");
      document.body.classList.add("menu-open");
      openBtn.setAttribute("aria-expanded", "true");
      openBtn.setAttribute("aria-label", t("Cerrar menú"));
      closeBtn.focus();
    }

    function closeMenu(returnFocus) {
      if (!menu.classList.contains("is-open")) return;
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      menu.setAttribute("inert", "");
      document.body.classList.remove("menu-open");
      openBtn.setAttribute("aria-expanded", "false");
      openBtn.setAttribute("aria-label", t("Abrir menú"));
      if (returnFocus) openBtn.focus();
    }

    openBtn.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", function () { closeMenu(true); });

    menu.querySelectorAll("a, [data-sheet-open]").forEach(function (el) {
      el.addEventListener("click", function () { closeMenu(false); });
    });

    document.addEventListener("keydown", function (ev) {
      if (!menu.classList.contains("is-open")) return;
      if (ev.key === "Escape") {
        ev.preventDefault();
        closeMenu(true);
        return;
      }
      if (ev.key === "Tab") {
        var focusables = Array.prototype.slice.call(menu.querySelectorAll(focusableSel));
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (ev.shiftKey && document.activeElement === first) {
          ev.preventDefault();
          last.focus();
        } else if (!ev.shiftKey && document.activeElement === last) {
          ev.preventDefault();
          first.focus();
        }
      }
    });

    var desktopMql = window.matchMedia("(min-width: 905px)");
    if (typeof desktopMql.addEventListener === "function") {
      desktopMql.addEventListener("change", function (ev) {
        if (ev.matches) closeMenu(false);
      });
    }
  }
})();
