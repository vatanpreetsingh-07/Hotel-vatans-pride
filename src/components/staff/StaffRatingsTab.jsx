import React from "react";
import { EMPLOYEES } from "../../data/seedData";
import { SectionHeading } from "../shared/Shell";
import StarRow from "../shared/StarRow";

export default function StaffRatingsTab({ employeeRatings }) {
  return (
    <div>
      <SectionHeading eyebrow="Results" title="Support team ratings" desc="Average customer scores and comments per support team member." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
        {EMPLOYEES.map((emp) => {
          const mine = employeeRatings.filter((r) => r.employeeId === emp.id);
          const avg = mine.length ? (mine.reduce((s, r) => s + r.stars, 0) / mine.length) : 0;
          return (
            <div key={emp.id} className="hms-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                <div>
                  <div className="hms-serif" style={{ fontSize: 16, fontWeight: 600 }}>{emp.name}</div>
                  <div style={{ fontSize: 12, color: "#6b5f47" }}>{emp.role} · {emp.id}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="hms-mono" style={{ fontSize: 18, fontWeight: 600 }}>{avg ? avg.toFixed(1) : "—"}</div>
                  <div style={{ fontSize: 11, color: "#8a7d5f" }}>{mine.length} rating{mine.length === 1 ? "" : "s"}</div>
                </div>
              </div>
              <StarRow value={Math.round(avg)} readOnly size={16} />
              <hr className="hms-divider" />
              {mine.length === 0 && <div style={{ fontSize: 12.5, color: "#8a7d5f" }}>No feedback yet.</div>}
              {mine.slice().reverse().slice(0, 3).map((r, i) => (
                <div key={i} style={{ fontSize: 12.5, marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: 600 }}>{r.guestName}</span>
                    <span style={{ color: "#8a7d5f" }}>{r.date}</span>
                  </div>
                  {r.comment && <div style={{ color: "#4a4232", marginTop: 2 }}>{r.comment}</div>}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
