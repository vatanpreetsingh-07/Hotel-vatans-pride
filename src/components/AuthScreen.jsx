import React, { useState } from "react";
import { EMPLOYEES } from "../data/seedData";

/* ── OTP Helpers ─────────────────────────────────────────────────────────── */
function generateOTP() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function maskEmail(email) {
  if (!email) return "";
  const [user, domain] = email.split("@");
  if (!domain) return email;
  const visible = user.slice(0, 2);
  return `${visible}${"*".repeat(Math.max(2, user.length - 2))}@${domain}`;
}

function maskPhone(phone) {
  if (!phone) return "";
  const digits = phone.replace(/\D/g, "");
  return `+${digits.slice(0, 2)} ****${digits.slice(-4)}`;
}

function isEmail(str) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str.trim());
}

/* ── OTP Delivery Notice ─────────────────────────────────────────────────── */
function OTPNotice({ otp, target, type }) {
  const masked = type === "email" ? maskEmail(target) : maskPhone(target);
  return (
    <div style={{
      background: "linear-gradient(135deg, #fdf3dc, #fae8b0)",
      border: "1.5px solid #b9924f",
      borderRadius: 6,
      padding: "12px 14px",
      marginBottom: 16,
      fontSize: 12.5,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
        <span style={{ fontSize: 16 }}>{type === "email" ? "📧" : "📱"}</span>
        <span style={{ fontWeight: 700, color: "#3a1c2e" }}>
          Simulated {type === "email" ? "Email" : "SMS"} Delivery
        </span>
      </div>
      <div style={{ color: "#6b5f47", lineHeight: 1.5 }}>
        OTP sent to <strong style={{ color: "#3a1c2e" }}>{masked}</strong>
      </div>
      <div style={{
        marginTop: 8,
        padding: "8px 12px",
        background: "#3a1c2e",
        color: "#f4eee0",
        borderRadius: 4,
        fontFamily: "monospace",
        fontSize: 22,
        letterSpacing: "0.35em",
        textAlign: "center",
        fontWeight: 700,
      }}>
        {otp}
      </div>
      <div style={{ color: "#9c8862", fontSize: 11, marginTop: 6 }}>
        ⚠ This OTP is shown on-screen for demonstration purposes only.
      </div>
    </div>
  );
}

/* ── OTP Input ───────────────────────────────────────────────────────────── */
function OTPInput({ value, onChange }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label className="hms-label">Enter 6-digit OTP</label>
      <input
        className="hms-input hms-mono"
        style={{ fontSize: 22, letterSpacing: "0.35em", textAlign: "center", width: "100%", boxSizing: "border-box" }}
        maxLength={6}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 6))}
        placeholder="● ● ● ● ● ●"
        inputMode="numeric"
        autoComplete="one-time-code"
      />
    </div>
  );
}

