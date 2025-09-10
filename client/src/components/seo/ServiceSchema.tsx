// Service schema for SEO - defines Tomasz Kotliński's services
export const servicesStructuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "AI Development and VIBE Coding Services",
  "provider": {
    "@type": "Person",
    "name": "Tomasz Kotliński",
    "alternateName": "Tomek Kotlinski",
    "url": "https://tomaszkotlinski.eu/",
    "jobTitle": "AI Project Creator & VIBE Coding Specialist",
    "knowsAbout": [
      "AI Development",
      "VIBE Coding",
      "MVP Creation",
      "Web Applications",
      "React Development",
      "TypeScript",
      "Node.js",
      "Startup Development"
    ]
  },
  "description": "Profesjonalne usługi tworzenia aplikacji AI, MVP i startupów przy użyciu metodologii VIBE Coding przez Tomasza Kotlińskiego.",
  "offers": [
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "MVP Development",
        "description": "Tworzenie minimalnych produktów (MVP) w czasie 7-14 dni z wykorzystaniem AI i VIBE Coding"
      },
      "priceRange": "2000-4000 PLN",
      "priceCurrency": "PLN",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer", 
      "itemOffered": {
        "@type": "Service",
        "name": "AI Application Development",
        "description": "Tworzenie aplikacji webowych z wykorzystaniem sztucznej inteligencji"
      },
      "priceRange": "3000-6000 PLN",
      "priceCurrency": "PLN",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service", 
        "name": "VIBE Coding Consulting",
        "description": "Doradztwo w zakresie metodologii VIBE Coding i szybkiego developmentu"
      },
      "priceRange": "1500-3000 PLN",
      "priceCurrency": "PLN",
      "availability": "https://schema.org/InStock"
    }
  ],
  "areaServed": {
    "@type": "Country",
    "name": "Poland"
  },
  "availableLanguage": "pl"
};

export function ServiceSchemaScript() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(servicesStructuredData)
      }}
    />
  );
}