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

  const statusDisplay = {
    Received: "Design Approved",
    Accepted: "In Printing",
    Preparing: "Quality Check",
    Prepared: "Dispatched",
    Delivered: "Shipped & Completed",
    Placed: "Order Placed",
    Served: "Shipped & Completed"
  };

  const nextStatusAction = {
    Received: "Confirm Order",
    Accepted: "Start Printing",
    Preparing: "Set Dispatched",
    Prepared: "Complete Delivery",
  };

  const statusColors = {
    Received: "#7c2d2d",
    Accepted: "#1c3a2e",
    Preparing: "#b9924f",
    Prepared: "#d97706",
    Delivered: "#4c7a3f"
  };

  const optionLabels = {
    "Dine-in": "Standard Home Delivery",
    "Takeaway": "Self-Collection",
    "Delivered to Room": "Linked to Drop Slot",
    "dinein": "Standard Home Delivery",
    "takeaway": "Self-Collection",
    "room": "Linked to Drop Slot"
  };

  return (
    <div>
      <SectionHeading eyebrow="Print Shop" title="Design orders queue" desc="Every customized garment order placed by customers, most recent first." />
      {orders.length === 0 && <div style={{ fontSize: 13, color: "#8a7d5f" }}>No orders placed yet.</div>}
      {orders.slice().reverse().map((o) => {
        // Parse option from guestName parenthetical
        const match = o.guestName ? o.guestName.match(/(.*)\s\(([^)]+)\)/) : null;
        const name = match ? match[1] : o.guestName;
        const rawOption = match ? match[2].split(" - ")[0] : (o.roomNumber ? "room" : "dinein");
        const typeOption = optionLabels[rawOption] || rawOption;

        return (
          <div key={o.id} className="hms-card" style={{ marginBottom: 14, borderLeft: `4px solid ${statusColors[o.status] || "#ddd1ae"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, alignItems: "center" }}>
              <span className="hms-mono" style={{ fontWeight: 600 }}>Order ID #{o.id}</span>
              <span style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em", color: statusColors[o.status] || "#6b5f47" }}>
                {statusDisplay[o.status] || o.status}
              </span>
            </div>
            
            <div style={{ fontSize: 13, color: "#4a4232", marginBottom: 6, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
              <span style={{ fontWeight: 600 }}>{name}</span>
              <span style={{ fontSize: 10, background: "#f4eee0", border: "1px solid #ddd1ae", padding: "2px 6px", borderRadius: 4, fontWeight: 600, color: "#6b5f47" }}>
                {typeOption}
              </span>
              {o.roomNumber && (
                <span className="hms-mono" style={{ fontSize: 11, color: "#b9924f", fontWeight: 600 }}>
                  Drop Slot #{o.roomNumber}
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
                  Mark: {nextStatusAction[o.status] || nextStatus[o.status]}
                </button>
              ) : (
                <span style={{ fontSize: 12, color: "#4c7a3f", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                  Completed ✓
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
