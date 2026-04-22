"use client"

const GALLERY: { file: string; alt: string }[] = [
  { file: "raul-work-1",  alt: "Bold neo-traditional tattoo by Raul Tanguma — Sailors World Famous Tattoos, Wichita KS" },
  { file: "raul-work-2",  alt: "Custom script and lettering tattoo by Raul Tanguma — Wichita, Kansas" },
  { file: "raul-work-3",  alt: "Custom tattoo design by Raul Tanguma — Sailors tattoo shop Wichita KS" },
  { file: "raul-work-4",  alt: "Floral and botanical tattoo by Raul Tanguma — Wichita KS tattoo artist" },
  { file: "raul-work-5",  alt: "Fine line tattoo by Raul Tanguma — Sailors World Famous Tattoos Wichita" },
  { file: "raul-work-6",  alt: "Traditional style tattoo by Raul Tanguma — Wichita Kansas street shop" },
  { file: "raul-work-7",  alt: "Custom tattoo by Raul Tanguma — 20+ years experience, Wichita KS" },
  { file: "raul-work-8",  alt: "Cover-up tattoo rework by Raul Tanguma — Sailors World Famous Tattoos Wichita" },
  { file: "raul-work-9",  alt: "Detailed shading tattoo by Raul Tanguma — Wichita Kansas tattoo artist" },
  { file: "raul-work-10", alt: "Large scale tattoo piece by Raul Tanguma — Sailors World Famous Tattoos" },
  { file: "raul-work-11", alt: "Black and grey tattoo by Raul Tanguma — Wichita KS Delano District" },
  { file: "raul-work-12", alt: "Custom artwork tattoo by Raul Tanguma — founder Sailors World Famous Tattoos Wichita" },
]

