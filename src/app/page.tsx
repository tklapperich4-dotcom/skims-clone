"use client"

import { useState, useEffect } from "react"

const MAPS_URL = "https://maps.google.com/?q=1029+W+Douglas+Wichita+Kansas+67213"
const PHONE_DISPLAY = "(316) 945-0500"
const PHONE_TEL = "tel:3169450500"

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Artists", href: "#artist" },
  { label: "Location", href: "#location" },
  { label: "Aftercare", href: "/aftercare" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "#faq" },
  { label: "★ Leave a Review", href: "https://www.google.com/maps?cid=11308300310023119364", external: true },
]

const DOT_NAV = [
  { id: "home", label: "SAILORS WORLD FAMOUS TATTOOS" },
  { id: "artist", label: "ARTISTS" },
  { id: "location", label: "LOCATION" },
  { id: "faq", label: "FAQ" },
]

export default function Page() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [bookOpen, setBookOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const sections = document.querySelectorAll(".parallax-item")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { threshold: 0.35 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBookOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 600)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      {/* ── SHOP BG (home / artists / who-we-are) ────────────── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          backgroundImage: "url('/shop-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.22,
          pointerEvents: "none",
        }}
      />

      {/* ── HEADER ───────────────────────────────────────────── */}
      <header id="top-header">
        <a className="header-brand" href="#home" />

        <nav className="header-nav">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              style={item.external ? { color: "var(--gold)", opacity: 1 } : {}}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          className={`burger-btn${mobileOpen ? " open" : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>

        <div className="header-actions">
          <a
            className="header-icon"
            href="https://instagram.com/sailors_tattoos"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <svg viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            className="header-icon"
            href="https://facebook.com/sailorsworldfamoustattoos"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <svg viewBox="0 0 24 24">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a className="header-call" href={PHONE_TEL}>
            <svg viewBox="0 0 24 24">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.6 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.16 6.16l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Call Now
          </a>
          <a
            className="header-book"
            href="https://sailorstattoo.as.me/schedule/e7847826/?appointmentTypeIds[]=85818608"
            target="_blank"
            rel="noopener noreferrer"
          >
            BOOK NOW
          </a>
        </div>
      </header>

      {/* ── MOBILE MENU ──────────────────────────────────────── */}
      <nav id="mobile-menu" className={mobileOpen ? "open" : ""}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            style={item.external ? { color: "var(--gold)" } : {}}
          >
            {item.label}
          </a>
        ))}
        <div style={{ display: "flex", justifyContent: "center", gap: "32px", padding: "20px 0" }}>
          <a href="https://instagram.com/sailors_tattoos" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(212,168,67,0.7)", display: "flex" }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href="https://facebook.com/sailorsworldfamoustattoos" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(212,168,67,0.7)", display: "flex" }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
        </div>
      </nav>

      {/* ── FIXED LOGO ───────────────────────────────────────── */}
      <div id="site-logo" style={{ display: "none" }} />

      {/* ── DOT NAV ──────────────────────────────────────────── */}
      <nav id="parallax-nav">
        {DOT_NAV.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={activeSection === id ? "active" : ""}
          >
            <div className="dot" />
            <span className="nav-title">{label}</span>
          </a>
        ))}
      </nav>

      {/* ══ SECTION 1 — HOME ══════════════════════════════════ */}
      <section id="home" className="parallax-item">
        <div
          className="title-desc-wrapper"
          style={{ minHeight: "100vh", padding: "309px 80px 80px" }}
        >
          <img
            src="/hero-shop.jpg"
            alt="Raul Tanguma tattooing at Sailors World Famous Tattoos in Wichita KS"
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            className="hero-bg-img"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
              zIndex: 0,
            }}
          />
          <div className="bg-overlay" style={{ background: "rgba(10,8,4,0.65)", zIndex: 1 }} />
          <div className="title-desc-inner">
            <div style={{ display: "inline-block" }}>
              <h1 className="page-title">SAILORS WORLD FAMOUS TATTOOS</h1>
            </div>
            <br />
            <div className="page-desc">WICHITA, KANSAS · EST. 2008</div>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="page-desc" style={{ marginTop: "8px", fontSize: "12px", letterSpacing: "3px", textDecoration: "none", display: "inline-block" }}>
              1029 W Douglas · Wichita, Kansas 67213
            </a>
            <div className="scroll-arrow">SCROLL DOWN</div>
          </div>
        </div>
      </section>

      {/* ══ SECTION 2 — ARTISTS ═══════════════════════════════ */}
      <section id="artist" className="parallax-item">
        <div
          className="title-desc-wrapper"
          style={{ minHeight: "55vh", padding: "200px 80px 60px" }}
        >
          <div className="bg-overlay" style={{ background: "rgba(10,8,4,0.60)" }} />
          <div className="title-desc-inner">
            <h2 className="page-title">ARTISTS</h2>
          </div>
        </div>

        <div className="content">
          <div
            className="artist-grid"
            style={{
              gridTemplateColumns: "repeat(2, minmax(280px, 420px))",
            }}
          >
            {/* Artist 1 — Raul Tanguma */}
            <div className="artist-card">
              <div className="artist-photo-wrap" style={{ aspectRatio: "3/4" }}>
                <img
                  src="/raul-artist.jpg"
                  alt="Raul Tanguma — Founder & Tattoo Artist at Sailors World Famous Tattoos, Wichita KS"
                  className="artist-photo"
                  loading="lazy"
                  decoding="async"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>
              <a className="view-gallery-btn" href="https://instagram.com/sailors_tattoos" target="_blank" rel="noopener noreferrer">
                VIEW ON INSTAGRAM
              </a>
              <h2 className="artist-name">RAUL TANGUMA</h2>
              <p className="artist-bio" style={{ color: "rgba(168,168,168,0.5)", fontSize: "11px", letterSpacing: "2px", marginBottom: "8px" }}>
                FOUNDER · OWNER · TATTOO ARTIST
              </p>
              <p className="artist-bio">
                With more than 20 years of tattoo experience, Raul Tanguma has become one of Wichita&apos;s most established and respected tattoo artists. As the founder of Sailors World Famous Tattoos, Raul created a space rooted in traditional street-shop culture — walk-ins, real artwork, and genuine connection with the community.
                <br /><br />
                His work spans all styles, from fine line to bold traditional, and his approach blends technical skill with a calm, grounded presence that clients trust. Raul&apos;s mission has always been simple: make good tattoos, treat people right, and keep the art form alive.
                <br /><br />
                <a className="ig-handle" href="https://instagram.com/sailors_tattoos" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
                  @sailors_tattoos
                </a>
              </p>
              <a href="/raul" style={{ display: "inline-block", marginTop: "20px", fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--gold)", textDecoration: "none", border: "1px solid rgba(200,144,42,0.5)", padding: "12px 28px", transition: "background 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(200,144,42,0.1)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >VIEW PORTFOLIO</a>
            </div>

            {/* Artist 2 — Emma */}
            <div className="artist-card">
              <div className="artist-photo-wrap" style={{ aspectRatio: "3/4" }}>
                <img
                  src="/emma.jpg"
                  alt="Emma — Licensed Cosmetic Tattoo Artist & PMU Specialist in Wichita KS"
                  className="artist-photo"
                  loading="lazy"
                  decoding="async"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>
              <a className="view-gallery-btn" href="https://www.instagram.com/emma_t_pmu" target="_blank" rel="noopener noreferrer">
                VIEW ON INSTAGRAM
              </a>
              <h2 className="artist-name">EMMA</h2>
              <p className="artist-bio" style={{ color: "rgba(168,168,168,0.5)", fontSize: "11px", letterSpacing: "2px", marginBottom: "8px" }}>
                COSMETIC TATTOO ARTIST · PMU SPECIALIST
              </p>
              <p className="artist-bio">
                I&apos;m a licensed cosmetic tattoo &amp; permanent makeup artist, specializing in natural looking permanent makeup — brows, lips, and eyes. I love working in our fun tattoo shop atmosphere, meeting new people and giving the best, high quality cosmetic tattoos. I look forward to meeting you!
                <br /><br />
                <em style={{ color: "rgba(184,169,138,0.6)", fontSize: "12px" }}>*Anyone with previous work must send photos upon booking, thank you.*</em>
                <br /><br />
                <a className="ig-handle" href="https://www.instagram.com/emma_t_pmu" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
                  @emma_t_pmu
                </a>
              </p>
              <a href="/emma" style={{ display: "inline-block", marginTop: "20px", fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--gold)", textDecoration: "none", border: "1px solid rgba(200,144,42,0.5)", padding: "12px 28px", transition: "background 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(200,144,42,0.1)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >VIEW PORTFOLIO</a>
            </div>
          </div>

        </div>
      </section>



      {/* ══ WHO WE ARE ════════════════════════════════════════ */}
      <section style={{ position: "relative", zIndex: 1, borderTop: "1px solid rgba(200,144,42,0.15)", borderBottom: "1px solid rgba(200,144,42,0.15)", overflow: "hidden" }}>
        {/* Video background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        >
          <source src="/who-we-are.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(10,8,4,0.78)", zIndex: 1 }} />
        {/* Content */}
        <div className="who-we-are-inner" style={{ position: "relative", zIndex: 2, maxWidth: "860px", margin: "0 auto", padding: "90px 60px", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "10px", letterSpacing: "6px", textTransform: "uppercase", color: "var(--red)", marginBottom: "24px" }}>
            Est. 2008 · Wichita, Kansas
          </p>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "52px", letterSpacing: "8px", color: "var(--gold)", lineHeight: 1, marginBottom: "40px" }}>
            WHO WE ARE
          </h2>
          <div style={{ width: "50px", height: "1px", background: "var(--gold)", margin: "0 auto 40px", opacity: 0.4 }} />
          <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", lineHeight: 2, color: "var(--text)", marginBottom: "24px" }}>
            Founded in 2008, Sailors World Famous Tattoos has grown into one of Wichita&apos;s most recognized and respected street shops. What started as a small corner shop in the Delano District has become a destination for clean, timeless tattooing rooted in tradition and craftsmanship.
          </p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", lineHeight: 2, color: "var(--text)", marginBottom: "40px" }}>
            Our team prides itself on authentic artistry — drawing custom designs from scratch, offering walk-ins every day, and creating a welcoming, no-nonsense environment for clients from all walks of life. Sailors World Famous Tattoos stands on quality, consistency, and a true passion for tattoo culture.
          </p>
          <p style={{ fontFamily: "var(--font-heading)", fontSize: "28px", letterSpacing: "4px", color: "var(--gold)", lineHeight: 1.4 }}>
            Every piece matters. Every client matters.<br />
            <span style={{ fontSize: "22px", opacity: 0.8 }}>That&apos;s the Sailors standard.</span>
          </p>
        </div>
      </section>

      {/* ══ SERVICES ═════════════════════════════════════════ */}
      <section className="services-section" style={{ position: "relative", zIndex: 1, padding: "100px 60px", background: "rgba(10,8,4,0.92)", borderTop: "1px solid rgba(200,144,42,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "10px", letterSpacing: "6px", textTransform: "uppercase", color: "var(--red)", textAlign: "center", marginBottom: "16px" }}>
            Raul Tanguma · 20+ Years Experience
          </p>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "52px", letterSpacing: "8px", color: "var(--gold)", textAlign: "center", lineHeight: 1, marginBottom: "16px" }}>
            WHAT WE DO
          </h2>
          <div style={{ width: "50px", height: "1px", background: "var(--gold)", margin: "0 auto 64px", opacity: 0.3 }} />

          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "3px" }}>
            {[
              {
                photo: "raul-work-13",
                label: "Black & Grey",
                desc: "Rich shading, smooth gradients, and depth. From illustrative to realistic — Raul's black & grey work speaks for itself.",
              },
              {
                photo: "raul-work-4",
                label: "Floral & Botanical",
                desc: "Detailed, flowing floral work in any scale. Shoulder pieces, sleeves, hip work — built to move with the body.",
              },
              {
                photo: "raul-work-2",
                label: "Script & Lettering",
                desc: "Clean custom lettering in any style. From classic old-school script to bold block — designed from scratch every time.",
              },
              {
                photo: "raul-work-1",
                label: "Bold & Neo-Traditional",
                desc: "Strong outlines, solid fills, timeless imagery. The kind of tattoo that still looks great in 30 years.",
              },
              {
                photo: "raul-work-14",
                label: "Large Scale & Sleeves",
                desc: "Multi-session projects done right. Full sleeves, back pieces, and chest work built with long-term vision.",
              },
              {
                photo: "raul-work-8",
                label: "Cover-Up & Rework",
                desc: "Transform ink you've outgrown into something you love. Every cover-up starts with an in-person consultation.",
              },
            ].map(({ photo, label, desc }) => (
              <div
                key={label}
                style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", cursor: "pointer" }}
                onMouseEnter={e => {
                  const img = e.currentTarget.querySelector("img") as HTMLImageElement
                  const overlay = e.currentTarget.querySelector(".svc-overlay") as HTMLElement
                  if (img) img.style.transform = "scale(1.06)"
                  if (overlay) overlay.style.background = "rgba(10,8,4,0.78)"
                }}
                onMouseLeave={e => {
                  const img = e.currentTarget.querySelector("img") as HTMLImageElement
                  const overlay = e.currentTarget.querySelector(".svc-overlay") as HTMLElement
                  if (img) img.style.transform = "scale(1)"
                  if (overlay) overlay.style.background = "rgba(10,8,4,0.62)"
                }}
              >
                <img
                  src={`/${photo}.jpg`}
                  alt={`${label} tattoo by Raul Tanguma — Sailors World Famous Tattoos Wichita KS`}
                  loading="lazy"
                  decoding="async"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.5s ease" }}
                />
                <div
                  className="svc-overlay"
                  style={{ position: "absolute", inset: 0, background: "rgba(10,8,4,0.62)", transition: "background 0.3s ease" }}
                />
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "28px" }}>
                  <p style={{ fontFamily: "var(--font-heading)", fontSize: "22px", letterSpacing: "5px", color: "var(--gold)", marginBottom: "8px", lineHeight: 1 }}>
                    {label.toUpperCase()}
                  </p>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", lineHeight: 1.8, color: "rgba(207,192,160,0.75)" }}>
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "rgba(207,192,160,0.45)", letterSpacing: "2px", marginBottom: "24px" }}>
              Walk-ins welcome · $100 minimum · No quotes over the phone
            </p>
            <a
              href="https://instagram.com/sailors_tattoos"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontFamily: "var(--font-body)", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", textDecoration: "none", border: "1px solid rgba(200,144,42,0.4)", padding: "14px 36px", display: "inline-block", transition: "background 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(200,144,42,0.1)")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              DM TO BOOK · @sailors_tattoos
            </a>
          </div>
        </div>
      </section>

      {/* ══ SECTION 4 — LOCATION ══════════════════════════════ */}
      <section id="location" className="parallax-item">
        <div
          className="title-desc-wrapper"
          style={{ minHeight: "42vh", padding: "195px 80px 55px" }}
        >
          <div className="bg-overlay" style={{ background: "rgba(10,8,4,0.65)", position: "absolute", inset: 0, zIndex: 1 }} />
          <div className="title-desc-inner">
            <h2 className="page-title">LOCATION</h2>
            <div className="page-desc">1029 W Douglas · Wichita, Kansas 67213</div>
          </div>
        </div>

        <div className="content" style={{ position: "relative", overflow: "hidden" }}>
          <video autoPlay muted loop playsInline preload="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }}>
            <source src="/location-bg.mp4" type="video/mp4" />
          </video>
          <div style={{ position: "absolute", inset: 0, background: "rgba(10,8,4,0.7)", zIndex: 1 }} />
          <div className="location-grid" style={{ position: "relative", zIndex: 2 }}>
            <div>
              <h2 className="loc-title">SAILORS WORLD FAMOUS TATTOOS</h2>
              <h3 className="loc-val">
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal)", textDecoration: "none" }}>
                  1029 W Douglas<br />Wichita, Kansas 67213
                </a>
              </h3>

              <h2 className="loc-title">HOURS OF OPERATION</h2>
              <h3 className="loc-val">TUE – THU &nbsp;&nbsp; 12PM – 6PM</h3>
              <h3 className="loc-val">FRI – SAT &nbsp;&nbsp; 12PM – 8PM</h3>
              <h3 className="loc-val">CLOSED SUNDAY – MONDAY</h3>

              <h2 className="loc-title">CONTACT US</h2>
              <h3 className="loc-val"><a href={PHONE_TEL} style={{ color: "var(--teal)", textDecoration: "none" }}>{PHONE_DISPLAY}</a></h3>
              <h3 className="loc-val"><a href="https://instagram.com/sailors_tattoos" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal)", textDecoration: "none" }}>@sailors_tattoos</a></h3>

              <h2 className="loc-title">TATTOO BOOKING</h2>
              <h3 className="loc-val">$100 minimum · No quotes over the phone</h3>
              <h3 className="loc-val">Walk-ins everyday · DM <a href="https://instagram.com/sailors_tattoos" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal)", textDecoration: "none" }}>@sailors_tattoos</a></h3>

              <h2 className="loc-title" style={{ marginTop: "24px" }}>PERMANENT MAKEUP · EMMA</h2>
              <h3 className="loc-val">Powder brows · Lip blush · Eyeliner</h3>
              <h3 className="loc-val">DM <a href="https://instagram.com/emma_t_pmu" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal)", textDecoration: "none" }}>@emma_t_pmu</a> for pricing &amp; availability</h3>
            </div>
            <div>
              <iframe
                className="loc-map"
                title="Sailors World Famous Tattoos location"
                src="https://maps.google.com/maps?q=1029+W+Douglas+Wichita+Kansas+67213&output=embed&z=16"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══ SECTION 5 — FAQ ══════════════════════════════════ */}
      <section id="faq" className="parallax-item">
        <div
          className="title-desc-wrapper"
          style={{ minHeight: "42vh", padding: "195px 80px 55px" }}
        >
          <div className="bg-overlay" style={{ background: "rgba(10,8,4,0.65)", position: "absolute", inset: 0, zIndex: 1 }} />
          <div className="title-desc-inner">
            <h2 className="page-title">FAQ</h2>
            <div className="page-desc">Frequently Asked Questions</div>
          </div>
        </div>

        <div className="content">
          <div className="faq-grid">
            <div className="faq-item">
              <h2 className="faq-q">HOW DO I BOOK AN APPOINTMENT?</h2>
              <p className="faq-a">
                Stop by the shop or send a DM on Instagram @sailors_tattoos with
                a description of your design, some photo references, and your
                preferred dates. Walk-ins are everyday!
              </p>
            </div>
            <div className="faq-item">
              <h2 className="faq-q">DO YOU GIVE QUOTES OVER THE PHONE?</h2>
              <p className="faq-a">
                We cannot give quotes over the phone. Every tattoo is unique —
                the best way to get an accurate price is to come in or send us a
                DM with your idea and references.
              </p>
            </div>
            <div className="faq-item">
              <h2 className="faq-q">DOES IT HURT?</h2>
              <p className="faq-a">
                Yes — but in the best possible way. Your brain releases
                endorphins when you go through pain and your body loves
                endorphins, so yes, it hurts, but you&apos;ll kinda like it.
              </p>
            </div>
            <div className="faq-item">
              <h2 className="faq-q">HOW OLD DO I HAVE TO BE?</h2>
              <p className="faq-a">
                Minors are welcome with a parent or legal guardian present. A
                notarized release form is required and available at the shop — no
                need to arrange it ahead of time.
              </p>
            </div>
            <div className="faq-item">
              <h2 className="faq-q">HOW MUCH DOES A TATTOO COST?</h2>
              <p className="faq-a">
                Our shop minimum is $100. Prices vary depending on design size
                and complexity. We cannot give quotes over the phone — come in
                or DM us with your idea for an accurate estimate. Read our <a href="/blog/how-much-does-a-tattoo-cost-wichita-ks" style={{ color: "var(--gold)", textDecoration: "underline" }}>full tattoo pricing breakdown</a>.
              </p>
            </div>
            <div className="faq-item">
              <h2 className="faq-q">HOW LONG DOES A TATTOO TAKE TO HEAL?</h2>
              <p className="faq-a">
                It takes two to three weeks to &quot;heal,&quot; but it takes
                months for the skin to fully regenerate. Proper aftercare is
                essential during this time.
              </p>
            </div>
            <div className="faq-item">
              <h2 className="faq-q">HOW SHOULD I PREPARE?</h2>
              <p className="faq-a">
                Eat a full meal before your appointment, stay hydrated, and wear
                comfortable clothing that allows easy access to the tattoo area.
              </p>
            </div>
            <div className="faq-item">
              <h2 className="faq-q">HOW DO I CARE FOR MY NEW TATTOO?</h2>
              <p className="faq-a">
                You&apos;ll receive full aftercare instructions after your
                session. Keep it clean, moisturized, and out of direct sunlight
                while healing. Avoid picking or scratching the area. See our full <a href="/aftercare" style={{ color: "var(--gold)", textDecoration: "underline" }}>tattoo aftercare guide</a> and the <a href="/blog/how-long-does-a-tattoo-take-to-heal" style={{ color: "var(--gold)", textDecoration: "underline" }}>complete healing timeline</a>.
              </p>
            </div>
            <div className="faq-item">
              <h2 className="faq-q">DO YOU DO WALK-INS?</h2>
              <p className="faq-a">
                Yes — walk-ins are welcome every day we&apos;re open. No appointment necessary. Come in Tuesday through Thursday from 12–6PM or Friday through Saturday from 12–8PM. We also have flash designs ready to go. <a href="/blog/walk-in-tattoos-wichita-ks" style={{ color: "var(--gold)", textDecoration: "underline" }}>How walk-in tattoos work →</a>
              </p>
            </div>
            <div className="faq-item">
              <h2 className="faq-q">DO YOU OFFER PERMANENT MAKEUP?</h2>
              <p className="faq-a">
                Yes — Emma, our licensed PMU specialist, offers powder brows, lip blush, and permanent eyeliner. DM <a href="https://www.instagram.com/emma_t_pmu" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)" }}>@emma_t_pmu</a> on Instagram for pricing and availability. Anyone with previous PMU work must send photos upon booking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────────── */}
      <section id="reviews">
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <p
            style={{
              fontSize: "10px",
              letterSpacing: "4px",
              color: "rgba(255,255,255,0.3)",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}
          >
            What Our Clients Say
          </p>
          <a
            href="https://www.google.com/maps?cid=11308300310023119364"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "48px",
                letterSpacing: "8px",
                color: "#fff",
                lineHeight: 1,
              }}
            >
              GOOGLE REVIEWS
            </h2>
            <div
              style={{
                marginTop: "12px",
                fontSize: "20px",
                letterSpacing: "4px",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              ★★★★★
            </div>
            <p style={{ marginTop: "10px", fontSize: "10px", letterSpacing: "3px", color: "rgba(255,255,255,0.25)", textTransform: "uppercase" }}>
              50+ verified Google reviews
            </p>
          </a>
        </div>
        <div
          className="reviews-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "24px",
          }}
        >
          {[
            {
              name: "RUDY",
              text: "Went into Sailors and got a full chest piece done by Manuel. He understood what I wanted and executed perfectly. During this day and a half session, I was able to get to know the other artists a little bit and see their work as well and NOT ONE person walked out unhappy with their experience. These tattoo artists are top notch in my book and I'll be back for a few more sessions with Manuel. Thank you guys for a great first impression!",
            },
            {
              name: "DAN Y.",
              text: "Emerson did my tattoo that my wife had surprised me with. That I've wanted for years but haven't done it. He is good and is light handed and very detailed & very clean & thorough on sterilization while working. I will be using him for more Tattoos.",
            },
            {
              name: "VANESSA S.",
              text: "3rd tattoo done. 1st one from here. Walked in one day with something in mind and shared my thoughts with Raul. He said he could make it happen and set me up with an appointment that worked with my schedule. I came in and he went to work. I am so happy with how this turned out! Thank you Raul for the amazing artwork and putting up with my giggling through the pain! I'll see you next time.",
            },
            {
              name: "POWER F.",
              text: "This was my first time getting a tattoo at Sailors and it won't be my last. Raul did an outstanding job on my Lion of Judah tattoo. He was very accommodating to some last-minute changes. The tat looks identical to the original drawing I submitted. Raul Rocks!!!!!",
            },
            {
              name: "CARSON",
              text: "Ozzie and Manuel are awesome dudes and did a great job on all our group's tattoos. Cool vibe and shop. Definitely recommend them and this shop.",
            },
            {
              name: "TYLER",
              text: "I went to a few places in the area before committing and the people I encountered were rude and standoffish. Sailors World Famous Tattoos and the staff were very chill and relaxed. Raul is extremely talented and made my experience comfortable. I was referred to Raul by a friend and I am very pleased with both of my inner bicep tattoos.",
            },
            {
              name: "JEREMIAH",
              text: "Went in today for some ink therapy. The crew does awesome work. It's worth the price and the wait. Shop is clean and everyone is laid back and professional. It's been said, good tattoos aren't cheap, and cheap tattoos aren't good. BTW, Raul has some badass merchandise.",
            },
            {
              name: "PRESTON G.",
              text: "First tattoo, Raul did an amazing job and made me feel comfortable with the entire process. I will definitely be going back for all my future ink. Highly recommend.",
            },
          ].map((r, i) => (
            <a
              key={i}
              href="https://www.google.com/maps?cid=11308300310023119364"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                padding: "32px",
                display: "block",
                textDecoration: "none",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(200,144,42,0.4)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")}
            >
              <div
                style={{
                  fontSize: "14px",
                  letterSpacing: "2px",
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: "12px",
                }}
              >
                ★★★★★
              </div>
              <p
                style={{
                  fontSize: "12px",
                  lineHeight: 2,
                  color: "#a8a8a8",
                  marginBottom: "20px",
                }}
              >
                &quot;{r.text}&quot;
              </p>
              <p
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "13px",
                  letterSpacing: "3px",
                  color: "#fff",
                }}
              >
                {r.name}
              </p>
              <p
                style={{
                  fontSize: "9px",
                  letterSpacing: "2px",
                  color: "rgba(255,255,255,0.25)",
                  marginTop: "4px",
                }}
              >
                GOOGLE REVIEW
              </p>
            </a>
          ))}
        </div>
        <div
          style={{
            textAlign: "center",
            marginTop: "40px",
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="https://www.google.com/maps?cid=11308300310023119364"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#fff",
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.6)",
              padding: "12px 28px",
              background: "rgba(255,255,255,0.05)",
            }}
          >
            ★ LEAVE A REVIEW
          </a>
        </div>
      </section>

      {/* ── FROM THE BLOG ────────────────────────────────────── */}
      <section style={{ position: "relative", zIndex: 1, padding: "80px 60px", background: "rgba(10,8,4,0.88)", borderTop: "1px solid rgba(200,144,42,0.1)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "10px", letterSpacing: "6px", textTransform: "uppercase", color: "var(--red)", textAlign: "center", marginBottom: "16px" }}>The Journal</p>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "40px", letterSpacing: "7px", color: "var(--gold)", textAlign: "center", lineHeight: 1, marginBottom: "48px", fontWeight: 400 }}>TATTOO TIPS & GUIDES</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }} className="blog-preview-grid">
            {[
              { href: "/blog/how-to-prepare-for-your-first-tattoo", cat: "Getting Tattooed", title: "How to Prepare for Your First Tattoo" },
              { href: "/blog/how-much-does-a-tattoo-cost-wichita-ks", cat: "Shop Info", title: "How Much Does a Tattoo Cost in Wichita?" },
              { href: "/blog/walk-in-tattoos-wichita-ks", cat: "Getting Tattooed", title: "Walk-In Tattoos in Wichita: Everything You Need to Know" },
              { href: "/blog/tattoo-styles-explained", cat: "Tattoo Styles", title: "Tattoo Styles Explained: Finding the Right One" },
              { href: "/blog/powder-brows-vs-microblading-wichita", cat: "Permanent Makeup", title: "Powder Brows vs. Microblading: Which Is Right for You?" },
              { href: "/blog/best-tattoo-shops-wichita-ks", cat: "Shop Info", title: "The Best Tattoo Shops in Wichita, KS: What to Look For" },
            ].map(({ href, cat, title }) => (
              <a key={href} href={href} style={{ textDecoration: "none", display: "block", border: "1px solid rgba(200,144,42,0.12)", padding: "24px", background: "rgba(255,255,255,0.01)", transition: "border-color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(200,144,42,0.45)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(200,144,42,0.12)")}
              >
                <p style={{ fontFamily: "var(--font-body)", fontSize: "8px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(200,144,42,0.5)", marginBottom: "10px" }}>{cat}</p>
                <p style={{ fontFamily: "var(--font-heading)", fontSize: "20px", letterSpacing: "2px", color: "var(--gold)", lineHeight: 1.2, fontWeight: 400 }}>{title}</p>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "10px", letterSpacing: "2px", color: "rgba(200,144,42,0.4)", marginTop: "14px", textTransform: "uppercase" }}>Read →</p>
              </a>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <a href="/blog" style={{ fontFamily: "var(--font-body)", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", textDecoration: "none", border: "1px solid rgba(200,144,42,0.4)", padding: "13px 32px", display: "inline-block" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(200,144,42,0.08)")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >VIEW ALL ARTICLES</a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer id="footer">
        <div className="back-to-top-link">
          <a href="#home">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <polyline points="18 15 12 9 6 15" />
            </svg>
            TOP
          </a>
        </div>

        <div className="footer-inner">
          <div className="footer-col">
            <h2 className="footer-heading">LOCATION</h2>
            <p><a href={MAPS_URL} target="_blank" rel="noopener noreferrer">1029 W Douglas<br />Wichita, Kansas 67213</a></p>
            <h2 className="footer-heading">HOURS</h2>
            <p>Tue – Thu &nbsp;&nbsp; 12PM – 6PM</p>
            <p>Fri – Sat &nbsp;&nbsp; 12PM – 8PM</p>
            <p>Closed Sunday – Monday</p>
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">CONTACT</h2>
            <p><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></p>
            <br />
            <p className="footer-link-label">BOOK AN APPOINTMENT</p>
            <p>
              <a
                href="https://www.instagram.com/sailors_tattoos"
                target="_blank"
                rel="noopener noreferrer"
              >
                DM US ON INSTAGRAM
              </a>
            </p>
            <br />
            <p className="footer-link-label">WALK-INS</p>
            <p>Everyday · Tue – Thu 12–6PM · Fri – Sat 12–8PM</p>
            <br />
            <p className="footer-link-label">HAPPY WITH YOUR TATTOO?</p>
            <p>
              <a
                href="https://www.google.com/maps?cid=11308300310023119364"
                target="_blank"
                rel="noopener noreferrer"
              >
                LEAVE A GOOGLE REVIEW
              </a>
            </p>
            <br />
            <p className="footer-link-label">AFTERCARE</p>
            <p>
              <a href="/aftercare">TATTOO AFTERCARE GUIDE</a>
            </p>
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">FOLLOW</h2>
            <div className="footer-socials">
              <a
                href="https://www.instagram.com/sailors_tattoos"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/sailorsworldfamoustattoos"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-copyright">
          &copy; 2026 Sailors World Famous Tattoos · Wichita, KS
        </div>
        <div style={{ textAlign: "center", paddingBottom: "20px", fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(255,255,255,0.2)" }}>
          Built by <a href="https://websuiteai.agency/" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>WebsuiteAI</a>
        </div>
      </footer>

      {/* ── FLOATING BOOK BUTTON (mobile) ─────────────────────── */}
      <div className="float-btn-wrap">
        <button className="float-book-btn" onClick={() => setBookOpen(true)}>
          BOOK AN APPOINTMENT
        </button>
      </div>

      {/* ── SCROLL TO TOP ────────────────────────────────────── */}
      <button
        id="scroll-top-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        style={{
          position: "fixed",
          right: "28px",
          bottom: "100px",
          zIndex: 300,
          width: "44px",
          height: "44px",
          background: "rgba(16,13,8,0.9)",
          border: "1px solid rgba(200,144,42,0.4)",
          color: "var(--gold)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          opacity: showScrollTop ? 1 : 0,
          pointerEvents: showScrollTop ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

      {/* ── BOOK MODAL ───────────────────────────────────────── */}
      <div
        className={`book-modal-overlay${bookOpen ? " open" : ""}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) setBookOpen(false)
        }}
      >
        <div className="book-modal">
          <button
            className="book-modal-close"
            onClick={() => setBookOpen(false)}
          >
            ✕
          </button>
          <p className="book-modal-eyebrow">SAILORS WORLD FAMOUS TATTOOS</p>
          <h2 className="book-modal-title">COME ON IN.</h2>
          <p className="book-modal-text">
            We&apos;d love to have you. Walk-ins are everyday — or lock in your
            spot by giving us a call or sliding into our DMs on Instagram.
            We&apos;ll get you taken care of.
          </p>
          <div className="book-modal-actions">
            <a
              className="book-modal-btn primary"
              href="https://sailorstattoo.as.me/schedule/e7847826/?appointmentTypeIds[]=85818608"
              target="_blank"
              rel="noopener noreferrer"
            >
              BOOK ONLINE
            </a>
            <a className="book-modal-btn secondary" href={PHONE_TEL}>
              CALL US · {PHONE_DISPLAY}
            </a>
            <a
              className="book-modal-btn secondary"
              href="https://instagram.com/sailors_tattoos"
              target="_blank"
              rel="noopener noreferrer"
            >
              DM ON INSTAGRAM
            </a>
          </div>
          <p className="book-modal-addr">Wichita, KS · Walk-ins Welcome</p>
        </div>
      </div>
    </>
  )
}
