import React from "react";
import { SectionHeading } from "../shared/Shell";

export default function ActivityTab({ orders, guest, rooms }) {
  // Check if guestEmail matches, but also support parsing if legacy
  const myOrders = orders.filter((o) => o.guestEmail === guest.email);
  const myRooms = rooms.filter((r) => r.guest && r.guest.startsWith(guest.name));

  const statusStyle = {
    Placed: "#8a7d5f", // Legacy fallback
    Received: "#7c2d2d",
    Accepted: "#1c3a2e",
    Preparing: "#b9924f",
    Prepared: "#d97706",
    Delivered: "#4c7a3f",
    Served: "#4c7a3f" // Legacy fallback
  };

  return (
    <div>
      <SectionHeading eyebrow="Register" title="My activity" desc="Orders and room bookings placed under your name." />
      
      <div className="hms-serif" style={{ fontSize: 17, fontWeight: 600, marginBottom: 10 }}>Rooms</div>
      {myRooms.length === 0 && <div style={{ fontSize: 13, color: "#8a7d5f", marginBottom: 20 }}>No room booked yet.</div>}
      {myRooms.map((r) => (
        <div key={r.number} className="hms-card" style={{ marginBottom: 10, display: "flex", justifyContent: "space-between" }}>
          <span>Room <span className="hms-mono">{r.number}</span> — {r.type}</span>
          <span className="hms-mono">₹{r.rate}/night</span>
        </div>
      ))}

      <div className="hms-serif" style={{ fontSize: 17, fontWeight: 600, margin: "22px 0 10px" }}>Orders</div>
      {myOrders.length === 0 && <div style={{ fontSize: 13, color: "#8a7d5f" }}>No orders placed yet.</div>}
      {myOrders.slice().reverse().map((o) => {
        // Parse the option (e.g. "Dine-in", "Takeaway", "Delivered to Room") from guestName if present
        const match = o.guestName ? o.guestName.match(/(.*)\s\((Dine-in|Takeaway|Delivered to Room)\)/) : null;
        const typeOption = match ? match[2] : (o.roomNumber ? "Delivered to Room" : "Dine-in");

        return (
          <div key={o.id} className="hms-card" style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, alignItems: "center" }}>
              <span className="hms-mono" style={{ fontWeight: 600 }}>#{o.id}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: statusStyle[o.status] || "#6b5f47" }}>
                {o.status}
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
