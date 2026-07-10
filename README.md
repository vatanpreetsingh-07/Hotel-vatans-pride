# 🏨 Hotel Vatan's Pride — Hotel Management System

A full-stack hotel management web application with two portals: a **guest-facing site** and a **staff dashboard** — both backed by a live **Supabase PostgreSQL database**.

[![Live App](https://img.shields.io/badge/Live-App-green)](https://github.com/vatanpreetsingh-07/Hotel-vatans-pride)
[![Built with Vite](https://img.shields.io/badge/Built%20with-Vite-646CFF)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Backend-Supabase-3ECF8E)](https://supabase.com/)

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

To build for production:

```bash
npm run build
npm run preview
```

---

## 🔐 Logins

### Guest Portal
- **Sign Up** with Name + Email + Phone + Password  
- **OTP verification** required (shown on-screen for demo)  
- Sign in using either **Email or Phone Number**  
- **Forgot Password** → OTP reset flow  

### Staff Portal
| Role | Staff ID | Password |
|---|---|---|
| Owner | `OWNER` | `VatanPride@2026` |

---

## ✨ Features

### Guest Portal
| Feature | Details |
|---|---|
| 🍽️ **Menu & Orders** | Browse by category, cart, order (Dine-in / Takeaway / Room Delivery) |
| 🏨 **Room Booking** | View & reserve rooms; pay online (Card/UPI/NetBanking) or at check-in |
| 💳 **Payments** | Simulated Credit/Debit Card, UPI QR Code, NetBanking |
| 📋 **My Activity** | Order history, current room bookings |
| ⭐ **Rate Staff** | Star rating + comment per staff member |
| ⭐ **Rate Hotel** | Overall star rating + comment |
| 🔑 **OTP Auth** | Sign in/up + forgot password via email or phone OTP |

### Staff Portal
| Feature | Details |
|---|---|
| 📦 **Orders** | Live kitchen queue — advance from Received → Accepted → Preparing → Prepared → Delivered |
| 🛎️ **Check-In / Out** | Full guest check-in form, checkout with detailed tax invoice |
| 🧾 **Invoice** | Aggregated bill: room nights + dining charges + 12% GST |
| 🏠 **Room Status** | All rooms at a glance |
| 📒 **Records & Ledger** | **5 sub-tabs**: Summary KPIs, Check-In/Out history, Food Orders table, Payment Ledger, Full Activity Timeline |
| ⭐ **Ratings** | Staff & hotel rating analytics |

---

## 🗄️ Database (Supabase)

All data is persisted in a live Supabase PostgreSQL database. See [`schema.sql`](./schema.sql) for the full schema.

**Tables:**
- `guests` — registered users (name, email, phone, password)
- `rooms` — room inventory and booking status
- `orders` — food orders with items, total, status
- `check_in_log` — check-in/checkout records
- `employee_ratings` — staff feedback
- `hotel_ratings` — overall hotel feedback
- `auth_logs` — sign-in/signup/logout/reset audit trail

---

## 📁 Project Structure

```
src/
  App.jsx                    Root — state management + Supabase calls
  lib/
    supabase.js              Supabase client
  data/
    seedData.js              Menu items, room types, staff accounts
  components/
    AuthScreen.jsx           OTP auth (sign in/up/forgot password)
    IntroScreen.jsx          Landing/intro page
    shared/
      GlobalStyle.jsx        Design tokens & base CSS
      Shell.jsx              Sidebar layout
      Toast.jsx              Notification banner
      PaymentModal.jsx       Simulated payment gateway
    guest/
      GuestApp.jsx
      MenuTab.jsx            Food ordering with payment
      RoomsTab.jsx           Room booking with payment
      ActivityTab.jsx        Order & booking history
      RateStaffTab.jsx
      RateHotelTab.jsx
    staff/
      StaffApp.jsx
      StaffOrdersTab.jsx
      CheckInOutTab.jsx      Check-in form + invoice checkout modal
      StaffRoomsTab.jsx
      StaffRatingsTab.jsx
      HotelRatingsTab.jsx
      RecordsTab.jsx         📒 Complete A-Z records & ledger
schema.sql                   Database schema (run in Supabase SQL Editor)
```

---

## 🛠️ Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** Vanilla CSS (custom design system)
- **Database:** Supabase (PostgreSQL)
- **Auth:** Custom OTP-based (simulated delivery)
- **Payments:** Simulated gateway (Card / UPI / NetBanking)

---

*Built with ❤️ for Hotel Vatan's Pride, Jalandhar*
