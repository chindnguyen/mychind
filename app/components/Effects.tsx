"use client";

import { useEffect } from "react";

/** Navbar turns into a compact glass pill once the page scrolls. */
export function NavScroll() {
  useEffect(() => {
    const bar = document.querySelector(".navbar");
    const onScroll = () => bar?.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return null;
}

/** Eased wheel scrolling (desktop mouse wheels). Off under reduced motion. */
export function SmoothWheel() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const se = document.scrollingElement || document.documentElement;
    const sc = { cur: window.scrollY, tgt: window.scrollY, run: false };
    let raf = 0;
    const step = () => {
      sc.cur += (sc.tgt - sc.cur) * 0.1;
      if (Math.abs(sc.tgt - sc.cur) < 0.5) {
        sc.cur = sc.tgt;
        sc.run = false;
      }
      window.scrollTo({ top: sc.cur, behavior: "instant" });
      if (sc.run) raf = requestAnimationFrame(step);
    };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || mq.matches) return;
      // let nested scrollers and horizontal gestures behave natively
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const max = se.scrollHeight - window.innerHeight;
      if (max <= 1) return;
      e.preventDefault();
      if (!sc.run) sc.cur = sc.tgt = window.scrollY;
      sc.tgt = Math.max(0, Math.min(max, sc.tgt + e.deltaY * (e.deltaMode === 1 ? 40 : 1)));
      if (!sc.run) {
        sc.run = true;
        raf = requestAnimationFrame(step);
      }
    };
    // anchor clicks / keyboard scrolling must re-sync the target
    const onKey = () => {
      sc.run = false;
      cancelAnimationFrame(raf);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onKey);
    };
  }, []);
  return null;
}

/**
 * Custom cursor: a difference-blended dot + trailing ring, a labelled pill over
 * cards (label from data-cursor), and a 1.6x magnifier lens over body text.
 * Only for fine pointers and when reduced motion is off.
 */
export function Cursor() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.querySelector<HTMLElement>("[data-root]");
    const ring = document.querySelector<HTMLElement>(".cur-ring");
    const pill = document.querySelector<HTMLElement>(".cur-pill");
    const dot = document.querySelector<HTMLElement>(".cur-dot");
    const lens = document.querySelector<HTMLElement>(".cur-lens");
    const lensIn = lens?.firstElementChild as HTMLElement | null;
    if (!root || !ring || !pill || !dot || !window.matchMedia("(pointer: fine)").matches || mq.matches) return;

    root.classList.add("cur-on");
    const lab = pill.firstElementChild as HTMLElement;
    const Z = 1.6;
    const c = {
      x: -100, y: -100, rx: -100, ry: -100, dx: -100, dy: -100, sv: 0,
      card: null as HTMLElement | null,
      lens: undefined as boolean | undefined,
    };

    // Build the magnified copy once the entrance animations have settled.
    const lensTimer = window.setTimeout(() => {
      if (!lensIn) return;
      const clone = root.cloneNode(true) as HTMLElement;
      clone.removeAttribute("data-root");
      clone.classList.remove("cur-on");
      clone.classList.add("lens-clone");
      clone.style.width = `${root.offsetWidth}px`;
      lensIn.appendChild(clone);
      // keep looping animations (rotating words, mockups, marquee) in step
      const oa = root.querySelectorAll("*");
      const ca = clone.querySelectorAll("*");
      for (let i = 0; i < oa.length && i < ca.length; i++) {
        const os = oa[i].getAnimations?.() ?? [];
        if (!os.length) continue;
        const cs = ca[i].getAnimations();
        os.forEach((a) => {
          const name = (a as CSSAnimation).animationName;
          const m = cs.find((b) => (b as CSSAnimation).animationName === name);
          if (m && a.startTime !== null && a.timeline === document.timeline) m.startTime = a.startTime;
        });
      }
      clone.querySelectorAll(".cur-lens,.cur-ring,.cur-pill,.cur-dot,.dots").forEach((n) => n.remove());
      clone.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
      clone.querySelectorAll("a,button").forEach((n) => n.setAttribute("tabindex", "-1"));
    }, 1800);

    const onMove = (e: PointerEvent) => {
      if (c.x < -50) {
        c.rx = c.dx = e.clientX;
        c.ry = c.dy = e.clientY;
      }
      c.x = e.clientX;
      c.y = e.clientY;
      const target = e.target as Element;
      const t = target.closest?.("a, button") as HTMLElement | null;
      const card =
        t && t.classList.contains("card") && !t.classList.contains("btn") && !t.classList.contains("pill") ? t : null;
      if (card !== c.card) {
        c.card = card;
        if (card) {
          const acc = getComputedStyle(card).getPropertyValue("--acc").trim();
          if (acc) {
            pill.style.setProperty("--acc", acc);
            dot.style.setProperty("--acc", acc);
          }
          lab.textContent = card.getAttribute("data-cursor") || "Open ↗";
          pill.style.width = `${lab.scrollWidth + 44}px`;
          pill.classList.add("on");
          ring.classList.add("hide");
          dot.classList.add("on-card");
        } else {
          pill.style.width = "34px";
          pill.classList.remove("on");
          ring.classList.remove("hide");
          dot.classList.remove("on-card");
        }
      }
      ring.classList.toggle("is-link", !!t && !card);
      const txt = !t ? target.closest?.("p, h1, h2, footer span") : null;
      const onText = !!(lens && lensIn?.firstChild && txt && !target.closest(".navbar"));
      if (onText !== c.lens) {
        c.lens = onText;
        lens?.classList.toggle("on", onText);
        ring.classList.toggle("hide", onText || !!c.card);
        dot.classList.toggle("in-lens", onText);
      }
    };
    const onLeave = () => {
      c.x = c.y = -100;
    };

    let raf = 0;
    const loop = () => {
      const px = c.rx, py = c.ry;
      c.rx += (c.x - c.rx) * 0.16;
      c.ry += (c.y - c.ry) * 0.16;
      const tx = c.card ? c.rx : c.x, ty = c.card ? c.ry : c.y;
      c.dx += (tx - c.dx) * 0.4;
      c.dy += (ty - c.dy) * 0.4;
      const vx = c.rx - px, vy = c.ry - py;
      c.sv += (Math.min(Math.hypot(vx, vy) / 40, 0.22) - c.sv) * 0.2;
      const ang = (Math.atan2(vy, vx) * 180) / Math.PI;
      const pos = `translate(${c.rx}px,${c.ry}px)`;
      ring.style.transform = `${pos} rotate(${ang}deg) scale(${1 + c.sv},${1 - c.sv * 0.6})`;
      pill.style.transform = pos;
      if (lens && lensIn && c.lens !== undefined) {
        lens.style.transform = pos;
        if (lensIn.firstChild) {
          const L = lens.offsetWidth / 2;
          const rr = root.getBoundingClientRect();
          lensIn.style.transform = `translate(${L - (c.rx - rr.left) * Z}px,${L - (c.ry - rr.top) * Z}px) scale(${Z})`;
        }
      }
      dot.style.transform = `translate(${c.dx}px,${c.dy}px)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(lensTimer);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      root.classList.remove("cur-on");
      lensIn?.replaceChildren();
    };
  }, []);

  return (
    <>
      <div className="cur-lens" aria-hidden="true"><div className="cur-lens-in" /></div>
      <div className="cur-ring" aria-hidden="true" />
      <div className="cur-pill" aria-hidden="true"><span>Open ↗</span></div>
      <div className="cur-dot" aria-hidden="true" />
    </>
  );
}
