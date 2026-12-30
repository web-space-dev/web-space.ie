import { DEFAULT_DESCRIPTION } from "./seo";

const BASE_URL = "https://web-space.ie";

// Services without a page of their own have no path
const CATALOG = [
  {
    name: "WordPress Engineering",
    path: "/services/wordpress-engineering",
    services: [
      {
        name: "WordPress Rescue & Rebuild",
        path: "/services/wordpress-engineering/wordpress-rescue-rebuild",
      },
      {
        name: "WordPress Hosting & Maintenance",
        path: "/services/wordpress-engineering/hosting-maintenance",
      },
      { name: "Performance & Accessibility" },
    ],
  },
  {
    name: "Custom Booking Systems",
    path: "/services/custom-booking-systems",
    services: [
      {
        name: "Cake Ordering Systems",
        path: "/services/custom-booking-systems/cake-ordering-systems",
      },
      { name: "Class & Event Booking" },
      { name: "Appointment Booking" },
    ],
  },
  {
    name: "Product & MVP Development",
    path: "/services/product-mvp-development",
    services: [{ name: "Product & MVP Development" }],
  },
  {
    name: "Technical Training & Research",
    path: "/services/technical-training-research",
    services: [
      {
        name: "AI Training for Teams",
        path: "/services/technical-training-research/ai-training-for-teams",
      },
      { name: "Software Engineering Workshops & Courses" },
      { name: "Green Software Talks" },
    ],
  },
];

const toUrl = (path?: string) => (path ? { url: `${BASE_URL}${path}` } : {});

export const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${BASE_URL}/#business`,
  name: "WEB Space",
  alternateName: ["WebSpace", "Web Space"],
  url: BASE_URL,
  logo: `${BASE_URL}/logo-background-260x260.png`,
  image: `${BASE_URL}/preview.png`,
  description: DEFAULT_DESCRIPTION,
  foundingDate: "2016-04",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dublin",
    addressCountry: "IE",
  },
  areaServed: { "@type": "Country", name: "Ireland" },
  founder: {
    "@type": "Person",
    name: "Eoan O'Dea",
    url: "https://eoan.ie/",
    sameAs: ["https://www.linkedin.com/in/eoanodea/"],
  },
  sameAs: [
    "https://www.linkedin.com/company/web-space-1/",
    "https://www.trustpilot.com/review/web-space.ie",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    url: `${BASE_URL}/services`,
    itemListElement: CATALOG.map((category) => ({
      "@type": "OfferCatalog",
      name: category.name,
      ...toUrl(category.path),
      itemListElement: category.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          ...toUrl("path" in service ? service.path : undefined),
        },
      })),
    })),
  },
};
