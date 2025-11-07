interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 md:hidden">
      <div className="glass-morphism h-full flex flex-col justify-center items-center space-y-6 text-lg">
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
          onClick={() => scrollToSection('methodology')}
          className="hover:text-electric-cyan transition-colors duration-300"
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
        >
          Kontakt
        </button>
      </div>
    </div>
  );
}
