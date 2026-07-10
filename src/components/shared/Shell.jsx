import React from "react";

export function Shell({ title, subtitle, tabs, active, onTab, onLogout, children }) {
  return (
    <div className="hms" style={{ display: "flex" }}>
      <div style={{ width: 220, minHeight: "100vh", background: "#1c3a2e", padding: "26px 16px", display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: 30 }}>
          <div className="hms-mono" style={{ fontSize: 10, letterSpacing: "0.2em", color: "#b9924f" }}>HOTEL VATAN'S PRIDE</div>
          <div className="hms-serif" style={{ color: "#f4eee0", fontSize: 20, fontWeight: 600 }}>{title}</div>
          <div style={{ color: "#a8b8ae", fontSize: 12, marginTop: 4 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => onTab(t.key)}
              className="hms-btn"
              style={{
                textAlign: "left",
                border: "none",
                textTransform: "none",
                letterSpacing: 0,
                fontWeight: active === t.key ? 600 : 400,
                background: active === t.key ? "#b9924f" : "transparent",
                color: active === t.key ? "#241f1a" : "#e7e0cd",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button onClick={onLogout} className="hms-btn ghost" style={{ color: "#e7e0cd", borderColor: "#3a5548" }}>Sign out</button>
      </div>
      <div style={{ flex: 1, padding: "28px 36px", maxWidth: 1100 }}>{children}</div>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, desc }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div className="hms-mono" style={{ fontSize: 11, letterSpacing: "0.2em", color: "#b9924f", marginBottom: 4 }}>{eyebrow}</div>
      <h2 className="hms-serif" style={{ fontSize: 26, margin: 0, color: "#1c3a2e" }}>{title}</h2>
      {desc && <div style={{ fontSize: 13, color: "#6b5f47", marginTop: 6 }}>{desc}</div>}
    </div>
  );
}
