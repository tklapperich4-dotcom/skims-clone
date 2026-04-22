import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tattoo Aftercare Guide | Sailors World Famous Tattoos — Wichita, KS",
  description:
    "Complete tattoo aftercare instructions from Sailors World Famous Tattoos in Wichita, KS. Healing timeline, do's, recommended products, and expert tips for the perfect heal. Our artists walk you through aftercare at every session.",
  keywords: [
    "tattoo aftercare Wichita KS",
    "how to care for new tattoo",
    "tattoo healing tips",
    "tattoo aftercare guide",
    "new tattoo care instructions",
    "tattoo healing timeline",
    "best tattoo aftercare products",
    "tattoo moisturizer recommendations",
    "Sailors World Famous Tattoos aftercare",
    "tattoo aftercare Wichita Kansas",
  ],
  openGraph: {
    title: "Tattoo Aftercare Guide | Sailors World Famous Tattoos — Wichita, KS",
    description:
      "Expert tattoo aftercare from Wichita's premier street shop since 2008. Healing timeline, do's, recommended products, and everything you need for a perfect heal.",
    images: [{ url: "/hero-shop.jpg", alt: "Sailors World Famous Tattoos — Wichita, KS" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tattoo Aftercare Guide | Sailors World Famous Tattoos",
    description:
      "How to care for your new tattoo — healing timeline, do's, and product recommendations from Sailors World Famous Tattoos in Wichita, KS.",
    images: ["/hero-shop.jpg"],
  },
  alternates: { canonical: "https://www.sailorswft.com/aftercare" },
}

export default function AftercareLayout({ children }: { children: React.ReactNode }) {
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
        name: "Tattoo Aftercare Guide",
        item: "https://www.sailorswft.com/aftercare",
      },
    ],
  }

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Care for a New Tattoo",
    description:
      "Step-by-step tattoo aftercare guide from Sailors World Famous Tattoos in Wichita, KS. Follow these instructions for the best possible heal.",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Day 1 — Remove Wrap & First Wash",
        text: "Keep the wrap on for 2–4 hours. Remove and gently wash with fragrance-free mild soap, pat dry, and apply a thin layer of unscented lotion.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Days 2–3 — Keep Clean",
        text: "Some redness and swelling is normal. Continue washing 3–4× daily. The area may feel warm — this is expected during the initial healing phase.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Week 1 — Peeling Phase",
        text: "The outer layer of skin will start to peel and flake. This is completely normal. Do not pick or scratch. Keep moisturizing with unscented lotion.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Week 2 — Itching Phase",
        text: "The tattoo will itch as new skin forms underneath. Tap gently to relieve itching — never scratch.",
      },
      {
        "@type": "HowToStep",
        position: 5,
        name: "Weeks 3–4 — Surface Healed",
        text: "The surface looks healed but deeper layers are still regenerating. Avoid prolonged sun exposure and apply SPF 50 when outside.",
      },
      {
        "@type": "HowToStep",
        position: 6,
        name: "Months 2–3 — Full Regeneration",
        text: "Skin has fully regenerated. Your tattoo should look vibrant and settled. If you notice patchiness or fading, contact us about a touch-up.",
      },
    ],
  }

  const aftercareFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I care for a new tattoo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Keep your tattoo clean and moisturized. Wash gently with fragrance-free soap 3–4 times a day, pat dry, and apply a thin layer of unscented lotion. Avoid direct sunlight, picking, and soaking in water for at least 2 weeks. Your artist at Sailors World Famous Tattoos will walk you through aftercare at the end of every session.",
        },
      },
      {
        "@type": "Question",
        name: "How long does a tattoo take to heal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The outer layer of skin heals in 2–3 weeks. Full skin regeneration takes 2–3 months. Proper aftercare during this entire period is essential for vibrant, long-lasting ink.",
        },
      },
      {
        "@type": "Question",
        name: "What products should I use on a new tattoo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use fragrance-free cleansers like Dial Gold or Dr. Bronner's Baby Unscented, and fragrance-free moisturizers like Lubriderm Unscented, Aveeno Daily, or Curel Fragrance-Free. Tattoo-specific products like Hustle Butter Deluxe or After Inked also work well.",
        },
      },
      {
        "@type": "Question",
        name: "Is it normal for a new tattoo to peel and flake?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes — peeling and flaking during week 1–2 is completely normal. This is dead skin sloughing off as new skin forms underneath. Do not pick or peel — let it fall off naturally or you risk pulling ink out.",
        },
      },
      {
        "@type": "Question",
        name: "Can I go in the sun with a new tattoo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Avoid direct prolonged sun exposure for the first 3–4 weeks. After healing, always apply SPF 50+ to protect your tattoo. UV rays are the number one cause of tattoo fading over time.",
        },
      },
      {
        "@type": "Question",
        name: "Can I swim with a new tattoo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No — avoid swimming, hot tubs, and prolonged soaking for at least 2 weeks. Chlorine and bacteria in pools and hot tubs can cause infections and damage the healing skin.",
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aftercareFaqSchema) }}
      />
      {children}
    </>
  )
}
