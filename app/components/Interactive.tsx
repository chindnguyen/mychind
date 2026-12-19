"use client";

import { useEffect, useRef, useState } from "react";

/** Tracks the pointer to drive the dotted-grid spotlight and per-card glow. */
export function PointerFX() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let last: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      if (!last || mq.matches) return;
      const e = last;
      const d = document.querySelector<HTMLElement>(".dots");
      if (d) {
        const r = d.getBoundingClientRect();
        d.style.setProperty("--hx", `${e.clientX - r.left}px`);
        d.style.setProperty("--hy", `${e.clientY - r.top}px`);
      }
      document.querySelectorAll<HTMLElement>(".card").forEach((c) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", `${e.clientX - r.left}px`);
        c.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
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
