import React from "react";
import { SectionHeading } from "../shared/Shell";

export default function ActivityTab({ orders, guest, rooms }) {
  // Check if guestEmail matches
  const myOrders = orders.filter((o) => o.guestEmail === guest.email);
  const myRooms = rooms.filter((r) => r.guest && r.guest.startsWith(guest.name));

  const statusStyle = {
    Placed: "#8a7d5f", // Legacy
    Received: "#7c2d2d", // Design Received
    Accepted: "#1c3a2e", // Order Confirmed
    Preparing: "#b9924f", // Printing & Packaging
    Prepared: "#d97706", // Quality Passed
    Delivered: "#4c7a3f", // Shipped / Delivered
    Served: "#4c7a3f" // Legacy
  };

  const statusDisplay = {
    Placed: "Order Placed",
    Received: "Design Received",
    Accepted: "Order Confirmed",
    Preparing: "Printing & Packaging",
    Prepared: "Quality Passed / Dispatched",
    Delivered: "Shipped / Delivered",
    Served: "Shipped / Delivered"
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
      <SectionHeading eyebrow="Account Ledger" title="My custom orders" desc="Track your custom name designs and exclusive drop reservations." />
      
      <div className="hms-serif" style={{ fontSize: 17, fontWeight: 600, marginBottom: 10 }}>Drop Slot Reservations</div>
      {myRooms.length === 0 && <div style={{ fontSize: 13, color: "#8a7d5f", marginBottom: 20 }}>No drop slots reserved yet.</div>}
      {myRooms.map((r) => (
        <div key={r.number} className="hms-card" style={{ marginBottom: 10, display: "flex", justifyContent: "space-between" }}>
          <span>Drop Slot <span className="hms-mono">#{r.number}</span> — {r.type} Series</span>
          <span className="hms-mono">₹{r.rate} (Deposit Secured)</span>
        </div>
      ))}

      <div className="hms-serif" style={{ fontSize: 17, fontWeight: 600, margin: "22px 0 10px" }}>Custom Apparel Orders</div>
      {myOrders.length === 0 && <div style={{ fontSize: 13, color: "#8a7d5f" }}>No custom orders placed yet.</div>}
      {myOrders.slice().reverse().map((o) => {
        // Parse the option from guestName if present
        const match = o.guestName ? o.guestName.match(/(.*)\s\(([^)]+)\)/) : null;
        let typeOption = "Standard Home Delivery";
        if (match) {
          const innerText = match[2];
          // innerText might be "Dine-in - Paid via ..." or "takeaway" etc.
          const firstPart = innerText.split(" - ")[0];
          typeOption = optionLabels[firstPart] || firstPart;
        } else if (o.roomNumber) {
          typeOption = "Linked to Drop Slot";
        }

        return (
          <div key={o.id} className="hms-card" style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, alignItems: "center" }}>
              <span className="hms-mono" style={{ fontWeight: 600 }}>Order ID #{o.id}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: statusStyle[o.status] || "#6b5f47" }}>
                {statusDisplay[o.status] || o.status}
              </span>
            </div>
            
            <div style={{ fontSize: 13, color: "#4a4232" }}>
              {o.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}
            </div>
            
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12.5, alignItems: "center" }}>
              <span style={{ color: "#6b5f47" }}>
                {o.time} <span style={{ opacity: 0.5 }}>•</span> <span style={{ fontWeight: 500 }}>{typeOption}</span>
              </span>
              <span className="hms-mono" style={{ fontWeight: 600 }}>₹{o.total}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
