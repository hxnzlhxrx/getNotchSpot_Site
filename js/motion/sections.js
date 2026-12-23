/* =========================================================================
   NotchSpot · Secciones, navegación activa, anclas, volver arriba y control
   del pie (PROMPT_ANIMACIONES §0 y §6).
   ========================================================================= */

export function initSections() {
  const root = document.documentElement;

  /* 1. Respaldo de entrada de secciones sin animation-timeline */
  const hasViewTimeline = typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()");
  const reveals = Array.from(
    document.querySelectorAll(".reveal, .fit-card, .dl-card, .step-item, .changelog-item, .prose-section")
  );
  if (!hasViewTimeline && reveals.length && "IntersectionObserver" in window) {
    root.classList.add("js-io");
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => revealIO.observe(el));
  }

  /* 3. Navegación activa con mini isla en escritorio y móvil */
  const nav = document.querySelector(".nav-desktop");
  const navLinks = nav ? Array.from(nav.querySelectorAll("a")) : [];
  const mobilePill = document.querySelector("[data-mobile-section]");
  const mobilePillText = document.querySelector("[data-mobile-section-text]");

  const moveNavIndicator = (targetLink) => {
    if (!nav || !targetLink) {
      nav?.classList.remove("has-ind");
      navLinks.forEach((a) => a.classList.remove("is-section-active"));
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const linkRect = targetLink.getBoundingClientRect();
    if (!navRect.width || !linkRect.width) return;
    const left = Math.max(0, linkRect.left - navRect.left);
    const right = Math.max(0, navRect.right - linkRect.right);
    nav.style.setProperty("--nav-l", `${left}px`);
    nav.style.setProperty("--nav-r", `${right}px`);
    nav.classList.add("has-ind");
    navLinks.forEach((a) => a.classList.toggle("is-section-active", a === targetLink));
  };

  /* En páginas interiores marcar el enlace aria-current="page" */
  const currentPageLink = navLinks.find((a) => a.getAttribute("aria-current") === "page");
  if (currentPageLink) {
    moveNavIndicator(currentPageLink);
    if ("ResizeObserver" in window && nav) {
      new ResizeObserver(() => moveNavIndicator(currentPageLink)).observe(nav);
    }
  }

  /* En inicio observar secciones */
  const observedSections = Array.from(document.querySelectorAll("section[data-nav-label]"));
  if (observedSections.length && "IntersectionObserver" in window) {
    let activeSection = null;
    const updateActive = (sec) => {
      activeSection = sec;
      const hash = `#${sec.id}`;
      const matchLink = navLinks.find((a) => a.getAttribute("href") === hash);
      moveNavIndicator(matchLink || null);
      if (mobilePill && mobilePillText) {
        const label = sec.getAttribute("data-nav-label") || "";
        if (label && sec.id !== "hero") {
          mobilePillText.textContent = label;
          mobilePill.classList.add("is-visible");
        } else {
          mobilePill.classList.remove("is-visible");
        }
      }
    };

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) updateActive(entry.target);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    observedSections.forEach((s) => spy.observe(s));

    if ("ResizeObserver" in window && nav) {
      new ResizeObserver(() => {
        if (activeSection) updateActive(activeSection);
      }).observe(nav);
    }
    root.addEventListener("ns:langchange", () => {
      if (activeSection) updateActive(activeSection);
      else if (currentPageLink) moveNavIndicator(currentPageLink);
    });
  }

  /* 4. Salto a anclas: barrido de subrayado una sola vez (420 ms) */
  const pulseAnchorHeading = (hash) => {
    if (!hash || hash.length < 2) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    const heading = target.querySelector("h2, h3") || target;
    heading.classList.add("anchor-heading");
    heading.classList.remove("is-anchor-hit");
    void heading.offsetWidth;
    heading.classList.add("is-anchor-hit");
    setTimeout(() => heading.classList.remove("is-anchor-hit"), 460);
  };

  window.addEventListener("hashchange", () => pulseAnchorHeading(location.hash));
  document.querySelectorAll('a[href^="#"]:not(.tour__tab)').forEach((a) => {
    a.addEventListener("click", () => {
      const h = a.getAttribute("href");
      if (h && h.length > 1) setTimeout(() => pulseAnchorHeading(h), 180);
    });
  });

  /* 5. Botón «Volver arriba»: respaldo IO sin scroll() o en modo quieto */
  const toTop = document.querySelector("[data-to-top]");
  const sentinel = document.querySelector("[data-hero-sentinel]");
  const hasScrollTimeline = typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()");

  if (toTop && sentinel && "IntersectionObserver" in window) {
    const syncToTop = (pastHero) => {
      if (!hasScrollTimeline || root.dataset.motion === "quieto") {
        toTop.classList.toggle("is-shown", pastHero);
      } else {
        toTop.classList.remove("is-shown");
      }
    };
    let isPast = false;
    const topIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        isPast = !e.isIntersecting;
        syncToTop(isPast);
      });
    });
    topIO.observe(sentinel);
    root.addEventListener("ns:motionchange", () => syncToTop(isPast));
  }

  /* 6. Pestaña inferior «Mis datos»: sobresale del fondo al llegar al footer */
  const dataTab = document.querySelector("[data-footer-tab]");
  const footer = document.querySelector(".site-footer");
  if (dataTab && footer && "IntersectionObserver" in window) {
    const footerIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const shown = entry.isIntersecting;
          dataTab.classList.toggle("is-visible", shown);
          document.body.classList.toggle("footer-visible", shown);
        });
      },
      { threshold: 0.05 }
    );
    footerIO.observe(footer);
  }

  /* 7. Respaldo tilt lateral 3D sin animation-timeline: view() */
  if (!hasViewTimeline && "IntersectionObserver" in window) {
    const phones = [...document.querySelectorAll(".phone:not(#hero-phone):not(.tour__phone)")];
    if (phones.length) {
      const vis = new Set();
      let raf = 0;
      const paint = () => {
        raf = 0;
        if (root.dataset.motion !== "completo") return;
        const vh = innerHeight || 800;
        vis.forEach((el) => {
          const r = el.getBoundingClientRect();
          const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh * 0.6)));
          el.style.setProperty("--phone-p", p.toFixed(3));
        });
      };
      const tick = () => { if (vis.size && !raf) raf = requestAnimationFrame(paint); };
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)));
        tick();
      });
      phones.forEach((p, i) => {
        p.setAttribute("data-scroll-tilt", "");
        if (i % 2) p.style.setProperty("--flip-dir", "-1");
        io.observe(p);
      });
      addEventListener("scroll", tick, { passive: true });
      addEventListener("resize", tick, { passive: true });
    }
  }
}
