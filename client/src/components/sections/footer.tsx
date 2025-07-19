export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="py-16 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Kolumna 1 - O mnie */}
          <div>
            <h3 className="text-xl font-space font-bold mb-4 text-holo">Tomasz Kotliński</h3>
            <p className="text-sm text-electric-cyan mb-3">
              AI Project Creator & VIBE Coding Specialist
            </p>
            <p className="text-sm font-semibold text-neural-purple mb-4">
              "Promptuję. Wdrażam. Sprzedaję."
            </p>
            <p className="text-xs text-silver-gray leading-relaxed">
              Przełamywam bariery IT, tworząc aplikacje za grosze dzięki narzędziom AI. Pomagam przedsiębiorcom realizować pomysły bez przepłacania agencjom.
            </p>
          </div>
          
          {/* Kolumna 2 - Szybkie linki */}
          <div>
            <h4 className="text-lg font-space font-semibold mb-4 text-electric-cyan">Szybkie linki</h4>
            
            <div className="mb-6">
              <h5 className="text-sm font-semibold mb-3 text-neural-purple">Nawigacja:</h5>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => scrollToSection('about')} className="text-sm text-silver-gray hover:text-electric-cyan transition-colors duration-300">
                    O mnie
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('projects')} className="text-sm text-silver-gray hover:text-electric-cyan transition-colors duration-300">
                    Projekty
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('methodology')} className="text-sm text-silver-gray hover:text-electric-cyan transition-colors duration-300">
                    Metodologia
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('cooperation')} className="text-sm text-silver-gray hover:text-electric-cyan transition-colors duration-300">
                    Współpraca
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('contact')} className="text-sm text-silver-gray hover:text-electric-cyan transition-colors duration-300">
                    Kontakt
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="text-sm font-semibold mb-3 text-neural-purple">Dodatkowe:</h5>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-silver-gray hover:text-electric-cyan transition-colors duration-300">Blog</a></li>
                <li><a href="#" className="text-sm text-silver-gray hover:text-electric-cyan transition-colors duration-300">Newsletter</a></li>
                <li><a href="#" className="text-sm text-silver-gray hover:text-electric-cyan transition-colors duration-300">FAQ</a></li>
                <li><a href="#" className="text-sm text-silver-gray hover:text-electric-cyan transition-colors duration-300">Polityka prywatności</a></li>
              </ul>
            </div>
          </div>
          
          {/* Kolumna 3 - Narzędzia AI */}
          <div>
            <h4 className="text-lg font-space font-semibold mb-4 text-matrix-green">Narzędzia AI</h4>
            <p className="text-sm text-neural-purple mb-4">Mój stack technologiczny:</p>
            <ul className="space-y-2 text-sm text-silver-gray">
              <li className="flex items-center">
                <i className="fas fa-bolt text-electric-cyan mr-2"></i>
                Bolt.new - Kreator aplikacji
              </li>
              <li className="flex items-center">
                <i className="fas fa-robot text-neural-purple mr-2"></i>
                Lovable.dev - AI development
              </li>
              <li className="flex items-center">
                <i className="fas fa-code text-matrix-green mr-2"></i>
                Replit.com - Code in browser
              </li>
              <li className="flex items-center">
                <i className="fab fa-github text-energy-orange mr-2"></i>
                Manus.ai - GitHub projects
              </li>
              <li className="flex items-center">
                <i className="fas fa-palette text-electric-cyan mr-2"></i>
                MGX.dev - UI generator
              </li>
              <li className="flex items-center">
                <i className="fas fa-magic text-energy-orange mr-2"></i>
                Same.new - tworzy pełne aplikacje za pomocą prostych poleceń (promptów). Wykorzystuje AI‑asystenta (tzw. Agenticmax), oferuje edytor, backend, integrację z bazami danych.
              </li>
            </ul>
          </div>
          
          {/* Kolumna 4 - Kontakt */}
          <div>
            <h4 className="text-lg font-space font-semibold mb-4 text-energy-orange">Kontakt</h4>
            
            <div className="mb-6">
              <h5 className="text-sm font-semibold mb-3 text-neural-purple">Dane kontaktowe:</h5>
              <div className="space-y-2 text-sm text-silver-gray">
                <div className="flex items-center">
                  <i className="fas fa-phone text-electric-cyan mr-2"></i>
                  <span>501 42 00 42</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-envelope text-neural-purple mr-2"></i>
                  <span>kotlinski.tomek@maja.com</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-map-marker-alt text-matrix-green mr-2"></i>
                  <span>Poznań / Kujawy</span>
                </div>
              </div>
            </div>
            
            <div>
              <h5 className="text-sm font-semibold mb-3 text-neural-purple">Social Media:</h5>
              <div className="flex space-x-4">
                <a href="#" className="text-silver-gray hover:text-electric-cyan transition-colors duration-300 text-lg">
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="#" className="text-silver-gray hover:text-neural-purple transition-colors duration-300 text-lg">
                  <i className="fab fa-github"></i>
                </a>
                <a href="#" className="text-silver-gray hover:text-matrix-green transition-colors duration-300 text-lg">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="text-silver-gray hover:text-energy-orange transition-colors duration-300 text-lg">
                  <i className="fab fa-medium"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-6">
          <div className="text-center">
            <p className="text-sm text-silver-gray">
              © 2025 Tomasz Kotliński | AI Project Creator
            </p>
            <p className="text-xs text-neural-purple mt-2">
              Strona stworzona w Bolt.new - przykład VIBE Coding w praktyce
            </p>
            <div className="mt-3 space-x-4">
              <a href="#" className="text-xs text-silver-gray hover:text-electric-cyan transition-colors duration-300">Polityka prywatności</a>
              <span className="text-xs text-gray-600">|</span>
              <a href="#" className="text-xs text-silver-gray hover:text-electric-cyan transition-colors duration-300">Regulamin</a>
              <span className="text-xs text-gray-600">|</span>
              <a href="#" className="text-xs text-silver-gray hover:text-electric-cyan transition-colors duration-300">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
