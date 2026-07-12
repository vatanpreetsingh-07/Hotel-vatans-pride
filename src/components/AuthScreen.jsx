import React, { useState } from "react";
import { EMPLOYEES } from "../data/seedData";

export default function AuthScreen({ onEmployeeLogin, notify, onBack }) {
  const [empId, setEmpId] = useState("");
  const [empPass, setEmpPass] = useState("");

  function handleEmpLogin(e) {
    e.preventDefault();
    if (!empId.trim() || !empPass) {
      notify("Please enter both ID and password.");
      return;
    }
    const emp = EMPLOYEES.find(
      (x) => x.id.toLowerCase() === empId.trim().toLowerCase() && x.password === empPass
    );
    if (!emp) {
      notify("Staff ID or password not recognised.");
      return;
    }
    onEmployeeLogin(emp);
  }

  return (
    <div className="hms" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "48px 20px", minHeight: "100vh" }}>
      <div style={{ width: "100%", maxWidth: 430 }}>

        {/* Back to intro */}
        {onBack && (
          <button type="button" onClick={onBack} className="hms-btn ghost"
            style={{ border: "none", fontSize: 13, padding: "6px 0", marginBottom: 16, display: "flex", alignItems: "center", gap: 6 }}>
            ← Back to Storefront
          </button>
        )}

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div className="hms-mono" style={{ fontSize: 11, letterSpacing: "0.25em", color: "#b9924f", marginBottom: 8 }}>SECURE STAFF GATEWAY</div>
          <h1 className="hms-serif" style={{ fontSize: 34, fontWeight: 700, margin: 0, color: "#1c3a2e" }}>2V RETAILS</h1>
          <div style={{ fontSize: 13, color: "#6b5f47", marginTop: 6 }}>Owner & Management Portal</div>
        </div>

        <div className="hms-card">
          <form onSubmit={handleEmpLogin}>
            <div style={{ marginBottom: 14 }}>
              <label className="hms-label">Owner ID / Staff ID</label>
              <input className="hms-input hms-mono" style={{ width: "100%", boxSizing: "border-box" }} value={empId} onChange={(e) => setEmpId(e.target.value)} placeholder="e.g. OWNER" />
            </div>
            <div style={{ marginBottom: 18 }}>
              <label className="hms-label">Password</label>
              <input className="hms-input" style={{ width: "100%", boxSizing: "border-box" }} type="password" value={empPass} onChange={(e) => setEmpPass(e.target.value)} placeholder="Enter secure password" />
            </div>
            <button className="hms-btn brass" style={{ width: "100%" }} type="submit">Sign In as Owner</button>
          </form>
        </div>

        <div style={{ textAlign: "center", marginTop: 18, fontSize: 11.5, color: "#9c8862" }}>
          Authorized access only. By continuing, you agree to 2V RETAILS security policies.
        </div>
      </div>
    </div>
  );
}
