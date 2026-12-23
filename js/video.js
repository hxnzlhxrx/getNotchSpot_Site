/* =========================================================================
   NotchSpot · Controlador del Hero Showcase en vídeo
   - Audio apagado por defecto (muted = true) con botón accesible para activar/silenciar
   - Selecciona el vídeo optimizado (HEVC hvc1) correspondiente a ES / EN / FR / PT
   - Conserva el instante de reproducción al cambiar de idioma
   - Pausa automáticamente fuera de pantalla o en pestaña oculta
   ========================================================================= */
(function () {
  "use strict";

  var video = document.querySelector("[data-hero-video]");
  if (!video) return;

  var audioBtn = document.querySelector("[data-video-audio]");
  var playBtn = document.querySelector("[data-video-play]");
  var audioOnIcon = audioBtn ? audioBtn.querySelector("[data-audio-on]") : null;
  var audioOffIcon = audioBtn ? audioBtn.querySelector("[data-audio-off]") : null;
  var audioLabel = audioBtn ? audioBtn.querySelector("[data-audio-label]") : null;
  var playIcon = playBtn ? playBtn.querySelector("[data-video-icon-play]") : null;
  var pauseIcon = playBtn ? playBtn.querySelector("[data-video-icon-pause]") : null;

  var root = document.documentElement;
  var userPaused = false;
  var inViewport = true;
  var currentSrc = "";

  function t(esText) {
    return window.nsI18n && typeof window.nsI18n.t === "function"
      ? window.nsI18n.t(esText)
      : esText;
  }

  function isQuiet() {
    return (
      root.dataset.motion === "quieto" ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches && root.dataset.motion !== "completo" && root.dataset.motion !== "ligero")
    );
  }

  function resolveVideoSrc(lang) {
    var key = String(lang || "es").toLowerCase();
    var srcEs = video.getAttribute("data-src-es") || "assets/videos/NotchSpot-showcase-web-1920x1200-h265-ES.mp4";
    var srcEn = video.getAttribute("data-src-en") || "assets/videos/NotchSpot-showcase-web-1920x1200-h265-EN.mp4";
    var srcFr = video.getAttribute("data-src-fr") || "assets/videos/NotchSpot-showcase-web-1920x1200-h265-FR.mp4";
    var srcPt = video.getAttribute("data-src-pt") || "assets/videos/NotchSpot-showcase-web-1920x1200-h265-PT.mp4";
    if (key === "es" || key.indexOf("es-") === 0) return srcEs;
    if (key === "fr" || key.indexOf("fr-") === 0) return srcFr;
    if (key === "pt" || key.indexOf("pt-") === 0) return srcPt;
    return srcEn;
  }

  function syncAudioUI() {
    if (!audioBtn) return;
    var soundOn = !video.muted;
    var label = soundOn ? t("Silenciar audio") : t("Activar audio");
    audioBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
    audioBtn.setAttribute("aria-label", label);
    audioBtn.setAttribute("title", label);
    if (audioOnIcon) audioOnIcon.classList.toggle("hidden", !soundOn);
    if (audioOffIcon) audioOffIcon.classList.toggle("hidden", soundOn);
    if (audioLabel) audioLabel.textContent = soundOn ? t("Audio activado") : t("Activar audio");
  }

  function syncPlayUI() {
    if (!playBtn) return;
    var paused = video.paused;
    var label = paused ? t("Reproducir vídeo") : t("Pausar vídeo");
    playBtn.setAttribute("aria-pressed", paused ? "true" : "false");
    playBtn.setAttribute("aria-label", label);
    playBtn.setAttribute("title", label);
    if (playIcon) playIcon.classList.toggle("hidden", !paused);
    if (pauseIcon) pauseIcon.classList.toggle("hidden", paused);
  }

  function safePlay() {
    var p = video.play();
    if (p && typeof p.catch === "function") {
      p.catch(function () {
        /* Si el navegador bloquea autoplay con audio, asegura muted y reintenta */
        if (!video.muted) {
          video.muted = true;
          syncAudioUI();
          var retry = video.play();
          if (retry && typeof retry.catch === "function") retry.catch(function () {});
        }
      });
    }
  }

  function syncPlayback() {
    if (userPaused || !inViewport || document.hidden) {
      if (!video.paused) video.pause();
      syncPlayUI();
      return;
    }
    if (isQuiet()) {
      syncPlayUI();
      return;
    }
    safePlay();
  }

  function applyVideoForLang(lang, preserveTime) {
    var nextSrc = resolveVideoSrc(lang || root.dataset.lang || "es");
    if (nextSrc === currentSrc) {
      syncAudioUI();
      syncPlayUI();
      return;
    }

    var savedTime = preserveTime && Number.isFinite(video.currentTime) ? video.currentTime : 0;
    var wasPlaying = !video.paused && !userPaused;
    var wasMuted = video.muted;

    currentSrc = nextSrc;
    video.setAttribute("src", nextSrc);
    video.muted = wasMuted;
    video.load();

    var restore = function () {
      if (savedTime > 0 && Number.isFinite(video.duration) && savedTime < video.duration) {
        try { video.currentTime = savedTime; } catch (e) {}
      }
      if ((wasPlaying || (!preserveTime && !isQuiet())) && inViewport && !document.hidden && !userPaused) {
        safePlay();
      }
      syncAudioUI();
      syncPlayUI();
    };

    if (video.readyState >= 1) restore();
    else video.addEventListener("loadedmetadata", restore, { once: true });
  }

  /* Estado inicial: audio apagado por defecto */
  video.muted = true;
  video.defaultMuted = true;
  if (isQuiet()) userPaused = true;

  applyVideoForLang(root.dataset.lang || "es", false);
  syncAudioUI();
  syncPlayUI();

  if (audioBtn) {
    audioBtn.addEventListener("click", function () {
      video.muted = !video.muted;
      if (!video.muted && video.paused) {
        userPaused = false;
        safePlay();
      }
      syncAudioUI();
    });
  }

  if (playBtn) {
    playBtn.addEventListener("click", function () {
      if (video.paused) {
        userPaused = false;
        safePlay();
      } else {
        userPaused = true;
        video.pause();
      }
      syncPlayUI();
    });
  }

  video.addEventListener("play", syncPlayUI);
  video.addEventListener("pause", syncPlayUI);
  video.addEventListener("volumechange", syncAudioUI);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      function (entries) {
        inViewport = entries.some(function (e) { return e.isIntersecting; });
        syncPlayback();
      },
      { threshold: 0.12 }
    ).observe(video);
  }

  document.addEventListener("visibilitychange", syncPlayback);

  root.addEventListener("ns:langchange", function (ev) {
    var nextLang = (ev && ev.detail && ev.detail.lang) || root.dataset.lang || "es";
    applyVideoForLang(nextLang, true);
  });

  root.addEventListener("ns:motionchange", function () {
    if (isQuiet()) {
      userPaused = true;
      video.pause();
    } else {
      userPaused = false;
    }
    syncPlayback();
  });
})();
