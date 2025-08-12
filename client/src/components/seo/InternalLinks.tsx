interface InternalLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export default function InternalLink({ href, children, className = "", title }: InternalLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.getElementById(href.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Update URL for better SEO
        history.pushState(null, '', href);
      }
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`hover:text-electric-cyan transition-colors duration-200 ${className}`}
      title={title}
    >
      {children}
    </a>
  );
}

// Pre-defined internal links for SEO
export const seoLinks = {
  home: {
    href: "/#home",
    text: "Tomasz Kotliński - Strona główna",
    title: "Wróć do sekcji głównej portfolio Tomasza Kotlińskiego"
  },
  about: {
    href: "/#about",
    text: "O Tomaszu Kotlińskim",
    title: "Poznaj Tomka Kotlinskiego - AI Project Creator i VIBE Coding Specialist"
  },
  projects: {
    href: "/#projects",
    text: "Projekty AI i aplikacje",
    title: "Zobacz portfolio 60+ projektów Tomasza Kotlińskiego"
  },
  methodology: {
    href: "/#methodology",
    text: "Metodologia VIBE Coding",
    title: "Poznaj unikalną metodologię VIBE Coding Tomasza Kotlińskiego"
  },
  cooperation: {
    href: "/#cooperation",
    text: "Modele współpracy",
    title: "Dowiedz się jak współpracować z Tomaszem Kotlińskim"
  },
  contact: {
    href: "/#contact",
    text: "Kontakt z Tomaszem Kotlińskim",
    title: "Skontaktuj się z Tomaszem Kotlińskim - AI Project Creator"
  },
  profile: {
    href: "/tomasz-kotlinski",
    text: "Pełny profil Tomasza Kotlińskiego",
    title: "Zobacz szczegółowy profil Tomasza Kotlińskiego (Tomek Kotlinski)"
  },
  sitemap: {
    href: "/sitemap",
    text: "Mapa strony",
    title: "Przejdź do mapy strony portfolio Tomasza Kotlińskiego"
  }
};