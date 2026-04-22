import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Emma | PMU Specialist & Cosmetic Tattoo Artist — Wichita, KS",
  description:
    "Licensed cosmetic tattoo artist & PMU specialist at Sailors World Famous Tattoos in Wichita, KS. Powder brows, lip blush, and permanent eyeliner. Serving Wichita, Derby, Andover, Haysville, Maize, Valley Center, and surrounding Kansas cities. Book on Instagram @emma_t_pmu.",
  keywords: [
    "Emma PMU Wichita KS",
    "emma_t_pmu",
    "PMU specialist Wichita",
    "cosmetic tattoo artist Wichita KS",
    "permanent makeup Wichita KS",
    "powder brows Wichita KS",
    "ombre brows Wichita",
    "lip blush Wichita KS",
    "permanent eyeliner Wichita",
    "microblading Wichita KS",
    "brow tattoo Wichita",
    "permanent makeup Derby KS",
    "permanent makeup Andover KS",
    "powder brows Derby KS",
    "lip blush Derby KS",
    "permanent makeup Haysville KS",
    "permanent makeup Maize KS",
    "permanent makeup Valley Center KS",
    "cosmetic tattoo artist near Wichita",
    "natural brows Wichita",
    "PMU artist near me Wichita",
  ],
  openGraph: {
    title: "Emma | PMU Specialist & Cosmetic Tattoo Artist — Sailors World Famous Tattoos, Wichita KS",
    description:
      "Powder brows, lip blush & permanent eyeliner by licensed cosmetic tattoo artist Emma. Located at Sailors World Famous Tattoos, 1029 W Douglas, Wichita KS. Book via @emma_t_pmu on Instagram.",
    images: [{ url: "/emma.jpg", alt: "Emma — PMU Specialist at Sailors World Famous Tattoos" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emma | PMU Specialist in Wichita, KS",
    description: "Powder brows, lip blush & permanent eyeliner by licensed PMU artist Emma at Sailors World Famous Tattoos in Wichita, KS.",
    images: ["/emma.jpg"],
  },
  alternates: {
    canonical: "https://www.sailorswft.com/emma",
  },
}

export default function EmmaLayout({ children }: { children: React.ReactNode }) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.sailorswft.com" },
      { "@type": "ListItem", position: 2, name: "Artists", item: "https://www.sailorswft.com/#artist" },
      { "@type": "ListItem", position: 3, name: "Emma — PMU Specialist", item: "https://www.sailorswft.com/emma" },
    ],
  }

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Emma",
    jobTitle: "Licensed Cosmetic Tattoo Artist & PMU Specialist",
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
      "Licensed cosmetic tattoo and permanent makeup (PMU) specialist at Sailors World Famous Tattoos in Wichita, KS. Specializing in powder brows, ombre brows, lip blush, permanent eyeliner, and natural-looking permanent makeup. Serving Wichita, Derby, Andover, Haysville, Maize, Valley Center, and surrounding Kansas cities.",
    knowsAbout: [
      "Powder Brows", "Ombre Brows", "Microblading", "Nano Brows",
      "Lip Blush", "Permanent Lip Color", "Permanent Eyeliner", "Cosmetic Tattoo", "Permanent Makeup", "PMU",
    ],
    sameAs: "https://www.instagram.com/emma_t_pmu/",
    url: "https://www.sailorswft.com/emma",
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      {children}
    </>
  )
}
