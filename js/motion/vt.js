/* View Transitions entre páginas (omitidas en nivel "quieto"). */

export function initVT() {
  const skipIfQuieto = (event) => {
    if (document.documentElement.dataset.motion === "quieto") {
      event.viewTransition?.skipTransition();
    }
  };

  window.addEventListener("pageswap", skipIfQuieto);
  window.addEventListener("pagereveal", skipIfQuieto);
}
