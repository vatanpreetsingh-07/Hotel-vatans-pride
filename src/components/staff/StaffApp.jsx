import React, { useState } from "react";
import { Shell } from "../shared/Shell";
import StaffOrdersTab from "./StaffOrdersTab";
import StaffRoomsTab from "./StaffRoomsTab";
import StaffRatingsTab from "./StaffRatingsTab";
import HotelRatingsTab from "./HotelRatingsTab";
import CheckInOutTab from "./CheckInOutTab";
import RecordsTab from "./RecordsTab";

export default function StaffApp({ employee, onLogout, state, actions }) {
  const [tab, setTab] = useState("orders");
  const tabs = [
    { key: "orders", label: "Design Orders Queue" },
    { key: "checkinout", label: "Fulfillment & Ship" },
    { key: "rooms", label: "Drop Allocation Status" },
    { key: "records", label: "📒 Studio Ledger" },
    { key: "staffRatings", label: "Support Ratings" },
    { key: "hotelRatings", label: "Store Reviews" },
  ];
  return (
    <Shell title="Fulfillment desk" subtitle={`${employee.name} · ${employee.role}`} tabs={tabs} active={tab} onTab={setTab} onLogout={onLogout}>
      {tab === "orders" && <StaffOrdersTab orders={state.orders} advanceOrder={actions.advanceOrder} />}
      {tab === "checkinout" && (
        <CheckInOutTab
          rooms={state.rooms}
          orders={state.orders}
          checkInGuest={actions.checkInGuest}
          checkOutGuest={actions.checkOutGuest}
          checkInLog={state.checkInLog}
        />
      )}
      {tab === "rooms" && <StaffRoomsTab rooms={state.rooms} checkOutRoom={actions.checkOutRoom} />}
      {tab === "records" && (
        <RecordsTab
          rooms={state.rooms}
          orders={state.orders}
          checkInLog={state.checkInLog}
        />
      )}
      {tab === "staffRatings" && <StaffRatingsTab employeeRatings={state.employeeRatings} />}
      {tab === "hotelRatings" && <HotelRatingsTab hotelRatings={state.hotelRatings} />}
    </Shell>
  );
}
