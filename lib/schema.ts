import { SITE, FAQ_ITEMS } from "./site";

const baseUrl = SITE.url;

export function getSchoolSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "School",
    name: SITE.name,
    description: SITE.description,
    url: baseUrl,
    foundingDate: String(SITE.established),
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.pin,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 24.9022,
      longitude: 84.1822,
    },
    telephone: `+91-${SITE.phone}`,
    email: SITE.email,
    openingHours: "Mo-Fr 08:00-14:30",
    sameAs: [],
    image: `${baseUrl}/images/og-school.jpg`,
    aggregateRating: undefined,
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${baseUrl}${item.url}`,
    })),
  };
}

export function getFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE.name,
    alternateName: "Zenith Public School Dehri",
    url: baseUrl,
    logo: `${baseUrl}/images/logo.png`,
    description: SITE.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.full,
      addressCountry: "IN",
    },
    telephone: `+91-${SITE.phone}`,
  };
}
