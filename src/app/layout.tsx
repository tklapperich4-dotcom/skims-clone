import type { Metadata } from "next"
import { Bebas_Neue, Crimson_Text } from "next/font/google"
import "./globals.css"

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
})

const crimsonText = Crimson_Text({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-body",
})

const SITE_URL = "https://www.sailorswft.com"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sailors World Famous Tattoos | Tattoo Shop & Permanent Makeup in Wichita, KS",
    template: "%s | Sailors World Famous Tattoos",
  },
  description:
    "Wichita's premier tattoo shop & permanent makeup studio since 2008. Custom tattoos, traditional flash, powder brows, lip blush & PMU by licensed cosmetic tattoo artist Emma. Walk-ins welcome Tue–Sat. 1029 W Douglas, Wichita, KS.",
  keywords: [
    // Core shop
    "tattoo shop Wichita KS",
    "Wichita tattoo artist",
    "walk-in tattoos Wichita",
    "Sailors World Famous Tattoos",
    "best tattoo shop Wichita",
    "traditional tattoo Wichita",
    "custom tattoo Wichita Kansas",
    "tattoo near me Wichita",
    "Delano District tattoo",
    "Raul Tanguma tattoo artist",
    "south central Kansas tattoo",
    "cover up tattoo Wichita KS",
    "tattoo cover up Wichita",
    "cover up tattoo artist Wichita",
    "flash tattoo Wichita KS",
    "flash tattoo walk in Wichita",
    "walk in flash tattoo Wichita",
    "touch up tattoo Wichita KS",
    "tattoo touch up near me Wichita",
    "tattoo touch up Wichita Kansas",
    "fine line tattoo Wichita KS",
    "traditional flash tattoo Wichita",
    "bold tattoo Wichita KS",
    // PMU / Emma — core
    "permanent makeup Wichita KS",
    "PMU artist Wichita KS",
    "cosmetic tattoo artist Wichita",
    "PMU specialist Wichita",
    "Emma PMU Wichita",
    "emma_t_pmu",
    // Brows
    "powder brows Wichita KS",
    "microblading Wichita KS",
    "eyebrow tattoo Wichita",
    "brow tattoo Wichita Kansas",
    "ombre brows Wichita",
    "nano brows Wichita",
    "brow artist Wichita KS",
    // Lips
    "lip blush Wichita KS",
    "lip tattoo Wichita",
    "permanent lip color Wichita",
    // Eyeliner
    "permanent eyeliner Wichita KS",
    "eyeliner tattoo Wichita",
    // PMU nearby cities
    "permanent makeup Derby KS",
    "PMU Derby Kansas",
    "powder brows Derby KS",
    "permanent makeup Andover KS",
    "PMU Andover Kansas",
    "powder brows Andover KS",
    "permanent makeup Haysville KS",
    "PMU Haysville Kansas",
    "permanent makeup Maize KS",
    "PMU Maize Kansas",
    "permanent makeup Valley Center KS",
    "permanent makeup Newton KS",
    "PMU Newton Kansas",
    "permanent makeup El Dorado KS",
    "permanent makeup Augusta KS",
    "permanent makeup Goddard KS",
    "permanent makeup Mulvane KS",
    "permanent makeup Bel Aire KS",
    "permanent makeup Park City KS",
    "permanent makeup Rose Hill KS",
    "permanent makeup Clearwater KS",
    "lip blush Derby KS",
    "lip blush Andover KS",
    "microblading Derby KS",
    "microblading Andover KS",
    "cosmetic tattoo artist near Wichita",
    // Tattoo nearby cities
    "tattoo shop Derby KS",
    "tattoo shop Andover KS",
    "tattoo shop Haysville KS",
    "tattoo shop Maize KS",
    "tattoo shop Valley Center KS",
    "tattoo shop Newton KS",
    "tattoo shop El Dorado KS",
    "tattoo shop Augusta KS",
    "tattoo shop Goddard KS",
    "tattoo shop Mulvane KS",
    "tattoo near Derby Kansas",
    "tattoo near Andover Kansas",
  ],
  verification: {
    google: "seXPiWx4NLEIkSyn_rszsE24-edPm_Zj681YzFFOvxY",
  },
  authors: [{ name: "Sailors World Famous Tattoos" }],
  creator: "Sailors World Famous Tattoos",
  publisher: "Sailors World Famous Tattoos",
  formatDetection: { telephone: true, address: true },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Sailors World Famous Tattoos",
    title: "Sailors World Famous Tattoos | Tattoo Shop & PMU Studio in Wichita, KS",
    description:
      "Wichita's proper street shop since 2008. Custom tattoos, traditional flash, powder brows, lip blush & permanent makeup by licensed PMU artist Emma. Walk-ins every day at 1029 W Douglas.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sailors World Famous Tattoos — Wichita, KS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sailors World Famous Tattoos | Tattoo & PMU in Wichita, KS",
    description:
      "Custom tattoos & permanent makeup in Wichita, KS. Powder brows, lip blush, eyeliner tattoo & more. Walk-ins welcome Tue–Sat.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I book an appointment at Sailors World Famous Tattoos?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Stop by the shop or send a DM on Instagram @sailors_tattoos with a description of your design, some photo references, and your preferred dates. Walk-ins are welcome every day, Tue–Thu 12–6PM and Fri–Sat 12–8PM.",
        },
      },
      {
        "@type": "Question",
        name: "Do you give tattoo quotes over the phone?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We cannot give quotes over the phone. Every tattoo is unique — the best way to get an accurate price is to come in or send us a DM with your idea and references.",
        },
      },
      {
        "@type": "Question",
        name: "Does getting a tattoo hurt?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes — but in the best possible way. Your brain releases endorphins when you go through pain and your body loves endorphins, so yes, it hurts, but you'll kinda like it.",
        },
      },
      {
        "@type": "Question",
        name: "How old do you have to be to get a tattoo in Wichita Kansas?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Minors are welcome with a parent or legal guardian present. A notarized release form is required and available at the shop — no need to arrange it ahead of time.",
        },
      },
      {
        "@type": "Question",
        name: "How much does a tattoo cost at Sailors World Famous Tattoos?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our shop minimum is $100. Prices vary depending on design size and complexity. We cannot give quotes over the phone — come in or DM us with your idea for an accurate estimate.",
        },
      },
      {
        "@type": "Question",
        name: "How long does a tattoo take to heal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It takes two to three weeks to heal on the surface, but it takes months for the skin to fully regenerate. Proper aftercare is essential during this time.",
        },
      },
      {
        "@type": "Question",
        name: "How should I prepare for a tattoo appointment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Eat a full meal before your appointment, stay hydrated, and wear comfortable clothing that allows easy access to the tattoo area.",
        },
      },
      {
        "@type": "Question",
        name: "How do I care for a new tattoo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Keep it clean, moisturized, and out of direct sunlight while healing. Avoid picking or scratching the area. You'll receive full aftercare instructions after your session.",
        },
      },
      {
        "@type": "Question",
        name: "Does Sailors World Famous Tattoos offer permanent makeup in Wichita?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes — we have a licensed cosmetic tattoo artist and PMU specialist on staff. Emma offers powder brows, lip blush, and permanent eyeliner at our Wichita location. She serves clients from Derby, Andover, Haysville, Maize, Valley Center, Newton, and all surrounding Kansas cities. DM @emma_t_pmu on Instagram to book.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between powder brows and microblading?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Powder brows (also called ombre brows) use a shading technique that creates a soft, powdery finish — great for all skin types including oily skin. Microblading uses fine hair-stroke cuts to mimic natural brow hairs. Powder brows typically last longer and heal better on most skin types. Our PMU artist Emma can help you decide which is right for you.",
        },
      },
      {
        "@type": "Question",
        name: "How long does permanent makeup last?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Permanent makeup typically lasts 1–3 years depending on skin type, aftercare, and sun exposure. Powder brows and lip blush may need a touch-up after the initial healing (4–6 weeks) and a color refresh every 1–2 years to keep them looking fresh.",
        },
      },
      {
        "@type": "Question",
        name: "Can I get lip blush or powder brows in Wichita KS?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! Emma, our licensed PMU specialist at Sailors World Famous Tattoos (1029 W Douglas, Wichita KS), offers lip blush, powder brows, and permanent eyeliner. She serves clients from Wichita and surrounding cities including Derby, Andover, Haysville, Maize, and more. Anyone with previous PMU work must send photos when booking.",
        },
      },
      {
        "@type": "Question",
        name: "Does Sailors World Famous Tattoos do walk-ins?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes — walk-ins are welcome every day we are open, no appointment necessary. Come in Tuesday through Thursday 12–6PM or Friday through Saturday 12–8PM. We also have flash designs ready to tattoo on the spot.",
        },
      },
      {
        "@type": "Question",
        name: "Where is Sailors World Famous Tattoos located?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sailors World Famous Tattoos is located at 1029 W Douglas Ave, Wichita, Kansas 67213 — in the Delano District. We are open Tuesday through Thursday 12–6PM and Friday through Saturday 12–8PM. Closed Sunday and Monday.",
        },
      },
    ],
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TattooShop",
    name: "Sailors World Famous Tattoos",
    alternateName: ["Sailors World Famous Tattoo's", "Sailors Tattoos Wichita"],
    url: SITE_URL,
    telephone: "+13169450500",
    priceRange: "$$",
    description:
      "Wichita's premier tattoo shop and permanent makeup studio since 2008. Specializing in custom tattoos, traditional flash, cover-ups, powder brows, lip blush, and permanent eyeliner. Licensed cosmetic tattoo artist on staff. Walk-ins welcome every day. Serving Wichita, Derby, Andover, Haysville, Maize, Valley Center, Newton, El Dorado, Augusta, Goddard, Mulvane, Bel Aire, Park City, Rose Hill, Clearwater, and greater south-central Kansas.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1029 W Douglas Ave",
      addressLocality: "Wichita",
      addressRegion: "KS",
      postalCode: "67213",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 37.6892,
      longitude: -97.3638,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
        opens: "12:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Friday", "Saturday"],
        opens: "12:00",
        closes: "20:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Tattoo",
            description: "Fully custom tattoo designs drawn from scratch by experienced artists.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Traditional Flash Tattoo",
            description: "Walk-in flash tattoos in traditional and neo-traditional styles.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Powder Brows",
            description: "Powder brows (ombre brows) permanent makeup by licensed PMU artist Emma. Serving Wichita, Derby, Andover, Haysville, and surrounding Kansas cities.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Lip Blush",
            description: "Natural-looking permanent lip color tattoo by licensed cosmetic tattoo artist. Serving Wichita KS and surrounding areas.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Permanent Eyeliner",
            description: "Permanent eyeliner tattoo for defined, long-lasting eye enhancement. Available in Wichita KS.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Microblading",
            description: "Eyebrow microblading and nano brows for natural hair-stroke brow definition.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Tattoo Cover-Up",
            description: "Expert cover-up tattoos to transform or conceal existing ink.",
          },
        },
      ],
    },
    employee: [
      {
        "@type": "Person",
        name: "Raul Tanguma",
        jobTitle: "Founder, Owner & Tattoo Artist",
        description: "Over 20 years of tattoo experience. Specializes in custom tattoos, traditional flash, and all styles. Founder of Sailors World Famous Tattoos.",
        sameAs: "https://www.instagram.com/sailors_tattoos/",
      },
      {
        "@type": "Person",
        name: "Emma",
        jobTitle: "Licensed Cosmetic Tattoo Artist & PMU Specialist",
        description: "Licensed cosmetic tattoo and permanent makeup artist specializing in natural-looking powder brows, lip blush, and permanent eyeliner. Serving Wichita, Derby, Andover, Haysville, Maize, and surrounding Kansas cities.",
        sameAs: "https://www.instagram.com/emma_t_pmu/",
      },
    ],
    sameAs: [
      "https://www.instagram.com/sailors_tattoos/",
      "https://www.facebook.com/sailorsworldfamoustattoos/",
      "https://www.sailorswft.com/",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "50",
      bestRating: "5",
      worstRating: "1",
    },
    review: [
      {
        "@type": "Review",
        author: { "@type": "Person", name: "Rudy" },
        reviewRating: { "@type": "Rating", ratingValue: "5" },
        reviewBody:
          "Went into Sailors and got a full chest piece done by Manuel. He understood what I wanted and executed perfectly. NOT ONE person walked out unhappy with their experience. These tattoo artists are top notch in my book.",
      },
      {
        "@type": "Review",
        author: { "@type": "Person", name: "Power F." },
        reviewRating: { "@type": "Rating", ratingValue: "5" },
        reviewBody:
          "This was my first time getting a tattoo at Sailors and it won't be my last. Raul did an outstanding job on my Lion of Judah tattoo. He was very accommodating to some last-minute changes. The tat looks identical to the original drawing I submitted.",
      },
    ],
  }

  const emmaJsonLd = {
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
      "Licensed cosmetic tattoo artist and permanent makeup (PMU) specialist based in Wichita, KS. Specializing in powder brows, ombre brows, lip blush, permanent eyeliner, and natural-looking permanent makeup. Serving Wichita, Derby, Andover, Haysville, Maize, Valley Center, Newton, El Dorado, Augusta, Goddard, Mulvane, Bel Aire, Park City, and all of south-central Kansas.",
    knowsAbout: [
      "Powder Brows",
      "Ombre Brows",
      "Microblading",
      "Nano Brows",
      "Lip Blush",
      "Permanent Lip Color",
      "Permanent Eyeliner",
      "Cosmetic Tattoo",
      "Permanent Makeup",
      "PMU",
    ],
    sameAs: "https://www.instagram.com/emma_t_pmu/",
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Sailors World Famous Tattoos",
    url: SITE_URL,
  }

  return (
    <html lang="en" className={`${bebasNeue.variable} ${crimsonText.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(emmaJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
