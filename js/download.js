/* =========================================================================
   NotchSpot · Descarga inteligente, lectura de releases.json, QR y SHA-256
   Sin peticiones a otros dominios. Funciona con respaldo estático si no hay JS.
   ========================================================================= */
(function () {
  "use strict";

  var liveRegion = document.querySelector("[data-copy-live]");
  var statusBox = document.querySelector("[data-download-status]");
  var statusText = document.querySelector("[data-download-status-text]");
  var cardNormal = document.getElementById("dl-normal");
  var cardAndroid8 = document.getElementById("dl-android8");
  var heroCtas = document.querySelectorAll("[data-hero-cta]");
  var heroMeta = document.querySelector("[data-hero-meta]");
  var qrCard = document.querySelector("[data-qr-card]");
  var qrMount = document.querySelector("[data-qr-mount]");
  var extrasWrap = document.querySelector("[data-download-extras]");

  var latestRelease = null;
  var lastEnv = null;

  function t(esText) {
    return window.nsI18n && typeof window.nsI18n.t === "function" ? window.nsI18n.t(esText) : esText;
  }

  function announce(msg) {
    if (!liveRegion) return;
    liveRegion.textContent = "";
    window.setTimeout(function () {
      liveRegion.textContent = msg;
    }, 30);
  }

  /* ---------- 1. Leer releases.json del mismo origen ---------- */
  function hydrateFromReleases(data) {
    if (!data || !Array.isArray(data.releases) || !data.releases.length) return;
    var rel = data.releases.find(function (r) { return r.version === data.latest; }) || data.releases[0];
    latestRelease = rel;

    var normal = rel.builds.find(function (b) { return b.id === "normal"; });
    var android8 = rel.builds.find(function (b) { return b.id === "android8"; });

    document.querySelectorAll("[data-release-version]").forEach(function (el) {
      el.textContent = rel.version;
    });

    if (data.signingCertSha256) {
      document.querySelectorAll("[data-cert-sha256]").forEach(function (el) {
        el.textContent = data.signingCertSha256;
      });
    }

    if (normal) {
      document.querySelectorAll("[data-normal-size]").forEach(function (el) { el.textContent = normal.size; });
      document.querySelectorAll("[data-normal-sha256]").forEach(function (el) { el.textContent = normal.sha256; });
      document.querySelectorAll("[data-normal-link]").forEach(function (el) {
        el.setAttribute("href", normal.url);
        el.setAttribute("download", normal.file);
      });
      document.querySelectorAll('[data-copy-hash="normal"]').forEach(function (btn) {
        btn.setAttribute("data-hash-value", normal.sha256);
      });
    }

    if (android8) {
      document.querySelectorAll("[data-android8-size]").forEach(function (el) { el.textContent = android8.size; });
      document.querySelectorAll("[data-android8-sha256]").forEach(function (el) { el.textContent = android8.sha256; });
      document.querySelectorAll("[data-android8-link]").forEach(function (el) {
        el.setAttribute("href", android8.url);
        el.setAttribute("download", android8.file);
      });
      document.querySelectorAll('[data-copy-hash="android8"]').forEach(function (btn) {
        btn.setAttribute("data-hash-value", android8.sha256);
      });
    }
  }

  /* ---------- 2. Detección inteligente de versión de Android (DESIGN.md §5.7) ---------- */
  async function detectEnvironment() {
    var uad = navigator.userAgentData;
    if (uad && typeof uad.getHighEntropyValues === "function") {
      try {
        var info = await uad.getHighEntropyValues(["platform", "platformVersion"]);
        if (info.platform === "Android" && info.platformVersion) {
          var majorCH = parseInt(info.platformVersion, 10);
          if (!isNaN(majorCH) && majorCH > 0) {
            return { kind: "android", major: majorCH, reliable: true };
          }
        }
        if (info.platform && info.platform !== "Android" && !/Android/i.test(navigator.userAgent)) {
          var isDesktopCH = !uad.mobile && !window.matchMedia("(pointer: coarse)").matches;
          return { kind: isDesktopCH ? "desktop" : "other", major: null, reliable: true };
        }
      } catch (e) {
        /* Pasa al respaldo por agente de usuario */
      }
    }

    var ua = navigator.userAgent || "";
    var match = ua.match(/Android\s+(\d+)/i);
    if (match) {
      var majorUA = parseInt(match[1], 10);
      /* Chrome reporta "Android 10" congelado sin Client Hints: no marcar ninguna tarjeta */
      if (majorUA === 10) {
        return { kind: "android-unreliable", major: 10, reliable: false };
      }
      return { kind: "android", major: majorUA, reliable: true };
    }

    var isTouchMobile = /Mobi|Tablet/i.test(ua) || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
    return { kind: isTouchMobile ? "other" : "desktop", major: null, reliable: true };
  }

  function setCardPrimary(card, isPrimary) {
    if (!card) return;
    card.classList.toggle("is-recommended", isPrimary);
    var btn = card.querySelector("[data-dl-btn]");
    if (btn) {
      btn.classList.toggle("btn--primary", isPrimary);
      btn.classList.toggle("btn--outline", !isPrimary);
    }
  }

  function setStatus(type, htmlSafeText, boldPrefix) {
    if (!statusBox || !statusText) return;
    statusBox.classList.remove("callout--info", "callout--success", "callout--warning");
    statusBox.classList.add("callout--" + type);
    statusText.textContent = "";
    if (boldPrefix) {
      var strong = document.createElement("strong");
      strong.textContent = boldPrefix;
      statusText.appendChild(strong);
      statusText.appendChild(document.createTextNode(htmlSafeText));
    } else {
      statusText.textContent = htmlSafeText;
    }
  }

  function renderDesktopQR() {
    if (!qrCard || !qrMount || !window.NotchSpotQR) return;
    var url = window.location.origin && window.location.origin !== "null"
      ? window.location.origin + window.location.pathname + "#descargar"
      : window.location.href;
    var svg = window.NotchSpotQR.toSvgElement(url, t("Código QR para abrir la descarga de NotchSpot en tu teléfono Android"));
    if (!svg) return;
    qrMount.textContent = "";
    qrMount.appendChild(svg);
    qrCard.classList.add("is-visible");
    if (extrasWrap) extrasWrap.classList.add("has-qr");
  }

  function applyEnvironment(env) {
    lastEnv = env;
    if (!cardNormal || !cardAndroid8) return;

    if (env.kind === "android" && env.major >= 11) {
      setCardPrimary(cardNormal, true);
      setCardPrimary(cardAndroid8, false);
      setStatus("success", t("Detectamos Android " + env.major + ": ya marcamos la edición recomendada para tu teléfono."));
      heroCtas.forEach(function (el) { el.setAttribute("href", "#dl-normal"); });
      return;
    }

    if (env.kind === "android" && env.major >= 8 && env.major <= 10) {
      setCardPrimary(cardNormal, false);
      setCardPrimary(cardAndroid8, true);
      setStatus("success", t("Detectamos Android " + env.major + ": te conviene la Edición Android 8, ya marcada abajo."));
      heroCtas.forEach(function (el) { el.setAttribute("href", "#dl-android8"); });
      if (heroMeta && latestRelease) {
        var b8 = latestRelease.builds.find(function (b) { return b.id === "android8"; });
        if (b8) {
          heroMeta.textContent = t("Edición Android 8") + " · " + b8.size;
        }
      }
      return;
    }

    if (env.kind === "android" && env.major < 8) {
      setCardPrimary(cardNormal, false);
      setCardPrimary(cardAndroid8, false);
      setStatus("warning", t("Tu teléfono usa una versión anterior a Android 8 y NotchSpot necesita Android 8 o superior."));
      return;
    }

    if (env.kind === "desktop") {
      setCardPrimary(cardNormal, false);
      setCardPrimary(cardAndroid8, false);
      setStatus("info", t("Estás en un ordenador: escanea el código QR con tu teléfono Android para abrir esta descarga al instante."));
      renderDesktopQR();
      return;
    }

    /* Android 10 sin Client Hints u otro dispositivo: ninguna tarjeta marcada */
    setCardPrimary(cardNormal, false);
    setCardPrimary(cardAndroid8, false);
  }

  /* ---------- 3. Botones de copiar SHA-256 con aria-live ---------- */
  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.className = "sr-only";
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) resolve();
        else reject(new Error("execCommand failed"));
      } catch (err) {
        reject(err);
      }
    });
  }

  document.querySelectorAll("[data-copy-hash]").forEach(function (btn) {
    var resetTimer = null;
    btn.addEventListener("click", function () {
      var hash = btn.getAttribute("data-hash-value") || "";
      if (!hash) {
        var card = btn.closest(".checksum");
        var code = card ? card.querySelector(".checksum__hash") : null;
        if (code) hash = code.textContent.trim();
      }
      if (!hash) return;

      copyText(hash).then(
        function () {
          btn.classList.add("is-copied");
          var labelEl = btn.querySelector("[data-copy-label]") || btn;
          labelEl.textContent = t("Copiada");
          announce(t("Copiado"));
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(function () {
            btn.classList.remove("is-copied");
            labelEl.textContent = t("Copiar");
          }, 1600);
        },
        function () {
          announce(t("No se pudo copiar. Mantén pulsado el texto para seleccionarlo."));
        }
      );
    });
  });

  document.documentElement.addEventListener("ns:langchange", function () {
    if (lastEnv) applyEnvironment(lastEnv);
  });

  /* ---------- Arranque ---------- */
  var releasesUrl = document.documentElement.getAttribute("data-releases-url") || "./releases.json";
  fetch(releasesUrl, { credentials: "same-origin" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) { if (data) hydrateFromReleases(data); })
    .catch(function () { /* Se mantienen los valores estáticos del HTML */ })
    .finally(function () {
      detectEnvironment().then(applyEnvironment);
    });
})();
