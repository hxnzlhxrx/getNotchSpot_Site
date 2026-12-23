/* Tilt 3D ±4° y foco radial en mosaicos bento (solo ratón). */

function bindTilt(tile) {
  const inner = tile.querySelector(".tile__inner");
  if (!inner) return;

  let raf = 0;
  let x = 0;
  let y = 0;

  const paint = () => {
    raf = 0;
    if (document.documentElement.dataset.motion !== "completo") return;
    const r = tile.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const px = (x - r.left) / r.width;
    const py = (y - r.top) / r.height;
    inner.style.setProperty("--rx", `${(0.5 - py) * 8}deg`);
    inner.style.setProperty("--ry", `${(px - 0.5) * 8}deg`);
    inner.style.setProperty("--sx", `${x - r.left - 180}px`);
    inner.style.setProperty("--sy", `${y - r.top - 180}px`);
    inner.style.setProperty("--mx", `${(0.5 - px) * 12}px`);
    inner.style.setProperty("--my", `${(0.5 - py) * 12}px`);
  };

  tile.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse" || document.documentElement.dataset.motion !== "completo") return;
    inner.classList.add("is-hover");
  });

  tile.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || document.documentElement.dataset.motion !== "completo") return;
    x = e.clientX;
    y = e.clientY;
    if (!raf) raf = requestAnimationFrame(paint);
  });

  tile.addEventListener("pointerleave", () => {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    inner.classList.remove("is-hover");
    inner.style.setProperty("--rx", "0deg");
    inner.style.setProperty("--ry", "0deg");
    inner.style.setProperty("--mx", "0px");
    inner.style.setProperty("--my", "0px");
  });
}

export function initHover(tiles) {
  tiles.forEach(bindTilt);
}
