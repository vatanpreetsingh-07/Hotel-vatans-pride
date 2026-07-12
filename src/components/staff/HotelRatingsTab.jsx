import React from "react";
import { SectionHeading } from "../shared/Shell";
import StarRow from "../shared/StarRow";

export default function HotelRatingsTab({ hotelRatings }) {
  const avg = hotelRatings.length ? (hotelRatings.reduce((s, r) => s + r.stars, 0) / hotelRatings.length) : 0;
  const dist = [5, 4, 3, 2, 1].map((n) => hotelRatings.filter((r) => r.stars === n).length);
  const max = Math.max(1, ...dist);
  return (
    <div>
      <SectionHeading eyebrow="Results" title="Store reviews" desc="Overall customer satisfaction across every custom order." />
      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 24 }}>
        <div className="hms-card" style={{ textAlign: "center" }}>
          <div className="hms-mono" style={{ fontSize: 40, fontWeight: 600 }}>{avg ? avg.toFixed(1) : "—"}</div>
          <div style={{ display: "flex", justifyContent: "center", margin: "8px 0" }}><StarRow value={Math.round(avg)} readOnly size={22} /></div>
          <div style={{ fontSize: 12, color: "#8a7d5f" }}>{hotelRatings.length} total rating{hotelRatings.length === 1 ? "" : "s"}</div>
        </div>
        <div className="hms-card">
          {[5, 4, 3, 2, 1].map((n, i) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span className="hms-mono" style={{ width: 12, fontSize: 12 }}>{n}</span>
              <div style={{ flex: 1, height: 8, background: "#efe6d1", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ width: `${(dist[i] / max) * 100}%`, height: "100%", background: "#b9924f" }} />
              </div>
              <span className="hms-mono" style={{ width: 20, fontSize: 12, textAlign: "right" }}>{dist[i]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hms-serif" style={{ fontSize: 17, fontWeight: 600, margin: "24px 0 10px" }}>Recent comments</div>
      {hotelRatings.length === 0 && <div style={{ fontSize: 13, color: "#8a7d5f" }}>No feedback yet.</div>}
      {hotelRatings.slice().reverse().map((r, i) => (
        <div key={i} className="hms-card" style={{ marginBottom: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontWeight: 600, fontSize: 13.5 }}>{r.guestName}</span>
            <StarRow value={r.stars} readOnly size={14} />
          </div>
          {r.comment && <div style={{ fontSize: 13, color: "#4a4232" }}>{r.comment}</div>}
          <div style={{ fontSize: 11, color: "#8a7d5f", marginTop: 4 }}>{r.date}</div>
        </div>
      ))}
    </div>
  );
}
