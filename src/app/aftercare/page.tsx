export default function AftercarePage() {
  return (
    <div style={{ background: "#100d08", minHeight: "100vh", color: "#fff" }}>

      {/* Back nav */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(16,13,8,0.97)", borderBottom: "1px solid rgba(200,144,42,0.15)", padding: "0 40px", height: "60px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="/" style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(200,144,42,0.7)", textDecoration: "none" }}>
          ← HOME
        </a>
        <span style={{ fontFamily: "var(--font-heading, serif)", fontSize: "13px", letterSpacing: "5px", color: "rgba(200,144,42,0.9)" }}>
          SAILORS WORLD FAMOUS TATTOOS
        </span>
        <a href="https://instagram.com/sailors_tattoos" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(200,144,42,0.7)", textDecoration: "none" }}>
          @sailors_tattoos
        </a>
      </div>

      {/* Hero */}
      <div style={{ textAlign: "center", padding: "120px 40px 60px", maxWidth: "700px", margin: "0 auto" }}>
        <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(200,144,42,0.85)", marginBottom: "28px", border: "1px solid rgba(200,144,42,0.25)", padding: "14px 24px", display: "inline-block" }}>
          Our artists cover all aftercare with you at the end of every tattoo session.
        </p>
        <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "10px", letterSpacing: "6px", textTransform: "uppercase", color: "#b52b1e", marginBottom: "16px" }}>
          Sailors World Famous Tattoos
        </p>
        <h1 style={{ fontFamily: "var(--font-heading, serif)", fontSize: "52px", letterSpacing: "8px", color: "#c8902a", lineHeight: 1, marginBottom: "28px" }}>
          AFTERCARE
        </h1>
        <p style={{ fontFamily: "var(--font-body, serif)", fontSize: "16px", lineHeight: 2, color: "#cfc0a0", fontStyle: "italic" }}>
          &ldquo;Your tattoo is a fresh wound — and how you treat it in the first few weeks determines how it heals for a lifetime.&rdquo;
        </p>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 40px 100px" }}>

        {/* Do's & Don'ts */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "64px" }} className="aftercare-dos-donts">
          <div style={{ border: "1px solid rgba(200,144,42,0.2)", padding: "36px" }}>
            <h2 style={{ fontFamily: "var(--font-heading, serif)", fontSize: "22px", letterSpacing: "6px", color: "#c8902a", marginBottom: "28px" }}>DO&rsquo;S</h2>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                "Treat your tattoo like an open wound — because it is one.",
                "Use a fragrance-free mild soap to clean it and pat dry. Don't rub.",
                "Let your tattoo breathe. Loose, breathable clothing over the area.",
                "Keep it clean. Wash with fragrance-free mild soap 3–4 times a day.",
                "Allow scabs to fall off naturally on their own timeline.",
                "Apply SPF 50+ on healed tattoos whenever going outside.",
                "Contact us with any concerns — we'd rather hear from you than have you guess.",
                "See a doctor if you notice signs of infection: swelling, pus, or increasing redness.",
              ].map((item, i) => (
                <li key={i} style={{ display: "flex", gap: "12px", fontSize: "13px", lineHeight: 1.8, color: "rgba(207,192,160,0.75)" }}>
                  <span style={{ color: "#c8902a", flexShrink: 0, marginTop: "2px" }}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ border: "1px solid rgba(181,43,30,0.25)", padding: "36px", background: "rgba(181,43,30,0.03)" }}>
            <h2 style={{ fontFamily: "var(--font-heading, serif)", fontSize: "22px", letterSpacing: "6px", color: "#b52b1e", marginBottom: "28px" }}>DON&rsquo;TS</h2>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                "Don't pick, peel, or scratch — you'll pull ink out of the skin.",
                "Don't soak your tattoo in baths, pools, hot tubs, or open water for 2 weeks.",
                "Don't expose the fresh tattoo to direct sunlight. UV rays are the #1 cause of fading.",
                "Don't use scented soaps, lotions, or petroleum-based products like Vaseline.",
                "Don't re-wrap the tattoo after the first removal unless your artist specified otherwise.",
                "Don't let clothing rub tightly against the healing area.",
                "Don't shave over a healing tattoo.",
                "Don't exercise heavily for the first 48 hours — excessive sweating can affect healing.",
              ].map((item, i) => (
                <li key={i} style={{ display: "flex", gap: "12px", fontSize: "13px", lineHeight: 1.8, color: "rgba(207,192,160,0.75)" }}>
                  <span style={{ color: "#b52b1e", flexShrink: 0, marginTop: "2px" }}>✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Healing Timeline */}
        <div style={{ marginBottom: "64px" }}>
          <h2 style={{ fontFamily: "var(--font-heading, serif)", fontSize: "20px", letterSpacing: "6px", color: "#c8902a", textAlign: "center", marginBottom: "40px" }}>HEALING TIMELINE</h2>
          <div className="aftercare-timeline" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {[
              { label: "Day 1", text: "Keep the wrap on for the recommended time (usually 2–4 hours). Gently wash with mild soap, pat dry, apply a thin layer of unscented lotion." },
              { label: "Days 2–3", text: "Some redness and swelling is normal. Keep washing 3–4× daily. The area may feel warm to the touch — this is expected." },
              { label: "Week 1", text: "The outer layer of skin will start to peel and flake. This is normal. Do not pick. Keep moisturizing with unscented lotion." },
              { label: "Week 2", text: "The tattoo will itch as new skin forms underneath. Tap gently to relieve the itch — never scratch." },
              { label: "Weeks 3–4", text: "The surface looks healed but deeper layers are still regenerating. Avoid prolonged sun exposure and apply SPF 50 when outside." },
              { label: "Months 2–3", text: "Skin has fully regenerated. Your tattoo should look vibrant and settled. If you notice patchiness or fading, contact us about a touch-up." },
            ].map(({ label, text }) => (
              <div key={label} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", padding: "28px" }}>
                <p style={{ fontFamily: "var(--font-heading, serif)", fontSize: "13px", letterSpacing: "4px", color: "#c8902a", marginBottom: "12px" }}>{label}</p>
                <p style={{ fontSize: "12px", lineHeight: 1.9, color: "rgba(207,192,160,0.65)" }}>{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Products */}
        <div style={{ border: "1px solid rgba(200,144,42,0.15)", padding: "36px", maxWidth: "860px", margin: "0 auto 48px" }}>
          <h2 style={{ fontFamily: "var(--font-heading, serif)", fontSize: "18px", letterSpacing: "6px", color: "#c8902a", marginBottom: "28px", textAlign: "center" }}>RECOMMENDED PRODUCTS</h2>
          <div className="aftercare-products" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "28px" }}>
            {[
              { category: "MOISTURIZERS", items: ["Lubriderm Unscented", "Aveeno Daily Moisturizing Lotion", "Curel Fragrance-Free Lotion"] },
              { category: "TATTOO-SPECIFIC", items: ["Hustle Butter Deluxe", "After Inked Tattoo Moisturizer", "Saniderm / Tegaderm Film"] },
              { category: "CLEANSERS", items: ["Dial Gold Antibacterial Soap", "Dr. Bronner's Baby Unscented"] },
            ].map(({ category, items }) => (
              <div key={category}>
                <p style={{ fontSize: "9px", letterSpacing: "3px", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: "12px" }}>{category}</p>
                {items.map((item) => (
                  <p key={item} style={{ fontSize: "12px", lineHeight: 2, color: "rgba(207,192,160,0.65)" }}>— {item}</p>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div style={{ marginBottom: "64px" }}>
          <h2 style={{ fontFamily: "var(--font-heading, serif)", fontSize: "20px", letterSpacing: "6px", color: "#c8902a", textAlign: "center", marginBottom: "40px" }}>AFTERCARE FAQ</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "860px", margin: "0 auto" }}>
            {[
              {
                q: "How do I care for a new tattoo?",
                a: "Keep it clean and moisturized. Wash gently with fragrance-free soap 3–4 times a day, pat dry (never rub), and apply a thin layer of unscented lotion. Avoid direct sunlight, picking, and soaking in water for at least 2 weeks.",
              },
              {
                q: "How long does a tattoo take to heal?",
                a: "The surface heals in 2–3 weeks — but deep skin regeneration takes 2–3 months. Your tattoo won't look its true, vibrant best until that deeper healing is complete.",
              },
              {
                q: "Why is my tattoo peeling? Is that normal?",
                a: "Yes, completely normal. Peeling in week 1–2 is dead skin sloughing off as new skin forms underneath. Never pick or peel — let it fall off naturally or you risk pulling ink out.",
              },
              {
                q: "Can I go swimming with a new tattoo?",
                a: "No. Avoid pools, hot tubs, open water, and prolonged soaking for at least 2 weeks. Chlorine and bacteria in the water can cause infection and pull pigment from healing skin.",
              },
              {
                q: "Can I go in the sun with a fresh tattoo?",
                a: "Avoid direct prolonged sun exposure for the first 3–4 weeks. After healing, always apply SPF 50+ sunscreen over your tattoo before going outside. UV rays are the #1 cause of tattoo fading over time.",
              },
              {
                q: "What products should I use on a new tattoo?",
                a: "Fragrance-free cleansers (Dial Gold, Dr. Bronner's Baby) and unscented moisturizers (Lubriderm, Aveeno, Curel). Tattoo-specific products like Hustle Butter or After Inked also work well. Avoid anything with fragrance or heavy petroleum-based ingredients.",
              },
            ].map(({ q, a }, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(200,144,42,0.12)", padding: "24px 28px" }}>
                <h3 style={{ fontFamily: "var(--font-heading, serif)", fontSize: "17px", letterSpacing: "1px", color: "#c8902a", marginBottom: "10px", fontWeight: 400 }}>{q}</h3>
                <p style={{ fontFamily: "var(--font-body, serif)", fontSize: "13px", lineHeight: 1.9, color: "rgba(207,192,160,0.8)" }}>{a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related reading */}
        <div style={{ borderTop: "1px solid rgba(200,144,42,0.12)", paddingTop: "48px", marginBottom: "48px", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "9px", letterSpacing: "4px", textTransform: "uppercase", color: "rgba(200,144,42,0.4)", marginBottom: "20px" }}>RELATED READING</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/blog/how-long-does-a-tattoo-take-to-heal" style={{ fontFamily: "var(--font-body, serif)", fontSize: "12px", letterSpacing: "2px", color: "#c8902a", textDecoration: "none", border: "1px solid rgba(200,144,42,0.3)", padding: "10px 20px" }}>
              Tattoo Healing Timeline →
            </a>
            <a href="/blog/how-to-prepare-for-your-first-tattoo" style={{ fontFamily: "var(--font-body, serif)", fontSize: "12px", letterSpacing: "2px", color: "#c8902a", textDecoration: "none", border: "1px solid rgba(200,144,42,0.3)", padding: "10px 20px" }}>
              How to Prepare for Your Appointment →
            </a>
            <a href="/blog/first-tattoo-tips-what-to-expect" style={{ fontFamily: "var(--font-body, serif)", fontSize: "12px", letterSpacing: "2px", color: "#c8902a", textDecoration: "none", border: "1px solid rgba(200,144,42,0.3)", padding: "10px 20px" }}>
              10 Things Nobody Tells You →
            </a>
          </div>
        </div>

        {/* Closing */}
        <p style={{ fontFamily: "var(--font-heading, serif)", fontSize: "18px", letterSpacing: "4px", color: "rgba(200,144,42,0.7)", textAlign: "center" }}>
          A WELL-HEALED TATTOO IS A COLLABORATION<br />BETWEEN YOU AND YOUR ARTIST
        </p>

      </div>
    </div>
  )
}
