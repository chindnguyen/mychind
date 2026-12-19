import type { CSSProperties } from "react";
import { Fragment } from "react";
import { PointerFX, Stats } from "./components/Interactive";
import { HuPhone, SweeperWindow } from "./components/Mockups";

const UTM = "utm_source=chind.app&utm_medium=referral&utm_campaign=portfolio";
const u = (url: string) => `${url}${url.includes("?") ? "&" : "?"}${UTM}`;

const MARQUEE: { name: string; outline?: boolean }[] = [
  { name: "Snapty" },
  { name: "Foxify", outline: true },
  { name: "FoxKit" },
  { name: "XFlow", outline: true },
  { name: "Hyper" },
  { name: "Sleek", outline: true },
  { name: "XFunnel" },
  { name: "Hũ" },
  { name: "agent/sweeper", outline: true },
];

const APPS = [
  { name: "Foxify", href: "https://apps.shopify.com/foxify-builder", desc: "AI page builder for landing, blog, promo, loyalty and affiliate pages in the store's own style." },
  { name: "FoxKit", href: "https://apps.shopify.com/foxkit", desc: "Bundles, upsells, cross-sells and shipping goals that lift average order value." },
  { name: "XFlow", href: "https://foxecom.com/pages/foxecom-ecosystem", desc: "Back-in-stock automation with unlimited follow-up emails." },
  { name: "XFunnel", href: "https://apps.shopify.com/xfunnel-bundles-upsells", isNew: true, desc: "Bundles, volume discounts and upsell offers, each set of products run as its own funnel, with added revenue tracked per offer." },
  { name: "Snapty", href: "https://apps.shopify.com/snapty-theme-backup-restore", isNew: true, desc: "Theme updates and backups: every theme change recorded, any file put back, customizations carried to the new version." },
];

const THEMES = [
  { name: "Hyper", sub: "B2B & wholesale" },
  { name: "Sleek", sub: "UX-first, creative" },
  { name: "Pebble", sub: "Motion-first" },
  { name: "Zest", sub: "Mobile-first" },
];

const X_URL = u("https://x.com/james_foxecom");
const LINKEDIN_URL = u("https://www.linkedin.com/in/chi-nguyen-dinh/");

function MarqueeRun() {
  return (
    <>
      {MARQUEE.map((m) => (
        <Fragment key={m.name}>
          <span className={m.outline ? "outline" : undefined}>{m.name}</span>
          <span className="sep" />
        </Fragment>
      ))}
    </>
  );
}

export default function Home() {
  return (
    <div className="root">
      <PointerFX />
      <div className="dots" aria-hidden="true" />

      <div className="wrap">
        <nav className="nav" aria-label="Main">
          <a href="#top" className="logo">
            chind<span className="blink" style={{ color: "var(--acc)" }}>.</span>app
          </a>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#side">After work</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <header id="top" className="hero">
          <div className="eyebrow rise">
            <span className="live-dot blink" />
            Co-founder &amp; Head of Product · FoxEcom
          </div>
          <h1 className="h1">
            <span className="line"><span className="lin" style={{ animationDelay: ".1s" }}>Hi, I&apos;m James.</span></span>
            <span className="line grey"><span className="lin" style={{ animationDelay: ".22s" }}>I build products for</span></span>
            <span className="rot-line">
              <span className="lin" style={{ display: "block", animationDelay: ".34s" }}>
                <span className="rot">
                  <span>Shopify merchants.</span>
                  <span>families.</span>
                  <span>AI developers.</span>
                  <span aria-hidden="true">Shopify merchants.</span>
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
            <a className="pill card" href={X_URL} target="_blank" rel="noopener">
              <span>@james_foxecom</span><span className="arr">↗</span>
            </a>
          </div>
        </header>
      </div>

      <div className="marq-wrap" aria-hidden="true">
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
            <div className="apps">
              {APPS.map((a) => (
                <a key={a.name} className="card reveal app-card" href={u(a.href)} target="_blank" rel="noopener">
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
            <div className="themes">
              {THEMES.map((t) => (
                <a key={t.name} className="card reveal theme-card" href={u(`https://themes.shopify.com/themes/${t.name.toLowerCase()}`)} target="_blank" rel="noopener">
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

          <div className="side-grid">
            <a className="card glow reveal side-card" href={u("https://humoney.app/en")} target="_blank" rel="noopener" style={{ "--acc": "#6E7BFF" } as CSSProperties}>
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

            <a className="card glow reveal side-card" href={u("https://sweeper.chind.app")} target="_blank" rel="noopener" style={{ "--acc": "#F5A524" } as CSSProperties}>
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
            <a className="pill lg card" href={X_URL} target="_blank" rel="noopener">
              <span>X · @james_foxecom</span><span className="arr">↗</span>
            </a>
            <a className="pill lg card" href={LINKEDIN_URL} target="_blank" rel="noopener">
              <span>LinkedIn · chi-nguyen-dinh</span><span className="arr">↗</span>
            </a>
          </div>
        </section>

        <footer className="footer">
          <span>© 2026 Chi Nguyen Dinh</span>
          <span>chind.app</span>
        </footer>
      </div>
    </div>
  );
}
