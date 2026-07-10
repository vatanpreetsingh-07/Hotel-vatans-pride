import React, { useState } from "react";
import { SectionHeading } from "../shared/Shell";
import PaymentModal from "../shared/PaymentModal";

const roomTypeDetails = {
  Standard: {
    image: "https://images.unsplash.com/photo-1611891487122-2075b96244e1?auto=format&fit=crop&w=600&q=80",
    desc: "Cozy and elegant room featuring a comfortable queen-size bed, work desk, high-speed Wi-Fi, and clean modern amenities.",
    amenities: ["Queen Bed", "Free Wi-Fi", "Work Desk", "Air Conditioning"]
  },
  Deluxe: {
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
    desc: "Spacious and premium rooms equipped with a king-size bed, lounge seating, mini-fridge, beautiful city view, and luxury toiletries.",
    amenities: ["King Bed", "Mini Bar", "City View", "Smart TV"]
  },
  Suite: {
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80",
    desc: "Our signature luxury suites offering a separate living area, king-size bedroom, premium jacuzzi access, scenic balcony views, and butler service.",
    amenities: ["Living Area", "Private Jacuzzi", "Scenic Balcony", "Butler Service"]
  }
};

export default function RoomsTab({ rooms, bookRoom, guest }) {
  const [selected, setSelected] = useState(null);
  const [payMethod, setPayMethod] = useState("pay_now"); // pay_now | pending
  const [showPayment, setShowPayment] = useState(false);
  const statusColor = { empty: "#4c7a3f", booked: "#7c2d2d" };
  const statusBg = { empty: "#eaf1e3", booked: "#f5e6e0" };

  // Group rooms by type
  const roomGroups = rooms.reduce((acc, r) => {
    if (!acc[r.type]) acc[r.type] = [];
    acc[r.type].push(r);
    return acc;
  }, {});

  return (
    <div>
      <SectionHeading eyebrow="Stay" title="Room booking" desc="Pick an available room to reserve it under your name." />
      
      <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        {Object.entries(roomTypeDetails).map(([type, details]) => {
          const typeRooms = roomGroups[type] || [];
          if (typeRooms.length === 0) return null;

          return (
            <div key={type} className="hms-card" style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 28, padding: 22 }}>
              {/* Left Side: Room Type Image & Info */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <img 
                  src={details.image} 
                  alt={`${type} Room`} 
                  onError={(e) => { e.target.src = "/room.png"; }}
                  style={{ width: "100%", height: 170, objectFit: "cover", borderRadius: 6, border: "1px solid #ddd1ae" }}
                />
                <div>
                  <h3 className="hms-serif" style={{ fontSize: 19, margin: "0 0 6px 0", color: "#3a1c2e" }}>{type} Room</h3>
                  <p style={{ fontSize: 12.5, color: "#6b5f47", margin: "0 0 10px 0", lineHeight: 1.5 }}>{details.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {details.amenities.map((a) => (
                      <span key={a} style={{ fontSize: 10, background: "#f4eee0", border: "1px solid #ddd1ae", padding: "3px 8px", borderRadius: 12, color: "#6b5f47" }}>{a}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side: Key Tag List */}
              <div>
                <div className="hms-mono" style={{ fontSize: 11, color: "#b9924f", letterSpacing: "0.1em", marginBottom: 14, fontWeight: 600 }}>AVAILABLE KEY TAGS (SELECT TO BOOK)</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                  {typeRooms.map((r) => (
                    <div key={r.number} className="hms-tag" onClick={() => r.status === "empty" && setSelected(r.number)}>
                      <div className="hms-tag-ring" />
                      <div
                        className="hms-tag-body"
                        style={{
                          background: r.status === "empty" ? "#fffdf7" : statusBg[r.status],
                          borderColor: selected === r.number ? "#b9924f" : "#ddd1ae",
                          borderWidth: selected === r.number ? 2.5 : 1.5,
                          width: 100,
                          padding: "12px 6px 10px"
                        }}
                      >
                        <div className="hms-mono" style={{ fontSize: 18, fontWeight: 600 }}>{r.number}</div>
                        <div className="hms-mono" style={{ fontSize: 10, margin: "2px 0 4px" }}>₹{r.rate}/night</div>
                        <div style={{ fontSize: 9.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", color: statusColor[r.status] }}>
                          {r.status === "empty" ? "Available" : "Booked"}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selected && (() => {
        const room = rooms.find((r) => r.number === selected);
        const rate = room ? room.rate : 0;
        return (
          <div className="hms-card" style={{ maxWidth: 400, marginTop: 26, border: "1.5px solid #b9924f" }}>
            <div className="hms-serif" style={{ fontSize: 17, fontWeight: 600, marginBottom: 10 }}>Confirm reservation — Room {selected}</div>
            <div style={{ fontSize: 13, color: "#6b5f47", marginBottom: 14 }}>Booked under {guest.name} ({guest.email})</div>
            
            {/* Payment Method Selector */}
            <div style={{ marginBottom: 16 }}>
              <label className="hms-label">Payment Option</label>
              <select
                className="hms-select"
                value={payMethod}
                onChange={(e) => setPayMethod(e.target.value)}
                style={{ fontSize: 13, padding: "8px 10px" }}
              >
                <option value="pay_now">💳 Pay Now (Card / UPI) - ₹{rate.toLocaleString()}</option>
                <option value="pending">🏨 Pay at Check-In (Pending)</option>
              </select>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button
                className="hms-btn brass"
                onClick={() => {
                  if (payMethod === "pay_now") {
                    setShowPayment(true);
                  } else {
                    bookRoom(selected, null);
                    setSelected(null);
                  }
                }}
              >
                Confirm booking
              </button>
              <button className="hms-btn ghost" onClick={() => setSelected(null)}>Cancel</button>
            </div>
          </div>
        );
      })()}

      {showPayment && (() => {
        const room = rooms.find((r) => r.number === selected);
        const rate = room ? room.rate : 0;
        return (
          <PaymentModal
            amount={rate}
            purpose={`Room Booking (Room ${selected} - ${room?.type})`}
            onClose={() => setShowPayment(false)}
            onSuccess={(details) => {
              setShowPayment(false);
              bookRoom(selected, details);
              setSelected(null);
            }}
          />
        );
      })()}
    </div>
  );
}
