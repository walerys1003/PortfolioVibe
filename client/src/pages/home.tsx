import { useEffect } from "react";
import Navbar from "@/components/navigation/navbar";
import MobileMenu from "@/components/navigation/mobile-menu";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Methodology from "@/components/sections/methodology";
import Projects from "@/components/sections/projects";
import Cooperation from "@/components/sections/cooperation";
import AntiAgency from "@/components/sections/anti-agency";
import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";
import ParticleBackground from "@/components/ui/particle-background";
import { SEOHead } from "@/components/seo/SEOHead";
import { homepageStructuredData } from "@/data/structuredData";
import { useState } from "react";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector('nav');
      if (nav) {
        if (window.scrollY > 100) {
          nav.style.background = 'rgba(26, 26, 46, 0.95)';
        } else {
          nav.style.background = 'rgba(26, 26, 46, 0.3)';
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <SEOHead 
        title="Tomasz Kotliński - AI Project Creator & VIBE Coding Specialist"
        description="Tomasz Kotliński - twórca kilkudziesięciu projektów AI, specjalista VIBE Coding. Aplikacje webowe, MVP, startupy w 7-14 dni za 2-4k PLN. Poznaj moje projekty i metodologię AI."
        keywords="AI Project Creator, VIBE Coding, MVP development, aplikacje webowe, startupy, sztuczna inteligencja, development, React, TypeScript, Node.js, Tomasz Kotliński, AI developer Polska"
        ogUrl="https://tomaszkotlinski.eu"
        canonicalUrl="https://tomaszkotlinski.eu"
        structuredData={homepageStructuredData}
      />
      <div className="min-h-screen bg-deep-neural text-ghost-white">
        <ParticleBackground />
        <Navbar 
          isMobileMenuOpen={isMobileMenuOpen} 
          setIsMobileMenuOpen={setIsMobileMenuOpen} 
        />
        <MobileMenu 
          isOpen={isMobileMenuOpen} 
          onClose={() => setIsMobileMenuOpen(false)} 
        />
        
        <main>
          <Hero />
          <About />
          <Methodology />
          <Projects />
          <Cooperation />
          <AntiAgency />
          <Contact />
        </main>
        
        <Footer />
      </div>
    </>
  );
}
