"use client"

const GALLERY: { file: string; alt: string }[] = [
  { file: "emma-work-1", alt: "Powder brows by Emma — PMU specialist at Sailors World Famous Tattoos, Wichita KS" },
  { file: "emma-work-2", alt: "Ombre brows permanent makeup by Emma — cosmetic tattoo artist Wichita Kansas" },
  { file: "emma-work-3", alt: "Lip blush tattoo by Emma — natural permanent lip color, Wichita KS" },
  { file: "emma-work-4", alt: "Permanent eyeliner by Emma — licensed PMU artist Wichita Kansas" },
  { file: "emma-work-5", alt: "Before and after powder brows by Emma — Sailors World Famous Tattoos Wichita" },
  { file: "emma-work-6", alt: "Microblading nano brows by Emma — cosmetic tattoo Wichita KS" },
  { file: "emma-work-7", alt: "Natural-looking brow tattoo by Emma — PMU specialist Wichita Kansas" },
  { file: "emma-work-8", alt: "Permanent lip color lip blush by Emma — cosmetic artist at Sailors Wichita" },
  { file: "emma-work-9", alt: "Healed powder brows result by Emma — licensed PMU artist Wichita KS" },
]

const SERVICES = [
  {
    name: "Powder Brows",
    desc: "A soft, powdery finish using a shading technique. Suits all skin types including oily. Long-lasting and low maintenance.",
  },
  {
    name: "Ombré Brows",
    desc: "Gradient effect from lighter at the front to darker at the tail. Natural and defined. Perfect for a fuller brow look.",
  },
  {
    name: "Lip Blush",
    desc: "Natural-looking permanent lip color that enhances your lip shape, adds pigment, and gives a fresh flush of color.",
  },
  {
    name: "Permanent Eyeliner",
    desc: "Defined, smudge-proof eyeliner that wakes you up every morning. Available in lash-line enhancement or full liner styles.",
  },
  {
    name: "Microblading / Nano Brows",
    desc: "Hair-stroke technique that mimics real brow hairs for an ultra-natural look. Best for normal-to-dry skin types.",
  },
  {
    name: "Touch-Up / Refresh",
    desc: "Color refresh for existing permanent makeup. Recommended every 12–24 months to keep your look sharp.",
  },
]

