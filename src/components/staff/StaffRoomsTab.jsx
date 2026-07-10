import React from "react";
import { SectionHeading } from "../shared/Shell";

export default function StaffRoomsTab({ rooms, checkOutRoom }) {
  const statusColor = { empty: "#4c7a3f", booked: "#7c2d2d" };
  const statusBg = { empty: "#eaf1e3", booked: "#f5e6e0" };
  const emptyCount = rooms.filter((r) => r.status === "empty").length;
  return (
    <div>
      <SectionHeading eyebrow="Front desk" title="Room status" desc={`${emptyCount} of ${rooms.length} rooms currently available.`} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 22 }}>
        {rooms.map((r) => (
          <div key={r.number} className="hms-tag">
            <div className="hms-tag-ring" />
            <div className="hms-tag-body" style={{ background: r.status === "empty" ? "#fffdf7" : statusBg[r.status], borderColor: "#ddd1ae" }}>
              <div className="hms-mono" style={{ fontSize: 20, fontWeight: 600 }}>{r.number}</div>
              <div style={{ fontSize: 11, color: "#6b5f47", margin: "3px 0" }}>{r.type}</div>
              {r.guest && <div style={{ fontSize: 11, color: "#4a4232", marginBottom: 4 }}>{r.guest}</div>}
              <div style={{ fontSize: 10.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", color: statusColor[r.status], marginBottom: r.status === "booked" ? 8 : 0 }}>
                {r.status === "empty" ? "Available" : "Booked"}
              </div>
              {r.status === "booked" && (
                <button className="hms-btn ghost" style={{ padding: "3px 8px", fontSize: 10 }} onClick={() => checkOutRoom(r.number)}>Check out</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
