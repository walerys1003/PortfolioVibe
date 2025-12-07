import { useState, useEffect } from "react";

interface NavbarProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
}

export default function Navbar({ isMobileMenuOpen, setIsMobileMenuOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 140;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-morphism' : 'glass-morphism'}`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="cursor-pointer"
               onClick={() => scrollToSection('home')}>
            <div className="flex items-center gap-2 hover:scale-105 transition-transform duration-300">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-electric-cyan via-neural-purple to-matrix-green flex items-center justify-center">
                <span className="text-xl font-bold text-white font-space">TK</span>
              </div>
              <span className="hidden sm:block text-lg font-space font-bold text-gradient">Tomasz Kotliński</span>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-6">
            <button 
              onClick={() => scrollToSection('home')}
              className="hover:text-electric-cyan transition-colors duration-300"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="hover:text-electric-cyan transition-colors duration-300"
            >
              O mnie
            </button>
            <button 
              onClick={() => scrollToSection('ai-tools')}
              className="hover:text-electric-cyan transition-colors duration-300"
              data-testid="button-nav-metodologia"
            >
              Metodologia
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="hover:text-electric-cyan transition-colors duration-300"
            >
              Projekty
            </button>
            <button 
              onClick={() => scrollToSection('cooperation')}
              className="hover:text-electric-cyan transition-colors duration-300"
            >
              Współpraca
            </button>
            <button 
              onClick={() => scrollToSection('anti-agency')}
              className="hover:text-electric-cyan transition-colors duration-300"
            >
              Manifest
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="hover:text-electric-cyan transition-colors duration-300"
              data-testid="button-nav-kontakt"
            >
              Kontakt
            </button>
          </div>
          
          <button 
            className="md:hidden text-electric-cyan"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className="fas fa-bars text-xl"></i>
          </button>
        </div>
      </div>
    </nav>
  );
}
