import React, { useState } from "react";
import { MENU_ITEMS } from "../../data/seedData";
import { SectionHeading } from "../shared/Shell";
import PaymentModal from "../shared/PaymentModal";

const apparelImages = {
  1: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80", // Classic Tee
  2: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=400&q=80", // Oversized Tee
  3: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400&q=80", // Cozy Hoodie
  4: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=400&q=80", // Vintage Wash Tee
  5: "https://images.unsplash.com/photo-1556821840-416f2122a2f3?auto=format&fit=crop&w=400&q=80", // Classic Sweatshirt
  6: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80", // Crop Tee
  7: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=400&q=80", // Henley Tee
  8: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80", // Canvas Tote
  9: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=400&q=80", // Snapback Cap
  10: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=400&q=80", // Joggers
};

const COLORS = [
  { name: "Ink Black", hex: "#121212", textHex: "#ffffff" },
  { name: "Pure White", hex: "#ffffff", textHex: "#121212" },
  { name: "Crimson Red", hex: "#8b1e1e", textHex: "#ffffff" },
  { name: "Navy Blue", hex: "#1b2d4f", textHex: "#ffffff" },
  { name: "Forest Green", hex: "#1c3d27", textHex: "#ffffff" }
];

const SIZES = ["S", "M", "L", "XL", "XXL"];

