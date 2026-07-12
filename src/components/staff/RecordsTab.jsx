import React, { useState, useMemo } from "react";
import { SectionHeading } from "../shared/Shell";

/* ── tiny helpers ─────────────────────────────────────────────────────────── */
const fmt = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;
const fmtDate = (d) => {
  if (!d) return "—";
  try { return new Date(d).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); }
  catch { return d; }
};

function parsePayment(guestName = "") {
  const m = guestName.match(/\(([^)]+)\)/);
  if (!m) return { paymentLabel: "Pay at Counter", isPaid: false };
  const inner = m[1];
  const isPaid = /Paid via/i.test(inner) || /Charged to Room/i.test(inner);
  return { paymentLabel: inner, isPaid };
}

function parseOrderType(guestName = "") {
  if (/Delivered to Room/i.test(guestName) || /Linked to Drop/i.test(guestName)) return "Slot Delivery";
  if (/Takeaway/i.test(guestName) || /Self-Collection/i.test(guestName)) return "Self-Collection";
  return "Standard Delivery";
}

function Badge({ label, color = "#6b5f47", bg = "#f4eee0" }) {
  return (
    <span style={{
      fontSize: 10.5, fontWeight: 700, textTransform: "uppercase",
      letterSpacing: "0.05em", padding: "2px 7px", borderRadius: 12,
      background: bg, color, border: `1px solid ${color}22`, whiteSpace: "nowrap",
    }}>
      {label}
    </span>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   SUMMARY CARDS
   ══════════════════════════════════════════════════════════════════════════════ */
function SummaryCards({ checkInLog, orders, rooms }) {
  const totalCheckIns = checkInLog.filter((l) => l.type === "checkin").length;
  const totalCheckOuts = checkInLog.filter((l) => l.type === "checkout").length;
  const currentlyOccupied = rooms.filter((r) => r.status === "booked").length;

  const totalFoodRevenue = orders.reduce((s, o) => s + Number(o.total || 0), 0);
  const paidFoodRevenue = orders
    .filter((o) => parsePayment(o.guestName).isPaid && !/Charged to Room/i.test(o.guestName || ""))
    .reduce((s, o) => s + Number(o.total || 0), 0);
  const roomChargedFood = orders
    .filter((o) => /Charged to Room/i.test(o.guestName || ""))
    .reduce((s, o) => s + Number(o.total || 0), 0);
  const pendingFoodPayment = orders
    .filter((o) => !parsePayment(o.guestName).isPaid && !/Charged to Room/i.test(o.guestName || ""))
    .reduce((s, o) => s + Number(o.total || 0), 0);

  const cards = [
    { icon: "🏷️", label: "Allocated Slots (Total)", value: totalCheckIns, color: "#1c3a2e" },
    { icon: "🚚", label: "Shipped Drops (Total)", value: totalCheckOuts, color: "#7c2d2d" },
    { icon: "📦", label: "Active Drop Slots", value: currentlyOccupied, color: "#b9924f" },
    { icon: "💰", label: "Apparel Revenue (Total)", value: fmt(totalFoodRevenue), color: "#4c7a3f" },
    { icon: "✅", label: "Paid Online", value: fmt(paidFoodRevenue), color: "#4c7a3f" },
    { icon: "🔑", label: "Charged to Slot Deposit", value: fmt(roomChargedFood), color: "#b9924f" },
    { icon: "⏳", label: "Pending Counter Settle", value: fmt(pendingFoodPayment), color: "#7c2d2d" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 12, marginBottom: 28 }}>
      {cards.map((c) => (
        <div key={c.label} style={{
          background: "#fffdf7", border: "1px solid #ddd1ae", borderRadius: 8,
          padding: "14px 14px 12px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)"
        }}>
          <div style={{ fontSize: 22, marginBottom: 6 }}>{c.icon}</div>
          <div style={{ fontSize: 11, color: "#9c8862", marginBottom: 4, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{c.label}</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: c.color }}>{c.value}</div>
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   DROP SLOTS LOG TABLE
   ══════════════════════════════════════════════════════════════════════════════ */
function CheckInLogTable({ checkInLog, rooms, orders }) {
  const checkIns = checkInLog.filter((l) => l.type === "checkin");

  return (
    <div>
      {checkIns.length === 0 && (
        <div style={{ fontSize: 13, color: "#9c8862", padding: "20px 0" }}>No drop allocation records found.</div>
      )}
      {checkIns.map((entry) => {
        const checkOut = checkInLog.find(
          (l) => l.type === "checkout" && l.roomNumber === entry.roomNumber && new Date(l.timestamp) > new Date(entry.timestamp)
        );
        const room = rooms.find((r) => r.number === entry.roomNumber);
        const rate = room ? room.rate : 0;

        const inDate = new Date(entry.timestamp);
        const outDate = checkOut ? new Date(checkOut.timestamp) : new Date();
        const diffMs = outDate - inDate;
        const nights = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
        const roomCharge = nights * rate;

        const roomDining = orders.filter(
          (o) => o.roomNumber === entry.roomNumber &&
          /Charged to Room/i.test(o.guestName || "") &&
          new Date(o.time) >= inDate
        );
        const diningTotal = roomDining.reduce((s, o) => s + Number(o.total || 0), 0);
        const subtotal = roomCharge + diningTotal;
        const tax = Math.round(subtotal * 0.12);
        const grandTotal = subtotal + tax;

        const isStillOccupied = !checkOut;

        return (
          <div key={entry.id} style={{
            background: "#fffdf7", border: "1px solid #ddd1ae", borderRadius: 8,
            marginBottom: 14, overflow: "hidden",
            borderLeft: `4px solid ${isStillOccupied ? "#b9924f" : "#4c7a3f"}`
          }}>
            {/* Header row */}
            <div style={{
              display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center",
              padding: "10px 14px", background: "#f9f5ec", borderBottom: "1px solid #ede3c8"
            }}>
              <span className="hms-mono" style={{ fontWeight: 700, color: "#1c3a2e", fontSize: 13 }}>
                Slot #{entry.roomNumber}
              </span>
              <span style={{ fontWeight: 600, fontSize: 13 }}>{entry.guestName}</span>
              {entry.phone && <Badge label={`📱 ${entry.phone}`} color="#6b5f47" />}
              {entry.idProof && <Badge label={`🪪 ${entry.idProof}`} color="#6b5f47" />}
              <div style={{ marginLeft: "auto" }}>
                {isStillOccupied
                  ? <Badge label="Active Allocation" color="#b9924f" bg="#fdf3dc" />
                  : <Badge label="Shipped & Closed" color="#4c7a3f" bg="#eaf1e3" />}
              </div>
            </div>

            {/* Date grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, padding: "10px 14px", borderBottom: "1px solid #f0e8d4" }}>
              <div>
                <div style={{ fontSize: 10.5, color: "#9c8862", fontWeight: 600, marginBottom: 2 }}>ALLOCATED ON</div>
                <div style={{ fontSize: 12.5, color: "#1c3a2e" }}>{fmtDate(entry.timestamp)}</div>
                {entry.checkInDate && <div style={{ fontSize: 11, color: "#9c8862" }}>(Est: {entry.checkInDate})</div>}
              </div>
              <div>
                <div style={{ fontSize: 10.5, color: "#9c8862", fontWeight: 600, marginBottom: 2 }}>SHIPPED / CLOSED</div>
                <div style={{ fontSize: 12.5, color: checkOut ? "#1c3a2e" : "#b9924f" }}>
                  {checkOut ? fmtDate(checkOut.timestamp) : "In Production"}
                </div>
              </div>
            </div>

            {/* Bill summary */}
            <div style={{ padding: "10px 14px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 8 }}>
                {[
                  { label: "Reserve Duration", value: `${nights} day multiplier` },
                  { label: "Slot Deposit Rate", value: fmt(rate) },
                  { label: "Slot Charge", value: fmt(roomCharge), bold: true },
                  { label: "Linked Orders", value: fmt(diningTotal) },
                  { label: "GST 12%", value: fmt(tax) },
                  { label: "Invoice Grand Total", value: fmt(grandTotal), highlight: true },
                ].map((item) => (
                  <div key={item.label} style={{
                    background: item.highlight ? "#1c3a2e" : "#f4eee0",
                    borderRadius: 6, padding: "8px 10px",
                    border: item.highlight ? "none" : "1px solid #ede3c8"
                  }}>
                    <div style={{ fontSize: 10, color: item.highlight ? "#b9924f" : "#9c8862", fontWeight: 600, marginBottom: 2 }}>{item.label}</div>
                    <div style={{ fontSize: 13, fontWeight: item.bold || item.highlight ? 800 : 600, color: item.highlight ? "#f4eee0" : "#1c3a2e" }}>
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Linked orders list */}
              {roomDining.length > 0 && (
                <div style={{ marginTop: 10, borderTop: "1px dashed #ddd1ae", paddingTop: 10 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#9c8862", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    Custom apparel orders linked to this slot
                  </div>
                  {roomDining.map((o) => (
                    <div key={o.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#4a4232", padding: "3px 0", borderBottom: "1px solid #f0e8d4" }}>
                      <span>#{o.id} — {o.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}</span>
                      <span style={{ fontWeight: 700 }}>{fmt(o.total)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   APPAREL ORDERS TABLE
   ══════════════════════════════════════════════════════════════════════════════ */
function FoodOrdersTable({ orders }) {
  const statusColors = {
    Received: "#7c2d2d", Accepted: "#1c3a2e", Preparing: "#b9924f",
    Prepared: "#d97706", Delivered: "#4c7a3f", Placed: "#8a7d5f", Served: "#4c7a3f"
  };

  const statusDisplay = {
    Received: "Design Approved", Accepted: "In Printing", Preparing: "Quality Check",
    Prepared: "Dispatched", Delivered: "Completed", Placed: "Placed", Served: "Completed"
  };

  return (
    <div style={{ overflowX: "auto" }}>
      {orders.length === 0 && (
        <div style={{ fontSize: 13, color: "#9c8862", padding: "20px 0" }}>No custom orders recorded.</div>
      )}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5, minWidth: 620 }}>
        <thead>
          <tr style={{ background: "#f4eee0", borderBottom: "2px solid #ddd1ae" }}>
            {["ID", "Customer", "Garments", "Fulfillment", "Payment", "Amount", "Status", "Placed On"].map((h) => (
              <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 700, color: "#1c3a2e", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {orders.slice().reverse().map((o, idx) => {
            const { paymentLabel, isPaid } = parsePayment(o.guestName);
            const orderType = parseOrderType(o.guestName);
            const guestBase = o.guestName ? o.guestName.split(" (")[0] : "—";
            const isRoomCharge = /Charged to Room/i.test(o.guestName || "");

            return (
              <tr key={o.id} style={{ borderBottom: "1px solid #f0e8d4", background: idx % 2 === 0 ? "#fffdf7" : "#fff" }}>
                <td style={{ padding: "8px 10px", color: "#9c8862", fontFamily: "monospace" }}>#{o.id}</td>
                <td style={{ padding: "8px 10px", fontWeight: 600 }}>
                  {guestBase}
                  {o.roomNumber && <div style={{ fontSize: 10.5, color: "#b9924f" }}>Drop Slot #{o.roomNumber}</div>}
                </td>
                <td style={{ padding: "8px 10px", color: "#4a4232", maxWidth: 180 }}>
                  {o.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}
                </td>
                <td style={{ padding: "8px 10px" }}>
                  <Badge label={orderType} color="#6b5f47" />
                </td>
                <td style={{ padding: "8px 10px" }}>
                  <Badge
                    label={isRoomCharge ? "Slot Charged" : (isPaid ? "Paid" : "Pending")}
                    color={isRoomCharge ? "#b9924f" : (isPaid ? "#4c7a3f" : "#7c2d2d")}
                    bg={isRoomCharge ? "#fdf3dc" : (isPaid ? "#eaf1e3" : "#fdf0ef")}
                  />
                  <div style={{ fontSize: 10, color: "#9c8862", marginTop: 3 }}>{paymentLabel.replace(/Paid via |Pay at /i, "").split(" - ")[0]}</div>
                </td>
                <td style={{ padding: "8px 10px", fontWeight: 800, color: "#1c3a2e", fontFamily: "monospace" }}>{fmt(o.total)}</td>
                <td style={{ padding: "8px 10px" }}>
                  <Badge label={statusDisplay[o.status] || o.status} color={statusColors[o.status] || "#6b5f47"} />
                </td>
                <td style={{ padding: "8px 10px", color: "#9c8862", fontSize: 11.5, whiteSpace: "nowrap" }}>{fmtDate(o.time)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   PAYMENT LEDGER
   ══════════════════════════════════════════════════════════════════════════════ */
function PaymentLedger({ orders, checkInLog, rooms }) {
  const events = [];

  // Customizer orders → payment events
  orders.forEach((o) => {
    const { paymentLabel, isPaid } = parsePayment(o.guestName);
    const isRoomCharge = /Charged to Room/i.test(o.guestName || "");
    const method = isRoomCharge
      ? "Charged to Slot Deposit"
      : paymentLabel.includes("Paid via ")
        ? paymentLabel.replace("Paid via ", "")
        : "Pending at Counter";

    events.push({
      id: `food-${o.id}`,
      time: o.time,
      category: "Apparel Order",
      description: `Order #${o.id} — ${o.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}`,
      guest: o.guestName ? o.guestName.split(" (")[0] : "—",
      room: o.roomNumber,
      paidAmount: (isPaid && !isRoomCharge) ? Number(o.total) : 0,
      pendingAmount: (!isPaid && !isRoomCharge) ? Number(o.total) : 0,
      roomChargedAmount: isRoomCharge ? Number(o.total) : 0,
      method,
      status: o.status,
    });
  });

  // Check-out / dispatch events → final settlement
  const checkOuts = checkInLog.filter((l) => l.type === "checkout");
  checkOuts.forEach((co) => {
    const checkIn = checkInLog.find(
      (l) => l.type === "checkin" && l.roomNumber === co.roomNumber && new Date(l.timestamp) < new Date(co.timestamp)
    );
    const room = rooms.find((r) => r.number === co.roomNumber);
    const rate = room ? room.rate : 0;
    const inDate = checkIn ? new Date(checkIn.timestamp) : new Date(co.timestamp);
    const nights = Math.max(1, Math.ceil((new Date(co.timestamp) - inDate) / (1000 * 60 * 60 * 24)));
    const roomCharge = nights * rate;
    const roomDining = orders.filter(
      (o) => o.roomNumber === co.roomNumber && /Charged to Room/i.test(o.guestName || "") && new Date(o.time) >= inDate
    );
    const diningTotal = roomDining.reduce((s, o) => s + Number(o.total || 0), 0);
    const subtotal = roomCharge + diningTotal;
    const tax = Math.round(subtotal * 0.12);
    const grand = subtotal + tax;

    events.push({
      id: `checkout-${co.id}`,
      time: co.timestamp,
      category: "Drop Dispatch Settle",
      description: `Slot #${co.roomNumber} Settle — ${nights} days fee + apparel linked ₹${diningTotal.toLocaleString()} + GST`,
      guest: co.guestName || "—",
      room: co.roomNumber,
      paidAmount: grand,
      pendingAmount: 0,
      roomChargedAmount: 0,
      method: "On Settle & Ship",
      status: "Settled",
    });
  });

  events.sort((a, b) => new Date(b.time) - new Date(a.time));

  const totalPaid = events.reduce((s, e) => s + e.paidAmount, 0);
  const totalPending = events.reduce((s, e) => s + e.pendingAmount, 0);
  const totalRoomCharged = events.reduce((s, e) => s + e.roomChargedAmount, 0);

  const catColors = {
    "Apparel Order": { color: "#4c7a3f", bg: "#eaf1e3" },
    "Drop Dispatch Settle": { color: "#1c3a2e", bg: "#dce8e0" },
  };

  return (
    <div>
      {/* Totals Bar */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        {[
          { label: "Total Revenue Flow", value: fmt(totalPaid + totalRoomCharged), color: "#4c7a3f", bg: "#eaf1e3" },
          { label: "Online Settlements", value: fmt(totalPaid), color: "#1c3a2e", bg: "#dce8e0" },
          { label: "Slot Deposit Linked", value: fmt(totalRoomCharged), color: "#b9924f", bg: "#fdf3dc" },
          { label: "Pending Settlements", value: fmt(totalPending), color: "#7c2d2d", bg: "#fdf0ef" },
        ].map((t) => (
          <div key={t.label} style={{ flex: "1 1 140px", background: t.bg, border: `1px solid ${t.color}33`, borderRadius: 8, padding: "10px 14px" }}>
            <div style={{ fontSize: 10.5, color: t.color, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>{t.label}</div>
            <div style={{ fontSize: 17, fontWeight: 800, color: t.color }}>{t.value}</div>
          </div>
        ))}
      </div>

      {/* Ledger Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5, minWidth: 700 }}>
          <thead>
            <tr style={{ background: "#f4eee0", borderBottom: "2px solid #ddd1ae" }}>
              {["Date/Time", "Category", "Customer", "Slot ID", "Description", "Settled", "Pending", "Method"].map((h) => (
                <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 700, color: "#1c3a2e", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {events.length === 0 && (
              <tr><td colSpan={8} style={{ padding: 20, textAlign: "center", color: "#9c8862" }}>No payment records yet.</td></tr>
            )}
            {events.map((e, idx) => {
              const cat = catColors[e.category] || { color: "#6b5f47", bg: "#f4eee0" };
              return (
                <tr key={e.id} style={{ borderBottom: "1px solid #f0e8d4", background: idx % 2 === 0 ? "#fffdf7" : "#fff" }}>
                  <td style={{ padding: "8px 10px", fontSize: 11.5, color: "#9c8862", whiteSpace: "nowrap" }}>{fmtDate(e.time)}</td>
                  <td style={{ padding: "8px 10px" }}>
                    <Badge label={e.category} color={cat.color} bg={cat.bg} />
                  </td>
                  <td style={{ padding: "8px 10px", fontWeight: 600, maxWidth: 120 }}>{e.guest}</td>
                  <td style={{ padding: "8px 10px", fontFamily: "monospace", color: "#b9924f" }}>
                    {e.room ? `#${e.room}` : "—"}
                  </td>
                  <td style={{ padding: "8px 10px", color: "#4a4232", maxWidth: 220 }}>{e.description}</td>
                  <td style={{ padding: "8px 10px", fontWeight: 800, color: "#4c7a3f", fontFamily: "monospace" }}>
                    {e.paidAmount > 0 ? fmt(e.paidAmount) : (e.roomChargedAmount > 0 ? <span style={{ color: "#b9924f" }}>{fmt(e.roomChargedAmount)}</span> : "—")}
                  </td>
                  <td style={{ padding: "8px 10px", fontWeight: 700, color: e.pendingAmount > 0 ? "#7c2d2d" : "#9c8862", fontFamily: "monospace" }}>
                    {e.pendingAmount > 0 ? fmt(e.pendingAmount) : "—"}
                  </td>
                  <td style={{ padding: "8px 10px", fontSize: 12, color: "#6b5f47" }}>{e.method}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr style={{ background: "#1c3a2e", color: "#f4eee0" }}>
              <td colSpan={5} style={{ padding: "10px 14px", fontWeight: 700, fontSize: 13 }}>TOTALS</td>
              <td style={{ padding: "10px 14px", fontWeight: 800, fontFamily: "monospace", color: "#b9924f" }}>{fmt(totalPaid + totalRoomCharged)}</td>
              <td style={{ padding: "10px 14px", fontWeight: 800, fontFamily: "monospace", color: "#f4a582" }}>{fmt(totalPending)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   FULL ACTIVITY TIMELINE
   ══════════════════════════════════════════════════════════════════════════════ */
function ActivityTimeline({ checkInLog, orders }) {
  const events = [];

  checkInLog.forEach((l) => {
    events.push({
      id: `log-${l.id}`,
      time: l.timestamp,
      type: l.type === "checkin" ? "check-in" : "check-out",
      icon: l.type === "checkin" ? "🏷️" : "🚚",
      title: l.type === "checkin" ? `Slot Allocated: ${l.guestName}` : `Drop Shipped: ${l.guestName}`,
      sub: `Drop Slot #${l.roomNumber}${l.phone ? ` · 📱 ${l.phone}` : ""}`,
      color: l.type === "checkin" ? "#1c3a2e" : "#7c2d2d",
    });
  });

  orders.forEach((o) => {
    const { paymentLabel } = parsePayment(o.guestName);
    events.push({
      id: `order-${o.id}`,
      time: o.time,
      type: "food-order",
      icon: "👕",
      title: `Apparel Order #${o.id} — ${o.guestName ? o.guestName.split(" (")[0] : "Customer"}`,
      sub: `${o.items.map((i) => `${i.name} ×${i.qty}`).join(", ")} · ${fmt(o.total)} · ${paymentLabel}`,
      color: "#4c7a3f",
    });
  });

  events.sort((a, b) => new Date(b.time) - new Date(a.time));

  return (
    <div>
      {events.length === 0 && (
        <div style={{ fontSize: 13, color: "#9c8862", padding: "20px 0" }}>No activity recorded yet.</div>
      )}
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", left: 18, top: 0, bottom: 0, width: 2, background: "#e5dabc" }} />

        {events.map((e) => (
          <div key={e.id} style={{ display: "flex", gap: 16, marginBottom: 16, position: "relative" }}>
            <div style={{
              width: 38, height: 38, borderRadius: "50%", flexShrink: 0,
              background: e.color, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, zIndex: 1, border: "2px solid #fffdf7", boxShadow: "0 0 0 3px #f4eee0"
            }}>
              {e.icon}
            </div>
            <div style={{ flex: 1, paddingTop: 4 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: "#1c3a2e" }}>{e.title}</div>
              <div style={{ fontSize: 12, color: "#6b5f47", marginTop: 2 }}>{e.sub}</div>
              <div style={{ fontSize: 10.5, color: "#b9924f", marginTop: 3, fontFamily: "monospace" }}>{fmtDate(e.time)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   MAIN EXPORT
   ══════════════════════════════════════════════════════════════════════════════ */
const SUB_TABS = [
  { key: "summary", label: "📊 Summary" },
  { key: "checkins", label: "🏷️ Drop Allocations" },
  { key: "food", label: "👕 Apparel Orders" },
  { key: "payments", label: "💰 Payment Ledger" },
  { key: "timeline", label: "📋 Full Timeline" },
];

export default function RecordsTab({ rooms, orders, checkInLog }) {
  const [sub, setSub] = useState("summary");
  const [search, setSearch] = useState("");
  const [filterRoom, setFilterRoom] = useState("");

  // Filtered data
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const s = search.toLowerCase();
      const roomMatch = filterRoom ? String(o.roomNumber) === filterRoom : true;
      const searchMatch = !s || (o.guestName || "").toLowerCase().includes(s) || String(o.id).includes(s);
      return roomMatch && searchMatch;
    });
  }, [orders, search, filterRoom]);

  const filteredLog = useMemo(() => {
    return checkInLog.filter((l) => {
      const s = search.toLowerCase();
      const roomMatch = filterRoom ? String(l.roomNumber) === filterRoom : true;
      const searchMatch = !s || (l.guestName || "").toLowerCase().includes(s);
      return roomMatch && searchMatch;
    });
  }, [checkInLog, search, filterRoom]);

  const uniqueRooms = [...new Set([
    ...orders.map((o) => o.roomNumber).filter(Boolean),
    ...checkInLog.map((l) => l.roomNumber).filter(Boolean),
  ])].sort((a, b) => a - b);

  return (
    <div>
      <SectionHeading
        eyebrow="2V RETAILS Studio"
        title="Fulfillment & Payment Ledger"
        desc="Complete record of all studio activities — drop allocations, shipping logs, customized shirt sales, and invoice payments."
      />

      {/* ── Sub-tab bar ── */}
      <div style={{
        display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 20,
        background: "#f4eee0", borderRadius: 8, padding: 4, border: "1px solid #ddd1ae"
      }}>
        {SUB_TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setSub(t.key)}
            style={{
              flex: "1 1 auto", padding: "8px 10px", fontSize: 12.5, fontWeight: 700,
              border: "none", borderRadius: 6, cursor: "pointer", transition: "all 0.15s",
              background: sub === t.key ? "#1c3a2e" : "transparent",
              color: sub === t.key ? "#f4eee0" : "#6b5f47",
              whiteSpace: "nowrap",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Filters ── */}
      {sub !== "summary" && (
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
          <input
            className="hms-input"
            style={{ flex: "1 1 200px", fontSize: 13 }}
            placeholder="🔍  Search by customer name or order ID…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="hms-input"
            style={{ flex: "0 0 140px", fontSize: 13 }}
            value={filterRoom}
            onChange={(e) => setFilterRoom(e.target.value)}
          >
            <option value="">All Slots</option>
            {uniqueRooms.map((r) => (
              <option key={r} value={String(r)}>Slot #{r}</option>
            ))}
          </select>
          {(search || filterRoom) && (
            <button className="hms-btn ghost" onClick={() => { setSearch(""); setFilterRoom(""); }} style={{ fontSize: 12.5, padding: "6px 12px" }}>
              ✕ Clear
            </button>
          )}
        </div>
      )}

      {/* ── Sub-tab content ── */}
      {sub === "summary" && (
        <SummaryCards checkInLog={checkInLog} orders={orders} rooms={rooms} />
      )}
      {sub === "checkins" && (
        <CheckInLogTable checkInLog={filteredLog} rooms={rooms} orders={orders} />
      )}
      {sub === "food" && (
        <FoodOrdersTable orders={filteredOrders} />
      )}
      {sub === "payments" && (
        <PaymentLedger orders={filteredOrders} checkInLog={filteredLog} rooms={rooms} />
      )}
      {sub === "timeline" && (
        <ActivityTimeline checkInLog={filteredLog} orders={filteredOrders} />
      )}
    </div>
  );
}
