import React, { useState } from "react";
import { SectionHeading } from "../shared/Shell";
import { ROOM_TYPES } from "../../data/seedData";

const today = () => new Date().toISOString().split("T")[0];

export default function CheckInOutTab({ rooms, orders, checkInGuest, checkOutGuest, checkInLog }) {
  const [activeSection, setActiveSection] = useState("checkin"); // checkin | checkout | log
  const [checkoutRoom, setCheckoutRoom] = useState(null);
  const [checkoutPayMethod, setCheckoutPayMethod] = useState("Cash");
  const [receiptSuccess, setReceiptSuccess] = useState(false);

  // ── Check-In form state ─────────────────────────────
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [idProof, setIdProof] = useState("");
  const [roomNo, setRoomNo] = useState("");
  const [checkIn, setCheckIn] = useState(today());
  const [checkOut, setCheckOut] = useState("");
  const [formError, setFormError] = useState("");

  const availableRooms = rooms.filter((r) => r.status === "empty");
  const bookedRooms = rooms.filter((r) => r.status === "booked");

  function calcNights() {
    if (!checkIn || !checkOut) return 0;
    const diff = new Date(checkOut) - new Date(checkIn);
    return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  }

  function calcBill(room) {
    const entry = checkInLog.find((l) => l.roomNumber === room.number && l.type === "checkin");
    const checkInTime = entry ? new Date(entry.timestamp) : new Date();
    const diff = new Date() - checkInTime;
    const nights = Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    const roomTotal = nights * room.rate;

    // Filter orders linked to this slot after allocation time
    const roomOrders = orders ? orders.filter((o) => 
      o.roomNumber === room.number && 
      o.guestName && o.guestName.includes("Charged to Room") &&
      new Date(o.time) >= checkInTime
    ) : [];
    
    const diningTotal = roomOrders.reduce((sum, o) => sum + o.total, 0);
    const subtotal = roomTotal + diningTotal;
    const tax = Math.round(subtotal * 0.12); // 12% GST
    const grandTotal = subtotal + tax;

    return {
      nights,
      roomTotal,
      rate: room.rate,
      roomOrders,
      diningTotal,
      subtotal,
      tax,
      grandTotal
    };
  }

  function handleCheckIn(e) {
    e.preventDefault();
    setFormError("");
    if (!guestName.trim()) { setFormError("Customer name is required."); return; }
    if (!phone.trim() || phone.length < 10) { setFormError("Enter a valid 10-digit phone number."); return; }
    if (!roomNo) { setFormError("Please select a drop slot."); return; }
    if (!checkIn) { setFormError("Allocation start date is required."); return; }
    if (!checkOut || checkOut <= checkIn) { setFormError("Shipment date must be after allocation date."); return; }

    checkInGuest({
      guestName: guestName.trim(),
      phone: phone.trim(),
      idProof: idProof.trim(),
      roomNumber: Number(roomNo),
      checkInDate: checkIn,
      checkOutDate: checkOut,
    });

    // Reset form
    setGuestName(""); setPhone(""); setIdProof(""); setRoomNo(""); setCheckIn(today()); setCheckOut("");
    setActiveSection("checkout");
  }

  const nights = calcNights();
  const selectedRoom = rooms.find((r) => r.number === Number(roomNo));
  const estimatedBill = selectedRoom ? nights * selectedRoom.rate : 0;

  const sectionBtnStyle = (key) => ({
    flex: 1,
    padding: "10px 4px",
    fontSize: 13,
    fontWeight: activeSection === key ? 700 : 500,
    cursor: "pointer",
    border: "none",
    borderBottom: activeSection === key ? "3px solid #b9924f" : "3px solid transparent",
    background: "transparent",
    color: activeSection === key ? "#1c3a2e" : "#6b5f47",
    letterSpacing: "0.03em",
    textTransform: "uppercase",
    transition: "all 0.15s ease",
  });

  return (
    <div>
      <SectionHeading
        eyebrow="Fulfillment & Ship Operations"
        title="Assign Drop Slots & Ship"
        desc={`${bookedRooms.length} slots allocated · ${availableRooms.length} slots available`}
      />

      {/* Section toggles */}
      <div style={{ display: "flex", borderBottom: "1px solid #ddd1ae", marginBottom: 28, gap: 0 }}>
        {[["checkin", "Allocate Drop Slot"], ["checkout", "Fulfill & Ship"], ["log", "Dispatch Log"]].map(([key, label]) => (
          <button key={key} style={sectionBtnStyle(key)} onClick={() => setActiveSection(key)}>
            {label}
          </button>
        ))}
      </div>

      {/* ── ALLOCATE DROP SLOT FORM ── */}
      {activeSection === "checkin" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
          {/* Form */}
          <form onSubmit={handleCheckIn}>
            <h3 className="hms-serif" style={{ fontSize: 20, color: "#1c3a2e", margin: "0 0 20px 0" }}>
              Allocate Custom Drop Slot
            </h3>

            {formError && (
              <div style={{ background: "#f5e6e0", border: "1px solid #c96a4c", borderRadius: 4, padding: "10px 14px", marginBottom: 16, fontSize: 13, color: "#7c2d2d" }}>
                {formError}
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label className="hms-label">Customer Full Name *</label>
                <input className="hms-input" value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="e.g. Rajesh Kumar" />
              </div>
              <div>
                <label className="hms-label">Phone Number *</label>
                <input className="hms-input" type="tel" value={phone} maxLength={10} onChange={(e) => setPhone(e.target.value.replace(/\D/, ""))} placeholder="10-digit mobile number" />
              </div>
              <div>
                <label className="hms-label">ID Proof (Aadhaar / PAN / Passport)</label>
                <input className="hms-input" value={idProof} onChange={(e) => setIdProof(e.target.value)} placeholder="ID number or verification detail" />
              </div>
              <div>
                <label className="hms-label">Assign Drop Serial Slot *</label>
                <select className="hms-select" value={roomNo} onChange={(e) => setRoomNo(e.target.value)}>
                  <option value="">— Select available slot —</option>
                  {availableRooms.map((r) => (
                    <option key={r.number} value={r.number}>
                      Serial #{r.number} — {r.type} Series · ₹{r.rate} Deposit (Floor {r.floor})
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label className="hms-label">Allocation Date *</label>
                  <input className="hms-input" type="date" value={checkIn} min={today()} onChange={(e) => setCheckIn(e.target.value)} />
                </div>
                <div>
                  <label className="hms-label">Estimated Ship Date *</label>
                  <input className="hms-input" type="date" value={checkOut} min={checkIn || today()} onChange={(e) => setCheckOut(e.target.value)} />
                </div>
              </div>
            </div>

            <button className="hms-btn brass" type="submit" style={{ width: "100%", marginTop: 22 }}>
              Confirm Slot Allocation
            </button>
          </form>

          {/* Estimate Panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Bill preview */}
            <div className="hms-card" style={{ borderColor: "#b9924f50", background: "#fffdf7" }}>
              <div className="hms-mono" style={{ fontSize: 10, letterSpacing: "0.2em", color: "#b9924f", marginBottom: 10 }}>DROP ALLOCATION PREVIEW</div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: "#6b5f47", fontSize: 13 }}>Customer</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{guestName || "—"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: "#6b5f47", fontSize: 13 }}>Drop Slot</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{selectedRoom ? `#${selectedRoom.number} (${selectedRoom.type} Series)` : "—"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: "#6b5f47", fontSize: 13 }}>Slot Rate</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{selectedRoom ? `₹${selectedRoom.rate}` : "—"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: "#6b5f47", fontSize: 13 }}>Multiplier (Days)</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{nights > 0 ? nights : "—"}</span>
              </div>
              <div style={{ borderTop: "1px dashed #cabf9d", marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>Estimated Total</span>
                <span style={{ fontWeight: 700, fontSize: 16, color: "#1c3a2e" }}>
                  {estimatedBill > 0 ? `₹${estimatedBill.toLocaleString()}` : "—"}
                </span>
              </div>
            </div>

            {/* Drop stock summary */}
            <div className="hms-card">
              <div className="hms-mono" style={{ fontSize: 10, letterSpacing: "0.2em", color: "#b9924f", marginBottom: 12 }}>DROP SLOT STOCK SUMMARY</div>
              {Object.entries(ROOM_TYPES).map(([type, { rate }]) => {
                const total = rooms.filter((r) => r.type === type).length;
                const free = rooms.filter((r) => r.type === type && r.status === "empty").length;
                return (
                  <div key={type} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{type} Series</div>
                      <div style={{ fontSize: 11, color: "#6b5f47" }}>₹{rate} (Slot rate)</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: free > 0 ? "#4c7a3f" : "#7c2d2d" }}>
                        {free}/{total} slots free
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── FULFILL & SHIP PANEL ── */}
      {activeSection === "checkout" && (
        <div>
          <h3 className="hms-serif" style={{ fontSize: 20, color: "#1c3a2e", margin: "0 0 20px 0" }}>
            Allocated Drop Slots — Settle & Ship
          </h3>
          {bookedRooms.length === 0 ? (
            <div className="hms-card" style={{ textAlign: "center", color: "#6b5f47", padding: 40 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>📦</div>
              <p style={{ margin: 0 }}>No drop slots are currently allocated.</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
              {bookedRooms.map((room) => {
                const bill = calcBill(room);
                const logEntry = checkInLog.find((l) => l.roomNumber === room.number && l.type === "checkin");
                return (
                  <div key={room.number} className="hms-card" style={{ border: "1px solid #b9924f50", display: "flex", flexDirection: "column", gap: 0 }}>
                    {/* Slot header */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                      <div>
                        <div className="hms-mono" style={{ fontSize: 22, fontWeight: 700, color: "#1c3a2e" }}>
                          #{room.number}
                        </div>
                        <div style={{ fontSize: 12, color: "#6b5f47" }}>{room.type} Series · Floor {room.floor}</div>
                      </div>
                      <div style={{
                        background: "#f5e6e0",
                        color: "#7c2d2d",
                        fontSize: 10,
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        padding: "3px 8px",
                        borderRadius: 3
                      }}>
                        Allocated
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 14 }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ fontSize: 12, color: "#6b5f47" }}>Customer</span>
                        <span style={{ fontSize: 13, fontWeight: 600 }}>{room.guest}</span>
                      </div>
                      {logEntry && (
                        <>
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span style={{ fontSize: 12, color: "#6b5f47" }}>Phone</span>
                            <span style={{ fontSize: 12 }}>{logEntry.phone || "—"}</span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span style={{ fontSize: 12, color: "#6b5f47" }}>Allocated On</span>
                            <span style={{ fontSize: 12 }}>{logEntry.checkInDate}</span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span style={{ fontSize: 12, color: "#6b5f47" }}>Est. Ship</span>
                            <span style={{ fontSize: 12 }}>{logEntry.checkOutDate || "—"}</span>
                          </div>
                        </>
                      )}
                    </div>

                    <div style={{ borderTop: "1px dashed #cabf9d", paddingTop: 12, marginBottom: 14 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 12, color: "#6b5f47" }}>Slot Reservation Charge ({bill.nights} night multiplier)</span>
                        <span style={{ fontSize: 13, fontWeight: 600 }}>₹{bill.roomTotal.toLocaleString()}</span>
                      </div>
                      
                      {bill.diningTotal > 0 && (
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                          <span style={{ fontSize: 12, color: "#6b5f47" }}>Custom T-Shirt Orders ({bill.roomOrders.length} order{bill.roomOrders.length !== 1 ? "s" : ""})</span>
                          <span style={{ fontSize: 13, fontWeight: 600 }}>₹{bill.diningTotal.toLocaleString()}</span>
                        </div>
                      )}

                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 12, color: "#6b5f47" }}>GST (12% tax)</span>
                        <span style={{ fontSize: 13, fontWeight: 600 }}>₹{bill.tax.toLocaleString()}</span>
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px dashed #cabf9d", marginTop: 8, paddingTop: 8 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: "#1c3a2e" }}>Total Due</span>
                        <span style={{ fontSize: 15, fontWeight: 700, color: "#1c3a2e" }}>₹{bill.grandTotal.toLocaleString()}</span>
                      </div>
                    </div>

                    <button
                      className="hms-btn"
                      style={{ width: "100%", background: "#7c2d2d", borderColor: "#7c2d2d", color: "#f4eee0" }}
                      onClick={() => {
                        setCheckoutRoom(room);
                        setReceiptSuccess(false);
                      }}
                    >
                      Generate Invoice & Settle
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── DISPATCH LOG ── */}
      {activeSection === "log" && (
        <div>
          <h3 className="hms-serif" style={{ fontSize: 20, color: "#1c3a2e", margin: "0 0 20px 0" }}>
            Drop Allocation & Dispatch Log
          </h3>
          {checkInLog.length === 0 ? (
            <div className="hms-card" style={{ textAlign: "center", color: "#6b5f47", padding: 40 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>📋</div>
              <p style={{ margin: 0 }}>No dispatch activity recorded yet.</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[...checkInLog].reverse().map((entry, i) => (
                <div key={i} className="hms-card" style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 12,
                  padding: "14px 18px",
                  borderLeft: `4px solid ${entry.type === "checkin" ? "#4c7a3f" : "#7c2d2d"}`
                }}>
                  <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                    <div style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: entry.type === "checkin" ? "#eaf1e3" : "#f5e6e0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 16
                    }}>
                      {entry.type === "checkin" ? "🏷️" : "🚚"}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{entry.guestName}</div>
                      <div style={{ fontSize: 12, color: "#6b5f47" }}>
                        Drop Slot #{entry.roomNumber} · {entry.type === "checkin" ? "Slot Allocated" : "Settled & Shipped"}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="hms-mono" style={{ fontSize: 11, color: "#b9924f" }}>
                      {entry.type === "checkin" ? "✓ ALLOCATED" : "✗ SHIPPED"}
                    </div>
                    <div style={{ fontSize: 11, color: "#6b5f47" }}>{entry.timestamp}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* DETAILED CHECKOUT INVOICE MODAL */}
      {checkoutRoom && (() => {
        const bill = calcBill(checkoutRoom);
        const logEntry = checkInLog.find((l) => l.roomNumber === checkoutRoom.number && l.type === "checkin");
        return (
          <div style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(28, 58, 46, 0.45)", backdropFilter: "blur(5px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 9999, padding: 16
          }}>
            <div className="hms-card" style={{
              width: "100%", maxWidth: 500, padding: 24,
              boxShadow: "0 12px 36px rgba(28, 58, 46, 0.15)",
              border: "1.5px solid #b9924f", background: "#fffdf7",
              maxHeight: "90vh", overflowY: "auto"
            }}>
              {/* Receipt Header */}
              <div style={{ textAlign: "center", marginBottom: 20, borderBottom: "1px dashed #ddd1ae", paddingBottom: 16 }}>
                <div className="hms-mono" style={{ fontSize: 10, letterSpacing: "0.25em", color: "#b9924f", marginBottom: 4 }}>TAX INVOICE / RECEIPT</div>
                <h3 className="hms-serif" style={{ fontSize: 24, color: "#1c3a2e", margin: 0 }}>2V RETAILS</h3>
                <div style={{ fontSize: 11, color: "#6b5f47" }}>Safidon, Jind, Haryana · Ph: +91 98765 43210</div>
              </div>

              {/* Customer Details */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 12.5, marginBottom: 18, color: "#241f1a" }}>
                <div><strong>Customer:</strong> {checkoutRoom.guest ? checkoutRoom.guest.split(" (")[0] : "Walk-in Customer"}</div>
                <div style={{ textAlign: "right" }}><strong>Drop Slot:</strong> #{checkoutRoom.number} ({checkoutRoom.type} Series)</div>
                {logEntry && (
                  <>
                    <div><strong>Allocated:</strong> {logEntry.checkInDate}</div>
                    <div style={{ textAlign: "right" }}><strong>Ship Date:</strong> {new Date().toISOString().split("T")[0]}</div>
                  </>
                )}
              </div>

              {/* Invoice Table */}
              <div style={{ border: "1px solid #ddd1ae", borderRadius: 4, overflow: "hidden", marginBottom: 16 }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5, textAlign: "left" }}>
                  <thead>
                    <tr style={{ background: "#f4eee0", borderBottom: "1px solid #ddd1ae", color: "#1c3a2e", fontWeight: 700 }}>
                      <th style={{ padding: "8px 10px" }}>Description</th>
                      <th style={{ padding: "8px 10px", textAlign: "right" }}>Qty/Nights</th>
                      <th style={{ padding: "8px 10px", textAlign: "right" }}>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Slot charge */}
                    <tr style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ padding: "8px 10px" }}>Slot Reservation Fee ({checkoutRoom.type})</td>
                      <td style={{ padding: "8px 10px", textAlign: "right" }}>{bill.nights}</td>
                      <td style={{ padding: "8px 10px", textAlign: "right" }}>₹{bill.roomTotal.toLocaleString()}</td>
                    </tr>
                    {/* Apparel charges */}
                    {bill.roomOrders.map((o) => (
                      <tr key={o.id} style={{ borderBottom: "1px solid #eee" }}>
                        <td style={{ padding: "8px 10px" }}>
                          <div>Custom Apparel (Order #{o.id})</div>
                          <div style={{ fontSize: 10.5, color: "#6b5f47" }}>
                            {o.items.map((i) => `${i.name} x${i.qty}`).join(", ")}
                          </div>
                        </td>
                        <td style={{ padding: "8px 10px", textAlign: "right" }}>1</td>
                        <td style={{ padding: "8px 10px", textAlign: "right" }}>₹{o.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Invoice Totals */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 13, borderBottom: "1px dashed #ddd1ae", paddingBottom: 12, marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#6b5f47" }}>Subtotal</span>
                  <span style={{ fontWeight: 600 }}>₹{bill.subtotal.toLocaleString()}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#6b5f47" }}>GST (12%)</span>
                  <span style={{ fontWeight: 600 }}>₹{bill.tax.toLocaleString()}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 700, color: "#1c3a2e", marginTop: 4 }}>
                  <span>Total Payable</span>
                  <span>₹{bill.grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Payment Processing Form */}
              {!receiptSuccess ? (
                <div>
                  <div style={{ marginBottom: 18 }}>
                    <label className="hms-label">Settle Payment Method</label>
                    <div style={{ display: "flex", gap: 10 }}>
                      {["Cash", "Card", "UPI"].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setCheckoutPayMethod(m)}
                          style={{
                            flex: 1, padding: "8px 0", fontSize: 12.5, fontWeight: 600,
                            borderRadius: 4, border: "1.5px solid",
                            borderColor: checkoutPayMethod === m ? "#b9924f" : "#ddd1ae",
                            background: checkoutPayMethod === m ? "#1c3a2e" : "transparent",
                            color: checkoutPayMethod === m ? "#f4eee0" : "#1c3a2e",
                            cursor: "pointer", transition: "all 0.15s ease"
                          }}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div style={{ display: "flex", gap: 10 }}>
                    <button
                      className="hms-btn brass"
                      style={{ flex: 1 }}
                      onClick={async () => {
                        await checkOutGuest(checkoutRoom.number);
                        setReceiptSuccess(true);
                      }}
                    >
                      Settle & Dispatch Shipment
                    </button>
                    <button className="hms-btn ghost" onClick={() => setCheckoutRoom(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{
                    background: "#eaf1e3", border: "1px solid #4c7a3f", borderRadius: 4,
                    padding: "12px 14px", color: "#4c7a3f", fontSize: 13.5, fontWeight: 600,
                    textAlign: "center"
                  }}>
                    ✓ Invoice Settled via {checkoutPayMethod} · Drop Dispatched & Logged
                  </div>

                  <div style={{ display: "flex", gap: 10 }}>
                    <button
                      className="hms-btn"
                      style={{ flex: 1, background: "#1c3a2e" }}
                      onClick={() => window.print()}
                    >
                      🖨️ Print Invoice
                    </button>
                    <button
                      className="hms-btn ghost"
                      style={{ flex: 1 }}
                      onClick={() => setCheckoutRoom(null)}
                    >
                      Close / Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
