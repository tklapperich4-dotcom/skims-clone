import { POSTS } from "./data"

export default function BlogIndexPage() {
  return (
    <div style={{ background: "#100d08", minHeight: "100vh", color: "#fff" }}>

      {/* Fixed Header */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "rgba(16,13,8,0.97)",
          borderBottom: "1px solid rgba(200,144,42,0.15)",
          padding: "0 40px",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="/"
          style={{
            fontFamily: "var(--font-mono, monospace)",
            fontSize: "10px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "rgba(200,144,42,0.7)",
            textDecoration: "none",
          }}
        >
          ← HOME
        </a>
        <span
          className="blog-shop-name"
          style={{
            fontFamily: "var(--font-heading, serif)",
            fontSize: "13px",
            letterSpacing: "5px",
            color: "rgba(200,144,42,0.9)",
          }}
        >
          SAILORS WORLD FAMOUS TATTOOS
        </span>
        <a
          href="https://instagram.com/sailors_tattoos"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: "var(--font-mono, monospace)",
            fontSize: "10px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "rgba(200,144,42,0.7)",
            textDecoration: "none",
          }}
        >
          @sailors_tattoos
        </a>
      </div>

      {/* Hero */}
      <div
        style={{
          textAlign: "center",
          padding: "120px 40px 60px",
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-mono, monospace)",
            fontSize: "10px",
            letterSpacing: "6px",
            textTransform: "uppercase",
            color: "#b52b1e",
            marginBottom: "16px",
          }}
        >
          THE JOURNAL
        </p>
        <h1
          style={{
            fontFamily: "var(--font-heading, serif)",
            fontSize: "52px",
            letterSpacing: "8px",
            color: "#c8902a",
            lineHeight: 1,
            marginBottom: "28px",
          }}
        >
          TATTOO TIPS &amp; GUIDES
        </h1>
        <p
          style={{
            fontFamily: "var(--font-body, serif)",
            fontSize: "15px",
            lineHeight: 2,
            color: "#cfc0a0",
            fontStyle: "italic",
          }}
        >
          Preparation, aftercare, style guides, and shop knowledge — everything you need
          to make an informed decision about your next piece.
        </p>
      </div>

      {/* Gold divider */}
      <div
        style={{
          maxWidth: "120px",
          height: "1px",
          background: "rgba(200,144,42,0.35)",
          margin: "0 auto 60px",
        }}
      />

      {/* Post Grid */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 40px 80px" }}>
        <div className="blog-grid">
          {POSTS.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              style={{ textDecoration: "none", display: "block" }}
            >
              <div
                className="blog-card"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(200,144,42,0.15)",
                  padding: "28px",
                  height: "100%",
                  transition: "border-color 0.2s",
                }}
              >
                {/* Category pill */}
                <span
                  style={{
                    display: "inline-block",
                    border: "1px solid rgba(200,144,42,0.4)",
                    padding: "4px 10px",
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: "8px",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: "rgba(200,144,42,0.7)",
                    marginBottom: "16px",
                    background: "rgba(200,144,42,0.05)",
                  }}
                >
                  {post.category}
                </span>

                {/* Title */}
                <h2
                  style={{
                    fontFamily: "var(--font-heading, serif)",
                    fontSize: "26px",
                    letterSpacing: "2px",
                    color: "#c8902a",
                    lineHeight: 1.1,
                    marginBottom: "14px",
                    fontWeight: 400,
                  }}
                >
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p
                  style={{
                    fontFamily: "var(--font-body, serif)",
                    fontSize: "13px",
                    lineHeight: 1.9,
                    color: "#cfc0a0",
                    marginBottom: "20px",
                  }}
                >
                  {post.excerpt}
                </p>

                {/* Meta row */}
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: "9px",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.3)",
                  }}
                >
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime} read</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div
        style={{
          textAlign: "center",
          padding: "80px 40px 100px",
          borderTop: "1px solid rgba(200,144,42,0.1)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-mono, monospace)",
            fontSize: "10px",
            letterSpacing: "6px",
            textTransform: "uppercase",
            color: "#b52b1e",
            marginBottom: "16px",
          }}
        >
          WICHITA, KS · SINCE 2008
        </p>
        <h2
          style={{
            fontFamily: "var(--font-heading, serif)",
            fontSize: "42px",
            letterSpacing: "6px",
            color: "#c8902a",
            marginBottom: "32px",
            fontWeight: 400,
          }}
        >
          READY TO BOOK?
        </h2>
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="https://sailors-world-famous-tattoos.square.site/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "14px 32px",
              background: "#c8902a",
              color: "#100d08",
              fontFamily: "var(--font-body, serif)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "3px",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Book Online
          </a>
          <a
            href="tel:3169450500"
            style={{
              display: "inline-block",
              padding: "14px 32px",
              border: "1px solid rgba(200,144,42,0.5)",
              color: "#c8902a",
              fontFamily: "var(--font-body, serif)",
              fontSize: "10px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Call (316) 945-0500
          </a>
        </div>
      </div>
    </div>
  )
}
