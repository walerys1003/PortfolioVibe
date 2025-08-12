interface BreadcrumbItem {
  name: string;
  url: string;
  current?: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm text-ghost-white/80 mb-8">
      {items.map((item, index) => (
        <div key={item.url} className="flex items-center">
          {index > 0 && (
            <svg 
              className="w-4 h-4 mx-2 text-ghost-white/50" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          )}
          {item.current ? (
            <span className="text-electric-cyan font-medium" aria-current="page">
              {item.name}
            </span>
          ) : (
            <a 
              href={item.url}
              className="hover:text-electric-cyan transition-colors duration-200"
              onClick={(e) => {
                if (item.url.startsWith('#')) {
                  e.preventDefault();
                  const element = document.getElementById(item.url.slice(1));
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }}
            >
              {item.name}
            </a>
          )}
        </div>
      ))}
    </nav>
  );
}

// SEO-friendly breadcrumb structured data
export function generateBreadcrumbStructuredData(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `https://kotlinski.pl${item.url}`
    }))
  };
}