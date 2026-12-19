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
 *
 * Performance: the lens copy of the page is built lazily on the first text
 * hover and is display:none (no layout, no animations) whenever the lens is
 * closed; the rAF loop stops as soon as the cursor has settled.
 */
/** True when (x, y) sits on an actual character inside `within`, not just inside its box. */
function overGlyph(x: number, y: number, within: Element): boolean {
  type CaretDoc = Document & {
    caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null;
  };
  const d = document as CaretDoc;
  let node: Node | null = null;
  let off = 0;
  if (d.caretPositionFromPoint) {
    const p = d.caretPositionFromPoint(x, y);
    if (p) { node = p.offsetNode; off = p.offset; }
  } else if (document.caretRangeFromPoint) {
    const r = document.caretRangeFromPoint(x, y);
    if (r) { node = r.startContainer; off = r.startOffset; }
  }
  if (!node || node.nodeType !== Node.TEXT_NODE || !within.contains(node)) return false;
  const len = (node.textContent ?? "").length;
  const range = document.createRange();
  const PAD = 2;
  // the caret can land on either side of the character under the pointer
  for (const i of [off - 1, off]) {
    if (i < 0 || i >= len) continue;
    range.setStart(node, i);
    range.setEnd(node, i + 1);
    for (const b of Array.from(range.getClientRects())) {
      if (x >= b.left - PAD && x <= b.right + PAD && y >= b.top - PAD && y <= b.bottom + PAD) return true;
    }
  }
  return false;
}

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

    // cur-on (hides the native cursor, shows ours) is added on the first real
    // pointer move, so nothing sits at the top-left corner before that.
    const lab = pill.firstElementChild as HTMLElement;
    const Z = 1.6;
    const c = {
      x: -100, y: -100, rx: -100, ry: -100, dx: -100, dy: -100, sv: 0,
      card: null as HTMLElement | null,
      lens: false,
    };

    // [original element, clone element] pairs that carry CSS animations
    let pairs: [Element, Element][] = [];
    let built = false;
    const buildLens = () => {
      if (built || !lensIn) return;
      built = true;
      const clone = root.cloneNode(true) as HTMLElement;
      clone.removeAttribute("data-root");
      clone.classList.remove("cur-on");
      clone.classList.add("lens-clone");
      clone.style.width = `${root.offsetWidth}px`;
      clone.querySelectorAll(".cur-lens,.cur-ring,.cur-pill,.cur-dot,.dots").forEach((n) => n.remove());
      clone.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
      clone.querySelectorAll("a,button").forEach((n) => n.setAttribute("tabindex", "-1"));
      lensIn.appendChild(clone);
      const oa = root.querySelectorAll(".rot, .marq, .blink, [class*='sw-']");
      const ca = clone.querySelectorAll(".rot, .marq, .blink, [class*='sw-']");
      pairs = Array.from(oa, (o, i) => [o, ca[i]] as [Element, Element]).filter(([, cl]) => cl);
    };
    // keep looping animations in the lens in step with the page
    const syncLens = () => {
      pairs.forEach(([o, cl]) => {
        const cs = cl.getAnimations();
        o.getAnimations().forEach((a) => {
          const name = (a as CSSAnimation).animationName;
          const m = cs.find((b) => (b as CSSAnimation).animationName === name);
          if (!m) return;
          if (a.playState === "paused") {
            // e.g. the marquee pauses on hover, or an off-screen block is gated
            m.pause();
            m.currentTime = a.currentTime;
          } else if (a.startTime !== null) {
            if (m.playState === "paused") m.play();
            m.startTime = a.startTime;
          }
        });
      });
    };

    let raf = 0;
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (c.x < -50) {
        // entering (first move, or back into the window): place, then show
        c.rx = c.dx = e.clientX;
        c.ry = c.dy = e.clientY;
        const pos = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
        ring.style.transform = pill.style.transform = dot.style.transform = pos;
        if (lens) lens.style.transform = pos;
        root.classList.add("cur-on");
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
          dot.classList.add("on-card");
        } else {
          pill.style.width = "34px";
          pill.classList.remove("on");
          dot.classList.remove("on-card");
        }
      }
      ring.classList.toggle("is-link", !!t && !card);
      const txt = !t ? target.closest?.("p, h1, h2, footer span, .marq-wrap") : null;
      const onText = !!(lens && lensIn && txt && !target.closest(".navbar") && overGlyph(e.clientX, e.clientY, txt));
      if (onText !== c.lens) {
        c.lens = onText;
        if (onText) {
          buildLens();
          lensIn?.classList.remove("idle");
          syncLens();
        } else {
          lensIn?.classList.add("idle");
        }
        lens?.classList.toggle("on", onText);
        dot.classList.toggle("in-lens", onText);
      }
      ring.classList.toggle("hide", c.lens || !!c.card);
      kick();
    };
    // pointer left the window: hide ours until it comes back
    const onLeave = (e: MouseEvent) => {
      if (e.relatedTarget) return;
      c.x = c.y = -100;
      root.classList.remove("cur-on");
    };

    const loop = () => {
      raf = 0;
      const px = c.rx, py = c.ry;
      c.rx += (c.x - c.rx) * 0.16;
      c.ry += (c.y - c.ry) * 0.16;
      const tx = c.card ? c.rx : c.x, ty = c.card ? c.ry : c.y;
      c.dx += (tx - c.dx) * 0.4;
      c.dy += (ty - c.dy) * 0.4;
      const vx = c.rx - px, vy = c.ry - py;
      c.sv += (Math.min(Math.hypot(vx, vy) / 40, 0.22) - c.sv) * 0.2;
      const ang = (Math.atan2(vy, vx) * 180) / Math.PI;
      const pos = `translate3d(${c.rx}px,${c.ry}px,0)`;
      ring.style.transform = `${pos} rotate(${ang}deg) scale(${1 + c.sv},${1 - c.sv * 0.6})`;
      pill.style.transform = pos;
      if (c.lens && lens && lensIn?.firstChild) {
        lens.style.transform = pos;
        const L = lens.offsetWidth / 2;
        const rr = root.getBoundingClientRect();
        lensIn.style.transform = `translate3d(${L - (c.rx - rr.left) * Z}px,${L - (c.ry - rr.top) * Z}px,0) scale(${Z})`;
      }
      dot.style.transform = `translate3d(${c.dx}px,${c.dy}px,0)`;
      // keep going only while something is still moving
      const moving =
        Math.abs(c.x - c.rx) > 0.1 || Math.abs(c.y - c.ry) > 0.1 ||
        Math.abs(tx - c.dx) > 0.1 || Math.abs(ty - c.dy) > 0.1 || c.sv > 0.002;
      if (moving) raf = requestAnimationFrame(loop);
    };

    // the lens follows the page while scrolling with a still mouse
    const onScroll = () => c.lens && kick();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
      root.classList.remove("cur-on");
      lensIn?.replaceChildren();
    };
  }, []);

  return (
    <>
      <div className="cur-lens" aria-hidden="true"><div className="cur-lens-in idle" /></div>
      <div className="cur-ring" aria-hidden="true" />
      <div className="cur-pill" aria-hidden="true"><span>Open ↗</span></div>
      <div className="cur-dot" aria-hidden="true" />
    </>
  );
}
