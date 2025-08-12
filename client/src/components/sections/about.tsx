import { useEffect, useRef } from "react";
import AnimatedCounter from "@/components/ui/animated-counter";

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll('.animate-on-scroll');
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-20" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-6xl md:text-7xl font-space font-black mb-8 text-holo">
            Kim jestem i co robię
          </h2>
          <p className="text-xl text-ghost-white max-w-4xl mx-auto leading-relaxed">
            <strong>Tomasz Kotliński</strong> (znany również jako <strong>Tomek Kotlinski</strong>) - AI Project Creator i VIBE Coding Specialist. 
            Tworzę innowacyjne aplikacje webowe, MVP i startupy przy użyciu sztucznej inteligencji w rekordowym czasie.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-on-scroll">
            <div className="card-holo rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-electric-cyan mb-6">Tomasz Kotliński - Historia i doświadczenie</h3>
              <p className="text-lg mb-6 leading-relaxed">
                Nazywam się <strong className="text-electric-cyan">Tomasz Kotliński</strong> i jestem AI Project Creator, który przełamał bariery tradycyjnego IT. Od lat obserwuję rynek technologiczny i widzę, jak wiele świetnych pomysłów nigdy nie dochodzi do realizacji z powodu astronomicznych kosztów wdrożenia.
              </p>
              <p className="text-lg mb-6 leading-relaxed">
                Jako <strong className="text-neural-purple">VIBE Coding Specialist</strong>, postanowiłem to zmienić. Wykorzystując potęgę sztucznej inteligencji i rewolucyjnych narzędzi VIBE Coding, tworzę koncepcje innowacyjnych projektów online i wdrażam je w sposób, który jeszcze kilka lat temu wydawał się niemożliwy.
              </p>
              <h3 className="text-xl font-semibold text-matrix-green mb-4">Dlaczego Tomek Kotlinski?</h3>
              <p className="text-lg mb-6 leading-relaxed">
                Portfolio <strong>Tomasza Kotlińskiego</strong> obejmuje ponad 60 projektów w 8 różnych kategoriach - od aplikacji rekrutacyjnych, przez portale zdrowotne, aż po zaawansowane systemy AI. Każdy projekt to dowód na skuteczność metodologii VIBE Coding.
              </p>
              <blockquote className="text-xl font-medium text-gradient border-l-4 border-electric-cyan pl-6 my-8">
                "Nie jestem programistą. Ale jestem twórcą projektów, które działają. AI to mój zespół, a wyobraźnia – jedyne ograniczenie."
                <cite className="block text-sm text-ghost-white mt-2">- Tomasz Kotliński</cite>
              </blockquote>
            </div>
          </div>
          
          <div className="animate-on-scroll">
            <div className="grid grid-cols-2 gap-6">
              {/* Stats Cards */}
              <div className="card-holo rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-electric-cyan mb-2">
                  <AnimatedCounter target={100} />
                </div>
                <div className="text-sm text-silver-gray">Koncepcji projektów</div>
              </div>
              <div className="card-holo rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-neural-purple mb-2">3-6k PLN</div>
                <div className="text-sm text-silver-gray">Średni koszt MVP</div>
              </div>
              <div className="card-holo rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-matrix-green mb-2">7-14</div>
                <div className="text-sm text-silver-gray">Dni realizacji</div>
              </div>
              <div className="card-holo rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-energy-orange mb-2">
                  <AnimatedCounter target={8} />
                </div>
                <div className="text-sm text-silver-gray">Kategorii projektów</div>
              </div>
            </div>
            
            <div className="card-holo rounded-xl p-6 mt-6">
              <h3 className="text-xl font-space font-semibold mb-4 text-gradient">Moje podejście</h3>
              <p className="text-silver-gray leading-relaxed">
                Każdy projekt zaczynam od głębokiej analizy rynku i potrzeb użytkowników. Nie tworzę aplikacji dla samego tworzenia – każda koncepcja musi mieć realny potencjał biznesowy i rozwiązywać konkretny problem.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
