import type { CSSProperties } from "react";

const S = (s: CSSProperties) => s;

/* ---------- Hũ phone mockup ---------- */

const btn = S({ position: "absolute", width: 3, borderRadius: 2, background: "#3A3832" });
const avatar = S({
  width: 22, height: 22, borderRadius: "50%", color: "#0D0D12", fontSize: 10, fontWeight: 600,
  display: "flex", alignItems: "center", justifyContent: "center",
});
const tile = S({ borderRadius: 12, background: "#17181C", padding: "10px 12px", fontSize: 11, color: "#A4A6B0" });
const txRow = S({ height: 36, padding: "0 12px", display: "flex", alignItems: "center", justifyContent: "space-between" });

export function HuPhone() {
  const balances = ["12,450,000 ₫", "12,130,000 ₫", "11,280,000 ₫", "12,450,000 ₫"];
  const txs: [string, string][] = [
    ["Coffee · Anna paid", "−55K"],
    ["Groceries · Anna paid", "−320K"],
    ["Electricity · James paid", "−850K"],
    ["Coffee · Anna paid", "−55K"],
  ];
  return (
    <div aria-hidden="true" style={{ height: 380, background: "#1F2247", display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 32, overflow: "hidden" }}>
      <div style={{ position: "relative", width: 272, height: 420, flex: "none", borderRadius: 50, background: "#2B2A2E", padding: 8, boxShadow: "0 0 0 1px #3A3832, 0 30px 60px rgba(0,0,0,.45)" }}>
        <span style={{ ...btn, left: -3, top: 96, height: 28, borderRadius: "2px 0 0 2px" }} />
        <span style={{ ...btn, left: -3, top: 140, height: 48, borderRadius: "2px 0 0 2px" }} />
        <span style={{ ...btn, right: -3, top: 126, height: 64, borderRadius: "0 2px 2px 0" }} />
        <div style={{ position: "relative", height: "100%", borderRadius: 42, background: "#0D0D12", padding: "50px 16px 0", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
          <span style={{ position: "absolute", top: 11, left: "50%", marginLeft: -46, width: 92, height: 26, borderRadius: 999, background: "#000" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 4px" }}>
            <span style={{ fontFamily: "var(--display)", fontSize: 17, fontWeight: 600, color: "#F4F4EE" }}>Our home</span>
            <span style={{ display: "flex" }}>
              <span style={{ ...avatar, background: "#D4FF3A" }}>A</span>
              <span style={{ ...avatar, background: "#A9B1FF", marginLeft: -6, boxShadow: "0 0 0 2px #0D0D12" }}>J</span>
            </span>
          </div>
          <div style={{ borderRadius: 16, background: "#4553D9", padding: 16, display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 12, color: "#E8EAFB" }}>Household balance</span>
            <span style={{ display: "block", height: 34, overflow: "hidden", fontFamily: "var(--display)", fontSize: 26, fontWeight: 600, color: "#F4F4EE" }}>
              <span className="rot" style={{ display: "flex", flexDirection: "column" }}>
                {balances.map((b, i) => (
                  <span key={i} style={{ height: 34, lineHeight: "34px" }}>{b}</span>
                ))}
              </span>
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }}>
            <div style={tile}>Shared fund<div style={{ color: "#F2F1EC", fontSize: 13, paddingTop: 2 }}>8.2M</div></div>
            <div style={tile}>My jar<div style={{ color: "#F2F1EC", fontSize: 13, paddingTop: 2 }}>4.25M</div></div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#A9B1FF", padding: "2px 2px 0" }}>
            <span className="blink" style={{ width: 6, height: 6, borderRadius: "50%", background: "#A9B1FF" }} />
            Auto-logged from a screenshot
          </div>
          <div style={{ height: 36, overflow: "hidden", borderRadius: 10, background: "#17181C" }}>
            <div className="rot" style={{ display: "flex", flexDirection: "column", fontSize: 12, color: "#A4A6B0" }}>
              {txs.map(([l, v], i) => (
                <div key={i} style={txRow}><span>{l}</span><span style={{ color: "#F2F1EC" }}>{v}</span></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- agent/sweeper Mac window mockup ---------- */

const plexMono = "var(--font-plex-mono), 'IBM Plex Mono', monospace";
const catRow = S({ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, padding: "4px 8px", color: "#C9C7BE" });
const catName = S({ display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 });
const box = S({ border: "1px solid #1E212B", borderRadius: 8, background: "#101218", padding: 9, display: "flex", flexDirection: "column", gap: 4 });

export function SweeperWindow() {
  const cats: [string, string][] = [
    ["iOS Simulators", "0"],
    ["Caches & dow…", "67.1 GB"],
    ["Session history", "4.6 GB"],
    ["Xcode build…", "8.1 GB"],
    ["Git worktrees", "276 GB"],
    ["Unused agent…", "4.3 GB"],
  ];
  return (
    <div aria-hidden="true" style={{ position: "relative", height: 380, background: "#0D0F14", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 26, left: 22, width: "calc(100% - 44px)", minWidth: 470, height: 360, display: "flex", borderRadius: 12, overflow: "hidden", border: "1px solid #2A2E3A", background: "#0B0C10", boxShadow: "0 30px 60px rgba(0,0,0,.5)", fontFamily: "var(--font-plex-sans), 'IBM Plex Sans', Inter, sans-serif", fontSize: 10, color: "#E4E2DA" }}>
        <div style={{ width: 156, flex: "none", background: "#0E1016", borderRight: "1px solid #1E212B", padding: "10px 8px", display: "flex", flexDirection: "column", gap: 3 }}>
          <div style={{ display: "flex", gap: 5, padding: "0 2px 10px" }}>
            {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
              <span key={c} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
            ))}
          </div>
          <div style={{ fontFamily: plexMono, fontSize: 11, padding: "0 4px 8px" }}>
            <span style={{ color: "#F5A524" }}>agent</span><span style={{ color: "#85837B" }}>/</span>sweeper{" "}
            <span style={{ color: "#85837B", fontSize: 8 }}>v1.1.3</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 8px", borderRadius: 6, background: "#F5A524", color: "#0B0C10", fontWeight: 500 }}>
            <span>Overview</span><span>65.1 GB</span>
          </div>
          <div style={{ fontFamily: plexMono, fontSize: 8, letterSpacing: ".1em", color: "#85837B", padding: "8px 8px 2px" }}>CATEGORIES</div>
          {cats.map(([n, v]) => (
            <div key={n} style={catRow}>
              <span style={catName}>
                <span style={{ width: 7, height: 7, borderRadius: 2, border: "1px solid #F5A524", flex: "none" }} />
                {n}
              </span>
              <span style={{ color: "#85837B", flex: "none" }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: "auto", padding: "6px 8px 2px", display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 4, whiteSpace: "nowrap", fontSize: 9 }}>
              <span style={{ fontWeight: 500 }}>Macintosh HD</span><span style={{ color: "#85837B" }}>20.5 GB</span>
            </div>
            <div style={{ height: 3, borderRadius: 2, background: "#FF6B6B" }} />
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 0, padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600 }}>Overview</div>
            <div style={{ color: "#F5A524", fontSize: 9, paddingTop: 2 }}>Scanned 4 h ago · 7 categories · 4 changed</div>
          </div>
          <div style={{ ...box, padding: 10, gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 8 }}>
              <div>
                <div style={{ color: "#9A9890", fontSize: 9 }}>Safe to clean now, no data lost</div>
                <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.1 }}>65.1 GB</div>
                <div style={{ color: "#9A9890", fontSize: 9 }}>350 safe items · 2 need review</div>
              </div>
              <div className="sw-btn" style={{ display: "grid", flex: "none", borderRadius: 6, background: "#F5A524", color: "#0B0C10", fontWeight: 600, fontSize: 9 }}>
                <span className="sw-a" style={{ gridArea: "1 / 1", textAlign: "center", padding: "7px 10px" }}>Clean 350 safe items</span>
                <span className="sw-b" style={{ gridArea: "1 / 1", textAlign: "center", padding: "7px 10px" }}>✓ 65.1 GB freed</span>
              </div>
            </div>
            <div style={{ height: 5, borderRadius: 3, background: "#161922", overflow: "hidden" }}>
              <div className="sw-bar" style={{ height: "100%", width: "100%", display: "flex" }}>
                <span style={{ flex: 59.2, background: "#F5A524" }} />
                <span style={{ flex: 4.6, background: "#B07A22", marginLeft: 1 }} />
                <span style={{ flex: 1.3, background: "#7A5A22", marginLeft: 1 }} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, color: "#9A9890", fontSize: 8, whiteSpace: "nowrap" }}>
              <span>■ Cache 59.2 GB</span><span>■ Session 4.6 GB</span><span>■ Build 1.3 GB</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }}>
            <div style={box}>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 500 }}>
                <span>Free space</span><span style={{ fontFamily: plexMono, fontSize: 8, color: "#7BD88F" }}>● LIVE</span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>20.5 GB</div>
              <svg width="100%" height="44" viewBox="0 0 140 44" preserveAspectRatio="none">
                <line x1="0" y1="12" x2="140" y2="12" stroke="#E6C84F" strokeWidth="0.8" strokeDasharray="3 3" />
                <path className="sw-draw" d="M0 30 L60 30 L90 31 L100 6 L112 8 L114 24 L122 26 L128 34 L140 34" fill="none" stroke="#F5A524" strokeWidth="1.6" pathLength={100} />
              </svg>
            </div>
            <div style={box}>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 500 }}>
                <span>Git worktrees</span><span style={{ fontFamily: plexMono, fontSize: 8, color: "#F5A524" }}>● CHANGED</span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>276 GB</div>
              <div style={{ color: "#F5A524", fontSize: 9 }}>↑ 9.0 GB in 14 days</div>
              <div style={{ color: "#9A9890", fontSize: 9 }}>118 worktrees</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
