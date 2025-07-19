import Typewriter from "@/components/ui/typewriter";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="animate-slide-up">
              <h1 className="text-responsive-7xl font-space font-bold mb-6 text-gradient">
                Tomasz Kotliński
              </h1>
              <p className="text-responsive-2xl mb-4 text-neural-purple font-medium">
                AI Project Creator & VIBE Coding Specialist
              </p>
              <p className="text-responsive-xl mb-8 text-silver-gray max-w-3xl lg:max-w-none">
                "Tworzę startupy, portale i MVP – dzięki AI i VIBE Coding"
              </p>
              <p className="text-responsive-lg mb-12 text-ghost-white max-w-2xl lg:max-w-none">
                Pomysły? Mam ich setki. Czas je wdrażać. Zróbmy to razem.
              </p>
            </div>
          </div>
          
          {/* Profile Image */}
          <div className="flex-shrink-0 animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-electric-cyan via-neural-purple to-matrix-green rounded-full opacity-20 animate-pulse"></div>
              <img 
                src="https://res.cloudinary.com/dreqn3t7e/image/upload/e_background_removal/f_png/v1747388676/tomaszkotlinski_vrlk2p.jpg"
                alt="Tomasz Kotliński - AI Project Creator"
                className="relative w-64 h-64 lg:w-80 lg:h-80 object-cover rounded-full border-4 border-electric-cyan shadow-2xl hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -inset-4 bg-gradient-to-r from-electric-cyan/20 via-neural-purple/20 to-matrix-green/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
        
        {/* Animated Typewriter Effect */}
        <div className="mb-12 animate-fade-in text-center lg:text-left">
          <Typewriter 
            text="Prompt → Kod → MVP → Rynek" 
            className="text-responsive-xl text-electric-cyan font-mono mb-4"
          />
          <div className="text-responsive-lg text-matrix-green font-bold">
            2-4 tys. zł | 7-14 dni | Gotowy produkt
          </div>
        </div>
        
        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center lg:justify-start items-center animate-slide-up">
          <button 
            onClick={() => scrollToSection('projects')}
            className="btn-neural px-8 py-4 rounded-xl text-white font-space font-semibold hover:transform hover:scale-105 transition-all duration-300"
          >
            Poznaj moje projekty
          </button>
          <button 
            onClick={() => scrollToSection('methodology')}
            className="border-2 border-electric-cyan text-electric-cyan px-8 py-4 rounded-xl font-space font-semibold hover:bg-electric-cyan hover:text-deep-neural transition-all duration-300"
          >
            Metodologia VIBE
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="border-2 border-neural-purple text-neural-purple px-8 py-4 rounded-xl font-space font-semibold hover:bg-neural-purple hover:text-white transition-all duration-300"
          >
            Nawiążmy współpracę
          </button>
        </div>
      </div>
      
      {/* Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-electric-cyan rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-neural-purple rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-20 w-1.5 h-1.5 bg-matrix-green rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-40 right-10 w-1 h-1 bg-energy-orange rounded-full animate-float" style={{animationDelay: '3s'}}></div>
      </div>
    </section>
  );
}