export default function RaulPage() {
  return (
    <div style={{ background: "var(--bg, #100d08)", minHeight: "100vh", color: "#fff", fontFamily: "sans-serif" }}>
      {/* Back nav */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(16,13,8,0.95)", borderBottom: "1px solid rgba(200,144,42,0.15)", padding: "0 40px", height: "60px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="/#artist" style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(200,144,42,0.7)", textDecoration: "none" }}>
          ← BACK
        </a>
        <span style={{ fontFamily: "var(--font-heading, serif)", fontSize: "13px", letterSpacing: "5px", color: "rgba(200,144,42,0.9)" }}>
          SAILORS WORLD FAMOUS TATTOOS
        </span>
        <a href="https://instagram.com/sailors_tattoos" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(200,144,42,0.7)", textDecoration: "none" }}>
          @sailors_tattoos
        </a>
      </div>

      {/* Hero */}
      <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto", padding: "120px 40px 60px" }}>
        <img src="/raul.jpg" alt="Raul Tanguma — Founder and Tattoo Artist at Sailors World Famous Tattoos in Wichita KS" style={{ width: "140px", height: "140px", borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(200,144,42,0.4)", marginBottom: "28px" }} loading="eager" />
        <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "5px", textTransform: "uppercase", color: "#b52b1e", marginBottom: "8px" }}>
          Founder · Owner · Tattoo Artist
        </p>
        <h1 style={{ fontFamily: "var(--font-heading, serif)", fontSize: "48px", letterSpacing: "8px", color: "#c8902a", marginBottom: "32px", lineHeight: 1 }}>
          RAUL TANGUMA
        </h1>
        <p style={{ fontFamily: "var(--font-body, serif)", fontSize: "16px", lineHeight: 2, color: "#b8a882", marginBottom: "16px" }}>
          With more than 20 years of tattoo experience, Raul Tanguma has become one of Wichita&apos;s most established and respected tattoo artists. As the founder of Sailors World Famous Tattoos, Raul created a space rooted in traditional street-shop culture — walk-ins, real artwork, and genuine connection with the community.
        </p>
        <p style={{ fontFamily: "var(--font-body, serif)", fontSize: "16px", lineHeight: 2, color: "#b8a882", marginBottom: "16px" }}>
          His work spans all styles, from fine line to bold traditional, and his approach blends technical skill with a calm, grounded presence that clients trust. Raul&apos;s mission has always been simple: make good tattoos, treat people right, and keep the art form alive.
        </p>
        <p style={{ fontFamily: "var(--font-body, serif)", fontSize: "14px", lineHeight: 1.9, color: "rgba(184,168,130,0.6)", marginBottom: "32px" }}>
          Serving Wichita, Derby, Andover, Haysville, Maize, Valley Center, Newton, and all of south-central Kansas.
        </p>
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="https://sailorstattoo.as.me/schedule/e7847826/?appointmentTypeIds[]=85818608" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "#100d08", background: "#c8902a", textDecoration: "none", padding: "13px 28px", display: "inline-block" }}>
            BOOK ONLINE
          </a>
          <a href="https://instagram.com/sailors_tattoos" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "#c8902a", textDecoration: "none", border: "1px solid rgba(200,144,42,0.5)", padding: "13px 28px", display: "inline-block" }}>
            DM ON INSTAGRAM
          </a>
        </div>
      </div>

      {/* Styles offered */}
      <div style={{ maxWidth: "860px", margin: "0 auto 0", padding: "0 40px 60px" }}>
        <div style={{ width: "50px", height: "1px", background: "#c8902a", margin: "0 auto 40px", opacity: 0.3 }} />
        <h2 style={{ fontFamily: "var(--font-heading, serif)", fontSize: "18px", letterSpacing: "6px", color: "#c8902a", textAlign: "center", marginBottom: "32px", fontWeight: 400 }}>STYLES</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px" }}>
          {["Black & Grey", "Fine Line", "Bold & Traditional", "Neo-Traditional", "Floral & Botanical", "Script & Lettering", "Cover-Up & Rework", "Large Scale & Sleeves"].map(style => (
            <div key={style} style={{ border: "1px solid rgba(200,144,42,0.12)", padding: "14px 20px", fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(200,144,42,0.7)", background: "rgba(255,255,255,0.01)" }}>
              {style}
            </div>
          ))}
        </div>
      </div>

      {/* Gallery */}
      <div style={{ padding: "0 40px 80px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ width: "50px", height: "1px", background: "#c8902a", margin: "0 auto 48px", opacity: 0.3 }} />
        <h2 style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "5px", textTransform: "uppercase", color: "rgba(200,144,42,0.6)", textAlign: "center", marginBottom: "40px", fontWeight: 400 }}>
          TATTOO PORTFOLIO — WICHITA, KS
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "12px" }}>
          {GALLERY.map(({ file, alt }, i) => (
            <div key={i} style={{ aspectRatio: "1/1", overflow: "hidden" }}>
              <img
                src={`/${file}.jpg`}
                alt={alt}
                loading={i < 3 ? "eager" : "lazy"}
                decoding="async"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.4s", cursor: "pointer" }}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <a href="https://instagram.com/sailors_tattoos" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "#c8902a", textDecoration: "none", border: "1px solid rgba(200,144,42,0.4)", padding: "14px 36px", display: "inline-block" }}>
            VIEW MORE ON INSTAGRAM → @sailors_tattoos
          </a>
        </div>
      </div>

      {/* Shop info */}
      <div style={{ borderTop: "1px solid rgba(200,144,42,0.1)", padding: "60px 40px", textAlign: "center", background: "rgba(10,8,4,0.5)" }}>
        <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "9px", letterSpacing: "4px", color: "rgba(200,144,42,0.4)", marginBottom: "8px", textTransform: "uppercase" }}>1029 W Douglas Ave · Wichita, KS 67213</p>
        <p style={{ fontFamily: "var(--font-body, serif)", fontSize: "13px", color: "rgba(207,192,160,0.5)", letterSpacing: "1px" }}>Tue–Thu 12–6PM &nbsp;·&nbsp; Fri–Sat 12–8PM &nbsp;·&nbsp; Walk-ins Welcome</p>
        <p style={{ fontFamily: "var(--font-body, serif)", fontSize: "13px", color: "rgba(207,192,160,0.5)", letterSpacing: "1px", marginTop: "6px" }}>$100 minimum · No quotes over the phone</p>
      </div>
    </div>
  )
}
