import React, { useState } from "react";
import { EMPLOYEES } from "../../data/seedData";
import { SectionHeading } from "../shared/Shell";
import StarRow from "../shared/StarRow";

export default function RateStaffTab({ submitEmployeeRating, guest }) {
  const [empId, setEmpId] = useState(EMPLOYEES[0].id);
  const [stars, setStars] = useState(0);
  const [comment, setComment] = useState("");
  const [done, setDone] = useState(false);

  function submit() {
    if (stars === 0) return;
    submitEmployeeRating({ employeeId: empId, guestName: guest.name, guestEmail: guest.email, stars, comment, date: new Date().toLocaleDateString() });
    setDone(true);
    setStars(0);
    setComment("");
    setTimeout(() => setDone(false), 2500);
  }

  return (
    <div>
      <SectionHeading eyebrow="Feedback" title="Rate support team" desc="Recognize the designer or support member who assisted you." />
      <div className="hms-card" style={{ maxWidth: 460 }}>
        <label className="hms-label">Support member</label>
        <select className="hms-select" value={empId} onChange={(e) => setEmpId(e.target.value)} style={{ marginBottom: 16 }}>
          {EMPLOYEES.map((e) => <option key={e.id} value={e.id}>{e.name} — {e.role}</option>)}
        </select>
        <label className="hms-label">Rating</label>
        <div style={{ marginBottom: 16 }}><StarRow value={stars} onChange={setStars} size={26} /></div>
        <label className="hms-label">Comment (optional)</label>
        <textarea className="hms-textarea" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share a note about your experience" style={{ marginBottom: 16 }} />
        <button className="hms-btn brass" onClick={submit}>Submit rating</button>
        {done && <span style={{ marginLeft: 12, fontSize: 13, color: "#4c7a3f" }}>Thank you — recorded.</span>}
      </div>
    </div>
  );
}