export default function EmmaPage() {
  return (
    <div style={{ background: "#100d08", minHeight: "100vh", color: "#fff", fontFamily: "sans-serif" }}>

      {/* Back nav */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(16,13,8,0.97)", borderBottom: "1px solid rgba(200,144,42,0.15)", padding: "0 40px", height: "60px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="/#artist" style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(200,144,42,0.7)", textDecoration: "none" }}>
          ← BACK
        </a>
        <span style={{ fontFamily: "var(--font-heading, serif)", fontSize: "13px", letterSpacing: "5px", color: "rgba(200,144,42,0.9)" }}>
          SAILORS WORLD FAMOUS TATTOOS
        </span>
        <a href="https://www.instagram.com/emma_t_pmu" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(200,144,42,0.7)", textDecoration: "none" }}>
          @emma_t_pmu
        </a>
      </div>

      {/* Hero */}
      <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto", padding: "120px 40px 60px" }}>
        <img src="/emma.jpg" alt="Emma — PMU Specialist at Sailors World Famous Tattoos Wichita KS" style={{ width: "140px", height: "140px", borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(200,144,42,0.4)", marginBottom: "28px" }} />
        <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "5px", textTransform: "uppercase", color: "#b52b1e", marginBottom: "8px" }}>
          Licensed Cosmetic Tattoo Artist · PMU Specialist
        </p>
        <h1 style={{ fontFamily: "var(--font-heading, serif)", fontSize: "48px", letterSpacing: "8px", color: "#c8902a", marginBottom: "8px", lineHeight: 1 }}>
          EMMA
        </h1>
        <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", color: "rgba(200,144,42,0.5)", marginBottom: "32px" }}>
          SAILORS WORLD FAMOUS TATTOOS · WICHITA, KS
        </p>
        <p style={{ fontFamily: "var(--font-body, serif)", fontSize: "16px", lineHeight: 2, color: "#cfc0a0", marginBottom: "16px" }}>
          I&apos;m a licensed cosmetic tattoo &amp; permanent makeup artist, specializing in natural-looking permanent makeup — brows, lips, and eyes. I love working in our fun tattoo shop atmosphere, meeting new people and giving the best, high quality cosmetic tattoos. I look forward to meeting you!
        </p>
        <p style={{ fontFamily: "var(--font-body, serif)", fontSize: "13px", lineHeight: 1.8, color: "rgba(207,192,160,0.5)", marginBottom: "40px" }}>
          Serving Wichita, Derby, Andover, Haysville, Maize, Valley Center &amp; surrounding Kansas cities.
        </p>
        <a
          href="https://www.instagram.com/emma_t_pmu"
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "#c8902a", textDecoration: "none", border: "1px solid rgba(200,144,42,0.5)", padding: "14px 36px", display: "inline-block" }}
          onMouseEnter={e => (e.currentTarget.style.background = "rgba(200,144,42,0.1)")}
          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
        >
          BOOK ON INSTAGRAM · @emma_t_pmu
        </a>
      </div>

      {/* Previous work warning */}
      <div style={{ maxWidth: "700px", margin: "0 auto 64px", padding: "0 40px" }}>
        <div style={{ border: "1px solid rgba(181,43,30,0.4)", background: "rgba(181,43,30,0.06)", padding: "20px 28px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
          <span style={{ color: "#b52b1e", fontSize: "18px", flexShrink: 0, marginTop: "2px" }}>⚠</span>
          <div>
            <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "#b52b1e", marginBottom: "6px" }}>
              Important — Previous Work
            </p>
            <p style={{ fontFamily: "var(--font-body, serif)", fontSize: "13px", lineHeight: 1.8, color: "rgba(207,192,160,0.7)" }}>
              Anyone with existing permanent makeup must send photos when booking. Previous work may affect what can be done and requires consultation before your appointment.
            </p>
          </div>
        </div>
      </div>

      {/* Services */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 40px 80px" }}>
        <div style={{ width: "50px", height: "1px", background: "#c8902a", margin: "0 auto 20px", opacity: 0.3 }} />
        <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "5px", textTransform: "uppercase", color: "rgba(200,144,42,0.6)", textAlign: "center", marginBottom: "48px" }}>
          SERVICES
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px", marginBottom: "32px" }}>
          {SERVICES.map(({ name, desc }) => (
            <div key={name} style={{ border: "1px solid rgba(200,144,42,0.12)", padding: "28px", background: "rgba(255,255,255,0.02)" }}>
              <p style={{ fontFamily: "var(--font-heading, serif)", fontSize: "16px", letterSpacing: "4px", color: "#c8902a", marginBottom: "10px" }}>{name.toUpperCase()}</p>
              <p style={{ fontFamily: "var(--font-body, serif)", fontSize: "13px", lineHeight: 1.9, color: "rgba(207,192,160,0.65)" }}>{desc}</p>
            </div>
          ))}
        </div>
        <p style={{ textAlign: "center", fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", color: "rgba(200,144,42,0.4)" }}>
          DM @emma_t_pmu FOR PRICING &amp; AVAILABILITY
        </p>
      </div>

      {/* Gallery */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px 100px" }}>
        <div style={{ width: "50px", height: "1px", background: "#c8902a", margin: "0 auto 20px", opacity: 0.3 }} />
        <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "5px", textTransform: "uppercase", color: "rgba(200,144,42,0.6)", textAlign: "center", marginBottom: "40px" }}>
          COSMETIC TATTOO WORK
        </p>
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
        <div style={{ textAlign: "center", marginTop: "48px" }}>
          <a
            href="https://www.instagram.com/emma_t_pmu"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "#c8902a", textDecoration: "none", border: "1px solid rgba(200,144,42,0.4)", padding: "14px 36px", display: "inline-block" }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(200,144,42,0.1)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            VIEW MORE ON INSTAGRAM → @emma_t_pmu
          </a>
        </div>
      </div>

      {/* FAQ */}
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 40px 100px" }}>
        <div style={{ width: "50px", height: "1px", background: "#c8902a", margin: "0 auto 20px", opacity: 0.3 }} />
        <h2 style={{ fontFamily: "var(--font-heading, serif)", fontSize: "20px", letterSpacing: "6px", color: "#c8902a", textAlign: "center", marginBottom: "40px", fontWeight: 400 }}>PERMANENT MAKEUP FAQ</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {[
            {
              q: "How long does permanent makeup last?",
              a: "Powder brows last 2–3 years. Microblading lasts 12–18 months. Lip blush and permanent eyeliner last 2–4 years. All PMU fades gradually and benefits from a color refresh every 1–2 years to keep it sharp.",
            },
            {
              q: "Does permanent makeup hurt?",
              a: "Numbing cream is applied before every PMU service. Most clients rate the discomfort as mild — a light scratching or vibrating sensation. It is significantly more comfortable than most people expect.",
            },
            {
              q: "What is the difference between powder brows and microblading?",
              a: "Powder brows use a shading technique for a soft, powdery finish — great for all skin types including oily. Microblading uses fine cuts to mimic individual hair strokes for a very natural look. Powder brows last longer and hold better across all skin types.",
            },
            {
              q: "Who is permanent makeup for?",
              a: "Anyone who wants to simplify their routine, define sparse brows, add lip definition, or wake up with makeup already on. Especially popular with athletes, busy professionals, and anyone with sparse or uneven brows or lips.",
            },
            {
              q: "Can I get powder brows if I have previous permanent makeup?",
              a: "Possibly — but you must send photos to Emma before booking. Previous pigment must be assessed before any new work begins. This is non-negotiable and exists to protect your results.",
            },
            {
              q: "How do I book with Emma?",
              a: "Send a DM to @emma_t_pmu on Instagram with your name, the service you're interested in, and photos of previous PMU work if applicable. Emma is located at Sailors World Famous Tattoos, 1029 W Douglas Ave, Wichita, KS 67213.",
            },
          ].map(({ q, a }, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(200,144,42,0.12)", padding: "24px 28px" }}>
              <h3 style={{ fontFamily: "var(--font-heading, serif)", fontSize: "17px", letterSpacing: "1px", color: "#c8902a", marginBottom: "10px", fontWeight: 400 }}>{q}</h3>
              <p style={{ fontFamily: "var(--font-body, serif)", fontSize: "13px", lineHeight: 1.9, color: "rgba(207,192,160,0.8)" }}>{a}</p>
            </div>
          ))}
        </div>

        {/* Related reading */}
        <div style={{ borderTop: "1px solid rgba(200,144,42,0.12)", paddingTop: "48px", marginTop: "48px", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "9px", letterSpacing: "4px", textTransform: "uppercase", color: "rgba(200,144,42,0.4)", marginBottom: "20px" }}>LEARN MORE</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/blog/powder-brows-vs-microblading-wichita" style={{ fontFamily: "var(--font-body, serif)", fontSize: "12px", letterSpacing: "2px", color: "#c8902a", textDecoration: "none", border: "1px solid rgba(200,144,42,0.3)", padding: "10px 20px" }}>
              Powder Brows vs. Microblading →
            </a>
            <a href="/blog/lip-blush-tattoo-wichita-ks" style={{ fontFamily: "var(--font-body, serif)", fontSize: "12px", letterSpacing: "2px", color: "#c8902a", textDecoration: "none", border: "1px solid rgba(200,144,42,0.3)", padding: "10px 20px" }}>
              Lip Blush in Wichita →
            </a>
            <a href="/blog/permanent-makeup-wichita-ks" style={{ fontFamily: "var(--font-body, serif)", fontSize: "12px", letterSpacing: "2px", color: "#c8902a", textDecoration: "none", border: "1px solid rgba(200,144,42,0.3)", padding: "10px 20px" }}>
              Complete PMU Guide →
            </a>
          </div>
        </div>
      </div>

    </div>
  )
}
