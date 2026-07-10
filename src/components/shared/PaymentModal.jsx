import React, { useState, useEffect } from "react";

export default function PaymentModal({ amount, purpose, onClose, onSuccess }) {
  const [method, setMethod] = useState("card"); // card | upi | netbanking
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [txId, setTxId] = useState("");

  // Card Form State
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  // NetBanking State
  const [selectedBank, setSelectedBank] = useState("sbi");

  // UPI Timer State
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  useEffect(() => {
    if (method === "upi" && timeLeft > 0 && !success && !loading) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [method, timeLeft, success, loading]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Format Card Number
  const handleCardNumberChange = (e) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length > 16) val = val.slice(0, 16);
    const parts = [];
    for (let i = 0; i < val.length; i += 4) {
      parts.push(val.substring(i, i + 4));
    }
    setCardNumber(parts.join(" "));
  };

  // Format Expiry
  const handleExpiryChange = (e) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length > 4) val = val.slice(0, 4);
    if (val.length > 2) {
      setCardExpiry(`${val.substring(0, 2)}/${val.substring(2, 4)}`);
    } else {
      setCardExpiry(val);
    }
  };

  // Handle Submit
  const handlePayment = (e) => {
    if (e) e.preventDefault();
    
    // Simple Validation
    if (method === "card") {
      if (cardNumber.replace(/\s/g, "").length !== 16) {
        alert("Please enter a valid 16-digit card number.");
        return;
      }
      if (!cardExpiry.includes("/") || cardExpiry.length !== 5) {
        alert("Please enter a valid expiry date (MM/YY).");
        return;
      }
      if (cardCvv.length < 3) {
        alert("Please enter a valid CVV.");
        return;
      }
      if (!cardName.trim()) {
        alert("Please enter cardholder name.");
        return;
      }
    }

    setLoading(true);
    const randomTxId = "TXN" + Math.floor(Math.random() * 100000000);
    setTxId(randomTxId);

    // Simulate Network Delay
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      
      // Close and trigger success callback after showing success check
      setTimeout(() => {
        onSuccess({
          method: method === "card" ? "Credit/Debit Card" : method === "upi" ? "UPI QR Code" : "NetBanking",
          transactionId: randomTxId,
        });
      }, 1500);
    }, 2000);
  };

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(28, 58, 46, 0.45)", backdropFilter: "blur(5px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 9999, padding: 16
    }}>
      <div className="hms-card" style={{
        width: "100%", maxWidth: 450, padding: 24,
        boxShadow: "0 12px 36px rgba(28, 58, 46, 0.15)",
        border: "1.5px solid #b9924f50", background: "#fffdf7",
        position: "relative", transform: "scale(1)", transition: "all 0.3s ease"
      }}>
        {/* Close Button */}
        {!loading && !success && (
          <button
            onClick={onClose}
            style={{
              position: "absolute", top: 18, right: 18, border: "none",
              background: "transparent", fontSize: 20, color: "#6b5f47",
              cursor: "pointer", padding: 4
            }}
          >
            ✕
          </button>
        )}

        {/* Loading View */}
        {loading && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 280, gap: 20 }}>
            <div style={{
              width: 54, height: 54, border: "4px solid #e5dabc",
              borderTopColor: "#b9924f", borderRadius: "50%",
              animation: "spin 0.8s linear infinite"
            }} />
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            <div className="hms-mono" style={{ fontSize: 13, letterSpacing: "0.15em", color: "#b9924f", fontWeight: 600 }}>
              AUTHORIZING TRANSACTION…
            </div>
            <div style={{ fontSize: 12, color: "#6b5f47" }}>Please do not refresh or close the page.</div>
          </div>
        )}

        {/* Success View */}
        {success && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 280, gap: 16 }}>
            <div style={{
              width: 64, height: 64, borderRadius: "50%", background: "#eaf1e3",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: "2px solid #4c7a3f", color: "#4c7a3f", fontSize: 32,
              animation: "scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards"
            }}>
              ✓
            </div>
            <style>{`@keyframes scaleIn { from { transform: scale(0.6); opacity: 0; } to { transform: scale(1); opacity: 1; } }`}</style>
            <h3 className="hms-serif" style={{ fontSize: 22, color: "#3a1c2e", margin: 0 }}>Payment Successful!</h3>
            <div className="hms-mono" style={{ fontSize: 12, color: "#6b5f47" }}>Txn ID: {txId}</div>
            <div style={{ fontSize: 13, color: "#4c7a3f", fontWeight: 600 }}>Your booking/order has been secured.</div>
          </div>
        )}

        {/* Form View */}
        {!loading && !success && (
          <div>
            <div className="hms-mono" style={{ fontSize: 10, color: "#b9924f", letterSpacing: "0.2em", marginBottom: 6 }}>SECURE CHECKOUT</div>
            <h2 className="hms-serif" style={{ fontSize: 22, color: "#3a1c2e", margin: "0 0 4px 0" }}>Complete Payment</h2>
            <div style={{ fontSize: 12.5, color: "#6b5f47", marginBottom: 18 }}>
              {purpose} · <strong style={{ color: "#3a1c2e" }}>₹{amount.toLocaleString()}</strong>
            </div>

            {/* Payment Method Selector */}
            <div style={{ display: "flex", border: "1px solid #ddd1ae", borderRadius: 4, overflow: "hidden", marginBottom: 20 }}>
              <button
                type="button"
                onClick={() => setMethod("card")}
                style={{
                  flex: 1, border: "none", padding: "8px 2px", fontSize: 12, fontWeight: 600,
                  background: method === "card" ? "#3a1c2e" : "transparent",
                  color: method === "card" ? "#f4eee0" : "#3a1c2e", cursor: "pointer"
                }}
              >
                💳 Card
              </button>
              <button
                type="button"
                onClick={() => setMethod("upi")}
                style={{
                  flex: 1, border: "none", padding: "8px 2px", fontSize: 12, fontWeight: 600,
                  background: method === "upi" ? "#3a1c2e" : "transparent",
                  color: method === "upi" ? "#f4eee0" : "#3a1c2e", cursor: "pointer"
                }}
              >
                📱 UPI QR
              </button>
              <button
                type="button"
                onClick={() => setMethod("netbanking")}
                style={{
                  flex: 1, border: "none", padding: "8px 2px", fontSize: 12, fontWeight: 600,
                  background: method === "netbanking" ? "#3a1c2e" : "transparent",
                  color: method === "netbanking" ? "#f4eee0" : "#3a1c2e", cursor: "pointer"
                }}
              >
                🏛️ Bank
              </button>
            </div>

            {/* CREDIT/DEBIT CARD FORM */}
            {method === "card" && (
              <form onSubmit={handlePayment} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div>
                  <label className="hms-label">Cardholder Name</label>
                  <input
                    required
                    className="hms-input"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="hms-label">Card Number</label>
                  <input
                    required
                    className="hms-input hms-mono"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    placeholder="4111 2222 3333 4444"
                  />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <label className="hms-label">Expiry Date</label>
                    <input
                      required
                      className="hms-input hms-mono"
                      value={cardExpiry}
                      onChange={handleExpiryChange}
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <label className="hms-label">CVV</label>
                    <input
                      required
                      type="password"
                      maxLength={4}
                      className="hms-input hms-mono"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                      placeholder="•••"
                    />
                  </div>
                </div>
                <button className="hms-btn brass" type="submit" style={{ width: "100%", marginTop: 14 }}>
                  Authorize ₹{amount.toLocaleString()}
                </button>
              </form>
            )}

            {/* UPI SCAN FORM */}
            {method === "upi" && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                <div style={{
                  padding: 12, background: "#fff", border: "1px solid #ddd1ae", borderRadius: 8,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.04)"
                }}>
                  {/* Dynamic QR Code representation in CSS/SVG */}
                  <svg width="180" height="180" viewBox="0 0 100 100" style={{ display: "block" }}>
                    <rect width="100" height="100" fill="#fff" />
                    {/* Corner Position Detection Patterns */}
                    <rect x="5" y="5" width="25" height="25" fill="#3a1c2e" />
                    <rect x="8" y="8" width="19" height="19" fill="#fff" />
                    <rect x="11" y="11" width="13" height="13" fill="#3a1c2e" />

                    <rect x="70" y="5" width="25" height="25" fill="#3a1c2e" />
                    <rect x="73" y="8" width="19" height="19" fill="#fff" />
                    <rect x="76" y="11" width="13" height="13" fill="#3a1c2e" />

                    <rect x="5" y="70" width="25" height="25" fill="#3a1c2e" />
                    <rect x="8" y="73" width="19" height="19" fill="#fff" />
                    <rect x="11" y="76" width="13" height="13" fill="#3a1c2e" />

                    {/* Small Alignments */}
                    <rect x="75" y="75" width="8" height="8" fill="#3a1c2e" />
                    <rect x="77" y="77" width="4" height="4" fill="#fff" />
                    <rect x="78" y="78" width="2" height="2" fill="#3a1c2e" />

                    {/* Random QR Data Squares */}
                    <rect x="35" y="5" width="5" height="10" fill="#3a1c2e" />
                    <rect x="45" y="5" width="10" height="5" fill="#3a1c2e" />
                    <rect x="60" y="10" width="5" height="5" fill="#3a1c2e" />
                    
                    <rect x="35" y="20" width="15" height="5" fill="#3a1c2e" />
                    <rect x="55" y="20" width="5" height="10" fill="#3a1c2e" />
                    <rect x="45" y="30" width="5" height="15" fill="#3a1c2e" />

                    <rect x="5" y="35" width="10" height="5" fill="#3a1c2e" />
                    <rect x="20" y="40" width="5" height="10" fill="#3a1c2e" />
                    <rect x="10" y="50" width="15" height="5" fill="#3a1c2e" />

                    <rect x="35" y="50" width="20" height="5" fill="#3a1c2e" />
                    <rect x="40" y="60" width="10" height="10" fill="#3a1c2e" />
                    <rect x="30" y="75" width="5" height="15" fill="#3a1c2e" />

                    <rect x="65" y="35" width="10" height="20" fill="#3a1c2e" />
                    <rect x="80" y="40" width="15" height="5" fill="#3a1c2e" />
                    <rect x="85" y="50" width="5" height="15" fill="#3a1c2e" />
                    
                    <rect x="60" y="60" width="15" height="5" fill="#3a1c2e" />
                    <rect x="55" y="75" width="10" height="5" fill="#3a1c2e" />
                    <rect x="65" y="85" width="5" height="10" fill="#3a1c2e" />

                    {/* Central Gold Accent */}
                    <rect x="44" y="44" width="12" height="12" fill="#b9924f" rx="1" />
                    <circle cx="50" cy="50" r="3" fill="#fffdf7" />
                  </svg>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 13, color: "#3a1c2e", fontWeight: 600 }}>Scan QR using BHIM, GPAY, PhonePe or Paytm</div>
                  <div className="hms-mono" style={{ fontSize: 11, color: "#7c2d2d", marginTop: 4, fontWeight: 600 }}>
                    QR expires in: {formatTime(timeLeft)}
                  </div>
                </div>
                <button
                  className="hms-btn brass"
                  onClick={handlePayment}
                  style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
                >
                  <span>✓</span> Simulate Bank App Approval
                </button>
              </div>
            )}

            {/* NET BANKING FORM */}
            {method === "netbanking" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <label className="hms-label">Select Your Bank</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {[
                    { id: "sbi", name: "State Bank of India", logo: "🏛️" },
                    { id: "hdfc", name: "HDFC Bank", logo: "🏦" },
                    { id: "icici", name: "ICICI Bank", logo: "🏢" },
                    { id: "axis", name: "Axis Bank", logo: "🏬" }
                  ].map((bank) => (
                    <div
                      key={bank.id}
                      onClick={() => setSelectedBank(bank.id)}
                      style={{
                        padding: "12px 14px", border: "1.5px solid",
                        borderColor: selectedBank === bank.id ? "#b9924f" : "#ddd1ae",
                        background: selectedBank === bank.id ? "#fffdf7" : "#fbf8f0",
                        borderRadius: 6, cursor: "pointer", display: "flex", alignItems: "center", gap: 10,
                        transition: "all 0.15s ease"
                      }}
                    >
                      <span style={{ fontSize: 18 }}>{bank.logo}</span>
                      <span style={{ fontSize: 12.5, fontWeight: 600, color: "#3a1c2e" }}>{bank.name}</span>
                    </div>
                  ))}
                </div>
                <button className="hms-btn brass" onClick={handlePayment} style={{ width: "100%", marginTop: 10 }}>
                  Proceed to Bank Portal (Simulated)
                </button>
              </div>
            )}

            {/* Security Footer */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              fontSize: 10, color: "#8a7d5f", marginTop: 20, paddingTop: 14, borderTop: "1px dashed #ddd1ae"
            }}>
              <span>🛡️</span> 256-bit SSL Secure Bank Encryption · PCI-DSS Compliant
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
