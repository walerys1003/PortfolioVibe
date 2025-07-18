export default function Footer() {
  return (
    <footer className="py-12 border-t border-charcoal">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="text-2xl font-space font-bold text-gradient mb-4">
            Tomasz Kotliński
          </div>
          <p className="text-silver-gray mb-6">AI Project Creator & VIBE Coding Specialist</p>
          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="text-electric-cyan hover:text-neural-purple transition-colors duration-300">
              <i className="fab fa-linkedin text-xl"></i>
            </a>
            <a href="#" className="text-electric-cyan hover:text-neural-purple transition-colors duration-300">
              <i className="fab fa-github text-xl"></i>
            </a>
            <a href="#" className="text-electric-cyan hover:text-neural-purple transition-colors duration-300">
              <i className="fab fa-twitter text-xl"></i>
            </a>
            <a href="mailto:tomasz@kotlinski.dev" className="text-electric-cyan hover:text-neural-purple transition-colors duration-300">
              <i className="fas fa-envelope text-xl"></i>
            </a>
          </div>
          <p className="text-xs text-charcoal">© 2024 Tomasz Kotliński. Wszystkie prawa zastrzeżone. Powered by AI & VIBE Coding.</p>
        </div>
      </div>
    </footer>
  );
}
