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
  );
}
