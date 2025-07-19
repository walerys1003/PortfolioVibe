export default function Cooperation() {
  const cooperationRoles = [
    {
      icon: "fas fa-robot",
      title: "AI Prompt Engineers i VIBE Coding Specialists",
      color: "text-electric-cyan",
      description: "Osób znających narzędzia takie jak Bolt.new, Lovable.dev, Replit, Manus.ai, MGX.dev",
      offer: "Dostęp do gotowych koncepcji projektów, wsparcie w analizie rynku, podział zysków",
      cooperation: "Wspólne wdrażanie MVP, gdzie ja dostarczam pomysł i analizę biznesową, a partner realizuje techniczną stronę"
    },
    {
      icon: "fas fa-code",
      title: "Freelancerzy i Developerzy",
      color: "text-neural-purple",
      description: "Specjalistów od design, development, automatyzacji, integracji systemów",
      offer: "Stałe zlecenia, długoterminową współpracę, możliwość rozwoju w kierunku partnerstwa",
      cooperation: "Realizacja projektów na zasadzie revenue share lub stałych zleceń z bonusami od sukcesu"
    },
    {
      icon: "fas fa-chart-line",
      title: "Marketing i Sprzedaż",
      color: "text-matrix-green",
      description: "Zespoły marketingowe, specjalistów od social media, content marketingu, SEO, paid ads",
      offer: "Dostęp do unikalnych produktów, budżety reklamowe, prowizje od sprzedaży",
      cooperation: "Wspólne budowanie marek projektów, gdzie marketing partner otrzymuje procent od przychodów"
    },
    {
      icon: "fas fa-users",
      title: "Customer Success i Obsługa Klienta",
      color: "text-energy-orange",
      description: "Osób z doświadczeniem w obsłudze klienta B2B i B2C, wsparciu technicznym, onboardingu",
      offer: "Szkolenia produktowe, systemy CRM, atrakcyjne wynagrodzenie + bonusy",
      cooperation: "Budowanie długoterminowych relacji z klientami, co przekłada się na stabilne przychody"
    },
    {
      icon: "fas fa-calculator",
      title: "Finanse, Księgowość i Operacje",
      color: "text-electric-cyan",
      description: "Specjalistów od rozliczeń, działań finansowych, compliance, zarządzania operacyjnego",
      offer: "Współpraca przy wielu projektach jednocześnie, możliwość specjalizacji w startupach AI",
      cooperation: "Outsourcing całej obsługi finansowo-księgowej z możliwością equity w najlepszych projektach"
    },
    {
      icon: "fas fa-rocket",
      title: "Partnerzy Biznesowi i Inwestorzy",
      color: "text-neural-purple",
      description: "Osób zainteresowanych gotowymi MVP, aniołów biznesu, partnerów strategicznych",
      offer: "Dostęp do portfolio projektów, transparentne modele biznesowe, możliwość współinwestowania",
      cooperation: "Wspólne skalowanie najlepszych projektów, gdzie partner wnosi kapitał i doświadczenie biznesowe"
    }
  ];

  const cooperationModels = [
    {
      phase: "Projekty w fazie koncepcji",
      options: [
        "Revenue share: 50/50 po pokryciu kosztów",
        "Equity: Możliwość udziałów w spółce przy większych projektach",
        "Hybrid: Kombinacja stałego wynagrodzenia + procent od zysków"
      ]
    },
    {
      phase: "Projekty MVP",
      options: [
        "Performance-based: Wynagrodzenie zależne od osiągniętych KPI",
        "Retainer + bonus: Stała miesięczna kwota + bonusy od wyników",
        "Partnership: Pełne partnerstwo z podziałem zysków i odpowiedzialności"
      ]
    },
    {
      phase: "Projekty skalowane",
      options: [
        "Equity partnership: Udziały w spółce proporcjonalne do wkładu",
        "Management fee: Stałe wynagrodzenie za zarządzanie + procent od zysków",
        "Exit strategy: Jasne zasady wyjścia i podziału wartości przy sprzedaży"
      ]
    }
  ];

  const guarantees = [
    { icon: "fas fa-eye", title: "Transparentność", description: "Otwarte księgi, regularne raporty, jasne zasady rozliczeń" },
    { icon: "fas fa-hands-helping", title: "Wsparcie", description: "Dostęp do mojej wiedzy, kontaktów i doświadczenia w AI/VIBE Coding" },
    { icon: "fas fa-chart-bar", title: "Rozwój", description: "Możliwość uczenia się nowych technologii i rozwijania kompetencji" },
    { icon: "fas fa-shield-alt", title: "Stabilność", description: "Współpraca przy wielu projektach jednocześnie zmniejsza ryzyko" },
    { icon: "fas fa-telescope", title: "Perspektywy", description: "Udział w budowaniu czegoś większego niż pojedyncze zlecenie" }
  ];

  const expectations = [
    { icon: "fas fa-star", title: "Profesjonalizm", description: "Dotrzymywanie terminów, jakość wykonania, komunikacja" },
    { icon: "fas fa-lightbulb", title: "Proaktywność", description: "Własne pomysły, inicjatywa, myślenie biznesowe" },
    { icon: "fas fa-sync-alt", title: "Elastyczność", description: "Gotowość do adaptacji w dynamicznie zmieniającym się środowisku AI" },
    { icon: "fas fa-clock", title: "Długoterminowe myślenie", description: "Zainteresowanie budowaniem trwałych relacji biznesowych" },
    { icon: "fas fa-fire", title: "Pasja", description: "Entuzjazm dla nowych technologii i chęć zmieniania świata" }
  ];

  return (
    <section id="cooperation" className="py-20">
      <div className="container mx-auto px-6">
        {/* Spectacular Header Section */}
        <div className="relative mb-20">
          {/* Epic Background Effect */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-electric-cyan/20 via-neural-purple/20 to-matrix-green/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-electric-cyan/10 rounded-full blur-2xl animate-ping"></div>
            <div className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-neural-purple/10 rounded-full blur-xl animate-pulse"></div>
          </div>
          
          {/* Main Content */}
          <div className="text-center relative z-10">
            {/* Spectacular Title */}
            <div className="mb-12">
              <h2 className="text-6xl md:text-8xl font-space font-black text-holo mb-6 animate-fade-in">
                Szukam Współpracy
              </h2>
              <div className="flex justify-center items-center gap-4 mb-8">
                <div className="h-1 w-20 bg-gradient-to-r from-transparent to-electric-cyan rounded-full"></div>
                <div className="w-4 h-4 bg-electric-cyan rounded-full animate-pulse"></div>
                <div className="h-1 w-32 bg-gradient-to-r from-electric-cyan via-neural-purple to-matrix-green rounded-full"></div>
                <div className="w-4 h-4 bg-matrix-green rounded-full animate-pulse"></div>
                <div className="h-1 w-20 bg-gradient-to-l from-transparent to-matrix-green rounded-full"></div>
              </div>
              <p className="text-3xl font-space text-neural-purple mb-12 animate-slide-up">
                Jestem otwarty na współpracę w modelu 
                <span className="text-electric-cyan font-bold"> win-win</span>
              </p>
            </div>

            {/* Philosophy Cards */}
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* Card 1 - Vision */}
              <div className="group relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-electric-cyan/20 to-neural-purple/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="relative bg-gradient-to-br from-gray-900/90 to-neural-black/90 rounded-3xl p-10 border border-electric-cyan/30 hover:border-electric-cyan/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-electric-cyan to-electric-cyan/70 rounded-full flex items-center justify-center shadow-2xl shadow-electric-cyan/30">
                      <i className="fas fa-handshake text-3xl text-white"></i>
                    </div>
                  </div>
                  <h3 className="text-2xl font-space font-bold text-white mb-4 group-hover:text-electric-cyan transition-colors duration-300">
                    Partnerska Filozofia
                  </h3>
                  <p className="text-lg text-silver-gray leading-relaxed">
                    Najlepsze rezultaty osiąga się we współpracy z ludźmi, którzy dzielą podobną wizję i wartości. 
                    <span className="text-electric-cyan font-semibold"> Nie szukam pracowników – szukam partnerów</span>, 
                    którzy chcą razem budować przyszłość technologii dostępnej dla każdego.
                  </p>
                </div>
              </div>

              {/* Card 2 - Growth */}
              <div className="group relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-matrix-green/20 to-energy-orange/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="relative bg-gradient-to-br from-gray-900/90 to-neural-black/90 rounded-3xl p-10 border border-matrix-green/30 hover:border-matrix-green/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-matrix-green to-matrix-green/70 rounded-full flex items-center justify-center shadow-2xl shadow-matrix-green/30">
                      <i className="fas fa-rocket text-3xl text-white"></i>
                    </div>
                  </div>
                  <h3 className="text-2xl font-space font-bold text-white mb-4 group-hover:text-matrix-green transition-colors duration-300">
                    Wspólny Sukces
                  </h3>
                  <p className="text-lg text-silver-gray leading-relaxed">
                    Każdy z moich projektów ma potencjał na skalowanie i rozwój, ale potrzebuję zespołu ludzi z różnymi kompetencjami. 
                    <span className="text-matrix-green font-semibold"> Każdy wnosi swoje unikalne umiejętności</span> 
                    i wszyscy korzystają z sukcesu.
                  </p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-16 flex justify-center">
              <div className="bg-gradient-to-r from-electric-cyan via-neural-purple to-matrix-green p-1 rounded-2xl hover:shadow-2xl hover:shadow-electric-cyan/30 transition-all duration-500">
                <div className="bg-neural-black rounded-2xl px-12 py-6 hover:bg-gray-900 transition-colors duration-300">
                  <p className="text-2xl font-space font-bold text-holo">
                    Razem zmienimy świat technologii
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Anti-Agency Manifesto - Spektakularny */}
        <div className="relative mb-32">
          {/* Gigantyczne tło z efektami */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-energy-orange/30 via-electric-cyan/20 to-neural-purple/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-tl from-matrix-green/30 via-electric-cyan/20 to-energy-orange/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-gradient-to-r from-electric-cyan/10 via-neural-purple/10 to-matrix-green/10 rounded-full blur-3xl"></div>
          </div>

          {/* Gigantyczny nagłówek z ikonami */}
          <div className="text-center mb-20">
            <div className="flex justify-center items-center gap-8 mb-8">
              <div className="w-32 h-32 bg-gradient-to-br from-energy-orange to-energy-orange/70 rounded-3xl flex items-center justify-center shadow-2xl shadow-energy-orange/40 animate-bounce">
                <i className="fas fa-lightbulb text-6xl text-white"></i>
              </div>
              <div className="w-40 h-40 bg-gradient-to-br from-electric-cyan to-electric-cyan/70 rounded-full flex items-center justify-center shadow-2xl shadow-electric-cyan/40">
                <i className="fas fa-fist-raised text-7xl text-white"></i>
              </div>
              <div className="w-32 h-32 bg-gradient-to-br from-matrix-green to-matrix-green/70 rounded-3xl flex items-center justify-center shadow-2xl shadow-matrix-green/40 animate-bounce delay-500">
                <i className="fas fa-ban text-6xl text-white"></i>
              </div>
            </div>

            <h2 className="text-6xl md:text-8xl lg:text-9xl font-space font-black text-center mb-8">
              <span className="block text-energy-orange mb-4">💡 CZAS PRZESTAĆ</span>
              <span className="block text-electric-cyan mb-4">PRZEPŁACAĆ</span>
              <span className="block text-holo">ZA MIT "WIELKIEGO IT"</span>
            </h2>

            <div className="flex justify-center items-center gap-6 mb-12">
              <div className="h-2 w-40 bg-gradient-to-r from-transparent via-energy-orange to-electric-cyan rounded-full"></div>
              <div className="w-8 h-8 bg-electric-cyan rounded-full animate-pulse"></div>
              <div className="h-2 w-60 bg-gradient-to-r from-electric-cyan via-neural-purple to-matrix-green rounded-full"></div>
              <div className="w-8 h-8 bg-matrix-green rounded-full animate-pulse"></div>
              <div className="h-2 w-40 bg-gradient-to-r from-matrix-green via-energy-orange to-transparent rounded-full"></div>
            </div>

            <p className="text-4xl md:text-5xl font-space font-bold text-neural-purple max-w-6xl mx-auto leading-tight">
              Koniec ery, w której niewiedza klienta była 
              <span className="text-energy-orange"> biznesowym atutem</span> wykonawcy
            </p>
          </div>

          {/* Manifesto Content Cards */}
          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Problem Card */}
            <div className="group relative">
              <div className="absolute -inset-6 bg-gradient-to-r from-energy-orange/30 to-electric-cyan/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="relative bg-gradient-to-br from-gray-900/95 to-neural-black/95 rounded-3xl p-12 border-2 border-energy-orange/40 hover:border-energy-orange/80 transition-all duration-500">
                <div className="flex items-center justify-center mb-8">
                  <div className="w-28 h-28 bg-gradient-to-br from-energy-orange to-red-500 rounded-full flex items-center justify-center shadow-2xl shadow-energy-orange/40">
                    <i className="fas fa-exclamation-triangle text-5xl text-white"></i>
                  </div>
                </div>
                
                <h3 className="text-3xl font-space font-black text-energy-orange mb-8 text-center">
                  STARY ŚWIAT IT
                </h3>
                
                <div className="space-y-6 text-lg text-silver-gray leading-relaxed">
                  <p>
                    Od lat słyszymy, że stworzenie aplikacji to <span className="text-energy-orange font-semibold">skomplikowany proces</span>, 
                    który wymaga sztabu ludzi, <span className="text-red-400 font-bold">kilkudziesięciu tysięcy złotych</span> 
                    i cierpliwości godnej mnicha.
                  </p>
                  
                  <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-6">
                    <p className="text-red-300 font-semibold mb-3">Typowy scenariusz:</p>
                    <ul className="space-y-2 text-red-200">
                      <li>• Aplikacja miała być gotowa w <span className="font-bold">4 tygodnie</span></li>
                      <li>• "Kodowała się" przez <span className="font-bold text-red-400">4 miesiące</span></li>
                      <li>• Kosztowała jak <span className="font-bold text-red-400">używane Volvo z 2020</span></li>
                    </ul>
                  </div>

                  <p>
                    <span className="text-energy-orange font-semibold">"Nie zna Pan Reacta? Angulara?"</span> 
                    – w oczach niektórych wykonawców oznacza to tylko jedno: 
                    <span className="text-red-400 font-bold"> można wycenić 5x wyżej</span>.
                  </p>
                </div>
              </div>
            </div>

            {/* Solution Card */}
            <div className="group relative">
              <div className="absolute -inset-6 bg-gradient-to-r from-electric-cyan/30 to-matrix-green/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="relative bg-gradient-to-br from-gray-900/95 to-neural-black/95 rounded-3xl p-12 border-2 border-matrix-green/40 hover:border-matrix-green/80 transition-all duration-500">
                <div className="flex items-center justify-center mb-8">
                  <div className="w-28 h-28 bg-gradient-to-br from-electric-cyan to-matrix-green rounded-full flex items-center justify-center shadow-2xl shadow-matrix-green/40">
                    <i className="fas fa-rocket text-5xl text-white"></i>
                  </div>
                </div>
                
                <h3 className="text-3xl font-space font-black text-matrix-green mb-8 text-center">
                  NOWA ERA AI & VIBE
                </h3>
                
                <div className="space-y-6 text-lg text-silver-gray leading-relaxed">
                  <p>
                    <span className="text-electric-cyan font-semibold">Rewolucja sztucznej inteligencji</span> i narzędzi 
                    <span className="text-matrix-green font-bold"> VIBE Coding</span> sprawiła, 
                    że mit "wielkiego IT" <span className="text-energy-orange font-bold">runął jak domek z kart</span>.
                  </p>
                  
                  <div className="bg-matrix-green/10 border border-matrix-green/30 rounded-xl p-6">
                    <p className="text-matrix-green font-semibold mb-3">Nowa rzeczywistość:</p>
                    <div className="flex items-center justify-between">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-red-400 mb-2">30-70k zł</div>
                        <div className="text-sm text-red-300">Stary model</div>
                        <div className="text-xs text-red-200">Agencje/Software House</div>
                      </div>
                      <div className="text-4xl text-electric-cyan">→</div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-matrix-green mb-2">2-4k zł</div>
                        <div className="text-sm text-matrix-green">VIBE Coding</div>
                        <div className="text-xs text-silver-gray">Pełnoprawne MVP</div>
                      </div>
                    </div>
                  </div>

                  <p className="text-center text-2xl font-space font-bold text-holo">
                    🚀 XXI wiek naprawdę nadszedł!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Epic Call to Action */}
          <div className="mt-20 text-center">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-electric-cyan via-neural-purple to-matrix-green blur-2xl opacity-60 animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-electric-cyan via-neural-purple to-matrix-green p-2 rounded-3xl">
                <div className="bg-neural-black rounded-3xl px-16 py-8 hover:bg-gray-900 transition-colors duration-500">
                  <p className="text-4xl md:text-5xl font-space font-black text-holo mb-4">
                    Razem zakończymy erę przepłacania
                  </p>
                  <p className="text-2xl text-electric-cyan font-semibold">
                    Czas na sprawiedliwe IT dla wszystkich
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cooperation Roles */}
        <div className="mb-16">
          <h3 className="text-5xl md:text-6xl font-space font-black mb-12 text-center text-holo">Role, których szukam</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cooperationRoles.map((role, index) => (
              <div key={index} className="card-holo rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center mb-4">
                  <i className={`${role.icon} text-2xl ${role.color} mr-3`}></i>
                  <h4 className="text-lg font-space font-semibold">{role.title}</h4>
                </div>
                <div className="space-y-4 text-sm">
                  <div>
                    <span className="text-electric-cyan font-semibold">Czego szukam:</span>
                    <p className="text-silver-gray mt-1">{role.description}</p>
                  </div>
                  <div>
                    <span className="text-neural-purple font-semibold">Co oferuję:</span>
                    <p className="text-silver-gray mt-1">{role.offer}</p>
                  </div>
                  <div>
                    <span className="text-matrix-green font-semibold">Idealna współpraca:</span>
                    <p className="text-silver-gray mt-1">{role.cooperation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cooperation Models */}
        <div className="mb-16">
          <h3 className="text-responsive-3xl font-space font-bold mb-12 text-center text-gradient">Model współpracy</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {cooperationModels.map((model, index) => (
              <div key={index} className="card-holo rounded-xl p-6">
                <h4 className="text-lg font-space font-semibold mb-4 text-electric-cyan">{model.phase}</h4>
                <ul className="space-y-3">
                  {model.options.map((option, optionIndex) => (
                    <li key={optionIndex} className="text-sm text-silver-gray flex items-start">
                      <i className="fas fa-check text-matrix-green mr-2 mt-1"></i>
                      {option}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantees and Expectations */}
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="card-holo rounded-2xl p-8">
            <h3 className="text-2xl font-space font-bold mb-6 text-center text-matrix-green">Co gwarantuję partnerom</h3>
            <div className="space-y-4">
              {guarantees.map((guarantee, index) => (
                <div key={index} className="flex items-start">
                  <i className={`${guarantee.icon} text-matrix-green mr-3 mt-1`}></i>
                  <div>
                    <h4 className="font-semibold text-ghost-white">{guarantee.title}</h4>
                    <p className="text-sm text-silver-gray">{guarantee.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-holo rounded-2xl p-8">
            <h3 className="text-2xl font-space font-bold mb-6 text-center text-energy-orange">Czego oczekuję</h3>
            <div className="space-y-4">
              {expectations.map((expectation, index) => (
                <div key={index} className="flex items-start">
                  <i className={`${expectation.icon} text-energy-orange mr-3 mt-1`}></i>
                  <div>
                    <h4 className="font-semibold text-ghost-white">{expectation.title}</h4>
                    <p className="text-sm text-silver-gray">{expectation.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}