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
          {/* Profile Image - Optimized */}
          <div className="flex-shrink-0 animate-fade-in order-2 lg:order-1">
            <div className="w-96 h-96 lg:w-[500px] lg:h-[500px] overflow-hidden rounded-full border-2 border-gray-600/50 shadow-lg">
              <picture>
                {/* Mobile version - 384px */}
                <source
                  media="(max-width: 1023px)"
                  srcSet="https://res.cloudinary.com/dreqn3t7e/image/upload/w_384,h_384,c_fill,f_webp,q_auto:good/v1750956043/ChatGPT_Image_26_cze_2025_18_39_02_hednaq.png"
                  type="image/webp"
                />
                {/* Desktop version - 500px */}
                <source
                  media="(min-width: 1024px)"
                  srcSet="https://res.cloudinary.com/dreqn3t7e/image/upload/w_500,h_500,c_fill,f_webp,q_auto:good/v1750956043/ChatGPT_Image_26_cze_2025_18_39_02_hednaq.png"
                  type="image/webp"
                />
                {/* Fallback for browsers that don't support WebP */}
                <img 
                  src="https://res.cloudinary.com/dreqn3t7e/image/upload/w_500,h_500,c_fill,f_auto,q_auto:good/v1750956043/ChatGPT_Image_26_cze_2025_18_39_02_hednaq.png"
                  alt="Tomasz Kotliński - AI Project Creator i VIBE Coding Specialist, twórca kilkudziesięciu projektów AI"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </picture>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 text-center order-1 lg:order-2">
            <div className="animate-slide-up">
              <h1 className="text-6xl lg:text-8xl font-space font-bold mb-6 text-gradient">
                Tomasz Kotliński
              </h1>
              <p className="text-3xl lg:text-4xl mb-6 text-neural-purple font-medium">
                AI Project Creator & VIBE Coding Specialist
              </p>
              <p className="text-2xl lg:text-3xl mb-8 text-silver-gray max-w-4xl mx-auto">"Tworzę aplikacje mobilne, webowe i SaaS – od pomysłu po MMP – z AI i VIBE Coding"</p>
              <p className="text-xl lg:text-2xl mb-12 text-ghost-white max-w-3xl mx-auto">Pomysły? Mam ich wiele. Czas je wdrażać. Zróbmy to razem.</p>
            </div>
          </div>
        </div>
        
        {/* Animated Typewriter Effect */}
        <div className="mb-12 animate-fade-in text-center">
          <Typewriter 
            text="Prompt → Kod → MVP → Rynek" 
            className="text-2xl lg:text-3xl text-electric-cyan font-mono mb-4"
          />
          <div className="text-xl lg:text-2xl text-matrix-green font-bold">
            2-4 tys. zł | 7-14 dni | Gotowy produkt
          </div>
        </div>
        
        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center animate-slide-up">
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
