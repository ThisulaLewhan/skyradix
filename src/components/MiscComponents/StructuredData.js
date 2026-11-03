import {
  SITE_URL,
  SITE_NAME,
  ORGANIZATION_ID,
  WEBSITE_ID,
  FOUNDER_ID,
  FOUNDER,
  ORGANIZATION_SAME_AS,
  JsonLd,
} from "@/lib/seo";

const SERVICES = [
  { name: "Web Development", description: "Modern websites built to attract, inform, and convert visitors." },
  { name: "Software & Systems Development", description: "Custom systems that organize your operations and save time." },
  { name: "Mobile Application Development", description: "iOS and Android apps that connect you directly with your customers." },
  { name: "ERP & Enterprise Solutions", description: "All-in-one systems to manage sales, staff, finance, and operations." },
  { name: "SaaS & Platform Development", description: "Scalable platforms you can grow into real digital products." },
  { name: "Digital Marketing & Growth Strategy", description: "Positioning your business where your customers are already searching." },
  { name: "UI/UX & Product Design", description: "Clear, simple design that makes your business easy to understand." },
];

// Site-wide JSON-LD: the company (Organization), the website, and the founder (Person),
// linked together by @id so search engines can build a company profile.
export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        "name": SITE_NAME,
        "alternateName": "Skyradix Solutions",
        "url": SITE_URL,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE_URL}/logo.png`,
          "width": 512,
          "height": 512,
        },
        "image": `${SITE_URL}/images/main-logo.png`,
        "description": "Skyradix is a software development company in Colombo, Sri Lanka, building custom websites, mobile apps, SaaS platforms and ERP systems for businesses.",
        "slogan": "Rooted in Innovation, Skyward in Possibilities",
        "email": "skyradixsolutions@gmail.com",
        "telephone": "+94702708220",
        "foundingDate": "2024",
        "founder": { "@id": FOUNDER_ID },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Colombo",
          "addressCountry": "LK",
        },
        "areaServed": "Worldwide",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+94702708220",
          "email": "skyradixsolutions@gmail.com",
          "contactType": "customer support",
          "areaServed": "Worldwide",
          "availableLanguage": ["English", "Sinhala"],
        },
        "sameAs": ORGANIZATION_SAME_AS,
        "knowsAbout": SERVICES.map((service) => service.name),
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Skyradix Services",
          "itemListElement": SERVICES.map((service) => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": service.name,
              "description": service.description,
              "provider": { "@id": ORGANIZATION_ID },
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        "name": SITE_NAME,
        "alternateName": "Skyradix Solutions",
        "url": SITE_URL,
        "inLanguage": "en",
        "publisher": { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        "name": FOUNDER.name,
        "givenName": FOUNDER.givenName,
        "familyName": FOUNDER.familyName,
        "jobTitle": FOUNDER.jobTitle,
        "url": FOUNDER.url,
        "worksFor": { "@id": ORGANIZATION_ID },
        "sameAs": FOUNDER.sameAs,
        "knowsAbout": ["Software Engineering", "Web Development", "Mobile App Development", "SaaS", "UI/UX Design"],
      },
    ],
  };

  return <JsonLd data={structuredData} />;
}
