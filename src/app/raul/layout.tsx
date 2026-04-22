import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Raul Tanguma | Tattoo Artist & Founder — Sailors World Famous Tattoos, Wichita KS",
  description:
    "Raul Tanguma — founder of Sailors World Famous Tattoos with 20+ years of experience. Custom tattoos, traditional flash, cover-ups and all styles. Walk-ins welcome Tue–Sat in Wichita, KS. Book via @sailors_tattoos on Instagram.",
  keywords: [
    "Raul Tanguma tattoo artist",
    "Raul Tanguma Wichita",
    "Sailors World Famous Tattoos artist",
    "custom tattoo Wichita KS",
    "traditional tattoo Wichita",
    "cover up tattoo Wichita KS",
    "Wichita tattoo artist",
    "best tattoo artist Wichita KS",
    "walk-in tattoo Wichita",
    "tattoo artist Derby KS",
    "tattoo artist Andover KS",
    "tattoo near me Wichita",
    "south central Kansas tattoo artist",
  ],
  openGraph: {
    title: "Raul Tanguma | Founder & Tattoo Artist — Sailors World Famous Tattoos, Wichita KS",
    description:
      "20+ years of tattoo experience. Custom work, traditional flash, cover-ups. Walk-ins welcome at 1029 W Douglas, Wichita KS. Book via @sailors_tattoos.",
    images: [{ url: "/raul.jpg", alt: "Raul Tanguma — Founder & Tattoo Artist at Sailors World Famous Tattoos" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Raul Tanguma | Tattoo Artist in Wichita, KS",
    description: "20+ years experience. Custom tattoos, traditional flash & cover-ups. Walk-ins welcome at Sailors World Famous Tattoos, Wichita KS.",
    images: ["/raul.jpg"],
  },
  alternates: {
    canonical: "https://www.sailorswft.com/raul",
  },
}

export default function RaulLayout({ children }: { children: React.ReactNode }) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.sailorswft.com" },
      { "@type": "ListItem", position: 2, name: "Artists", item: "https://www.sailorswft.com/#artist" },
      { "@type": "ListItem", position: 3, name: "Raul Tanguma", item: "https://www.sailorswft.com/raul" },
    ],
  }

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Raul Tanguma",
    jobTitle: "Founder, Owner & Tattoo Artist",
    worksFor: {
      "@type": "TattooShop",
      name: "Sailors World Famous Tattoos",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1029 W Douglas Ave",
        addressLocality: "Wichita",
        addressRegion: "KS",
        postalCode: "67213",
        addressCountry: "US",
      },
    },
    description:
      "Raul Tanguma is the founder of Sailors World Famous Tattoos with over 20 years of tattoo experience. Specializes in custom tattoos, traditional flash, cover-ups, and all styles. Located at 1029 W Douglas, Wichita, KS.",
    sameAs: "https://www.instagram.com/sailors_tattoos/",
    url: "https://www.sailorswft.com/raul",
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      {children}
    </>
  )
}
