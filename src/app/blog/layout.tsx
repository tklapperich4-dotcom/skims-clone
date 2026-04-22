import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tattoo Blog | Sailors World Famous Tattoos — Wichita, KS",
  description:
    "Tattoo tips, permanent makeup guides, aftercare advice, and shop culture from Sailors World Famous Tattoos — Wichita's premier street shop since 2008.",
  keywords: [
    "tattoo blog Wichita",
    "tattoo tips Wichita KS",
    "permanent makeup guide Wichita",
    "tattoo advice Wichita Kansas",
    "Sailors World Famous Tattoos blog",
  ],
  alternates: { canonical: "https://www.sailorswft.com/blog" },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Tattoo Blog | Sailors World Famous Tattoos — Wichita, KS",
    description:
      "Tattoo tips, permanent makeup guides, aftercare advice, and shop culture from Sailors World Famous Tattoos — Wichita's premier street shop since 2008.",
    url: "https://www.sailorswft.com/blog",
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
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  )
}