export default function MenuTab({ addToOrder, cart, placeOrder, rooms, guest }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedBase, setSelectedBase] = useState(MENU_ITEMS[0]);
  
  // Customization States
  const [customText, setCustomText] = useState("2V");
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [selectedSize, setSelectedSize] = useState("L");

  // Customer Checkout Details
  const [checkoutName, setCheckoutName] = useState("");
  const [checkoutEmail, setCheckoutEmail] = useState("");

  const categories = ["All", ...Array.from(new Set(MENU_ITEMS.map((m) => m.category)))];
  const items = activeCategory === "All" ? MENU_ITEMS : MENU_ITEMS.filter((m) => m.category === activeCategory);
  
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const myRoom = rooms.find((r) => r.guest && r.guest.startsWith(guest.name));
  
  const [orderOption, setOrderOption] = useState(myRoom ? "room" : "dinein");
  const [payMethod, setPayMethod] = useState(myRoom ? "charge_room" : "pay_now");
  const [showPayment, setShowPayment] = useState(false);

  const handleAdd = () => {
    // Construct the customized item name containing customization options
    const customizedItem = {
      ...selectedBase,
      name: `${selectedBase.name} (${selectedColor.name} / ${selectedSize} / Print: "${customText.trim() || "None"}")`,
      customText: customText.trim(),
      color: selectedColor.name,
      size: selectedSize
    };
    addToOrder(customizedItem);
  };

  const isHoodie = selectedBase.name.toLowerCase().includes("hoodie") || selectedBase.name.toLowerCase().includes("sweatshirt");
  const isCap = selectedBase.name.toLowerCase().includes("cap");
  const isTote = selectedBase.name.toLowerCase().includes("tote") || selectedBase.name.toLowerCase().includes("bag");

  return (
    <div>
      <SectionHeading 
        eyebrow="T-Shirt Studio" 
        title="Customizer & Shop" 
        desc="Choose a base item, customize with your name/text, pick colors, sizes, and review your live dynamic print mockup." 
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: 28, alignItems: "start" }}>
        
        {/* LEFT COLUMN: PRODUCT SELECTION & LIVE PREVIEW CUSTOMIZER */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          
          {/* Customizer Module */}
          <div className="hms-card" style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 24, border: "2px solid #b9924f" }}>
            
            {/* Visual Vector Preview */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#f4eee0", borderRadius: 6, padding: 16 }}>
              <div className="hms-mono" style={{ fontSize: 10, color: "#b9924f", letterSpacing: "0.15em", marginBottom: 12, fontWeight: 600 }}>LIVE PRINT PREVIEW</div>
              
              <div style={{ width: "100%", height: 220, position: "relative" }}>
                {isHoodie && (
                  <svg viewBox="0 0 200 200" width="100%" height="220" style={{ display: "block", margin: "auto" }}>
                    <path d="M 50 40 L 75 40 L 100 20 L 125 40 L 150 40 L 190 75 L 165 100 L 152 90 L 152 180 L 48 180 L 48 90 L 35 100 L 10 75 Z" fill={selectedColor.hex} stroke="#b9924f" strokeWidth="2.5" strokeLinejoin="round" />
                    <path d="M 75 40 Q 100 65 125 40" fill="none" stroke="#b9924f" strokeWidth="2.5" />
                    <path d="M 75 40 Q 100 15 100 20 Q 100 15 125 40" fill="none" stroke="#b9924f" strokeWidth="2" />
                    <path d="M 70 145 L 130 145 L 120 115 L 80 115 Z" fill="none" stroke="#b9924f" strokeWidth="1.5" />
                    <text x="100" y="100" fontFamily="'IBM Plex Mono', monospace" fontSize="12" fontWeight="bold" fill={selectedColor.textHex} textAnchor="middle" letterSpacing="1">{customText.toUpperCase() || "NAME"}</text>
                  </svg>
                )}
                {isCap && (
                  <svg viewBox="0 0 200 200" width="100%" height="220" style={{ display: "block", margin: "auto" }}>
                    <path d="M 40 120 C 40 60, 160 60, 160 120 L 180 125 C 180 135, 140 135, 130 130 L 70 130 L 40 120 Z" fill={selectedColor.hex} stroke="#b9924f" strokeWidth="2.5" strokeLinejoin="round" />
                    <path d="M 130 130 C 130 145, 70 145, 60 135" fill="none" stroke="#b9924f" strokeWidth="2" />
                    <text x="100" y="105" fontFamily="'IBM Plex Mono', monospace" fontSize="11" fontWeight="bold" fill={selectedColor.textHex} textAnchor="middle" letterSpacing="1">{customText.toUpperCase() || "NAME"}</text>
                  </svg>
                )}
                {isTote && (
                  <svg viewBox="0 0 200 200" width="100%" height="220" style={{ display: "block", margin: "auto" }}>
                    <path d="M 80 60 C 80 30, 120 30, 120 60" fill="none" stroke="#b9924f" strokeWidth="3" />
                    <path d="M 55 60 L 145 60 L 135 170 L 65 170 Z" fill={selectedColor.hex} stroke="#b9924f" strokeWidth="2.5" strokeLinejoin="round" />
                    <text x="100" y="115" fontFamily="'IBM Plex Mono', monospace" fontSize="13" fontWeight="bold" fill={selectedColor.textHex} textAnchor="middle" letterSpacing="1">{customText.toUpperCase() || "NAME"}</text>
                  </svg>
                )}
                {!isHoodie && !isCap && !isTote && (
                  <svg viewBox="0 0 200 200" width="100%" height="220" style={{ display: "block", margin: "auto" }}>
                    <path d="M 50 20 L 70 20 C 73 30, 127 30, 130 20 L 150 20 L 190 55 L 165 80 L 152 70 L 152 180 L 48 180 L 48 70 L 35 80 L 10 55 Z" fill={selectedColor.hex} stroke="#b9924f" strokeWidth="2.5" strokeLinejoin="round" />
                    <path d="M 70 20 C 80 32, 120 32, 130 20" fill="none" stroke="#b9924f" strokeWidth="2.5" />
                    <text x="100" y="90" fontFamily="'IBM Plex Mono', monospace" fontSize="13" fontWeight="bold" fill={selectedColor.textHex} textAnchor="middle" letterSpacing="1">{customText.toUpperCase() || "NAME"}</text>
                  </svg>
                )}
              </div>

              <div style={{ marginTop: 8, fontSize: 12, color: "#6b5f47" }}>{selectedColor.name}</div>
            </div>

            {/* Customizer Option Settings */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <h3 className="hms-serif" style={{ fontSize: 20, color: "#1c3a2e", margin: "0 0 4px 0" }}>{selectedBase.name}</h3>
                <p style={{ fontSize: 13, color: "#6b5f47", margin: 0 }}>{selectedBase.desc}</p>
                <div className="hms-mono" style={{ fontSize: 18, fontWeight: 700, color: "#1c3a2e", marginTop: 8 }}>₹{selectedBase.price}</div>
              </div>

              {/* Custom Text Print */}
              <div>
                <label className="hms-label">Printed Name / Text (Max 15 chars)</label>
                <input 
                  className="hms-input"
                  style={{ textTransform: "uppercase" }}
                  maxLength={15}
                  value={customText} 
                  onChange={(e) => setCustomText(e.target.value)} 
                  placeholder="Enter text to print"
                />
              </div>

              {/* Color swatches */}
              <div>
                <label className="hms-label">Fabric Color</label>
                <div style={{ display: "flex", gap: 10 }}>
                  {COLORS.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c)}
                      title={c.name}
                      style={{
                        width: 28, height: 28, borderRadius: "50%",
                        backgroundColor: c.hex, cursor: "pointer",
                        border: selectedColor.name === c.name ? "3px solid #b9924f" : "1.5px solid #ddd1ae",
                        boxShadow: selectedColor.name === c.name ? "0 0 6px rgba(0,0,0,0.2)" : "none"
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Size selectors */}
              <div>
                <label className="hms-label">Select Size</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {SIZES.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className="hms-btn ghost"
                      style={{
                        padding: "6px 12px", minWidth: 42,
                        backgroundColor: selectedSize === sz ? "#b9924f" : "transparent",
                        color: selectedSize === sz ? "#121212" : "#1c3a2e",
                        borderColor: selectedSize === sz ? "#b9924f" : "#ddd1ae",
                      }}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <button className="hms-btn brass" style={{ width: "100%", marginTop: 8 }} onClick={handleAdd}>
                Add Customized to Cart
              </button>
            </div>

          </div>

          {/* Catalog Listing */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div className="hms-mono" style={{ fontSize: 11, color: "#b9924f", letterSpacing: "0.15em", fontWeight: 600 }}>SELECT BASE BASE GARMENT</div>
              <div style={{ display: "flex", gap: 6 }}>
                {categories.map((cat) => (
                  <button 
                    key={cat} 
                    onClick={() => setActiveCategory(cat)} 
                    className="hms-btn ghost" 
                    style={{ padding: "4px 10px", fontSize: 11, background: activeCategory === cat ? "#e9dfc4" : "transparent" }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {items.map((m) => (
                <div 
                  key={m.id} 
                  onClick={() => {
                    setSelectedBase(m);
                    setCustomText("2V");
                  }}
                  className="hms-card" 
                  style={{ 
                    display: "flex", gap: 14, alignItems: "center", cursor: "pointer",
                    border: selectedBase.id === m.id ? "2px solid #b9924f" : "1.5px solid #ddd1ae",
                    background: selectedBase.id === m.id ? "#fffdf7" : "#ffffff",
                    transition: "all 0.15s ease"
                  }}
                >
                  <img
                    src={apparelImages[m.id]}
                    alt={m.name}
                    style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 4, border: "1px solid #ddd1ae" }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "#1c3a2e" }}>{m.name}</div>
                    <div className="hms-mono" style={{ fontSize: 13, fontWeight: 700, color: "#b9924f", marginTop: 2 }}>₹{m.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: CURRENT CART & ORDER PLACEMENT */}
        <div>
          <div className="hms-card" style={{ position: "sticky", top: 16, border: "1.5px solid #ddd1ae" }}>
            <div className="hms-serif" style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Your Cart</div>
            {cart.length === 0 && (
              <div style={{ fontSize: 13, color: "#8a7d5f", padding: "16px 0", textAlign: "center" }}>
                Cart is empty. Customize some items above to build your order!
              </div>
            )}
            
            {cart.length > 0 && (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: "250px", overflowY: "auto", marginBottom: 14 }}>
                  {cart.map((c, idx) => (
                    <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 10, paddingBottom: 8, borderBottom: "1px dashed #e5dabc" }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: "50%", background: "#f4eee0",
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16
                      }}>
                        👕
                      </div>
                      <div style={{ flex: 1, fontSize: 13 }}>
                        <div style={{ fontWeight: 600, color: "#1c3a2e" }}>{c.name.split(" (")[0]}</div>
                        <div style={{ fontSize: 11.5, color: "#6b5f47", marginTop: 2 }}>
                          {c.name.substring(c.name.indexOf("(") + 1, c.name.indexOf(")"))}
                        </div>
                        <div style={{ fontSize: 11, color: "#9c8862", marginTop: 2 }}>{c.qty} × ₹{c.price}</div>
                      </div>
                      <span className="hms-mono" style={{ fontSize: 13.5, fontWeight: 600 }}>₹{c.price * c.qty}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 15, marginBottom: 14 }}>
                  <span>Total Amount</span>
                  <span className="hms-mono" style={{ color: "#1c3a2e" }}>₹{total}</span>
                </div>

                {/* Customer Contact Details */}
                <div style={{ marginBottom: 12 }}>
                  <label className="hms-label">Your Full Name *</label>
                  <input
                    required
                    className="hms-input"
                    value={checkoutName}
                    onChange={(e) => setCheckoutName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    style={{ fontSize: 13, padding: "8px 10px" }}
                  />
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label className="hms-label">Your Email Address *</label>
                  <input
                    required
                    type="email"
                    className="hms-input"
                    value={checkoutEmail}
                    onChange={(e) => setCheckoutEmail(e.target.value)}
                    placeholder="e.g. rahul@example.com"
                    style={{ fontSize: 13, padding: "8px 10px" }}
                  />
                </div>

                {/* Delivery Option */}
                <div style={{ marginBottom: 14 }}>
                  <label className="hms-label">Fulfillment Option</label>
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
                    <option value="dinein">📦 Standard Home Delivery (UPI/Card)</option>
                    <option value="takeaway">🏪 Self-Collection Desk Pickup</option>
                    <option value="room" disabled={!myRoom}>
                      🏷️ Link to Drop Reservation Slot {myRoom ? `(#${myRoom.number})` : "(No Active Reservation)"}
                    </option>
                  </select>
                </div>

                {/* Payment Selector */}
                <div style={{ marginBottom: 14 }}>
                  <label className="hms-label">Payment Method</label>
                  <select
                    className="hms-select"
                    value={payMethod}
                    onChange={(e) => setPayMethod(e.target.value)}
                    style={{ fontSize: 13, padding: "8px 10px" }}
                  >
                    <option value="pay_now">💳 Secure Card/UPI Payment</option>
                    {myRoom && <option value="charge_room">🔑 Deduct from Slot Reservation Deposit</option>}
                  </select>
                </div>

                <div style={{ fontSize: 11.5, color: "#6b5f47", marginBottom: 14, lineHeight: 1.4 }}>
                  {orderOption === "room" && myRoom && `Linked to Drop Slot #${myRoom.number}`}
                  {orderOption === "dinein" && "Shipped to your registered email and shipping address"}
                  {orderOption === "takeaway" && "Packaged and kept ready for collection at Safidon hub"}
                  {" · "}
                  <strong style={{ color: payMethod === "pay_now" ? "#b9924f" : "#1c3a2e" }}>
                    {payMethod === "pay_now" ? "Pay Securely Online" : `Charge to Slot Deposit #${myRoom?.number}`}
                  </strong>
                </div>

                <button
                  className="hms-btn brass"
                  style={{ width: "100%" }}
                  onClick={() => {
                    if (!checkoutName.trim() || !checkoutEmail.trim()) {
                      alert("Please enter your name and email address to proceed.");
                      return;
                    }
                    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(checkoutEmail.trim())) {
                      alert("Please enter a valid email address.");
                      return;
                    }
                    const customGuest = {
                      name: checkoutName.trim(),
                      email: checkoutEmail.trim().toLowerCase()
                    };
                    if (payMethod === "pay_now") {
                      setShowPayment(true);
                    } else {
                      placeOrder(orderOption, null, customGuest);
                    }
                  }}
                >
                  Checkout & Place Order
                </button>
              </>
            )}

          </div>
        </div>

      </div>

      {showPayment && (
        <PaymentModal
          amount={total}
          purpose={`2V RETAILS Custom Order (${cart.map((c) => `${c.name.split(" (")[0]} x${c.qty}`).join(", ")})`}
          onClose={() => setShowPayment(false)}
          onSuccess={(details) => {
            setShowPayment(false);
            placeOrder(orderOption, details, {
              name: checkoutName.trim(),
              email: checkoutEmail.trim().toLowerCase()
            });
          }}
        />
      )}
    </div>
  );
}
