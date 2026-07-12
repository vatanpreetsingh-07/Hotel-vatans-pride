import React, { useState, useEffect, useCallback } from "react";
import GlobalStyle from "./components/shared/GlobalStyle";
import Toast from "./components/shared/Toast";
import AuthScreen from "./components/AuthScreen";
import IntroScreen from "./components/IntroScreen";
import GuestApp from "./components/guest/GuestApp";
import StaffApp from "./components/staff/StaffApp";
import { supabase } from "./lib/supabase";

export default function App() {
  const [users, setUsers] = useState([]);
  const [session, setSession] = useState(() => {
    try {
      const saved = localStorage.getItem("hms_session");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [rooms, setRooms] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);
  const [employeeRatings, setEmployeeRatings] = useState([]);
  const [hotelRatings, setHotelRatings] = useState([]);
  const [checkInLog, setCheckInLog] = useState([]);
  const [toast, setToast] = useState("");
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !localStorage.getItem("hms_session");
    } catch {
      return true;
    }
  });
  const [loading, setLoading] = useState(true);
  const [showOwnerAuth, setShowOwnerAuth] = useState(false);

  function notify(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  }

  // ── Load all data from Supabase on mount ──────────────────────────────────
  const loadData = useCallback(async () => {
    try {
      const [roomsRes, ordersRes, logRes, empRatRes, hotelRatRes, guestsRes] =
        await Promise.all([
          supabase.from("rooms").select("*").order("number"),
          supabase.from("orders").select("*").order("id"),
          supabase.from("check_in_log").select("*").order("id"),
          supabase.from("employee_ratings").select("*").order("id"),
          supabase.from("hotel_ratings").select("*").order("id"),
          supabase.from("guests").select("*"),
        ]);

      if (roomsRes.data) setRooms(roomsRes.data);
      if (ordersRes.data) {
        setOrders(ordersRes.data.map((o) => ({
          ...o,
          guestName: o.guest_name,
          guestEmail: o.guest_email,
          roomNumber: o.room_number,
          time: new Date(o.time).toLocaleString(),
        })));
      }
      if (logRes.data) {
        setCheckInLog(logRes.data.map((l) => ({
          ...l,
          type: l.type,
          guestName: l.guest_name,
          roomNumber: l.room_number,
          checkInDate: l.check_in_date,
          checkOutDate: l.check_out_date,
          timestamp: new Date(l.timestamp).toLocaleString(),
        })));
      }
      if (empRatRes.data) {
        setEmployeeRatings(empRatRes.data.map((r) => ({
          ...r,
          employeeId: r.employee_id,
          employeeName: r.employee_name,
        })));
      }
      if (hotelRatRes.data) setHotelRatings(hotelRatRes.data);
      if (guestsRes.data) setUsers(guestsRes.data);
    } catch (err) {
      console.error("Error loading data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  useEffect(() => {
    try {
      if (session) {
        localStorage.setItem("hms_session", JSON.stringify(session));
      } else {
        localStorage.removeItem("hms_session");
      }
    } catch (err) {
      console.error("Error persisting session:", err);
    }
  }, [session]);

  // ── Guest auth ────────────────────────────────────────────────────────────
  async function handleSignUp(u) {
    console.log("handleSignUp starting for:", u);
    try {
      const emailNormalized = u.email.trim().toLowerCase();
      const { data, error } = await supabase
        .from("guests")
        .insert([{
          name: u.name.trim(),
          email: emailNormalized,
          phone: u.phone ? u.phone.trim() : null,
          password: u.password
        }])
        .select()
        .single();
      console.log("handleSignUp result:", { data, error });
      if (error) { notify("Sign up failed: " + error.message); return; }
      
      // Attempt to log authentication activity
      try {
        await supabase.from("auth_logs").insert([{ email: emailNormalized, event_type: "signup" }]);
      } catch (logErr) {
        console.warn("Failed to write signup auth_logs:", logErr);
      }

      setUsers((prev) => [...prev, data]);
      setSession({ type: "guest", data });
      notify(`Welcome, ${data.name}!`);
    } catch (err) {
      console.error("handleSignUp exception:", err);
      notify("Sign up error: " + err.message);
    }
  }

  async function handleSignIn(email, password) {
    console.log("handleSignIn starting for:", email);
    try {
      const emailNormalized = email.trim().toLowerCase();
      const { data, error } = await supabase
        .from("guests")
        .select("*")
        .eq("email", emailNormalized)
        .eq("password", password)
        .single();
      console.log("handleSignIn result:", { data, error });
      if (error || !data) { notify("No match for that email and password."); return; }

      // Attempt to log authentication activity
      try {
        await supabase.from("auth_logs").insert([{ email: emailNormalized, event_type: "signin" }]);
      } catch (logErr) {
        console.warn("Failed to write signin auth_logs:", logErr);
      }

      setSession({ type: "guest", data });
      notify(`Welcome back, ${data.name}!`);
    } catch (err) {
      console.error("handleSignIn exception:", err);
      notify("Sign in error: " + err.message);
    }
  }

  async function handleResetPassword(email, newPassword) {
    console.log("handleResetPassword for:", email);
    try {
      const emailNormalized = email.trim().toLowerCase();
      const { error } = await supabase
        .from("guests")
        .update({ password: newPassword })
        .eq("email", emailNormalized);
      if (error) { notify("Password reset failed: " + error.message); return; }
      // Update local users list so the new password is immediately reflected
      setUsers((prev) =>
        prev.map((u) => u.email?.toLowerCase() === emailNormalized ? { ...u, password: newPassword } : u)
      );
      try {
        await supabase.from("auth_logs").insert([{ email: emailNormalized, event_type: "password_reset" }]);
      } catch (logErr) {
        console.warn("Failed to log password_reset:", logErr);
      }
    } catch (err) {
      console.error("handleResetPassword exception:", err);
      notify("Password reset error: " + err.message);
    }
  }

  function handleEmployeeLogin(emp) {
    setSession({ type: "staff", data: emp });
    notify(`Signed in as ${emp.name}.`);
  }

  async function handleLogout() {
    if (session && session.type === "guest") {
      try {
        await supabase.from("auth_logs").insert([{ email: session.data.email, event_type: "logout" }]);
      } catch (logErr) {
        console.warn("Failed to write logout auth_logs:", logErr);
      }
    }
    setSession(null);
    setCart([]);
    setShowIntro(true);
    setShowOwnerAuth(false);
  }

  // ── Room actions ──────────────────────────────────────────────────────────
  async function bookRoom(number, paymentDetails = null) {
    if (!session) return;
    const guestName = session.data.name;
    const paymentText = paymentDetails
      ? `Paid via ${paymentDetails.method}`
      : "Pay at Check-In";
    const guestLabel = `${guestName} (${paymentText})`;

    const { error } = await supabase
      .from("rooms")
      .update({ status: "booked", guest: guestLabel })
      .eq("number", number);
    if (error) { notify("Booking failed."); return; }
    setRooms((prev) =>
      prev.map((r) => r.number === number ? { ...r, status: "booked", guest: guestLabel } : r)
    );
    notify(`Room ${number} booked under ${guestName} (${paymentText}).`);
  }

  async function checkOutRoom(number) {
    const { error } = await supabase
      .from("rooms")
      .update({ status: "empty", guest: null })
      .eq("number", number);
    if (error) { notify("Checkout failed."); return; }
    setRooms((prev) =>
      prev.map((r) => r.number === number ? { ...r, status: "empty", guest: null } : r)
    );
    notify(`Room ${number} marked available.`);
  }

  // ── Check-In / Out (staff) ────────────────────────────────────────────────
  async function checkInGuest({ guestName, phone, idProof, roomNumber, checkInDate, checkOutDate }) {
    // Update room status
    await supabase.from("rooms").update({ status: "booked", guest: guestName }).eq("number", roomNumber);
    // Log check-in
    const { data } = await supabase.from("check_in_log").insert([{
      type: "checkin",
      guest_name: guestName,
      phone,
      id_proof: idProof,
      room_number: roomNumber,
      check_in_date: checkInDate,
      check_out_date: checkOutDate,
    }]).select().single();

    setRooms((prev) =>
      prev.map((r) => r.number === roomNumber ? { ...r, status: "booked", guest: guestName } : r)
    );
    if (data) {
      setCheckInLog((prev) => [...prev, {
        ...data,
        guestName: data.guest_name,
        roomNumber: data.room_number,
        checkInDate: data.check_in_date,
        checkOutDate: data.check_out_date,
        timestamp: new Date(data.timestamp).toLocaleString(),
      }]);
    }
    notify(`${guestName} checked in to room ${roomNumber}.`);
  }

  async function checkOutGuest(number) {
    const room = rooms.find((r) => r.number === number);
    const guestName = room ? room.guest : "Guest";
    await supabase.from("rooms").update({ status: "empty", guest: null }).eq("number", number);
    const { data } = await supabase.from("check_in_log").insert([{
      type: "checkout",
      guest_name: guestName,
      room_number: number,
    }]).select().single();

    setRooms((prev) =>
      prev.map((r) => r.number === number ? { ...r, status: "empty", guest: null } : r)
    );
    if (data) {
      setCheckInLog((prev) => [...prev, {
        ...data,
        guestName: data.guest_name,
        roomNumber: data.room_number,
        timestamp: new Date(data.timestamp).toLocaleString(),
      }]);
    }
    notify(`${guestName} checked out from room ${number}.`);
  }

  // ── Orders ────────────────────────────────────────────────────────────────
  function addToOrder(item) {
    setCart((prev) => {
      const found = prev.find((c) => c.id === item.id);
      if (found) return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      return [...prev, { ...item, qty: 1 }];
    });
  }

  async function placeOrder(orderOption = "dinein", paymentDetails = null, customGuest = null) {
    if (cart.length === 0 || !session) return;
    const guest = customGuest || session.data;
    const myRoom = rooms.find((r) => r.guest && r.guest.startsWith(guest.name));
    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
    const items = cart.map((c) => ({ name: c.name, qty: c.qty, price: c.price }));

    // Define descriptive label for option
    const optionLabels = {
      dinein: "Dine-in",
      takeaway: "Takeaway",
      room: "Delivered to Room"
    };
    const deliveryText = optionLabels[orderOption] || "Dine-in";

    // Payment details label
    const paymentText = paymentDetails
      ? `Paid via ${paymentDetails.method}`
      : (orderOption === "room" ? "Charged to Room" : "Pay at Counter");

    // Set target room number (only if Room Service is chosen or Charged to Room)
    const targetRoomNumber = myRoom && (!paymentDetails || orderOption === "room") ? myRoom.number : null;

    // Save option & payment details inside parenthetical guest_name
    const guestNameWithOption = `${guest.name} (${deliveryText} - ${paymentText})`;

    const { data, error } = await supabase.from("orders").insert([{
      guest_name: guestNameWithOption,
      guest_email: guest.email,
      items,
      total,
      status: "Received",
      room_number: targetRoomNumber,
    }]).select().single();

    if (error) { notify("Order failed: " + error.message); return; }
    setOrders((prev) => [...prev, {
      ...data,
      guestName: data.guest_name,
      guestEmail: data.guest_email,
      roomNumber: data.room_number,
      time: new Date(data.time).toLocaleString(),
    }]);
    setCart([]);
    notify(`Order placed successfully as ${deliveryText} (${paymentText})!`);
  }

  async function advanceOrder(id) {
    const order = orders.find((o) => o.id === id);
    if (!order) return;

    const transition = {
      Placed: "Received", // Legacy fallback
      Received: "Accepted",
      Accepted: "Preparing",
      Preparing: "Prepared",
      Prepared: "Delivered",
      Served: "Delivered" // Legacy fallback
    };

    const next = transition[order.status] || order.status;
    if (next === order.status) return;

    const { error } = await supabase.from("orders").update({ status: next }).eq("id", id);
    if (error) { notify("Failed to update order status."); return; }

    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status: next } : o));
    notify(`Order #${id} marked as ${next}.`);
  }

  // ── Ratings ───────────────────────────────────────────────────────────────
  async function submitEmployeeRating(rating) {
    const { data } = await supabase.from("employee_ratings").insert([{
      employee_id: rating.employeeId,
      employee_name: rating.employeeName,
      stars: rating.stars,
      comment: rating.comment,
    }]).select().single();
    if (data) {
      setEmployeeRatings((prev) => [...prev, {
        ...data,
        employeeId: data.employee_id,
        employeeName: data.employee_name,
      }]);
    }
  }

  async function submitHotelRating(rating) {
    const { data } = await supabase.from("hotel_ratings").insert([{
      stars: rating.stars,
      comment: rating.comment,
      guest_name: rating.guestName,
    }]).select().single();
    if (data) setHotelRatings((prev) => [...prev, data]);
  }

  // ─────────────────────────────────────────────────────────────────────────
  const state = { rooms, orders, cart, employeeRatings, hotelRatings, checkInLog };
  const actions = {
    addToOrder, placeOrder, bookRoom, checkOutRoom, advanceOrder,
    submitEmployeeRating, submitHotelRating, checkInGuest, checkOutGuest,
  };

  if (loading) {
    return (
      <div className="hms" style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 16
      }}>
        <GlobalStyle />
        <div style={{
          width: 48, height: 48, border: "4px solid #ddd1ae",
          borderTopColor: "#b9924f", borderRadius: "50%",
          animation: "spin 0.8s linear infinite"
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <div className="hms-mono" style={{ fontSize: 12, letterSpacing: "0.2em", color: "#b9924f" }}>
          LOADING YOUR EXPERIENCE…
        </div>
      </div>
    );
  }

  return (
    <div>
      <GlobalStyle />
      <Toast message={toast} />
      {!session && !showOwnerAuth && (
        <IntroScreen
          onEnter={() => setSession({ type: "guest", data: { name: "Guest Customer", email: "guest@2vretails.com" } })}
          onOwnerLogin={() => setShowOwnerAuth(true)}
        />
      )}
      {!session && showOwnerAuth && (
        <AuthScreen
          onEmployeeLogin={handleEmployeeLogin}
          notify={notify}
          onBack={() => setShowOwnerAuth(false)}
        />
      )}
      {session && session.type === "guest" && (
        <GuestApp guest={session.data} onLogout={handleLogout} notify={notify} state={state} actions={actions} />
      )}
      {session && session.type === "staff" && (
        <StaffApp employee={session.data} onLogout={handleLogout} state={state} actions={actions} />
      )}
    </div>
  );
}
