import React from "react";

export default function IntroScreen({ onEnter, onOwnerLogin }) {
  return (
    <div className="hms" style={{ backgroundColor: "#f4eee0", minHeight: "100vh" }}>
      {/* Sticky Top Header */}
      <header style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        backgroundColor: "#1c3a2e",
        padding: "16px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)"
      }}>
        <div className="hms-mono" style={{ fontSize: 13, letterSpacing: "0.25em", color: "#b9924f", fontWeight: 600 }}>
          2V RETAILS
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="hms-btn ghost" onClick={onOwnerLogin} style={{ fontSize: 12, padding: "8px 16px", color: "#f4eee0", borderColor: "#b9924f50" }}>
            Owner Login
          </button>
          <button className="hms-btn brass" onClick={onEnter} style={{ fontSize: 12, padding: "8px 16px" }}>
            Enter Studio
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: "linear-gradient(rgba(28, 58, 46, 0.8), rgba(28, 58, 46, 0.85)), url('https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "65vh",
        color: "#f4eee0",
        textAlign: "center",
        padding: "20px"
      }}>
        <div className="hms-mono" style={{ fontSize: 13, letterSpacing: "0.45em", color: "#b9924f", marginBottom: 12 }}>
          WELCOME TO
        </div>
        <h1 className="hms-serif" style={{ fontSize: "clamp(32px, 5vw, 64px)", margin: 0, fontWeight: 700, letterSpacing: "0.02em" }}>
          2V RETAILS
        </h1>
        <p className="hms-mono" style={{ fontSize: "clamp(12px, 2vw, 16px)", color: "#b8a8b4", letterSpacing: "0.15em", marginTop: 12 }}>
          Safidon, Jind, Haryana
        </p>
        <div style={{ marginTop: 24 }}>
          <button className="hms-btn brass" onClick={onEnter} style={{ padding: "14px 28px", fontSize: 13 }}>
            Design & Shop Custom Tees
          </button>
        </div>
      </section>

      {/* Main Content Grid: About Us & Meet Founder */}
      <section style={{ maxWidth: 1100, margin: "60px auto", padding: "0 20px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 40,
          alignItems: "start"
        }}>
          {/* Left Column: About & Location */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div>
              <div className="hms-mono" style={{ fontSize: 11, letterSpacing: "0.2em", color: "#b9924f", marginBottom: 6 }}>
                LEGACY OF QUALITY & PRINTS
              </div>
              <h2 className="hms-serif" style={{ fontSize: 32, color: "#1c3a2e", margin: 0 }}>
                About the Studio
              </h2>
              <div className="hms-divider" style={{ margin: "16px 0" }}></div>
            </div>
            
            <p style={{ color: "#4f4534", fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              2V RETAILS stands as Safidon's premier custom apparel destination, blending modern class, premium fabric choice, and exceptional custom-print craftsmanship. We deliver an elite personalized wardrobe experience under one roof.
            </p>
            
            <p style={{ color: "#4f4534", fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              Our bespoke t-shirt and hoodie collections boast state-of-the-art designs, unmatched comfort, and a dedicated team prepared to craft your orders to absolute perfection. Create customized name prints dynamically using our smart interactive preview tools.
            </p>

            <div style={{
              background: "#fffdf7",
              border: "1px solid #ddd1ae",
              borderRadius: 6,
              padding: 20,
              marginTop: 10
            }}>
              <h4 className="hms-serif" style={{ fontSize: 18, color: "#1c3a2e", margin: "0 0 10px 0" }}>
                Our Studio Address
              </h4>
              <p style={{ color: "#6b5f47", fontSize: 14, margin: "0 0 4px 0" }}>
                📍 Safidon, Jind, Haryana, India
              </p>
              <p style={{ color: "#6b5f47", fontSize: 13, margin: 0 }}>
                Located in the heart of Haryana, easily accessible for direct custom order collections and regional shipping.
              </p>
            </div>
          </div>

          {/* Right Column: Owner Profile Card */}
          <div style={{
            background: "#1c3a2e",
            color: "#f4eee0",
            borderRadius: 8,
            padding: 36,
            textAlign: "center",
            boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
            border: "1px solid #b9924f"
          }}>
            <div style={{ position: "relative", display: "inline-block", marginBottom: 20 }}>
              <img
                src="/owner.png"
                alt="Vatan - Owner & Founder"
                style={{
                  width: 170,
                  height: 170,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "4px solid #b9924f",
                  backgroundColor: "#fff"
                }}
              />
            </div>

            {/* Owner Name Plate */}
            <div style={{
              display: "inline-block",
              background: "linear-gradient(135deg, #c9a84c 0%, #e8c97a 30%, #b9924f 55%, #e8c97a 75%, #c9a84c 100%)",
              border: "2px solid #8a6a28",
              borderRadius: 4,
              padding: "10px 28px",
              marginBottom: 18,
              boxShadow: "0 2px 8px rgba(0,0,0,0.35), inset 0 1px 2px rgba(255,255,255,0.25), inset 0 -1px 2px rgba(0,0,0,0.2)",
              position: "relative"
            }}>
              {/* Screw corners */}
              {[{ top: 4, left: 4 }, { top: 4, right: 4 }, { bottom: 4, left: 4 }, { bottom: 4, right: 4 }].map((pos, i) => (
                <div key={i} style={{
                  position: "absolute",
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 35% 35%, #f0d080, #8a6a28)",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.4)",
                  ...pos
                }} />
              ))}
              <div style={{
                fontFamily: "'Georgia', serif",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.28em",
                color: "#1c2b1e",
                textShadow: "0 1px 1px rgba(255,255,255,0.4)",
                whiteSpace: "nowrap"
              }}>
                VATAN PREET SINGH
              </div>
              <div style={{
                fontSize: 9,
                letterSpacing: "0.18em",
                color: "#3a2a0a",
                marginTop: 3,
                fontFamily: "sans-serif",
                opacity: 0.75
              }}>
                OWNER &amp; FOUNDER
              </div>
            </div>
            
            <div className="hms-mono" style={{ fontSize: 10, letterSpacing: "0.2em", color: "#b9924f", marginBottom: 4 }}>
              FOUNDER & PROPRIETOR
            </div>
            <h3 className="hms-serif" style={{ fontSize: 24, margin: "0 0 8px 0", color: "#fff" }}>
              Vatan Preet Singh
            </h3>
            
            <div style={{
              width: 50,
              height: 1,
              backgroundColor: "#b9924f",
              margin: "12px auto"
            }}></div>
            
            <p style={{ color: "#b8a8b4", fontSize: 13.5, lineHeight: 1.6, fontStyle: "italic", margin: 0 }}>
              "Welcome to 2V RETAILS. Our vision was to create a landmark of premium custom t-shirts, personalized hoodies, and limited designer collection drops in Safidon. We guarantee a level of print luxury and personalized attention that makes every customer stand out. Thank you for choosing us."
            </p>
          </div>
        </div>
      </section>

      {/* Experience / Galleries Section */}
      <section style={{ backgroundColor: "#27121e", color: "#f4eee0", padding: "75px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          
          <div style={{ textAlign: "center", marginBottom: 45 }}>
            <div className="hms-mono" style={{ fontSize: 11, letterSpacing: "0.3em", color: "#b9924f", marginBottom: 6 }}>
              EXPLORE OUR SERVICES
            </div>
            <h2 className="hms-serif" style={{ fontSize: 36, margin: 0 }}>
              Bespoke Fits & High-Definition Prints
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24
          }}>
            {/* Gallery Card 1: Custom Tees */}
            <div className="hms-card" style={{
              background: "#1c3a2e",
              border: "1px solid #553a48",
              padding: 0,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              height: "100%"
            }}>
              <div style={{ height: 200, overflow: "hidden" }}>
                <img
                  src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80"
                  alt="Custom Name Tees"
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s ease" }}
                  onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                  onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
                />
              </div>
              <div style={{ padding: 22, display: "flex", flexDirection: "column", flex: 1 }}>
                <h3 className="hms-serif" style={{ fontSize: 20, color: "#fff", margin: "0 0 8px 0" }}>
                  Custom Name Tees
                </h3>
                <p style={{ color: "#b8a8b4", fontSize: 13, lineHeight: 1.6, margin: 0, flex: 1 }}>
                  Beautifully designed guest and corporate t-shirts complete with custom high-definition text printing, high-grade organic cotton, and smart sizing.
                </p>
              </div>
            </div>

            {/* Gallery Card 2: Hoodies */}
            <div className="hms-card" style={{
              background: "#1c3a2e",
              border: "1px solid #553a48",
              padding: 0,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              height: "100%"
            }}>
              <div style={{ height: 200, overflow: "hidden" }}>
                <img
                  src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400&q=80"
                  alt="Premium Hoodies"
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s ease" }}
                  onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                  onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
                />
              </div>
              <div style={{ padding: 22, display: "flex", flexDirection: "column", flex: 1 }}>
                <h3 className="hms-serif" style={{ fontSize: 20, color: "#fff", margin: "0 0 8px 0" }}>
                  Cozy Hoodies & Sweats
                </h3>
                <p style={{ color: "#b8a8b4", fontSize: 13, lineHeight: 1.6, margin: 0, flex: 1 }}>
                  Relax in premium warmth with our fleece collection. Ideal for personalized street wear and customized team outfits brewed to absolute perfection.
                </p>
              </div>
            </div>

            {/* Gallery Card 3: Drops */}
            <div className="hms-card" style={{
              background: "#1c3a2e",
              border: "1px solid #553a48",
              padding: 0,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              height: "100%"
            }}>
              <div style={{ height: 200, overflow: "hidden" }}>
                <img
                  src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=400&q=80"
                  alt="Limited Drops"
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s ease" }}
                  onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                  onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
                />
              </div>
              <div style={{ padding: 22, display: "flex", flexDirection: "column", flex: 1 }}>
                <h3 className="hms-serif" style={{ fontSize: 20, color: "#fff", margin: "0 0 8px 0" }}>
                  Limited Edition Drops
                </h3>
                <p style={{ color: "#b8a8b4", fontSize: 13, lineHeight: 1.6, margin: 0, flex: 1 }}>
                  Secure rare designs with our serial number reservation drops. Each design is limited and numbered to maintain high value and exclusivity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer style={{
        backgroundColor: "#1c3a2e",
        borderTop: "1px solid #553a48",
        padding: "40px 24px",
        textAlign: "center",
        color: "#b8a8b4"
      }}>
        <h3 className="hms-serif" style={{ fontSize: 24, color: "#f4eee0", margin: "0 0 12px 0" }}>
          Ready to experience 2V RETAILS?
        </h3>
        <p style={{ fontSize: 14, margin: "0 0 24px 0", color: "#b8a8b4" }}>
          Design your custom tees and hoodies, or reserve limited edition drops directly through our digital portal.
        </p>
        <button className="hms-btn brass" onClick={onEnter} style={{ padding: "12px 28px" }}>
          Enter Studio Portal Now
        </button>
        
        <div className="hms-divider" style={{ maxWidth: 400, margin: "24px auto", borderColor: "#553a48" }}></div>
        
        <p className="hms-mono" style={{ fontSize: 11, margin: 0, color: "#b9924f" }}>
          EST. 2026 — Safidon • Jind • Haryana
        </p>
      </footer>
    </div>
  );
}
