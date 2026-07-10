import React, { useState } from "react";
import { MENU_ITEMS } from "../../data/seedData";
import { SectionHeading } from "../shared/Shell";
import PaymentModal from "../shared/PaymentModal";

const dishImages = {
  1: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80", // Paneer Tikka Masala
  2: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=400&q=80", // Butter Chicken
  3: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=400&q=80", // Dal Makhani (Indian curry/dal)
  4: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=400&q=80", // Tandoori Roti (Indian flatbread and curry)
  5: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80", // Garlic Naan
  6: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80", // Veg Biryani
  7: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=400&q=80", // Chicken Biryani
  8: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=400&q=80", // Cold Coffee
  9: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80", // Masala Chai
  10: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=400&q=80", // Gulab Jamun (Dessert sweet)
  11: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=400&q=80", // Continental Breakfast
  12: "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=400&q=80", // Club Sandwich
};

function getFallbackImage(item) {
  if (item.category === "Beverages") return "/cafe.png";
  return "/dish.png";
}

export default function MenuTab({ addToOrder, cart, placeOrder, rooms, guest }) {
  const [category, setCategory] = useState("All");
  const cats = ["All", ...Array.from(new Set(MENU_ITEMS.map((m) => m.category)))];
  const items = category === "All" ? MENU_ITEMS : MENU_ITEMS.filter((m) => m.category === category);
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const myRoom = rooms.find((r) => r.guest && r.guest.startsWith(guest.name));
  const [orderOption, setOrderOption] = useState(myRoom ? "room" : "dinein");
  const [payMethod, setPayMethod] = useState(myRoom ? "charge_room" : "pay_now");
  const [showPayment, setShowPayment] = useState(false);

  return (
    <div>
      <SectionHeading eyebrow="Dining" title="Menu" desc="Order from the kitchen — delivered to your room or held at the desk." />
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {cats.map((c) => (
          <button key={c} onClick={() => setCategory(c)} className="hms-btn ghost" style={{ padding: "6px 14px", background: category === c ? "#e9dfc4" : "transparent" }}>{c}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24 }}>
        <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
          {items.map((m) => (
            <div key={m.id} className="hms-card" style={{ display: "flex", gap: 16, alignItems: "center" }}>
              {/* Left Side: Food Image */}
              <img
                src={dishImages[m.id]}
                alt={m.name}
                onError={(e) => { e.target.src = getFallbackImage(m); }}
                style={{ width: 85, height: 85, objectFit: "cover", borderRadius: 4, border: "1px solid #ddd1ae", flexShrink: 0 }}
              />
              
              {/* Middle: Name & Description */}
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 10, height: 10, border: "1.5px solid " + (m.veg ? "#4c7a3f" : "#7c2d2d"), display: "inline-block", flexShrink: 0 }}>
                    <span style={{ display: "block", width: 5, height: 5, margin: "1.5px auto", borderRadius: "50%", background: m.veg ? "#4c7a3f" : "#7c2d2d" }} />
                  </span>
                  <span className="hms-serif" style={{ fontSize: 16.5, fontWeight: 600 }}>{m.name}</span>
                </div>
                <div style={{ fontSize: 12.5, color: "#6b5f47", marginTop: 4, lineHeight: 1.4 }}>{m.desc}</div>
              </div>

              {/* Right Side: Price & Action */}
              <div style={{ textAlign: "right", flexShrink: 0, minWidth: 80 }}>
                <div className="hms-mono" style={{ fontWeight: 600, marginBottom: 6 }}>₹{m.price}</div>
                <button className="hms-btn brass" style={{ padding: "6px 12px" }} onClick={() => addToOrder(m)}>Add</button>
              </div>
            </div>
          ))}
        </div>
        <div>
          <div className="hms-card" style={{ position: "sticky", top: 16 }}>
            <div className="hms-serif" style={{ fontSize: 17, fontWeight: 600, marginBottom: 10 }}>Your order</div>
            {cart.length === 0 && <div style={{ fontSize: 13, color: "#8a7d5f" }}>No items yet — add dishes from the menu.</div>}
            
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {cart.map((c) => (
                <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px dashed #e5dabc" }}>
                  <img
                    src={dishImages[c.id]}
                    alt={c.name}
                    onError={(e) => { e.target.src = getFallbackImage(c); }}
                    style={{ width: 28, height: 28, objectFit: "cover", borderRadius: "50%", border: "1px solid #ddd1ae", flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, fontSize: 13.5 }}>
                    <div style={{ fontWeight: 500 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: "#6b5f47" }}>{c.qty} × ₹{c.price}</div>
                  </div>
                  <span className="hms-mono" style={{ fontSize: 13.5, fontWeight: 600 }}>₹{c.price * c.qty}</span>
                </div>
              ))}
            </div>

            {cart.length > 0 && (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontWeight: 600 }}>
                  <span>Total</span><span className="hms-mono">₹{total}</span>
                </div>

                <div style={{ marginTop: 14, marginBottom: 14 }}>
                  <label className="hms-label">Order Type</label>
                  <select 
                    className="hms-select"
                    value={orderOption}
                    onChange={(e) => {
                      const opt = e.target.value;
                      setOrderOption(opt);
                      if (opt !== "room") {
                        setPayMethod("pay_now");
                      } else {
                        setPayMethod("charge_room");
                      }
                    }}
                    style={{ fontSize: 13, padding: "8px 10px" }}
                  >
                    <option value="dinein">🍽️ Dine-in</option>
                    <option value="takeaway">🥡 Takeaway</option>
                    <option value="room" disabled={!myRoom}>
                      🛏️ Delivered to Room {myRoom ? `(${myRoom.number})` : "(No Booking)"}
                    </option>
                  </select>
                </div>

                {/* Payment Option Selector */}
                <div style={{ marginBottom: 14 }}>
                  <label className="hms-label">Payment Method</label>
                  <select
                    className="hms-select"
                    value={payMethod}
                    onChange={(e) => setPayMethod(e.target.value)}
                    style={{ fontSize: 13, padding: "8px 10px" }}
                  >
                    <option value="pay_now">💳 Pay Now (Card/UPI)</option>
                    {myRoom && <option value="charge_room">🏨 Charge to Room {myRoom.number}</option>}
                  </select>
                </div>

                <div style={{ fontSize: 11.5, color: "#6b5f47", marginBottom: 12 }}>
                  {orderOption === "room" && myRoom && `Delivered to Room ${myRoom.number}`}
                  {orderOption === "dinein" && "Served at the Hotel Restaurant"}
                  {orderOption === "takeaway" && "Packaged for desk pickup"}
                  {" · "}
                  <span style={{ fontWeight: 600, color: payMethod === "pay_now" ? "#b9924f" : "#1c3a2e" }}>
                    {payMethod === "pay_now" ? "Pay Now online" : `Charged to Room ${myRoom?.number}`}
                  </span>
                </div>

                <button
                  className="hms-btn"
                  style={{ width: "100%" }}
                  onClick={() => {
                    if (payMethod === "pay_now") {
                      setShowPayment(true);
                    } else {
                      placeOrder(orderOption, null);
                    }
                  }}
                >
                  Place order
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {showPayment && (
        <PaymentModal
          amount={total}
          purpose={`Food Order (${cart.map((c) => `${c.name} x${c.qty}`).join(", ")})`}
          onClose={() => setShowPayment(false)}
          onSuccess={(details) => {
            setShowPayment(false);
            placeOrder(orderOption, details);
          }}
        />
      )}
    </div>
  );
}
