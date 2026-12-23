/* Cargador diferido de módulos de movimiento tras load / idle. */

const runIdle = (fn) => {
  if ("requestIdleCallback" in window) {
    requestIdleCallback(fn, { timeout: 1200 });
  } else {
    setTimeout(fn, 180);
  }
};

let sheetLoaded = false;
const loadSheet = async () => {
  if (sheetLoaded) return null;
  sheetLoaded = true;
  const mod = await import("./sheet.js");
  return mod.initSheet();
};

const boot = () => {
  /* 1. Pestañas deslizables: solo cuando se acercan a la pantalla (200 px) */
  const tour = document.querySelector("[data-tour]");
  if (tour && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          import("./tabs.js").then((m) => m.initTabs(tour));
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(tour);
  } else if (tour) {
    import("./tabs.js").then((m) => m.initTabs(tour));
  }

  /* 2. Hoja «Mis datos»: al primer toque o en idle */
  const triggers = document.querySelectorAll("[data-sheet-open]");
  if (triggers.length) {
    triggers.forEach((btn) => {
      btn.addEventListener(
        "click",
        async () => {
          if (!sheetLoaded) {
            const api = await loadSheet();
            api?.open(btn);
          }
        },
        { once: true }
      );
    });
    runIdle(loadSheet);
  }

  /* 3. Secciones, costuras, navegación activa, volver arriba y DevTag */
  runIdle(() => {
    import("./sections.js").then((m) => m.initSections());
    import("./vt.js").then((m) => m.initVT());
    if (document.querySelector("[data-devtag-link]")) {
      import("./devtag.js").then((m) => m.initDevtag());
    }
  });

  /* 4. Microinteracciones de ratón (3D tilt y foco): solo si hay ratón */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const tiles = document.querySelectorAll(".tile");
    if (tiles.length) {
      runIdle(() => import("./hover.js").then((m) => m.initHover(tiles)));
    }
  }
};

if (document.readyState === "complete") {
  boot();
} else {
  window.addEventListener("load", boot, { once: true });
}
