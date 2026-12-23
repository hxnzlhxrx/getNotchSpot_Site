/* Pestañas deslizables «Mírala en acción» (ARIA, swipe fluido, indicador isla). */

export function initTabs(tour) {
  const tabsWrap = tour.querySelector(".tour__tabs-wrap");
  const tabsEl = tour.querySelector(".tour__tabs");
  const ind = tour.querySelector(".tour__ind");
  const track = tour.querySelector("[data-track]");
  const tabs = Array.from(tour.querySelectorAll(".tour__tab"));
  const panels = Array.from(tour.querySelectorAll(".tour__panel"));

  if (!tabsEl || !track || !tabs.length || !panels.length) return;

  tour.classList.add("is-enhanced");
  tabsEl.setAttribute("role", "tablist");

  tabs.forEach((tab, i) => {
    const panel = panels[i];
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panel.id);
    tab.setAttribute("aria-selected", i === 0 ? "true" : "false");
    tab.setAttribute("tabindex", i === 0 ? "0" : "-1");
    if (i === 0) tab.setAttribute("data-pill-over", "true");
    else tab.removeAttribute("data-pill-over");

    panel.setAttribute("role", "tabpanel");
    panel.dataset.active = i === 0 ? "true" : "false";
    panel.setAttribute("tabindex", i === 0 ? "0" : "-1");
  });

  let current = 0;
  let pillIdx = 0;
  let targetLock = null;
  let boxes = [];
  let totalW = 0;

  const setPillOver = (idx) => {
    const next = Math.max(0, Math.min(tabs.length - 1, idx));
    if (next === pillIdx) return;
    tabs[pillIdx]?.removeAttribute("data-pill-over");
    tabs[next]?.setAttribute("data-pill-over", "true");
    pillIdx = next;
  };

  const measureTabs = () => {
    totalW = tabsEl.scrollWidth || tabsEl.offsetWidth;
    boxes = tabs.map((t) => ({ l: t.offsetLeft, w: t.offsetWidth }));
    paintIndicator(getScrollProgress());
  };

  const getScrollProgress = () => {
    const w = track.clientWidth;
    if (!w) return current;
    return Math.max(0, Math.min(tabs.length - 1, track.scrollLeft / w));
  };

  /* Pinta la píldora negra interpolando el avance del scroll con estiramiento elástico */
  const paintIndicator = (progress) => {
    if (!ind || !boxes.length || !totalW) return;
    const maxIdx = boxes.length - 1;
    const p = Math.max(0, Math.min(maxIdx, progress));
    const i0 = Math.floor(p);
    const i1 = Math.min(maxIdx, Math.ceil(p));
    const t = p - i0;

    const a = boxes[i0];
    const b = boxes[i1];
    /* Al pasar entre dos pestañas la isla se estira (borde delantero avanza antes) */
    const easeOut = 1 - (1 - t) * (1 - t);
    const easeIn = t * t;
    const left = a.l + (b.l - a.l) * easeIn;
    const rightA = a.l + a.w;
    const rightB = b.l + b.w;
    const right = rightA + (rightB - rightA) * easeOut;

    ind.style.setProperty("--ind-l", `${Math.max(0, left)}px`);
    ind.style.setProperty("--ind-r", `${Math.max(0, totalW - right)}px`);
  };

  const setActive = (idx, focusTab) => {
    const next = Math.max(0, Math.min(tabs.length - 1, idx));
    current = next;

    tabs.forEach((tab, i) => {
      const on = i === next;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.setAttribute("tabindex", on ? "0" : "-1");
      if (on && focusTab) tab.focus({ preventScroll: true });
    });

    panels.forEach((panel, i) => {
      const on = i === next;
      panel.dataset.active = on ? "true" : "false";
      panel.setAttribute("tabindex", on ? "0" : "-1");
    });

    if (tabsWrap && boxes[next]) {
      const targetCenter = boxes[next].l + boxes[next].w / 2 - tabsWrap.clientWidth / 2;
      const behavior = document.documentElement.dataset.motion === "quieto" ? "instant" : "smooth";
      tabsWrap.scrollTo({ left: Math.max(0, targetCenter), behavior });
    }
  };

  const goTo = (idx, focusTab) => {
    const next = Math.max(0, Math.min(tabs.length - 1, idx));
    const behavior = document.documentElement.dataset.motion === "quieto" ? "instant" : "smooth";
    const targetLeft = next * track.clientWidth;
    const alreadyThere = Math.abs(track.scrollLeft - targetLeft) < 1;

    setActive(next, focusTab);

    if (behavior === "instant" || alreadyThere) {
      targetLock = null;
      paintIndicator(next);
      setPillOver(next);
      if (!alreadyThere) track.scrollTo({ left: targetLeft, behavior: "instant" });
      return;
    }

    /* En desplazamiento suave la píldora sigue al scroll real sin saltar antes al destino */
    targetLock = next;
    track.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  const unlockManual = () => { targetLock = null; };
  track.addEventListener("pointerdown", unlockManual, { passive: true });
  track.addEventListener("touchstart", unlockManual, { passive: true });
  track.addEventListener("wheel", unlockManual, { passive: true });

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      goTo(i, false);
    });
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo((i + 1) % tabs.length, true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo((i - 1 + tabs.length) % tabs.length, true);
      } else if (e.key === "Home") {
        e.preventDefault();
        goTo(0, true);
      } else if (e.key === "End") {
        e.preventDefault();
        goTo(tabs.length - 1, true);
      }
    });
  });

  /* Sincronización fluida en tiempo real al hacer swipe o clic */
  const finalizeScroll = () => {
    const p = getScrollProgress();
    paintIndicator(p);
    const nearest = Math.round(p);
    targetLock = null;
    setPillOver(nearest);
    if (nearest !== current) setActive(nearest, false);
  };

  let raf = 0;
  let settleTimer = 0;
  track.addEventListener(
    "scroll",
    () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          const p = getScrollProgress();
          paintIndicator(p);
          const nearest = Math.round(p);
          setPillOver(nearest);
          if (targetLock !== null) {
            if (Math.abs(p - targetLock) < 0.02) targetLock = null;
            return;
          }
          if (nearest !== current) setActive(nearest, false);
        });
      }
      clearTimeout(settleTimer);
      settleTimer = setTimeout(finalizeScroll, 220);
    },
    { passive: true }
  );

  if ("onscrollend" in track) {
    track.addEventListener(
      "scrollend",
      () => {
        clearTimeout(settleTimer);
        finalizeScroll();
      },
      { passive: true }
    );
  }

  measureTabs();

  if ("ResizeObserver" in window) {
    let lastTrackW = track.clientWidth;
    const ro = new ResizeObserver(() => {
      const nextW = track.clientWidth;
      measureTabs();
      if (nextW && nextW !== lastTrackW) {
        lastTrackW = nextW;
        track.scrollTo({ left: current * nextW, behavior: "instant" });
        paintIndicator(current);
        setPillOver(current);
      }
    });
    ro.observe(tabsEl);
    ro.observe(track);
  }
}
