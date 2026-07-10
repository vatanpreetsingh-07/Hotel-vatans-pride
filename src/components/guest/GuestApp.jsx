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
    { key: "menu", label: "Menu & order" },
    { key: "rooms", label: "Room booking" },
    { key: "activity", label: "My activity" },
    { key: "rateStaff", label: "Rate staff" },
    { key: "rateHotel", label: "Rate hotel" },
  ];

  return (
    <Shell title="Guest desk" subtitle={guest.name} tabs={tabs} active={tab} onTab={setTab} onLogout={onLogout}>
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
