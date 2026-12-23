/* =========================================================================
   NotchSpot · Guion de la animación de la isla en el héroe (~14 s)
   Incluye toque sobre la isla para avanzar estado, selector táctil,
   botón de pausa, IntersectionObserver, visibilitychange y data-motion.
   ========================================================================= */
(function () {
  "use strict";

  var root = document.documentElement;
  var island = document.getElementById("hero-island");
  var stage = document.getElementById("hero-phone");
  var toggleBtn = document.querySelector("[data-island-toggle]");
  var stateText = document.querySelector("[data-island-state-text]");
  var jumpButtons = Array.prototype.slice.call(document.querySelectorAll("[data-island-jump]"));

  if (!island) return;

  var STEPS = [
    { state: "seed",   phase: "exit",  wait: 300,  label: "Solo la cámara" },
    { state: "circle", phase: "enter", wait: 340,  label: "Nace desde la cámara" },
    { state: "idle",   phase: "enter", wait: 1160, label: "Píldora en reposo" },
    { state: "music",  phase: "enter", wait: 2700, label: "Música sonando" },
    { state: "card",   phase: "enter", wait: 3000, label: "Mensaje de Ana" },
    { state: "music",  phase: "exit",  wait: 1500, label: "Vuelve a tu música" },
    { state: "timer",  phase: "enter", wait: 2500, label: "Temporizador activo · 4:28" },
    { state: "idle",   phase: "exit",  wait: 1000, label: "Píldora en reposo" },
    { state: "circle", phase: "exit",  wait: 340,  label: "Vuelve hacia la cámara" },
    { state: "seed",   phase: "exit",  wait: 1160, label: "Solo la cámara" }
  ];

  var JUMP_INDEX = { music: 3, card: 4, timer: 6 };
  var NEXT_KEY_INDEX = [3, 4, 6, 2]; /* music → card → timer → idle */

  var isQuieto = function () {
    return root.dataset.motion === "quieto" || window.matchMedia("(prefers-reduced-motion: reduce)").matches && root.dataset.motion !== "completo" && root.dataset.motion !== "ligero";
  };

  var userPaused = isQuieto();
  var manualPlayOverride = false;
  var inViewport = true;
  var stepIndex = 3;
  var timerId = null;

  function syncJumpButtons(activeState) {
    jumpButtons.forEach(function (btn) {
      var target = btn.getAttribute("data-island-jump");
      btn.setAttribute("aria-pressed", target === activeState ? "true" : "false");
    });
  }

  function t(esText) {
    return window.nsI18n && typeof window.nsI18n.t === "function" ? window.nsI18n.t(esText) : esText;
  }

  function applyStep(idx) {
    var step = STEPS[idx];
    island.setAttribute("data-state", step.state);
    island.setAttribute("data-phase", step.phase);
    if (stateText) {
      stateText.textContent = t(step.label);
    }
    syncJumpButtons(step.state);
  }

  function shouldRun() {
    if (userPaused) return false;
    if (isQuieto() && !manualPlayOverride) return false;
    return inViewport && !document.hidden;
  }

  function updateControls() {
    var running = shouldRun();
    var pausedDisplay = userPaused || (isQuieto() && !manualPlayOverride);
    island.setAttribute("data-paused", running ? "false" : "true");

    if (toggleBtn) {
      var label = t(pausedDisplay ? "Reproducir la animación" : "Pausar la animación");
      toggleBtn.setAttribute("aria-label", label);
      toggleBtn.setAttribute("title", label);
      toggleBtn.setAttribute("aria-pressed", pausedDisplay ? "true" : "false");
      var playIcon = toggleBtn.querySelector("[data-icon-play]");
      var pauseIcon = toggleBtn.querySelector("[data-icon-pause]");
      if (playIcon) playIcon.classList.toggle("hidden", !pausedDisplay);
      if (pauseIcon) pauseIcon.classList.toggle("hidden", pausedDisplay);
    }
  }

  function clearTimer() {
    if (timerId !== null) {
      window.clearTimeout(timerId);
      timerId = null;
    }
  }

  function scheduleNext() {
    clearTimer();
    if (!shouldRun()) return;
    timerId = window.setTimeout(function () {
      stepIndex = (stepIndex + 1) % STEPS.length;
      applyStep(stepIndex);
      scheduleNext();
    }, STEPS[stepIndex].wait);
  }

  function syncPlayback() {
    updateControls();
    if (shouldRun()) scheduleNext();
    else clearTimer();
  }

  /* Estado inicial */
  if (isQuieto()) {
    stepIndex = 3;
    applyStep(stepIndex);
    updateControls();
  } else {
    stepIndex = 0;
    applyStep(stepIndex);
    syncPlayback();
  }

  /* Tocar la isla del héroe salta al siguiente estado del guion */
  if (stage) {
    stage.classList.add("island-hit");
    stage.addEventListener("click", function () {
      var curPos = NEXT_KEY_INDEX.indexOf(stepIndex);
      stepIndex = NEXT_KEY_INDEX[(curPos + 1) % NEXT_KEY_INDEX.length];
      applyStep(stepIndex);
      if (shouldRun()) scheduleNext();
    });
  }

  jumpButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-island-jump");
      if (!(target in JUMP_INDEX)) return;
      stepIndex = JUMP_INDEX[target];
      applyStep(stepIndex);
      if (shouldRun()) scheduleNext();
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var currentlyPaused = userPaused || (isQuieto() && !manualPlayOverride);
      if (currentlyPaused) {
        userPaused = false;
        if (isQuieto()) manualPlayOverride = true;
        if (island.getAttribute("data-state") === "seed") {
          stepIndex = 1;
          applyStep(stepIndex);
        }
      } else {
        userPaused = true;
        manualPlayOverride = false;
      }
      syncPlayback();
    });
  }

  if ("IntersectionObserver" in window && stage) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          inViewport = entry.isIntersecting;
          syncPlayback();
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(stage);
  }

  document.addEventListener("visibilitychange", syncPlayback);

  root.addEventListener("ns:langchange", function () {
    applyStep(stepIndex);
    updateControls();
  });

  /* Sincronización inmediata con cambios de nivel de movimiento */
  root.addEventListener("ns:motionchange", function () {
    if (root.dataset.motion === "quieto") {
      userPaused = true;
      manualPlayOverride = false;
      stepIndex = 3;
      applyStep(stepIndex);
    } else {
      userPaused = false;
      manualPlayOverride = false;
    }
    syncPlayback();
  });
})();