/* ── Divider ─────────────────────────────────────────────────────────────── */
function Divider({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "14px 0" }}>
      <div style={{ flex: 1, height: 1, background: "#e5dabc" }} />
      <span style={{ fontSize: 11, color: "#9c8862", textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</span>
      <div style={{ flex: 1, height: 1, background: "#e5dabc" }} />
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   Main Component
   ════════════════════════════════════════════════════════════════════════════ */
export default function AuthScreen({ users, onSignUp, onSignIn, onResetPassword, onEmployeeLogin, notify, onBack }) {
  const [portal, setPortal] = useState("guest"); // guest | staff

  // Auth steps:
  // signin_form | signin_otp | signup_form | signup_otp
  // forgot_contact | forgot_otp | forgot_newpass
  const [step, setStep] = useState("signin_form");

  /* ── Shared OTP state ── */
  const [generatedOTP, setGeneratedOTP] = useState("");
  const [enteredOTP, setEnteredOTP] = useState("");
  const [otpType, setOtpType] = useState("email");   // "email" | "phone"
  const [otpTarget, setOtpTarget] = useState("");

  /* ── Sign In ── */
  const [siIdentifier, setSiIdentifier] = useState("");
  const [siPass, setSiPass] = useState("");
  const [siUserObj, setSiUserObj] = useState(null);

  /* ── Sign Up ── */
  const [suName, setSuName] = useState("");
  const [suEmail, setSuEmail] = useState("");
  const [suPhone, setSuPhone] = useState("");
  const [suPass, setSuPass] = useState("");

  /* ── Forgot Password ── */
  const [fpIdentifier, setFpIdentifier] = useState("");
  const [fpUserObj, setFpUserObj] = useState(null);
  const [fpNewPass, setFpNewPass] = useState("");
  const [fpConfirmPass, setFpConfirmPass] = useState("");

  /* ── Staff ── */
  const [empId, setEmpId] = useState("");
  const [empPass, setEmpPass] = useState("");

  /* ─────────────────────────────────────────────────────────────────────────
     Helpers
     ───────────────────────────────────────────────────────────────────────── */
  function sendOTP(target) {
    const otp = generateOTP();
    const type = isEmail(target) ? "email" : "phone";
    setGeneratedOTP(otp);
    setOtpTarget(target.trim());
    setOtpType(type);
    setEnteredOTP("");
    return otp;
  }

  function verifyOTP() {
    if (enteredOTP.length !== 6) { notify("Please enter the complete 6-digit OTP."); return false; }
    if (enteredOTP !== generatedOTP) { notify("Incorrect OTP. Please check and try again."); return false; }
    return true;
  }

  function resetToSignIn() {
    setSiIdentifier(""); setSiPass(""); setSiUserObj(null);
    setSuName(""); setSuEmail(""); setSuPhone(""); setSuPass("");
    setFpIdentifier(""); setFpUserObj(null); setFpNewPass(""); setFpConfirmPass("");
    setGeneratedOTP(""); setEnteredOTP("");
    setStep("signin_form");
  }

  /* ─────────────────────────────────────────────────────────────────────────
     Sign-In Flow
     ───────────────────────────────────────────────────────────────────────── */
  async function handleSignInRequest(e) {
    e.preventDefault();
    if (!siIdentifier.trim() || !siPass) { notify("Please enter your email/phone and password."); return; }
    const id = siIdentifier.trim().toLowerCase();
    const found = users.find((u) =>
      u.email?.trim().toLowerCase() === id ||
      u.phone?.trim().replace(/\D/g, "") === id.replace(/\D/g, "")
    );
    if (!found) { notify("No account found for that email or phone number."); return; }
    if (found.password !== siPass) { notify("Incorrect password. Please try again."); return; }
    setSiUserObj(found);
    const target = isEmail(id) ? found.email : (found.phone || found.email);
    sendOTP(target);
    setStep("signin_otp");
  }

  function handleSignInVerify(e) {
    e.preventDefault();
    if (!verifyOTP()) return;
    onSignIn(siUserObj.email, siUserObj.password);
  }

  /* ─────────────────────────────────────────────────────────────────────────
     Sign-Up Flow
     ───────────────────────────────────────────────────────────────────────── */
  function handleSignUpRequest(e) {
    e.preventDefault();
    if (!suName.trim() || !suEmail.trim() || !suPhone.trim() || !suPass) {
      notify("Please fill in all fields to register."); return;
    }
    if (!isEmail(suEmail)) { notify("Please enter a valid email address."); return; }
    if (suPhone.replace(/\D/g, "").length < 10) { notify("Please enter a valid phone number (min 10 digits)."); return; }
    const emailNorm = suEmail.trim().toLowerCase();
    if (users.some((u) => u.email?.trim().toLowerCase() === emailNorm)) {
      notify("That email is already registered. Please sign in instead."); return;
    }
    sendOTP(suEmail.trim());
    setStep("signup_otp");
  }

  function handleSignUpVerify(e) {
    e.preventDefault();
    if (!verifyOTP()) return;
    onSignUp({ name: suName.trim(), email: suEmail.trim(), phone: suPhone.trim(), password: suPass });
  }

  /* ─────────────────────────────────────────────────────────────────────────
     Forgot Password Flow
     ───────────────────────────────────────────────────────────────────────── */
  function handleForgotRequest(e) {
    e.preventDefault();
    const id = fpIdentifier.trim().toLowerCase();
    if (!id) { notify("Please enter your registered email or phone number."); return; }
    const found = users.find((u) =>
      u.email?.trim().toLowerCase() === id ||
      u.phone?.trim().replace(/\D/g, "") === id.replace(/\D/g, "")
    );
    if (!found) { notify("No account found for that email or phone number."); return; }
    setFpUserObj(found);
    const target = isEmail(id) ? found.email : (found.phone || found.email);
    sendOTP(target);
    setStep("forgot_otp");
  }

  function handleForgotVerify(e) {
    e.preventDefault();
    if (!verifyOTP()) return;
    setStep("forgot_newpass");
  }

  async function handleForgotSetPass(e) {
    e.preventDefault();
    if (!fpNewPass || fpNewPass.length < 6) { notify("Password must be at least 6 characters."); return; }
    if (fpNewPass !== fpConfirmPass) { notify("Passwords do not match. Please try again."); return; }
    await onResetPassword(fpUserObj.email, fpNewPass);
    notify("Password updated successfully! Please sign in with your new password.");
    resetToSignIn();
  }

  /* ─────────────────────────────────────────────────────────────────────────
     Staff Login
     ───────────────────────────────────────────────────────────────────────── */
  function handleEmpLogin(e) {
    e.preventDefault();
    const emp = EMPLOYEES.find(
      (x) => x.id.toLowerCase() === empId.trim().toLowerCase() && x.password === empPass
    );
    if (!emp) { notify("Staff ID or password not recognised."); return; }
    onEmployeeLogin(emp);
  }

  /* ─────────────────────────────────────────────────────────────────────────
     Small render helpers
     ───────────────────────────────────────────────────────────────────────── */
  const tabBtn = (label, active, onClick) => (
    <button
      onClick={onClick}
      className="hms-btn ghost"
      style={{
        border: "none",
        borderBottom: active ? "2.5px solid #b9924f" : "2.5px solid transparent",
        borderRadius: 0, padding: "7px 4px",
        fontWeight: active ? 700 : 400,
        color: active ? "#3a1c2e" : "#9c8862",
        background: "transparent",
      }}
    >{label}</button>
  );

  const portalBtn = (label, p) => (
    <button
      onClick={() => { setPortal(p); resetToSignIn(); }}
      className="hms-btn"
      style={{
        flex: 1, borderRadius: 0, border: "none",
        background: portal === p ? "#3a1c2e" : "transparent",
        color: portal === p ? "#f4eee0" : "#3a1c2e",
      }}
    >{label}</button>
  );

  const backBtn = (toStep, label = "← Back") => (
    <button
      type="button"
      onClick={() => { setStep(toStep); setEnteredOTP(""); }}
      className="hms-btn ghost"
      style={{ border: "none", padding: "4px 0", fontSize: 12.5, marginBottom: 14, color: "#9c8862" }}
    >{label}</button>
  );

  const resendBtn = (targetFn) => (
    <div style={{ textAlign: "center", marginTop: 12 }}>
      <button
        type="button"
        onClick={targetFn}
        style={{ background: "none", border: "none", color: "#b9924f", fontSize: 12, cursor: "pointer", textDecoration: "underline" }}
      >
        Resend OTP
      </button>
    </div>
  );

  /* ─────────────────────────────────────────────────────────────────────────
     JSX
     ───────────────────────────────────────────────────────────────────────── */
  return (
    <div className="hms" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "48px 20px", minHeight: "100vh" }}>
      <div style={{ width: "100%", maxWidth: 430 }}>

        {/* Back to intro */}
        {onBack && (
          <button type="button" onClick={onBack} className="hms-btn ghost"
            style={{ border: "none", fontSize: 13, padding: "6px 0", marginBottom: 16, display: "flex", alignItems: "center", gap: 6 }}>
            ← Back to Home Experience
          </button>
        )}

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div className="hms-mono" style={{ fontSize: 11, letterSpacing: "0.25em", color: "#b9924f", marginBottom: 8 }}>EST. GUEST REGISTER</div>
          <h1 className="hms-serif" style={{ fontSize: 34, fontWeight: 700, margin: 0, color: "#3a1c2e" }}>HOTEL VATAN'S PRIDE</h1>
          <div style={{ fontSize: 13, color: "#6b5f47", marginTop: 6 }}>Rooms, dining and service — under one roof</div>
        </div>

        {/* Portal Toggle */}
        <div style={{ display: "flex", border: "1px solid #cabf9d", borderRadius: 4, overflow: "hidden", marginBottom: 20 }}>
          {portalBtn("Guest", "guest")}
          {portalBtn("Staff", "staff")}
        </div>

        <div className="hms-card">

          {/* ══ STAFF LOGIN ══════════════════════════════════════════════════ */}
          {portal === "staff" && (
            <form onSubmit={handleEmpLogin}>
              <div style={{ marginBottom: 14 }}>
                <label className="hms-label">Staff ID</label>
                <input className="hms-input hms-mono" style={{ width: "100%", boxSizing: "border-box" }} value={empId} onChange={(e) => setEmpId(e.target.value)} placeholder="e.g. OWNER" />
              </div>
              <div style={{ marginBottom: 18 }}>
                <label className="hms-label">Password</label>
                <input className="hms-input" style={{ width: "100%", boxSizing: "border-box" }} type="password" value={empPass} onChange={(e) => setEmpPass(e.target.value)} placeholder="Enter your password" />
              </div>
              <button className="hms-btn" style={{ width: "100%" }} type="submit">Sign In</button>
            </form>
          )}

          {/* ══ GUEST PORTAL ═════════════════════════════════════════════════ */}
          {portal === "guest" && (
            <>
              {/* Tab bar — only visible on the initial form steps */}
              {(step === "signin_form" || step === "signup_form") && (
                <div style={{ display: "flex", gap: 18, marginBottom: 18, borderBottom: "1px solid #e5dabc" }}>
                  {tabBtn("Sign In", step === "signin_form", () => setStep("signin_form"))}
                  {tabBtn("Sign Up", step === "signup_form", () => setStep("signup_form"))}
                </div>
              )}

              {/* ── signin_form ── */}
              {step === "signin_form" && (
                <form key="sf" onSubmit={handleSignInRequest}>
                  <div style={{ marginBottom: 14 }}>
                    <label className="hms-label">Email or Phone Number</label>
                    <input className="hms-input" style={{ width: "100%", boxSizing: "border-box" }} value={siIdentifier} onChange={(e) => setSiIdentifier(e.target.value)} placeholder="name@example.com or +91 98765 43210" autoComplete="username" />
                  </div>
                  <div style={{ marginBottom: 6 }}>
                    <label className="hms-label">Password</label>
                    <input className="hms-input" style={{ width: "100%", boxSizing: "border-box" }} type="password" value={siPass} onChange={(e) => setSiPass(e.target.value)} placeholder="Enter your password" autoComplete="current-password" />
                  </div>
                  <div style={{ textAlign: "right", marginBottom: 18 }}>
                    <button type="button" onClick={() => setStep("forgot_contact")} style={{ background: "none", border: "none", color: "#b9924f", fontSize: 12.5, cursor: "pointer", padding: 0, textDecoration: "underline" }}>
                      Forgot password?
                    </button>
                  </div>
                  <button className="hms-btn brass" style={{ width: "100%" }} type="submit">Send OTP & Continue →</button>
                  <Divider label="New here?" />
                  <button type="button" className="hms-btn ghost" style={{ width: "100%" }} onClick={() => setStep("signup_form")}>
                    Create a new account
                  </button>
                </form>
              )}

              {/* ── signin_otp ── */}
              {step === "signin_otp" && (
                <form key="so" onSubmit={handleSignInVerify}>
                  <div style={{ marginBottom: 6, fontSize: 13, color: "#3a1c2e", fontWeight: 600 }}>Verify your identity</div>
                  {backBtn("signin_form")}
                  <OTPNotice otp={generatedOTP} target={otpTarget} type={otpType} />
                  <OTPInput value={enteredOTP} onChange={setEnteredOTP} />
                  <button className="hms-btn brass" style={{ width: "100%" }} type="submit">Verify OTP & Sign In ✓</button>
                  {resendBtn(() => sendOTP(otpTarget))}
                </form>
              )}

              {/* ── signup_form ── */}
              {step === "signup_form" && (
                <form key="suf" onSubmit={handleSignUpRequest}>
                  <div style={{ marginBottom: 14 }}>
                    <label className="hms-label">Full Name</label>
                    <input className="hms-input" style={{ width: "100%", boxSizing: "border-box" }} value={suName} onChange={(e) => setSuName(e.target.value)} placeholder="Your full name" />
                  </div>
                  <div style={{ marginBottom: 14 }}>
                    <label className="hms-label">Email Address</label>
                    <input className="hms-input" style={{ width: "100%", boxSizing: "border-box" }} type="email" value={suEmail} onChange={(e) => setSuEmail(e.target.value)} placeholder="name@example.com" autoComplete="email" />
                  </div>
                  <div style={{ marginBottom: 14 }}>
                    <label className="hms-label">Phone Number</label>
                    <input className="hms-input" style={{ width: "100%", boxSizing: "border-box" }} type="tel" value={suPhone} onChange={(e) => setSuPhone(e.target.value)} placeholder="+91 98765 43210" autoComplete="tel" />
                  </div>
                  <div style={{ marginBottom: 18 }}>
                    <label className="hms-label">Password</label>
                    <input className="hms-input" style={{ width: "100%", boxSizing: "border-box" }} type="password" value={suPass} onChange={(e) => setSuPass(e.target.value)} placeholder="Choose a strong password (min 6 chars)" autoComplete="new-password" />
                  </div>
                  <button className="hms-btn brass" style={{ width: "100%" }} type="submit">Send OTP & Continue →</button>
                  <Divider label="Already have an account?" />
                  <button type="button" className="hms-btn ghost" style={{ width: "100%" }} onClick={() => setStep("signin_form")}>Sign in instead</button>
                </form>
              )}

              {/* ── signup_otp ── */}
              {step === "signup_otp" && (
                <form key="suo" onSubmit={handleSignUpVerify}>
                  <div style={{ marginBottom: 6, fontSize: 13, color: "#3a1c2e", fontWeight: 600 }}>Verify your email</div>
                  {backBtn("signup_form")}
                  <OTPNotice otp={generatedOTP} target={otpTarget} type={otpType} />
                  <OTPInput value={enteredOTP} onChange={setEnteredOTP} />
                  <button className="hms-btn brass" style={{ width: "100%" }} type="submit">Verify OTP & Create Account ✓</button>
                  {resendBtn(() => sendOTP(suEmail.trim()))}
                </form>
              )}

              {/* ── forgot_contact ── */}
              {step === "forgot_contact" && (
                <form key="fc" onSubmit={handleForgotRequest}>
                  <div style={{ marginBottom: 8, fontSize: 13.5, color: "#3a1c2e", fontWeight: 700 }}>🔑 Reset Your Password</div>
                  <div style={{ fontSize: 12.5, color: "#6b5f47", marginBottom: 16, lineHeight: 1.5 }}>
                    Enter the email or phone number registered with your account. We'll send you a one-time verification code.
                  </div>
                  {backBtn("signin_form")}
                  <div style={{ marginBottom: 18 }}>
                    <label className="hms-label">Registered Email or Phone</label>
                    <input className="hms-input" style={{ width: "100%", boxSizing: "border-box" }} value={fpIdentifier} onChange={(e) => setFpIdentifier(e.target.value)} placeholder="name@example.com or +91 98765 43210" />
                  </div>
                  <button className="hms-btn brass" style={{ width: "100%" }} type="submit">Send Reset OTP →</button>
                </form>
              )}

              {/* ── forgot_otp ── */}
              {step === "forgot_otp" && (
                <form key="fo" onSubmit={handleForgotVerify}>
                  <div style={{ marginBottom: 8, fontSize: 13.5, color: "#3a1c2e", fontWeight: 700 }}>🔑 Verify Reset OTP</div>
                  {backBtn("forgot_contact")}
                  <OTPNotice otp={generatedOTP} target={otpTarget} type={otpType} />
                  <OTPInput value={enteredOTP} onChange={setEnteredOTP} />
                  <button className="hms-btn brass" style={{ width: "100%" }} type="submit">Verify OTP →</button>
                  {resendBtn(() => { const t = fpUserObj?.phone || fpUserObj?.email || fpIdentifier; sendOTP(t); })}
                </form>
              )}

              {/* ── forgot_newpass ── */}
              {step === "forgot_newpass" && (
                <form key="fnp" onSubmit={handleForgotSetPass}>
                  <div style={{ marginBottom: 8, fontSize: 13.5, color: "#3a1c2e", fontWeight: 700 }}>🔒 Set New Password</div>
                  <div style={{ fontSize: 12.5, color: "#4c7a3f", background: "#eaf1e3", border: "1px solid #4c7a3f", borderRadius: 4, padding: "8px 10px", marginBottom: 16 }}>
                    ✓ Identity verified. Please set a new password for your account.
                  </div>
                  <div style={{ marginBottom: 14 }}>
                    <label className="hms-label">New Password</label>
                    <input className="hms-input" style={{ width: "100%", boxSizing: "border-box" }} type="password" value={fpNewPass} onChange={(e) => setFpNewPass(e.target.value)} placeholder="At least 6 characters" autoComplete="new-password" />
                  </div>
                  <div style={{ marginBottom: 18 }}>
                    <label className="hms-label">Confirm New Password</label>
                    <input className="hms-input" style={{ width: "100%", boxSizing: "border-box" }} type="password" value={fpConfirmPass} onChange={(e) => setFpConfirmPass(e.target.value)} placeholder="Re-enter your new password" autoComplete="new-password" />
                    {fpNewPass && fpConfirmPass && fpNewPass !== fpConfirmPass && (
                      <div style={{ color: "#c0392b", fontSize: 11.5, marginTop: 4 }}>⚠ Passwords do not match</div>
                    )}
                    {fpNewPass && fpConfirmPass && fpNewPass === fpConfirmPass && (
                      <div style={{ color: "#4c7a3f", fontSize: 11.5, marginTop: 4 }}>✓ Passwords match</div>
                    )}
                  </div>
                  <button className="hms-btn brass" style={{ width: "100%" }} type="submit">Update Password & Sign In</button>
                </form>
              )}
            </>
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: 18, fontSize: 11.5, color: "#9c8862" }}>
          By continuing, you agree to Hotel Vatan's Pride terms &amp; conditions.
        </div>
      </div>
    </div>
  );
}
