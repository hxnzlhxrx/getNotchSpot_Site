/* Tema, idioma y nivel de movimiento antes del primer pintado (< 1.5 KB, CSP seguro). */
(() => {
  const r = document.documentElement;
  const SUPPORTED = ["es", "en", "fr", "pt-BR"];
  const normLang = (raw) => {
    const s = String(raw || "").trim().toLowerCase();
    if (!s) return "";
    if (s === "es" || s.startsWith("es-")) return "es";
    if (s === "en" || s.startsWith("en-")) return "en";
    if (s === "fr" || s.startsWith("fr-")) return "fr";
    if (s === "pt" || s.startsWith("pt-")) return "pt-BR";
    return "";
  };
  let lang = "es";
  try {
    const t = localStorage.getItem("ns-theme") || localStorage.getItem("notchspot-theme");
    if (t === "claro" || t === "oscuro") r.dataset.theme = t;
    localStorage.removeItem("ns-motion");
    const q = new URLSearchParams(location.search).get("lang");
    const stored = localStorage.getItem("ns-lang");
    const resolved = normLang(q) || normLang(stored);
    if (SUPPORTED.includes(resolved)) lang = resolved;
  } catch {}
  r.lang = lang;
  r.dataset.lang = lang;

  const red = matchMedia("(prefers-reduced-motion: reduce)");
  const isLowPerf = () => {
    const cores = navigator.hardwareConcurrency;
    const mem = navigator.deviceMemory;
    return (
      navigator.connection?.saveData === true ||
      (typeof mem === "number" && mem <= 2) ||
      (typeof cores === "number" && cores <= 2 && (typeof mem !== "number" || mem <= 4))
    );
  };
  const resolveMotion = () => (red.matches ? "quieto" : isLowPerf() ? "ligero" : "completo");
  const apply = () => {
    r.dataset.motion = resolveMotion();
    r.dispatchEvent(new CustomEvent("ns:motionchange", { detail: { motion: r.dataset.motion } }));
  };
  apply();
  red.addEventListener("change", apply);
  document.addEventListener("visibilitychange", () => r.toggleAttribute("data-hidden", document.hidden));
  window.nsMotion = { apply };
})();
