// Structured Data for SEO (JSON-LD)

export const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Tomasz Kotliński Portfolio",
  "url": "https://tomaszkotlinski.eu",
  "description": "Portfolio Tomasza Kotlińskiego - AI Project Creator & VIBE Coding Specialist. Tworzenie aplikacji webowych, MVP i startupów za pomocą sztucznej inteligencji.",
  "inLanguage": "pl",
  "author": {
    "@type": "Person",
    "name": "Tomasz Kotliński"
  }
};

export const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Tomasz Kotliński - AI Development",
  "url": "https://tomaszkotlinski.eu",
  "logo": "https://tomaszkotlinski.eu/logo.png",
  "description": "Specjalista w tworzeniu aplikacji webowych, MVP i startupów przy użyciu sztucznej inteligencji i metodologii VIBE Coding.",
  "founder": {
    "@type": "Person",
    "name": "Tomasz Kotliński",
    "jobTitle": "AI Project Creator & VIBE Coding Specialist",
    "description": "Twórca kilkudziesięciu projektów AI, specjalista w szybkim prototypowaniu i rozwoju aplikacji webowych."
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "areaServed": "PL",
    "availableLanguage": "Polish"
  }
};

export const personStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Tomasz Kotliński",
  "jobTitle": "AI Project Creator & VIBE Coding Specialist",
  "description": "Twórca kilkudziesięciu projektów AI, specjalista w szybkim prototypowaniu i rozwoju aplikacji webowych za pomocą najnowszych technologii AI.",
  "url": "https://tomaszkotlinski.eu",
  "image": "https://tomaszkotlinski.eu/tomasz-kotlinski.jpg",
  "alumniOf": "IT Professional",
  "knowsAbout": [
    "Artificial Intelligence",
    "Web Development", 
    "VIBE Coding",
    "React.js",
    "TypeScript",
    "Node.js",
    "MVP Development",
    "Startup Creation",
    "Rapid Prototyping"
  ],
  "offers": {
    "@type": "Service",
    "name": "AI-Powered Web Development",
    "description": "Tworzenie aplikacji webowych, MVP i startupów za pomocą sztucznej inteligencji w 7-14 dni za 2-4k PLN"
  }
};

export const serviceStructuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "AI Project Development",
  "description": "Profesjonalne tworzenie aplikacji webowych, portali, MVP i startupów za pomocą sztucznej inteligencji i metodologii VIBE Coding",
  "provider": {
    "@type": "Person",
    "name": "Tomasz Kotliński"
  },
  "areaServed": "Poland",
  "availableLanguage": "pl",
  "offers": [
    {
      "@type": "Offer",
      "name": "MVP Development",
      "description": "Stworzenie MVP w 7-14 dni",
      "priceRange": "2000-4000 PLN"
    },
    {
      "@type": "Offer", 
      "name": "Web Application Development",
      "description": "Kompleksowe aplikacje webowe z wykorzystaniem AI"
    },
    {
      "@type": "Offer",
      "name": "Startup Consulting", 
      "description": "Doradztwo w zakresie tworzenia startupów z wykorzystaniem AI"
    }
  ]
};

export const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Strona główna",
      "item": "https://tomaszkotlinski.eu"
    },
    {
      "@type": "ListItem", 
      "position": 2,
      "name": "O mnie",
      "item": "https://tomaszkotlinski.eu#about"
    },
    {
      "@type": "ListItem",
      "position": 3, 
      "name": "Projekty",
      "item": "https://tomaszkotlinski.eu#projects"
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "Kontakt",
      "item": "https://tomaszkotlinski.eu#contact"
    }
  ]
};

// Combine all structured data for the homepage
export const homepageStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    websiteStructuredData,
    organizationStructuredData,
    personStructuredData,
    serviceStructuredData,
    breadcrumbStructuredData
  ]
};