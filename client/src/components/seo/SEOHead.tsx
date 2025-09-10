import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogUrl?: string;
  canonicalUrl?: string;
  structuredData?: object;
}

export function SEOHead({
  title = "Tomasz Kotliński - AI Project Creator & VIBE Coding Specialist",
  description = "Tomasz Kotliński - twórca kilkudziesięciu projektów AI, specjalista VIBE Coding. Aplikacje webowe, MVP, startupy w 7-14 dni za 2-4k PLN. Poznaj moje projekty i metodologię AI.",
  keywords = "AI Project Creator, VIBE Coding, MVP development, aplikacje webowe, startupy, sztuczna inteligencja, development, React, TypeScript, Node.js, Tomasz Kotliński",
  ogImage = "/og-image.jpg",
  ogUrl = "https://tomaszkotlinski.eu",
  canonicalUrl,
  structuredData
}: SEOHeadProps) {
  const fullTitle = title.includes("Tomasz Kotliński") ? title : `${title} - Tomasz Kotliński`;
  
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Tomasz Kotliński" />
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      
      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={ogUrl} />
      <meta property="og:site_name" content="Tomasz Kotliński Portfolio" />
      <meta property="og:locale" content="pl_PL" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      
      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#0a0a0a" />
      <meta name="msapplication-TileColor" content="#0a0a0a" />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}