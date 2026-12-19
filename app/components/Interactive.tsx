"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Drives the dotted-grid spotlight and the per-card glow.
 * Cheap by design: the dot layer is viewport-fixed (so its mask only repaints
 * a viewport-sized area), and only cards currently near the viewport are
 * measured, at most once per frame.
 */
export function PointerFX() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const dots = document.querySelector<HTMLElement>(".dots");
    const near = new Set<HTMLElement>();
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => (e.isIntersecting ? near.add(e.target as HTMLElement) : near.delete(e.target as HTMLElement))),
      { rootMargin: "200px" },
    );
    document.querySelectorAll<HTMLElement>(".card").forEach((c) => io.observe(c));

    let raf = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      raf = 0;
      if (mq.matches) return;
      if (dots) {
        dots.style.setProperty("--hx", `${x}px`);
        dots.style.setProperty("--hy", `${y}px`);
      }
      near.forEach((c) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", `${x - r.left}px`);
        c.style.setProperty("--my", `${y - r.top}px`);
      });
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}

/**
 * Pauses infinite CSS animations (marquee, spinning borders, blobs, mockups)
 * inside any [data-anim] block that is off screen.
 */
export function AnimGate() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.classList.toggle("anim-off", !e.isIntersecting)),
      { rootMargin: "100px" },
    );
    document.querySelectorAll("[data-anim]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

const STATS = [
  { value: 50000, suffix: "+", label: "Shopify merchants", format: true },
  { value: 4, suffix: "", label: "Shopify themes" },
  { value: 5, suffix: "", label: "Shopify apps" },
  { value: 2, suffix: "", label: "Apps shipped after work" },
];

/** Stats row that counts up once it scrolls into view. */
export function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(1);

  useEffect(() => {
    const el = ref.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!el || !("IntersectionObserver" in window) || mq.matches) return;
    let raf = 0;
    const onMq = () => {
      if (mq.matches) {
        cancelAnimationFrame(raf);
        setP(1);
      }
    };
    mq.addEventListener?.("change", onMq);
    const io = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const v = Math.min(1, (now - t0) / 1600);
          setP(v);
          if (v < 1) raf = requestAnimationFrame(tick);
        };
        setP(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      mq.removeEventListener?.("change", onMq);
    };
  }, []);

  const e = 1 - Math.pow(1 - p, 3);
  return (
    <section ref={ref} className="stats" aria-label="Numbers">
      {STATS.map((s) => {
        const n = Math.round(s.value * e);
        return (
          <div className="stat" key={s.label}>
            <b>
              {s.format ? n.toLocaleString("en-US") : n}
              {s.suffix}
            </b>
            <span>{s.label}</span>
          </div>
        );
      })}
    </section>
  );
}
