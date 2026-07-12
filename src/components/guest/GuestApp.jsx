import React, { useState } from "react";
import { Shell } from "../shared/Shell";
import MenuTab from "./MenuTab";
import RoomsTab from "./RoomsTab";
import ActivityTab from "./ActivityTab";
import RateStaffTab from "./RateStaffTab";
import RateHotelTab from "./RateHotelTab";

export default function GuestApp({ guest, onLogout, notify, state, actions }) {
  const [tab, setTab] = useState("menu");
  const tabs = [
    { key: "menu", label: "Design & Shop" },
    { key: "rooms", label: "Limited Drops" },
    { key: "activity", label: "My Custom Orders" },
    { key: "rateStaff", label: "Rate Support" },
    { key: "rateHotel", label: "Rate 2V RETAILS" },
  ];

  return (
    <Shell title="Customer desk" subtitle={guest.name} tabs={tabs} active={tab} onTab={setTab} onLogout={onLogout}>
      {tab === "menu" && (
        <MenuTab
          rooms={state.rooms}
          guest={guest}
          cart={state.cart}
          addToOrder={actions.addToOrder}
          placeOrder={actions.placeOrder}
        />
      )}
      {tab === "rooms" && <RoomsTab rooms={state.rooms} bookRoom={actions.bookRoom} guest={guest} />}
      {tab === "activity" && <ActivityTab orders={state.orders} guest={guest} rooms={state.rooms} />}
      {tab === "rateStaff" && <RateStaffTab submitEmployeeRating={actions.submitEmployeeRating} guest={guest} />}
      {tab === "rateHotel" && <RateHotelTab submitHotelRating={actions.submitHotelRating} guest={guest} />}
    </Shell>
  );
}
