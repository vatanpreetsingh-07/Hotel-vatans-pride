import React, { useState } from "react";
import { SectionHeading } from "../shared/Shell";
import StarRow from "../shared/StarRow";

export default function RateHotelTab({ submitHotelRating, guest }) {
  const [stars, setStars] = useState(0);
  const [comment, setComment] = useState("");
  const [done, setDone] = useState(false);

  function submit() {
    if (stars === 0) return;
    submitHotelRating({ guestName: guest.name, guestEmail: guest.email, stars, comment, date: new Date().toLocaleDateString() });
    setDone(true);
    setStars(0);
    setComment("");
    setTimeout(() => setDone(false), 2500);
  }

  return (
    <div>
      <SectionHeading eyebrow="Feedback" title="Rate 2V RETAILS" desc="Tell us how your overall design and shopping experience went." />
      <div className="hms-card" style={{ maxWidth: 460 }}>
        <label className="hms-label">Overall rating</label>
        <div style={{ marginBottom: 16 }}><StarRow value={stars} onChange={setStars} size={26} /></div>
        <label className="hms-label">Comment (optional)</label>
        <textarea className="hms-textarea" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="What stood out in our print quality or service?" style={{ marginBottom: 16 }} />
        <button className="hms-btn brass" onClick={submit}>Submit review</button>
        {done && <span style={{ marginLeft: 12, fontSize: 13, color: "#4c7a3f" }}>Thank you — recorded.</span>}
      </div>
    </div>
  );
}
