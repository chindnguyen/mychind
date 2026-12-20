import type { CSSProperties } from "react";
import { Fragment } from "react";
import { AnimGate, PointerFX, Stats } from "./components/Interactive";
import { Cursor, MarqueePreview, NavScroll, SmoothWheel } from "./components/Effects";
import { HuPhone, SweeperWindow } from "./components/Mockups";

const UTM = "utm_source=chind.app&utm_medium=referral&utm_campaign=portfolio";
const u = (url: string) => `${url}${url.includes("?") ? "&" : "?"}${UTM}`;

// each marquee word links to its card further down the page
const MARQUEE: { name: string; to: string; kind: string; outline?: boolean }[] = [
  { name: "Snapty", to: "app-snapty", kind: "Shopify app" },
  { name: "Foxify", to: "app-foxify", kind: "Shopify app", outline: true },
  { name: "FoxKit", to: "app-foxkit", kind: "Shopify app" },
  { name: "XFlow", to: "app-xflow", kind: "Shopify app", outline: true },
  { name: "Hyper", to: "theme-hyper", kind: "Shopify theme" },
  { name: "Sleek", to: "theme-sleek", kind: "Shopify theme", outline: true },
  { name: "XFunnel", to: "app-xfunnel", kind: "Shopify app" },
  { name: "Hũ", to: "side-hu", kind: "iOS app · after work", outline: true },
  { name: "agent/sweeper", to: "side-sweeper", kind: "macOS app · after work" },
  { name: "Zest", to: "theme-zest", kind: "Shopify theme", outline: true },
];

type App = { name: string; href: string; desc: string; isNew?: boolean; bub: string; bc: string; bn: string; bd: string; bdl: string };
const APPS: App[] = [
  { name: "Foxify", href: "https://apps.shopify.com/foxify-builder", bub: "tl", bc: "#FF7A3D", bn: "bubA", bd: "23s", bdl: "-4s", desc: "AI page builder for landing, blog, promo, loyalty and affiliate pages in the store's own style." },
  { name: "FoxKit", href: "https://apps.shopify.com/foxkit", bub: "br", bc: "#8B7CFF", bn: "bubB", bd: "27s", bdl: "-11s", desc: "Bundles, upsells, cross-sells and shipping goals that lift average order value." },
  { name: "XFlow", href: "https://apps.shopify.com/xflow-back-in-stock-preorder-backorder", bub: "tr", bc: "#3DD6C4", bn: "bubB", bd: "21s", bdl: "-7s", desc: "Back-in-stock automation with unlimited follow-up emails." },
  { name: "XFunnel", href: "https://apps.shopify.com/xfunnel-bundles-upsells", isNew: true, bub: "bl", bc: "#F0449A", bn: "bubA", bd: "29s", bdl: "-17s", desc: "Bundles, volume discounts and upsell offers, each set of products run as its own funnel, with added revenue tracked per offer." },
  { name: "Snapty", href: "https://apps.shopify.com/snapty-theme-backup-restore", isNew: true, bub: "tr", bc: "#5C8DFF", bn: "bubA", bd: "25s", bdl: "-2s", desc: "Theme updates and backups: every theme change recorded, any file put back, customizations carried to the new version." },
];

const THEMES = [
  { name: "Hyper", sub: "B2B & wholesale" },
  { name: "Sleek", sub: "UX-first, creative" },
  { name: "Pebble", sub: "Motion-first" },
  { name: "Zest", sub: "Mobile-first" },
];

const X_URL = u("https://x.com/james_foxecom");
const LINKEDIN_URL = u("https://www.linkedin.com/in/chi-nguyen-dinh/");
const GITHUB_URL = u("https://github.com/chindnguyen");

const ICONS = {
  x: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
};

function Icon({ name, label }: { name: keyof typeof ICONS; label: string }) {
  return (
    <svg className="ico" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" role="img" aria-label={label}>
      <path d={ICONS[name]} />
    </svg>
  );
}

