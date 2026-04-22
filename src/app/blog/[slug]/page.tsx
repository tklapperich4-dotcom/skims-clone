import type { Metadata } from "next"
import { POSTS, type BlogPost } from "../data"
import { notFound } from "next/navigation"

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = POSTS.find((p) => p.slug === slug)
  if (!post) return {}
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: `https://www.sailorswft.com/blog/${post.slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      images: [{ url: "/hero-shop.jpg", alt: "Sailors World Famous Tattoos — Wichita, KS" }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: ["/hero-shop.jpg"],
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = POSTS.find((p) => p.slug === slug)
  if (!post) notFound()

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.dateIso,
    author: {
      "@type": "Organization",
      name: "Sailors World Famous Tattoos",
    },
    publisher: {
      "@type": "Organization",
      name: "Sailors World Famous Tattoos",
      url: "https://www.sailorswft.com",
    },
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.sailorswft.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://www.sailorswft.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://www.sailorswft.com/blog/${post.slug}`,
      },
    ],
  }

  const faqSchema = post.faq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      }
    : null

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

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
            href="/blog"
            style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: "10px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "rgba(200,144,42,0.7)",
              textDecoration: "none",
            }}
          >
            ← BLOG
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

        {/* Article Header */}
        <div
          style={{
            textAlign: "center",
            padding: "100px 40px 48px",
            maxWidth: "760px",
            margin: "0 auto",
          }}
        >
          {/* Category + meta row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "16px",
              marginBottom: "24px",
              flexWrap: "wrap",
            }}
          >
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
                background: "rgba(200,144,42,0.05)",
              }}
            >
              {post.category}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "9px",
                letterSpacing: "2px",
                color: "rgba(255,255,255,0.3)",
                textTransform: "uppercase",
              }}
            >
              {post.date} · {post.readTime} read
            </span>
          </div>

          {/* H1 */}
          <h1
            style={{
              fontFamily: "var(--font-heading, serif)",
              fontSize: "clamp(32px, 5vw, 52px)",
              letterSpacing: "4px",
              color: "#c8902a",
              lineHeight: 1.1,
              marginBottom: "28px",
              fontWeight: 400,
            }}
          >
            {post.title}
          </h1>

          {/* Excerpt */}
          <p
            style={{
              fontFamily: "var(--font-body, serif)",
              fontSize: "16px",
              lineHeight: 2,
              color: "#cfc0a0",
              fontStyle: "italic",
            }}
          >
            {post.excerpt}
          </p>
        </div>

        {/* Gold divider */}
        <div
          style={{
            maxWidth: "80px",
            height: "1px",
            background: "rgba(200,144,42,0.35)",
            margin: "0 auto 40px",
          }}
        />

        {/* Quick Answer box */}
        {post.quickAnswer && (
          <div style={{ maxWidth: "760px", margin: "0 auto 48px", padding: "0 40px" }}>
            <div style={{ border: "1px solid rgba(200,144,42,0.35)", background: "rgba(200,144,42,0.04)", padding: "24px 28px" }}>
              <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "9px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(200,144,42,0.6)", marginBottom: "10px" }}>
                QUICK ANSWER
              </p>
              <p style={{ fontFamily: "var(--font-body, serif)", fontSize: "15px", lineHeight: 1.85, color: "#cfc0a0" }}>
                {post.quickAnswer}
              </p>
            </div>
          </div>
        )}

        {/* Article Body */}
        <article style={{ maxWidth: "760px", margin: "0 auto", padding: "0 40px" }}>
          {post.sections.map((section, idx) => (
            <div key={idx} style={{ marginBottom: "40px" }}>
              {section.heading && (
                <h2
                  style={{
                    fontFamily: "var(--font-heading, serif)",
                    fontSize: "22px",
                    letterSpacing: "4px",
                    color: "#c8902a",
                    marginBottom: "20px",
                    fontWeight: 400,
                    borderLeft: "2px solid rgba(200,144,42,0.4)",
                    paddingLeft: "16px",
                  }}
                >
                  {section.heading}
                </h2>
              )}
              {section.body.map((para, pIdx) => (
                <p
                  key={pIdx}
                  style={{
                    fontFamily: "var(--font-body, serif)",
                    fontSize: "15px",
                    lineHeight: 1.95,
                    color: "#cfc0a0",
                    marginBottom: "18px",
                  }}
                >
                  {para}
                </p>
              ))}
            </div>
          ))}

          {/* FAQ Section */}
          {post.faq && post.faq.length > 0 && (
            <div style={{ marginTop: "64px", marginBottom: "64px" }}>
              <div
                style={{
                  height: "1px",
                  background: "rgba(200,144,42,0.15)",
                  marginBottom: "48px",
                }}
              />
              <h2
                style={{
                  fontFamily: "var(--font-heading, serif)",
                  fontSize: "18px",
                  letterSpacing: "6px",
                  color: "#c8902a",
                  marginBottom: "40px",
                  fontWeight: 400,
                  textAlign: "center",
                }}
              >
                FREQUENTLY ASKED QUESTIONS
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                {post.faq.map((item, fIdx) => (
                  <div
                    key={fIdx}
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(200,144,42,0.12)",
                      padding: "24px 28px",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "var(--font-heading, serif)",
                        fontSize: "18px",
                        letterSpacing: "1px",
                        color: "#c8902a",
                        marginBottom: "12px",
                        fontWeight: 400,
                      }}
                    >
                      {item.q}
                    </h3>
                    <p
                      style={{
                        fontFamily: "var(--font-body, serif)",
                        fontSize: "14px",
                        lineHeight: 1.9,
                        color: "#cfc0a0",
                      }}
                    >
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>

        {/* Related Posts */}
        {post.relatedSlugs && post.relatedSlugs.length > 0 && (() => {
          const related = post.relatedSlugs!
            .map(s => POSTS.find(p => p.slug === s))
            .filter((p): p is BlogPost => Boolean(p))
          return related.length > 0 ? (
            <div style={{ maxWidth: "760px", margin: "0 auto 64px", padding: "0 40px" }}>
              <div style={{ height: "1px", background: "rgba(200,144,42,0.15)", marginBottom: "40px" }} />
              <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "9px", letterSpacing: "4px", textTransform: "uppercase", color: "rgba(200,144,42,0.45)", marginBottom: "20px", textAlign: "center" }}>
                RELATED READING
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {related.map(rel => (
                  <a
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="related-post-link"
                    style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", border: "1px solid rgba(200,144,42,0.12)", background: "rgba(255,255,255,0.01)", textDecoration: "none", transition: "border-color 0.2s" }}
                  >
                    <div>
                      <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "8px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(200,144,42,0.5)", marginBottom: "4px" }}>{rel.category}</p>
                      <p style={{ fontFamily: "var(--font-heading, serif)", fontSize: "16px", letterSpacing: "1px", color: "#c8902a", fontWeight: 400 }}>{rel.title}</p>
                    </div>
                    <span style={{ color: "rgba(200,144,42,0.4)", fontFamily: "var(--font-mono, monospace)", fontSize: "12px", flexShrink: 0, marginLeft: "16px" }}>→</span>
                  </a>
                ))}
              </div>
            </div>
          ) : null
        })()}

        {/* CTA Block */}
        <div style={{ maxWidth: "760px", margin: "0 auto 80px", padding: "0 40px" }}>
          <div
            style={{
              border: "1px solid rgba(200,144,42,0.35)",
              padding: "48px 40px",
              textAlign: "center",
              background: "rgba(200,144,42,0.03)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "9px",
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: "rgba(200,144,42,0.5)",
                marginBottom: "12px",
              }}
            >
              1029 W Douglas Ave · Wichita, KS 67213
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading, serif)",
                fontSize: "32px",
                letterSpacing: "5px",
                color: "#c8902a",
                marginBottom: "12px",
                fontWeight: 400,
              }}
            >
              COME IN. WALK-INS WELCOME.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body, serif)",
                fontSize: "13px",
                color: "rgba(207,192,160,0.65)",
                lineHeight: 1.9,
                marginBottom: "28px",
              }}
            >
              Tue–Thu 12PM–6PM &nbsp;·&nbsp; Fri–Sat 12PM–8PM
            </p>
            <div
              style={{
                display: "flex",
                gap: "14px",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <a
                href="https://sailors-world-famous-tattoos.square.site/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  padding: "13px 28px",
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
                  padding: "13px 28px",
                  border: "1px solid rgba(200,144,42,0.5)",
                  color: "#c8902a",
                  fontFamily: "var(--font-body, serif)",
                  fontSize: "10px",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  textDecoration: "none",
                }}
              >
                Call Now
              </a>
            </div>
          </div>
        </div>

        {/* Back to Blog */}
        <div
          style={{
            textAlign: "center",
            padding: "0 40px 80px",
          }}
        >
          <a
            href="/blog"
            style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: "10px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "rgba(200,144,42,0.6)",
              textDecoration: "none",
            }}
          >
            ← Back to All Articles
          </a>
        </div>
      </div>
    </>
  )
}
