/* Hoja inferior «Contacto»: apertura/cierre suave, arrastre, Atrás y copia. */

function isUnfilled(val) {
  const s = (val || "").trim();
  return !s || /^\{\{[^}]+\}\}$/.test(s);
}

async function copyClipboard(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text);
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.className = "sr-only";
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(ta);
  if (!ok) throw new Error("copy failed");
}

export function initSheet() {
  const dialog = document.getElementById("contacto-sheet") || document.getElementById("mis-datos");
  if (!dialog) return null;

  const title = dialog.querySelector("#sheet-title");
  const grip = dialog.querySelector("[data-sheet-grip]");
  const closeBtn = dialog.querySelector("[data-sheet-close]");
  const live = dialog.querySelector("[data-sheet-live]");
  const triggers = Array.from(document.querySelectorAll("[data-sheet-open]"));

  let lastTrigger = null;
  let closingFromPop = false;
  let isClosing = false;
  let closeTimer = 0;

  /* Ocultar líneas o tarjetas cuyo marcador opcional esté vacío o sin rellenar */
  dialog.querySelectorAll("[data-optional-slot]").forEach((el) => {
    const val = el.getAttribute("data-optional-slot") || el.textContent;
    if (isUnfilled(val)) {
      el.classList.add("hidden");
    } else {
      el.classList.remove("hidden");
    }
  });

  /* Contacto: mostrar «Abrir» si es enlace válido o correo electrónico */
  const contactOpen = dialog.querySelector("[data-contact-open]");
  const contactValEl = dialog.querySelector("[data-contact-value]");
  if (contactOpen && contactValEl) {
    const raw = contactValEl.textContent.trim();
    if (/^(https?:\/\/|mailto:)/i.test(raw)) {
      contactOpen.setAttribute("href", raw);
      contactOpen.classList.remove("hidden");
    } else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) {
      contactOpen.setAttribute("href", `mailto:${raw}`);
      contactOpen.classList.remove("hidden");
    } else {
      contactOpen.classList.add("hidden");
    }
  }

  const announce = (msg) => {
    if (!live) return;
    live.textContent = "";
    setTimeout(() => {
      live.textContent = msg;
    }, 30);
  };

  const finishClose = () => {
    clearTimeout(closeTimer);
    isClosing = false;
    dialog.classList.remove("is-closing", "is-dragging");
    dialog.style.setProperty("--drag", "0px");
    if (dialog.open) dialog.close();
  };

  const open = (trigger) => {
    if (dialog.open && !isClosing) return;
    clearTimeout(closeTimer);
    isClosing = false;
    lastTrigger = trigger || document.activeElement;
    dialog.classList.remove("is-closing", "is-dragging");
    dialog.style.setProperty("--drag", "0px");
    if (!dialog.open) dialog.showModal();
    if (title) title.focus({ preventScroll: true });
    try {
      if (history.state?.sheet !== dialog.id) {
        history.pushState({ sheet: dialog.id }, "");
      }
    } catch {}
  };

  const close = () => {
    if (!dialog.open || isClosing) return;
    if (document.documentElement.dataset.motion === "quieto") {
      finishClose();
      return;
    }
    isClosing = true;
    dialog.classList.remove("is-dragging");
    dialog.classList.add("is-closing");
    const onEnd = (e) => {
      if (e.target !== dialog || e.propertyName !== "translate") return;
      dialog.removeEventListener("transitionend", onEnd);
      finishClose();
    };
    dialog.addEventListener("transitionend", onEnd);
    closeTimer = setTimeout(() => {
      dialog.removeEventListener("transitionend", onEnd);
      finishClose();
    }, 280);
  };

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => open(btn));
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", close);
  }

  /* Interceptar Esc (cancel) para ejecutar salida limpia sin salto de layout */
  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    close();
  });

  /* Cierre al tocar el fondo */
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) close();
  });

  /* Enlaces internos de descarga cierran la hoja antes de saltar */
  dialog.querySelectorAll("[data-sheet-close-link]").forEach((link) => {
    link.addEventListener("click", () => finishClose());
  });

  /* Gesto o botón Atrás de Android */
  window.addEventListener("popstate", () => {
    if (dialog.open) {
      closingFromPop = true;
      close();
    }
  });

  dialog.addEventListener("close", () => {
    clearTimeout(closeTimer);
    isClosing = false;
    dialog.style.setProperty("--drag", "0px");
    dialog.classList.remove("is-dragging", "is-closing");
    if (!closingFromPop && history.state?.sheet === dialog.id) {
      try {
        history.replaceState(null, "");
      } catch {}
    }
    closingFromPop = false;
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus({ preventScroll: true });
    }
  });

  /* Arrastre sobre .sheet__grip con setPointerCapture y rAF */
  if (grip) {
    let pointerId = null;
    let startY = 0;
    let lastY = 0;
    let lastT = 0;
    let velocity = 0;
    let currentDrag = 0;
    let raf = 0;

    const writeDrag = () => {
      raf = 0;
      dialog.style.setProperty("--drag", `${currentDrag}px`);
    };

    grip.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      pointerId = e.pointerId;
      startY = e.clientY;
      lastY = e.clientY;
      lastT = performance.now();
      velocity = 0;
      currentDrag = 0;
      dialog.classList.add("is-dragging");
      grip.setPointerCapture(pointerId);
    });

    grip.addEventListener("pointermove", (e) => {
      if (e.pointerId !== pointerId) return;
      const now = performance.now();
      const dt = Math.max(1, now - lastT);
      velocity = (e.clientY - lastY) / dt;
      lastY = e.clientY;
      lastT = now;

      const dy = e.clientY - startY;
      currentDrag = dy < 0 ? Math.max(-24, dy / 4) : dy;
      if (!raf) raf = requestAnimationFrame(writeDrag);
    });

    const endDrag = (e) => {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      dialog.classList.remove("is-dragging");
      const h = dialog.getBoundingClientRect().height || 400;
      if (velocity > 0.5 || currentDrag > h * 0.3) {
        close();
      } else {
        currentDrag = 0;
        dialog.style.setProperty("--drag", "0px");
      }
    };

    grip.addEventListener("pointerup", endDrag);
    grip.addEventListener("pointercancel", endDrag);
  }

  const t = (esText) => (window.nsI18n?.t ? window.nsI18n.t(esText) : esText);

  /* Botones Copiar dentro de la hoja (icono copiar ↔ ✓ + aria-live) */
  dialog.querySelectorAll("[data-sheet-copy]").forEach((btn) => {
    let resetTimer = 0;
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-sheet-copy") || "";
      if (!value) return;
      copyClipboard(value).then(
        () => {
          btn.classList.add("is-copied");
          const lbl = btn.querySelector("[data-copy-label]");
          if (lbl) lbl.textContent = t("Copiado");
          announce(t("Copiado"));
          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            btn.classList.remove("is-copied");
            if (lbl) lbl.textContent = t("Copiar");
          }, 1600);
        },
        () => announce(t("No se pudo copiar."))
      );
    });
  });

  return { open, close };
}