function MarqueeRun() {
  return (
    <>
      {MARQUEE.map((m) => (
        <Fragment key={m.name}>
          <a href={`#${m.to}`} tabIndex={-1} data-prev={m.to} data-kind={m.kind} className={m.outline ? "outline" : undefined}>
            {m.name}
          </a>
          <span className="sep" />
        </Fragment>
      ))}
    </>
  );
}

export default function Home() {
  return (
    <div className="root" data-root="">
      <PointerFX />
      <AnimGate />
      <NavScroll />
      <SmoothWheel />
      <MarqueePreview />
      <div className="dots" aria-hidden="true" />

      <div className="navbar">
        <nav className="navin" aria-label="Main">
          <a href="#top" className="logo">
            chind<span className="blink" style={{ color: "var(--acc)" }}>.</span>
          </a>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#side">After work</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </div>

      <div className="wrap">

        <header id="top" className="hero" data-anim="">
          <div className="eyebrow rise">
            <span>
              Building <b>FoxEcom</b> by day, <b>dad of two</b> in the evening. Product nerd, always.
            </span>
          </div>
          <h1 className="h1">
            <span className="line"><span className="lin" style={{ animationDelay: ".1s" }}>Hey, I&apos;m James.</span></span>
            <span className="line grey"><span className="lin" style={{ animationDelay: ".22s" }}>I build products for</span></span>
            <span className="rot-line">
              <span className="lin" style={{ display: "block", animationDelay: ".34s" }}>
                <span className="rot">
                  <span style={{ color: "#95BF47" }}>Shopify merchants.</span>
                  <span style={{ color: "#7C88FF" }}>families.</span>
                  <span style={{ color: "#F5A524" }}>AI developers.</span>
                  <span aria-hidden="true" style={{ color: "#95BF47" }}>Shopify merchants.</span>
                </span>
              </span>
            </span>
          </h1>
          <p className="lede rise" style={{ animationDelay: ".18s" }}>
            Chi Nguyen Dinh. At FoxEcom I shape the Shopify themes and apps used by 50,000+ merchants. On the side, I make small, careful apps for problems I have myself.
          </p>
          <div className="ctas rise" style={{ animationDelay: ".26s" }}>
            <a className="btn card glow" href="#work">
              <span>See my work</span><span className="arr">→</span>
            </a>
            <a className="pill card social" href={X_URL} target="_blank" rel="noopener">
              <Icon name="x" label="X" /><span>@james_foxecom</span><span className="arr">↗</span>
            </a>
            <a className="pill card social" href={GITHUB_URL} target="_blank" rel="noopener">
              <Icon name="github" label="GitHub" /><span>chindnguyen</span><span className="arr">↗</span>
            </a>
          </div>
        </header>
      </div>

      <div className="marq-wrap" aria-hidden="true" data-anim="">
        <div className="marq">
          <MarqueeRun />
          <MarqueeRun />
        </div>
      </div>

      <div className="wrap">
        <Stats />

        <section id="work" className="section" style={{ paddingTop: 120 }}>
          <div className="sec-row reveal">
            <div className="sec-head">
              <span className="kicker">01 — FoxEcom</span>
              <h2 className="h2">One ecosystem for Shopify stores</h2>
              <p className="sec-p">Themes and apps built by one team as a single journey: launch the store, build its pages, then grow the order value.</p>
            </div>
            <a href={u("https://foxecom.com")} className="uline" target="_blank" rel="noopener">
              foxecom.com <span className="arr">↗</span>
            </a>
          </div>

          <div className="group">
            <span className="label">APPS</span>
            <div className="apps" data-anim="">
              {APPS.map((a) => (
                <a
                  key={a.name}
                  id={`app-${a.name.toLowerCase()}`}
                  data-cursor="Explore app ↗"
                  className={`card reveal app-card bub ${a.bub}`}
                  href={u(a.href)}
                  target="_blank"
                  rel="noopener"
                  style={{ "--bc": a.bc, "--bn": a.bn, "--bd": a.bd, "--bdl": a.bdl } as CSSProperties}
                >
                  <div className="top">
                    <span className="name">{a.name}</span>
                    {a.isNew && <span className="badge-new">New</span>}
                  </div>
                  <p>{a.desc}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="group">
            <span className="label">THEMES</span>
            <div className="themes" data-anim="">
              {THEMES.map((t) => (
                <a key={t.name} id={`theme-${t.name.toLowerCase()}`} data-cursor="Preview ↗" className="card reveal theme-card" href={u(`https://themes.shopify.com/themes/${t.name.toLowerCase()}`)} target="_blank" rel="noopener">
                  <span className="name">{t.name}</span>
                  <span className="sub">{t.sub}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="side" className="section" style={{ paddingTop: 140 }}>
          <div className="sec-head reveal">
            <span className="kicker">02 — After work</span>
            <h2 className="h2">Small apps, built with care</h2>
            <p className="sec-p">Private by default, no accounts, no tracking. Each one solves a problem I ran into myself.</p>
          </div>

          <div className="side-grid" data-anim="">
            <a id="side-hu" data-cursor="Get Hũ ↗" className="card glow reveal side-card" href={u("https://humoney.app/en")} target="_blank" rel="noopener" style={{ "--acc": "#6E7BFF" } as CSSProperties}>
              <HuPhone />
              <div className="side-body">
                <div className="top">
                  <span className="name">Hũ</span>
                  <span className="platform">iOS</span>
                </div>
                <p>Shared expense tracking for couples and families: both phones show the same household balance. Records bank transfers from a screenshot or notification, on device.</p>
                <span className="link">humoney.app ↗</span>
              </div>
            </a>

            <a id="side-sweeper" data-cursor="Download ↗" className="card glow reveal side-card" href={u("https://sweeper.chind.app")} target="_blank" rel="noopener" style={{ "--acc": "#F5A524" } as CSSProperties}>
              <SweeperWindow />
              <div className="side-body">
                <div className="top">
                  <span className="name">
                    <span style={{ color: "#F5A524" }}>agent</span>
                    <span style={{ color: "#85837B" }}>/</span>sweeper
                  </span>
                  <span className="platform">macOS</span>
                </div>
                <p>A free Mac app that cleans up after Claude Code, Cursor and Codex: worktrees, simulators, caches and logs, each labeled safe, to review or kept before anything moves.</p>
                <span className="link">sweeper.chind.app ↗</span>
              </div>
            </a>
          </div>
        </section>

        <section id="contact" className="contact reveal">
          <span className="kicker">03 — Contact</span>
          <h2>
            Building something for merchants or makers? <span style={{ color: "var(--acc)" }}>Let&apos;s talk.</span>
          </h2>
          <div className="ctas" style={{ paddingTop: 0 }}>
            <a className="pill lg card social" href={X_URL} target="_blank" rel="noopener">
              <Icon name="x" label="X" /><span>@james_foxecom</span><span className="arr">↗</span>
            </a>
            <a className="pill lg card social" href={LINKEDIN_URL} target="_blank" rel="noopener">
              <Icon name="linkedin" label="LinkedIn" /><span>chi-nguyen-dinh</span><span className="arr">↗</span>
            </a>
            <a className="pill lg card social" href={GITHUB_URL} target="_blank" rel="noopener">
              <Icon name="github" label="GitHub" /><span>chindnguyen</span><span className="arr">↗</span>
            </a>
          </div>
        </section>

        <footer className="footer">
          <span>© 2026 Chi Nguyen Dinh</span>
          <a className="uline" href={u("https://github.com/chindnguyen/mychind")} target="_blank" rel="noopener">
            Fork this <span className="arr">↗</span>
          </a>
        </footer>
      </div>
      <Cursor />
    </div>
  );
}
