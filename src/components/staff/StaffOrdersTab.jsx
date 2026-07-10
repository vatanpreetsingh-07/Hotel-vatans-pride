import React from "react";
import { SectionHeading } from "../shared/Shell";

export default function StaffOrdersTab({ orders, advanceOrder }) {
  const nextStatus = {
    Placed: "Received", // Legacy
    Received: "Accepted",
    Accepted: "Preparing",
    Preparing: "Prepared",
    Prepared: "Delivered",
    Served: "Delivered" // Legacy
  };

  const statusColors = {
    Received: "#7c2d2d",
    Accepted: "#3a1c2e",
    Preparing: "#b9924f",
    Prepared: "#d97706",
    Delivered: "#4c7a3f"
  };

  return (
    <div>
      <SectionHeading eyebrow="Kitchen" title="Orders" desc="Every order placed by a guest, most recent first." />
      {orders.length === 0 && <div style={{ fontSize: 13, color: "#8a7d5f" }}>No orders placed yet.</div>}
      {orders.slice().reverse().map((o) => {
        // Parse the option (e.g. "Dine-in", "Takeaway", "Delivered to Room") from guestName if present
        const match = o.guestName ? o.guestName.match(/(.*)\s\((Dine-in|Takeaway|Delivered to Room)\)/) : null;
        const name = match ? match[1] : o.guestName;
        const typeOption = match ? match[2] : (o.roomNumber ? "Delivered to Room" : "Dine-in");

        return (
          <div key={o.id} className="hms-card" style={{ marginBottom: 14, borderLeft: `4px solid ${statusColors[o.status] || "#ddd1ae"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, alignItems: "center" }}>
              <span className="hms-mono" style={{ fontWeight: 600 }}>#{o.id}</span>
              <span style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em", color: statusColors[o.status] || "#6b5f47" }}>
                {o.status}
              </span>
            </div>
            
            <div style={{ fontSize: 13, color: "#4a4232", marginBottom: 6, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
              <span style={{ fontWeight: 600 }}>{name}</span>
              <span style={{ fontSize: 10, background: "#f4eee0", border: "1px solid #ddd1ae", padding: "2px 6px", borderRadius: 4, fontWeight: 600, color: "#6b5f47" }}>
                {typeOption}
              </span>
              {o.roomNumber && (
                <span className="hms-mono" style={{ fontSize: 11, color: "#b9924f", fontWeight: 600 }}>
                  Room {o.roomNumber}
                </span>
              )}
            </div>

            <div style={{ fontSize: 13, color: "#4a4232", background: "#fffdf7", padding: "8px 10px", borderRadius: 4, border: "1px solid #eee", margin: "8px 0" }}>
              {o.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <span className="hms-mono" style={{ fontWeight: 600 }}>Total: ₹{o.total}</span>
              {nextStatus[o.status] ? (
                <button className="hms-btn brass" style={{ padding: "6px 14px", fontSize: 12 }} onClick={() => advanceOrder(o.id)}>
                  Mark {nextStatus[o.status]}
                </button>
              ) : (
                <span style={{ fontSize: 12, color: "#4c7a3f", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                  Delivered ✓
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
