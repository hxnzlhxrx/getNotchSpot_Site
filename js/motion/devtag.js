/* =========================================================================
   NotchSpot · Vitrina táctil para el componente DevTag </gishikoDev_>
   Refactorizado de Dovela v2 para admitir múltiples instancias en página.
   Mouse y teclado abren el enlace al instante; en pantallas táctiles muestra
   el halo Expressive y las ondas antes de abrir el portafolio.
   ========================================================================= */

function bindDevtag(link, tactil, reducedMotion) {
  const DURACION_VITRINA = 2400;
  const PAUSA_VITRINA = 8000;
  const VENTANA_TOQUE = 800;
  const PAUSA_APERTURA = 800; /* margen bajo el límite de activación de WebKit (iOS) */

  let ocultarTimer = 0;
  let abrirTimer = 0;
  let ultimaVitrina = -Infinity;
  let ultimoToque = -Infinity;
  let pendiente = false;
  let dejarPasar = false;

  const isQuiet = () =>
    reducedMotion.matches || document.documentElement.dataset.motion === "quieto";

  const mostrar = (duracion = DURACION_VITRINA) => {
    window.clearTimeout(ocultarTimer);
    link.classList.remove("is-showcase");
    void link.offsetWidth;
    link.classList.add("is-showcase");
    ultimaVitrina = performance.now();
    ocultarTimer = window.setTimeout(() => link.classList.remove("is-showcase"), duracion);
  };

  const limpiar = () => {
    window.clearTimeout(ocultarTimer);
    window.clearTimeout(abrirTimer);
    pendiente = false;
    link.classList.remove("is-showcase");
  };

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        if (!tactil.matches || pendiente || !entries[0].isIntersecting) return;
        if (performance.now() - ultimaVitrina < PAUSA_VITRINA) return;
        mostrar();
      },
      { threshold: 0.6 }
    ).observe(link);
  }

  link.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" && event.pointerType !== "pen") return;
    ultimoToque = performance.now();
    if (!pendiente) mostrar();
  });

  link.addEventListener(
    "click",
    (event) => {
      if (dejarPasar) return;
      const deToque = performance.now() - ultimoToque < VENTANA_TOQUE;
      const conModificador =
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0;
      if (!deToque || conModificador) return;

      event.preventDefault();
      if (pendiente) return;
      pendiente = true;
      mostrar();

      abrirTimer = window.setTimeout(() => {
        pendiente = false;
        let salio = false;
        const marcarSalida = () => { salio = true; };
        window.addEventListener("blur", marcarSalida, { once: true });
        window.addEventListener("pagehide", marcarSalida, { once: true });
        document.addEventListener("visibilitychange", marcarSalida, { once: true });

        dejarPasar = true;
        link.click();
        dejarPasar = false;

        window.setTimeout(() => {
          window.removeEventListener("blur", marcarSalida);
          window.removeEventListener("pagehide", marcarSalida);
          document.removeEventListener("visibilitychange", marcarSalida);
          if (!salio && document.visibilityState === "visible" && document.hasFocus()) {
            window.location.assign(link.href);
          }
        }, 600);
      }, isQuiet() ? 250 : PAUSA_APERTURA);
    },
    true
  );

  window.addEventListener("pagehide", limpiar);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") limpiar();
  });
}

export function initDevtag() {
  if (!window.matchMedia) return;
  const links = document.querySelectorAll("[data-devtag-link]");
  if (!links.length) return;
  const tactil = window.matchMedia("(hover: none), (pointer: coarse)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  links.forEach((link) => bindDevtag(link, tactil, reducedMotion));
}
