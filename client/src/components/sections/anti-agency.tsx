export default function AntiAgency() {
  const oldVsNew = [
    {
      aspect: "Koszt MVP",
      old: "40 000 zł za MVP z trzema ekranami i formularzem",
      new: "2-4 tys. zł za pełnoprawną aplikację"
    },
    {
      aspect: "Czas realizacji", 
      old: "3-6 miesięcy \"kodowania\" z ciągłymi opóźnieniami",
      new: "7-14 dni od pomysłu do działającego produktu"
    },
    {
      aspect: "Zespół",
      old: "Zespół 10 osób (z których połowa nie wie, co robi)",
      new: "Ja + AI - zespół, który nie śpi i nie wymaga kawy"
    },
    {
      aspect: "Proces",
      old: "Wieczne sprinty i bugtrackers zamiast działającego produktu",
      new: "Prompt = Produkt - opisujesz, co chcesz, dostajesz kod"
    },
    {
      aspect: "Wymagania",
      old: "\"Nie zna Pan technologii? To będzie drożej\" - standardowa odpowiedź",
      new: "\"Napisz, co chcesz osiągnąć\" - jedyne wymaganie"
    }
  ];

  const barriersBreached = [
    {
      icon: "fas fa-microchip",
      title: "Technologiczne",
      description: "Narzędzia AI eliminują potrzebę znajomości języków programowania"
    },
    {
      icon: "fas fa-dollar-sign", 
      title: "Finansowe",
      description: "Koszt wdrożenia spadł o 90% w porównaniu z tradycyjnymi metodami"
    },
    {
      icon: "fas fa-clock",
      title: "Czasowe", 
      description: "To, co kiedyś trwało miesiące, dziś można zrobić w tygodnie"
    },
    {
      icon: "fas fa-graduation-cap",
      title: "Kompetencyjne",
      description: "Nie musisz być programistą, żeby tworzyć aplikacje"
    },
    {
      icon: "fas fa-comments",
      title: "Komunikacyjne",
      description: "Konwersacja z AI zastępuje skomplikowane specyfikacje techniczne"
    },
    {
      icon: "fas fa-brain",
      title: "Mentalne",
      description: "Tworzenie aplikacji przestaje być zarezerwowane dla grona ekspertów – teraz każdy jest twórcą"
    }
  ];

  const newReality = [
    "Stworzyć działającą aplikację w weekend",
    "Przetestować ją na realnych użytkownikach w następnym tygodniu", 
    "Iterować i rozwijać na podstawie feedbacku",
    "Skalować tylko te funkcje, które rzeczywiście są potrzebne",
    "Płacić tylko za to, co faktycznie wykorzystujesz",
    "Konkurować z dużymi graczami, nie mając własnego zespołu IT"
  ];

  const marketImpact = [
    {
      group: "Przedsiębiorcy",
      impact: "Możliwość testowania pomysłów bez gigantycznych inwestycji"
    },
    {
      group: "Startupy", 
      impact: "Szybsze dojście do product-market fit"
    },
    {
      group: "Korporacje",
      impact: "Możliwość eksperymentowania z nowymi produktami"
    },
    {
      group: "Agencje",
      impact: "Konieczność przewartościowania modeli biznesowych"
    },
    {
      group: "Klienci",
      impact: "Koniec z przepłacaniem za podstawowe rozwiązania"
    },
    {
      group: "Twórcy",
      impact: "AI stawia innowatora na równi z całym zespołem programistów"
    }
  ];

  const whenSoftwareHouseNeeded = [
    "Skalowanie działającego produktu na miliony użytkowników",
    "Bezpieczeństwo aplikacji obsługujących wrażliwe dane",
    "Integracje z legacy systemami korporacyjnymi", 
    "Compliance z restrykcyjnymi regulacjami branżowymi",
    "Optymalizacja wydajności dla krytycznych aplikacji",
    "Architektura rozproszonego systemu z wieloma usługami i mikroserwisami"
  ];

  return (
    <section id="anti-agency" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-responsive-5xl font-space font-bold mb-6 text-gradient">
            💡 Czas przestać przepłacać za mit "wielkiego IT"
          </h2>
          <p className="text-xl text-energy-orange mb-8">Koniec ery, w której niewiedza klienta była biznesowym atutem wykonawcy</p>
        </div>

        {/* SPECTACULAR MANIFEST CONTENT */}
        <div className="relative mb-20 overflow-hidden">
          {/* Epic Background Effects */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-neural-black via-gray-900 to-neural-black"></div>
            <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-gradient-to-br from-energy-orange/30 via-red-500/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-gradient-to-tl from-electric-cyan/20 via-neural-purple/20 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>

          {/* Cinematic Content Layout */}
          <div className="relative z-10 space-y-16">
            
            {/* FUTURISTIC TITLE SECTION */}
            <div className="text-center mb-16">
              <div className="relative">
                {/* Floating Background Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-gradient-to-r from-energy-orange/20 via-electric-cyan/20 to-neural-purple/20 rounded-full blur-3xl animate-pulse"></div>
                
                {/* Main Title */}
                <div className="relative z-10 space-y-8">
                  <h3 className="text-4xl md:text-5xl font-space font-bold">
                    <span className="block text-energy-orange mb-4">WIELKI MIT IT</span>
                    <span className="block text-electric-cyan">RUNĄŁ</span>
                  </h3>
                  
                  {/* AI-Tech Decorative Elements */}
                  <div className="flex justify-center items-center gap-6">
                    <div className="w-10 h-10 bg-gradient-to-br from-energy-orange to-neural-purple rounded-full flex items-center justify-center shadow-lg animate-pulse">
                      <i className="fas fa-microchip text-lg text-white"></i>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="h-0.5 w-16 bg-gradient-to-r from-energy-orange to-electric-cyan rounded-full"></div>
                      <div className="w-3 h-3 bg-electric-cyan rounded-full animate-pulse"></div>
                      <div className="h-0.5 w-8 bg-gradient-to-r from-electric-cyan to-neural-purple rounded-full"></div>
                      <div className="w-2 h-2 bg-neural-purple rounded-full animate-pulse delay-300"></div>
                      <div className="h-0.5 w-16 bg-gradient-to-r from-neural-purple to-matrix-green rounded-full"></div>
                    </div>
                    
                    <div className="w-10 h-10 bg-gradient-to-br from-electric-cyan to-matrix-green rounded-full flex items-center justify-center shadow-lg animate-pulse delay-500">
                      <i className="fas fa-robot text-lg text-white"></i>
                    </div>
                  </div>
                  
                  {/* Tech Pattern */}
                  <div className="flex justify-center">
                    <div className="grid grid-cols-7 gap-1 opacity-40">
                      {[...Array(7)].map((_, i) => (
                        <div key={i} className={`w-2 h-2 rounded-full animate-pulse ${
                          i % 3 === 0 ? 'bg-electric-cyan' : 
                          i % 3 === 1 ? 'bg-neural-purple' : 'bg-matrix-green'
                        }`} style={{animationDelay: `${i * 200}ms`}}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STORY BLOCKS WITH DRAMATIC TYPOGRAPHY */}
            <div className="grid gap-12 max-w-7xl mx-auto">
              
              {/* Block 1: The Problem - Open Design */}
              <div className="relative text-center mb-16">
                <div className="relative">
                  {/* Floating Background Elements */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-gradient-to-r from-energy-orange/15 via-neural-purple/15 to-electric-cyan/15 rounded-full blur-3xl animate-pulse"></div>
                  
                  {/* Main Title */}
                  <div className="relative z-10 space-y-8 mb-12">
                    <h4 className="text-3xl md:text-4xl font-space font-bold text-energy-orange">DAWNA ERA</h4>
                    
                    {/* AI-Tech Decorative Elements */}
                    <div className="flex justify-center items-center gap-6">
                      <div className="w-10 h-10 bg-gradient-to-br from-energy-orange to-neural-purple rounded-full flex items-center justify-center shadow-lg animate-pulse">
                        <i className="fas fa-clock text-lg text-white"></i>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <div className="h-0.5 w-16 bg-gradient-to-r from-energy-orange to-neural-purple rounded-full"></div>
                        <div className="w-3 h-3 bg-neural-purple rounded-full animate-pulse"></div>
                        <div className="h-0.5 w-8 bg-gradient-to-r from-neural-purple to-electric-cyan rounded-full"></div>
                        <div className="w-2 h-2 bg-electric-cyan rounded-full animate-pulse delay-300"></div>
                        <div className="h-0.5 w-16 bg-gradient-to-r from-electric-cyan to-matrix-green rounded-full"></div>
                      </div>
                      
                      <div className="w-10 h-10 bg-gradient-to-br from-electric-cyan to-matrix-green rounded-full flex items-center justify-center shadow-lg animate-pulse delay-500">
                        <i className="fas fa-exclamation text-lg text-white"></i>
                      </div>
                    </div>
                    
                    {/* Tech Pattern */}
                    <div className="flex justify-center">
                      <div className="grid grid-cols-7 gap-1 opacity-30">
                        {[...Array(7)].map((_, i) => (
                          <div key={i} className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                            i % 3 === 0 ? 'bg-energy-orange' : 
                            i % 3 === 1 ? 'bg-neural-purple' : 'bg-electric-cyan'
                          }`} style={{animationDelay: `${i * 150}ms`}}></div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="relative z-10 text-xl text-silver-gray leading-relaxed space-y-8 max-w-5xl mx-auto">
                    <p className="text-2xl font-semibold text-gray-300">
                      Od lat słyszymy, że <span className="text-energy-orange font-bold">stworzenie aplikacji to skomplikowany proces</span>, 
                      który wymaga <span className="text-neural-purple font-bold">sztabu ludzi, kilkudziesięciu tysięcy złotych</span> 
                      i cierpliwości godnej mnicha.
                    </p>
                    
                    <div className="bg-gradient-to-br from-gray-900/50 to-neural-black/50 rounded-2xl p-8 border border-energy-orange/30 backdrop-blur-sm">
                      <p className="text-lg">
                        Sam słyszałem to wielokrotnie – i za każdym razem, gdy tylko jako klient dawałem po sobie poznać, 
                        że <span className="text-energy-orange font-semibold">nie jestem inżynierem IT</span>, 
                        <span className="text-electric-cyan font-bold">ceny szybowały, terminy się rozmywały, a zakres „nagle" się rozszerzał</span>.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Block 2: The Shocking Reality - Open Design */}
              <div className="relative text-center mb-16">
                <div className="relative">
                  {/* Floating Background Elements */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-gradient-to-r from-neural-purple/15 via-electric-cyan/15 to-matrix-green/15 rounded-full blur-3xl animate-pulse"></div>
                  
                  {/* Main Title */}
                  <div className="relative z-10 space-y-8 mb-12">
                    <h4 className="text-3xl md:text-4xl font-space font-bold text-neural-purple">SZOKUJĄCA PRAWDA</h4>
                    
                    {/* AI-Tech Decorative Elements */}
                    <div className="flex justify-center items-center gap-6">
                      <div className="w-10 h-10 bg-gradient-to-br from-neural-purple to-electric-cyan rounded-full flex items-center justify-center shadow-lg animate-pulse">
                        <i className="fas fa-exclamation-triangle text-lg text-white"></i>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <div className="h-0.5 w-16 bg-gradient-to-r from-neural-purple to-electric-cyan rounded-full"></div>
                        <div className="w-3 h-3 bg-electric-cyan rounded-full animate-pulse"></div>
                        <div className="h-0.5 w-8 bg-gradient-to-r from-electric-cyan to-matrix-green rounded-full"></div>
                        <div className="w-2 h-2 bg-matrix-green rounded-full animate-pulse delay-300"></div>
                        <div className="h-0.5 w-16 bg-gradient-to-r from-matrix-green to-energy-orange rounded-full"></div>
                      </div>
                      
                      <div className="w-10 h-10 bg-gradient-to-br from-matrix-green to-energy-orange rounded-full flex items-center justify-center shadow-lg animate-pulse delay-500">
                        <i className="fas fa-bug text-lg text-white"></i>
                      </div>
                    </div>
                    
                    {/* Tech Pattern */}
                    <div className="flex justify-center">
                      <div className="grid grid-cols-7 gap-1 opacity-30">
                        {[...Array(7)].map((_, i) => (
                          <div key={i} className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                            i % 3 === 0 ? 'bg-neural-purple' : 
                            i % 3 === 1 ? 'bg-electric-cyan' : 'bg-matrix-green'
                          }`} style={{animationDelay: `${i * 150}ms`}}></div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="relative z-10 max-w-5xl mx-auto space-y-8">
                    <div className="bg-gradient-to-br from-gray-900/50 to-neural-black/50 rounded-2xl p-8 border border-neural-purple/30 backdrop-blur-sm">
                      <p className="text-3xl font-space font-bold text-electric-cyan mb-4">
                        4 TYGODNIE → 4 MIESIĄCE
                      </p>
                      <p className="text-xl text-silver-gray leading-relaxed">
                        Aplikacja, która miała być gotowa w cztery tygodnie, finalnie <span className="text-neural-purple font-semibold">"kodowała się" przez cztery miesiące</span>. 
                      </p>
                      <div className="mt-6 p-4 bg-gradient-to-r from-neural-purple/20 to-electric-cyan/20 rounded-xl">
                        <p className="text-2xl font-bold text-holo">
                          A KOSZTOWAŁA JAK UŻYWANE VOLVO Z 2020!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Block 3: The Corrupt Practice - Open Design */}
              <div className="relative text-center mb-16">
                <div className="relative">
                  {/* Floating Background Elements */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-gradient-to-r from-energy-orange/15 via-neural-purple/15 to-electric-cyan/15 rounded-full blur-3xl animate-pulse"></div>
                  
                  {/* Main Title */}
                  <div className="relative z-10 space-y-8 mb-12">
                    <h4 className="text-3xl md:text-4xl font-space font-bold text-energy-orange">NORMA BRANŻY</h4>
                    
                    {/* AI-Tech Decorative Elements */}
                    <div className="flex justify-center items-center gap-6">
                      <div className="w-10 h-10 bg-gradient-to-br from-energy-orange to-neural-purple rounded-full flex items-center justify-center shadow-lg animate-pulse">
                        <i className="fas fa-server text-lg text-white"></i>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <div className="h-0.5 w-16 bg-gradient-to-r from-energy-orange to-neural-purple rounded-full"></div>
                        <div className="w-3 h-3 bg-neural-purple rounded-full animate-pulse"></div>
                        <div className="h-0.5 w-8 bg-gradient-to-r from-neural-purple to-electric-cyan rounded-full"></div>
                        <div className="w-2 h-2 bg-electric-cyan rounded-full animate-pulse delay-300"></div>
                        <div className="h-0.5 w-16 bg-gradient-to-r from-electric-cyan to-matrix-green rounded-full"></div>
                      </div>
                      
                      <div className="w-10 h-10 bg-gradient-to-br from-electric-cyan to-matrix-green rounded-full flex items-center justify-center shadow-lg animate-pulse delay-500">
                        <i className="fas fa-code text-lg text-white"></i>
                      </div>
                    </div>
                    
                    {/* Tech Pattern */}
                    <div className="flex justify-center">
                      <div className="grid grid-cols-7 gap-1 opacity-30">
                        {[...Array(7)].map((_, i) => (
                          <div key={i} className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                            i % 3 === 0 ? 'bg-energy-orange' : 
                            i % 3 === 1 ? 'bg-neural-purple' : 'bg-electric-cyan'
                          }`} style={{animationDelay: `${i * 150}ms`}}></div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="relative z-10 max-w-5xl mx-auto">
                    <div className="bg-gradient-to-br from-gray-900/50 to-neural-black/50 rounded-2xl p-8 border border-energy-orange/30 backdrop-blur-sm">
                      <div className="text-center space-y-6">
                        <div className="text-2xl font-bold text-silver-gray mb-6">
                          Praktyka bazowania na <span className="text-energy-orange font-black">NIEWIEDZY KLIENTA</span> to niestety norma:
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="bg-neural-purple/10 border border-neural-purple/30 rounded-xl p-4">
                            <p className="text-neural-purple font-bold">"Nie zna Pan Reacta?"</p>
                          </div>
                          <div className="bg-electric-cyan/10 border border-electric-cyan/30 rounded-xl p-4">
                            <p className="text-electric-cyan font-bold">"Angulara?"</p>
                          </div>
                          <div className="bg-energy-orange/10 border border-energy-orange/30 rounded-xl p-4">
                            <p className="text-energy-orange font-bold">"Co to middleware?"</p>
                          </div>
                        </div>
                        
                        <div className="bg-gradient-to-r from-energy-orange via-neural-purple to-electric-cyan p-1 rounded-2xl">
                          <div className="bg-neural-black rounded-2xl px-8 py-6">
                            <p className="text-3xl font-space font-black text-holo">
                              = WYCENA 5x WYŻSZA
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* REVOLUTIONARY NEW ERA SECTION */}
        <div className="relative mb-20 overflow-hidden">
          {/* Epic Background Effects */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-neural-black via-electric-cyan/5 to-neural-black"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-electric-cyan/20 via-neural-purple/20 to-matrix-green/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-br from-matrix-green/30 via-electric-cyan/30 to-transparent rounded-full blur-2xl animate-pulse delay-700"></div>
          </div>

          {/* OPEN REVOLUTIONARY STATEMENT */}
          <div className="relative z-10 text-center mb-16">
            <div className="relative">
              {/* Floating Background Elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-40 bg-gradient-to-r from-electric-cyan/15 via-matrix-green/15 to-neural-purple/15 rounded-full blur-3xl animate-pulse"></div>
              
              {/* Main Title */}
              <div className="relative z-10 space-y-8">
                <h3 className="text-4xl md:text-5xl font-space font-bold">
                  <span className="block text-electric-cyan mb-4">XXI WIEK</span>
                  <span className="block text-matrix-green">NAPRAWDĘ</span>
                </h3>
                
                {/* AI Revolution Decorative Elements */}
                <div className="flex justify-center items-center gap-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-electric-cyan to-matrix-green rounded-full flex items-center justify-center shadow-lg animate-pulse">
                    <i className="fas fa-rocket text-xl text-white"></i>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="h-0.5 w-20 bg-gradient-to-r from-electric-cyan to-matrix-green rounded-full"></div>
                    <div className="w-4 h-4 bg-matrix-green rounded-full animate-pulse"></div>
                    <div className="h-0.5 w-12 bg-gradient-to-r from-matrix-green to-neural-purple rounded-full"></div>
                    <div className="w-3 h-3 bg-neural-purple rounded-full animate-pulse delay-300"></div>
                    <div className="h-0.5 w-20 bg-gradient-to-r from-neural-purple to-electric-cyan rounded-full"></div>
                  </div>
                  
                  <div className="w-12 h-12 bg-gradient-to-br from-matrix-green to-neural-purple rounded-full flex items-center justify-center shadow-lg animate-pulse delay-500">
                    <i className="fas fa-bolt text-xl text-white"></i>
                  </div>
                </div>
                
                {/* Tech Circuit Pattern */}
                <div className="flex justify-center">
                  <div className="grid grid-cols-9 gap-1 opacity-30">
                    {[...Array(9)].map((_, i) => (
                      <div key={i} className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                        i % 4 === 0 ? 'bg-electric-cyan' : 
                        i % 4 === 1 ? 'bg-matrix-green' : 
                        i % 4 === 2 ? 'bg-neural-purple' : 'bg-energy-orange'
                      }`} style={{animationDelay: `${i * 150}ms`}}></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Revolutionary Content Block */}
          <div className="max-w-7xl mx-auto">
            <div className="group relative">
              <div className="absolute -inset-8 bg-gradient-to-r from-electric-cyan/30 via-matrix-green/30 to-neural-purple/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="relative bg-gradient-to-br from-electric-cyan/10 to-matrix-green/10 rounded-3xl p-16 border-2 border-electric-cyan/50 hover:border-electric-cyan/80 transition-all duration-500">
                
                <div className="text-center space-y-12">
                  <div className="flex justify-center items-center gap-6 mb-12">
                    <div className="w-20 h-20 bg-gradient-to-br from-neural-purple to-electric-cyan rounded-full flex items-center justify-center shadow-2xl shadow-neural-purple/50 animate-pulse">
                      <i className="fas fa-brain text-3xl text-white"></i>
                    </div>
                    <h4 className="text-4xl font-space font-black text-electric-cyan">NOWA ERA AI</h4>
                    <div className="w-20 h-20 bg-gradient-to-br from-electric-cyan to-matrix-green rounded-full flex items-center justify-center shadow-2xl shadow-electric-cyan/50 animate-pulse delay-500">
                      <i className="fas fa-microchip text-3xl text-white"></i>
                    </div>
                  </div>
                  
                  <div className="grid lg:grid-cols-2 gap-8">
                    {/* Revolution Statement */}
                    <div className="bg-gradient-to-br from-gray-900/90 to-neural-black/90 rounded-2xl p-8 border border-electric-cyan/30">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-electric-cyan to-matrix-green rounded-full flex items-center justify-center">
                          <i className="fas fa-robot text-xl text-white"></i>
                        </div>
                        <h5 className="text-2xl font-space font-bold text-electric-cyan">REWOLUCJA AI</h5>
                      </div>
                      <p className="text-lg text-silver-gray leading-relaxed">
                        Rewolucja <span className="text-electric-cyan font-bold">sztucznej inteligencji</span> i narzędzi 
                        <span className="text-matrix-green font-bold"> VIBE Coding</span> sprawiła, że mit „wielkiego IT" 
                        <span className="text-neural-purple font-bold"> został zdemolowany</span>.
                      </p>
                    </div>

                    {/* Cost Revolution */}
                    <div className="bg-gradient-to-br from-gray-900/90 to-neural-black/90 rounded-2xl p-8 border border-matrix-green/30">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-matrix-green to-electric-cyan rounded-full flex items-center justify-center">
                          <i className="fas fa-chart-line text-xl text-white"></i>
                        </div>
                        <h5 className="text-2xl font-space font-bold text-matrix-green">KOSZT SPADŁ</h5>
                      </div>
                      <p className="text-lg text-silver-gray leading-relaxed">
                        Zamiast płacić <span className="text-energy-orange font-bold">30–70 tys. zł</span> agencji 
                        za proste MVP, można stworzyć <span className="text-matrix-green font-bold">pełnoprawną aplikację</span> 
                        samodzielnie – za <span className="text-electric-cyan font-bold">2 000 - 4 000 zł</span>.
                      </p>
                    </div>
                  </div>

                  {/* Dramatic Price Comparison */}
                  <div className="bg-gradient-to-br from-neural-black/90 to-gray-900/90 rounded-2xl p-12 border-2 border-gradient">
                    <div className="grid md:grid-cols-3 gap-8 items-center">
                      <div className="text-center">
                        <div className="text-6xl font-space font-black text-energy-orange mb-4">70 000 zł</div>
                        <div className="text-lg text-silver-gray">TRADYCYJNE IT</div>
                      </div>
                      
                      <div className="flex justify-center items-center">
                        <div className="w-16 h-16 bg-gradient-to-r from-electric-cyan via-neural-purple to-matrix-green rounded-full flex items-center justify-center shadow-2xl animate-spin-slow">
                          <i className="fas fa-robot text-2xl text-white"></i>
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-6xl font-space font-black text-matrix-green mb-4">4 000 zł</div>
                        <div className="text-lg text-silver-gray">AI CODING</div>
                      </div>
                    </div>
                    
                    <div className="mt-8 text-center">
                      <div className="bg-gradient-to-r from-matrix-green via-electric-cyan to-matrix-green p-1 rounded-2xl inline-block">
                        <div className="bg-neural-black rounded-2xl px-8 py-4">
                          <p className="text-3xl font-space font-black text-holo">
                            OSZCZĘDNOŚĆ: 95%
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI-POWERED COMPARISON SECTION */}
        <div className="relative mb-20 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-gradient-to-br from-neural-purple/20 via-electric-cyan/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-gradient-to-tl from-matrix-green/20 via-neural-purple/20 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-4xl font-space font-bold mb-8 text-holo">
                EWOLUCJA IT
              </h3>
              <div className="flex justify-center items-center gap-6">
                <div className="w-12 h-12 bg-gradient-to-br from-energy-orange to-neural-purple rounded-full flex items-center justify-center animate-pulse">
                  <i className="fas fa-history text-xl text-white"></i>
                </div>
                <div className="h-1 w-24 bg-gradient-to-r from-energy-orange to-matrix-green rounded-full"></div>
                <div className="w-16 h-16 bg-gradient-to-br from-electric-cyan to-matrix-green rounded-full flex items-center justify-center shadow-2xl">
                  <i className="fas fa-robot text-2xl text-white"></i>
                </div>
                <div className="h-1 w-24 bg-gradient-to-r from-matrix-green to-electric-cyan rounded-full"></div>
                <div className="w-12 h-12 bg-gradient-to-br from-matrix-green to-electric-cyan rounded-full flex items-center justify-center animate-pulse delay-500">
                  <i className="fas fa-microchip text-xl text-white"></i>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Legacy IT Block */}
              <div className="group relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-energy-orange/30 to-neural-purple/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                <div className="relative bg-gradient-to-br from-gray-900/95 to-energy-orange/10 rounded-3xl p-8 border-2 border-energy-orange/50 hover:border-energy-orange/80 transition-all duration-500">
                  
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-energy-orange to-neural-purple rounded-full flex items-center justify-center shadow-2xl">
                      <i className="fas fa-building text-2xl text-white"></i>
                    </div>
                    <h4 className="text-3xl font-space font-bold text-energy-orange">LEGACY IT</h4>
                  </div>
                  
                  <div className="space-y-6">
                    {oldVsNew.map((item, index) => (
                      <div key={index} className="bg-neural-black/50 rounded-xl p-4 border border-energy-orange/30">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-6 h-6 bg-energy-orange rounded-full flex items-center justify-center">
                            <i className="fas fa-times text-xs text-white"></i>
                          </div>
                          <span className="text-lg font-semibold text-energy-orange">{item.aspect}</span>
                        </div>
                        <p className="text-silver-gray ml-9">{item.old}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* AI-Powered Block */}
              <div className="group relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-electric-cyan/30 to-matrix-green/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                <div className="relative bg-gradient-to-br from-gray-900/95 to-matrix-green/10 rounded-3xl p-8 border-2 border-matrix-green/50 hover:border-matrix-green/80 transition-all duration-500">
                  
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-electric-cyan to-matrix-green rounded-full flex items-center justify-center shadow-2xl shadow-electric-cyan/50 animate-pulse">
                      <i className="fas fa-brain text-2xl text-white"></i>
                    </div>
                    <h4 className="text-3xl font-space font-bold text-matrix-green">AI CODING</h4>
                  </div>
                  
                  <div className="space-y-6">
                    {oldVsNew.map((item, index) => (
                      <div key={index} className="bg-neural-black/50 rounded-xl p-4 border border-matrix-green/30">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-6 h-6 bg-matrix-green rounded-full flex items-center justify-center">
                            <i className="fas fa-check text-xs text-white"></i>
                          </div>
                          <span className="text-lg font-semibold text-matrix-green">{item.aspect}</span>
                        </div>
                        <p className="text-silver-gray ml-9">{item.new}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI BARRIERS ELIMINATED */}
        <div className="relative mb-20 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-gradient-to-br from-electric-cyan/20 via-matrix-green/20 to-transparent rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-gradient-to-tl from-neural-purple/20 via-electric-cyan/20 to-transparent rounded-full blur-2xl animate-pulse delay-700"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto text-center">
            <h3 className="text-3xl md:text-4xl font-space font-bold mb-12 text-electric-cyan">
              BARIERY PRZEŁAMANE
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {barriersBreached.map((barrier, index) => (
                <div key={index} className="group relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-electric-cyan/30 to-matrix-green/30 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-900/95 to-neural-black/95 rounded-2xl p-8 border border-electric-cyan/30 hover:border-electric-cyan/60 transition-all duration-300">
                    <div className="w-16 h-16 bg-gradient-to-br from-electric-cyan to-matrix-green rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <i className={`${barrier.icon} text-2xl text-white`}></i>
                    </div>
                    <h4 className="text-xl font-space font-semibold mb-4 text-electric-cyan">{barrier.title}</h4>
                    <p className="text-silver-gray leading-relaxed">{barrier.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI-POWERED REALITY */}
        <div className="relative mb-20 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-neural-purple/20 via-electric-cyan/20 to-matrix-green/20 rounded-full blur-3xl animate-pulse"></div>
          </div>

          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-space font-bold mb-8 text-neural-purple">
                NOWA RZECZYWISTOŚĆ AI
              </h3>
              <p className="text-xl text-silver-gray mb-8">
                Dziś, jeśli masz <span className="text-electric-cyan font-semibold">pomysł</span> i potrafisz go 
                <span className="text-matrix-green font-semibold"> jasno opisać</span>, możesz:
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-gray-900/95 to-neural-black/95 rounded-3xl p-12 border-2 border-neural-purple/50">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {newReality.map((reality, index) => (
                  <div key={index} className="group flex items-center bg-neural-black/50 rounded-xl p-4 border border-neural-purple/30 hover:border-neural-purple/60 transition-all duration-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-neural-purple to-electric-cyan rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <i className="fas fa-check text-sm text-white"></i>
                    </div>
                    <span className="text-ghost-white group-hover:text-electric-cyan transition-colors duration-300">{reality}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* MARKET TRANSFORMATION */}
        <div className="relative mb-20 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-br from-matrix-green/20 via-electric-cyan/20 to-transparent rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-gradient-to-tl from-neural-purple/20 via-matrix-green/20 to-transparent rounded-full blur-2xl animate-pulse delay-1000"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-4xl font-space font-bold mb-8 text-matrix-green">
                WPŁYW NA RYNEK
              </h3>
              <div className="flex justify-center items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-matrix-green to-electric-cyan rounded-full flex items-center justify-center">
                  <i className="fas fa-chart-line text-xl text-white"></i>
                </div>
                <div className="h-1 w-20 bg-gradient-to-r from-matrix-green to-electric-cyan rounded-full"></div>
                <div className="w-8 h-8 bg-electric-cyan rounded-full animate-pulse"></div>
                <div className="h-1 w-20 bg-gradient-to-r from-electric-cyan to-matrix-green rounded-full"></div>
                <div className="w-12 h-12 bg-gradient-to-br from-electric-cyan to-matrix-green rounded-full flex items-center justify-center">
                  <i className="fas fa-rocket text-xl text-white"></i>
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {marketImpact.map((impact, index) => (
                <div key={index} className="group relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-matrix-green/30 to-electric-cyan/30 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-900/95 to-neural-black/95 rounded-2xl p-8 border border-matrix-green/30 hover:border-matrix-green/60 transition-all duration-300 h-full">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-br from-matrix-green to-electric-cyan rounded-full flex items-center justify-center">
                        <i className="fas fa-users text-lg text-white"></i>
                      </div>
                      <h4 className="text-xl font-space font-semibold text-matrix-green">Dla {impact.group}</h4>
                    </div>
                    <p className="text-silver-gray leading-relaxed">{impact.impact}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ENTERPRISE SCENARIOS */}
        <div className="relative mb-20 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-energy-orange/20 via-neural-purple/20 to-electric-cyan/20 rounded-full blur-3xl animate-pulse"></div>
          </div>

          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-space font-bold mb-8 text-energy-orange">
                KIEDY POTRZEBUJESZ EKSPERTÓW
              </h3>
              <div className="flex justify-center items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-energy-orange to-neural-purple rounded-full flex items-center justify-center">
                  <i className="fas fa-building text-xl text-white"></i>
                </div>
                <div className="h-1 w-16 bg-gradient-to-r from-energy-orange to-neural-purple rounded-full"></div>
                <div className="w-8 h-8 bg-neural-purple rounded-full animate-pulse"></div>
                <div className="h-1 w-16 bg-gradient-to-r from-neural-purple to-energy-orange rounded-full"></div>
                <div className="w-12 h-12 bg-gradient-to-br from-neural-purple to-energy-orange rounded-full flex items-center justify-center">
                  <i className="fas fa-shield-alt text-xl text-white"></i>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-gray-900/95 to-neural-black/95 rounded-3xl p-12 border-2 border-energy-orange/50">
              <p className="text-xl text-silver-gray mb-12 text-center leading-relaxed">
                Nie mówię, że agencje i software house'y są niepotrzebne. Są sytuacje, 
                gdzie ich <span className="text-energy-orange font-semibold">doświadczenie jest niezbędne</span>:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {whenSoftwareHouseNeeded.map((need, index) => (
                  <div key={index} className="flex items-start bg-neural-black/50 rounded-xl p-6 border border-energy-orange/30">
                    <div className="w-8 h-8 bg-gradient-to-br from-energy-orange to-neural-purple rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <i className="fas fa-cog text-sm text-white"></i>
                    </div>
                    <span className="text-ghost-white leading-relaxed">{need}</span>
                  </div>
                ))}
              </div>
              
              <div className="text-center">
                <div className="bg-gradient-to-r from-energy-orange via-neural-purple to-electric-cyan p-1 rounded-2xl inline-block">
                  <div className="bg-neural-black rounded-2xl px-8 py-4">
                    <p className="text-2xl font-space font-bold text-holo">
                      ALE TO PRZYCHODZI PÓŹNIEJ. NIE NA POCZĄTKU.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Epic Final Mission Section */}
        <div className="relative">
          {/* Spectacular Background Effects */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-electric-cyan/40 via-neural-purple/30 to-matrix-green/40 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-energy-orange/40 via-electric-cyan/30 to-neural-purple/40 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-gradient-to-r from-electric-cyan/20 via-neural-purple/20 to-matrix-green/20 rounded-full blur-3xl"></div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 text-center">
            {/* Gigantic Mission Title */}
            <div className="mb-16">
              <div className="flex justify-center items-center gap-6 mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-electric-cyan to-electric-cyan/70 rounded-full flex items-center justify-center shadow-2xl shadow-electric-cyan/50 animate-bounce">
                  <i className="fas fa-bullseye text-4xl text-white"></i>
                </div>
                <div className="w-32 h-32 bg-gradient-to-br from-neural-purple to-neural-purple/70 rounded-3xl flex items-center justify-center shadow-2xl shadow-neural-purple/50">
                  <i className="fas fa-rocket text-5xl text-white"></i>
                </div>
                <div className="w-24 h-24 bg-gradient-to-br from-matrix-green to-matrix-green/70 rounded-full flex items-center justify-center shadow-2xl shadow-matrix-green/50 animate-bounce delay-500">
                  <i className="fas fa-star text-4xl text-white"></i>
                </div>
              </div>
              
              <h3 className="text-6xl md:text-7xl font-space font-black mb-8">
                <span className="block text-electric-cyan mb-4">MOJA</span>
                <span className="block text-holo">MISJA</span>
              </h3>
              
              <div className="flex justify-center items-center gap-6 mb-12">
                <div className="h-2 w-32 bg-gradient-to-r from-transparent via-electric-cyan to-neural-purple rounded-full"></div>
                <div className="w-6 h-6 bg-neural-purple rounded-full animate-pulse"></div>
                <div className="h-2 w-48 bg-gradient-to-r from-neural-purple via-matrix-green to-energy-orange rounded-full"></div>
                <div className="w-6 h-6 bg-matrix-green rounded-full animate-pulse"></div>
                <div className="h-2 w-32 bg-gradient-to-r from-energy-orange via-electric-cyan to-transparent rounded-full"></div>
              </div>
            </div>

            {/* Mission Content Cards */}
            <div className="grid lg:grid-cols-2 gap-12 mb-16 max-w-7xl mx-auto">
              {/* Empowerment Card */}
              <div className="group relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-electric-cyan/30 to-neural-purple/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                <div className="relative bg-gradient-to-br from-gray-900/95 to-neural-black/95 rounded-3xl p-10 border-2 border-electric-cyan/50 hover:border-electric-cyan/80 transition-all duration-500 h-full">
                  <div className="flex items-center justify-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-electric-cyan to-neural-purple rounded-full flex items-center justify-center shadow-2xl shadow-electric-cyan/40">
                      <i className="fas fa-hand-holding-heart text-3xl text-white"></i>
                    </div>
                  </div>
                  
                  <h4 className="text-2xl font-space font-bold text-electric-cyan mb-6 text-center">
                    Wybór dla Każdego
                  </h4>
                  
                  <div className="text-lg text-silver-gray leading-relaxed space-y-4">
                    <p>
                      Chcę, żeby każdy przedsiębiorca <span className="text-electric-cyan font-semibold">wiedział, że ma wybór</span>. 
                      Że nie musi zaczynać od <span className="text-energy-orange font-bold">50-tysięcznej wyceny za MVP</span>, które może nie sprawdzić się na rynku.
                    </p>
                    <p>
                      Może zacząć <span className="text-matrix-green font-semibold">mądrze</span> – przetestować pomysł 
                      za ułamek kosztów, zwalidować go z użytkownikami, a dopiero potem inwestować 
                      w profesjonalne skalowanie.
                    </p>
                  </div>
                </div>
              </div>

              {/* Future Vision Card */}
              <div className="group relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-matrix-green/30 to-energy-orange/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                <div className="relative bg-gradient-to-br from-gray-900/95 to-neural-black/95 rounded-3xl p-10 border-2 border-matrix-green/50 hover:border-matrix-green/80 transition-all duration-500 h-full">
                  <div className="flex items-center justify-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-matrix-green to-energy-orange rounded-full flex items-center justify-center shadow-2xl shadow-matrix-green/40">
                      <i className="fas fa-globe text-3xl text-white"></i>
                    </div>
                  </div>
                  
                  <h4 className="text-2xl font-space font-bold text-matrix-green mb-6 text-center">
                    Przyszłość Należy do Działających
                  </h4>
                  
                  <div className="text-lg text-silver-gray leading-relaxed space-y-4">
                    <p>
                      Czasy, w których <span className="text-energy-orange font-semibold">niewiedza klienta była biznesowym atutem wykonawcy</span> – <span className="text-neural-purple font-bold">kończą się</span>.
                    </p>
                    <p>
                      Dziś, jeśli jesteś <span className="text-matrix-green font-semibold">przedsiębiorczy, zdeterminowany i masz pomysł</span> 
                      – <span className="text-matrix-green font-semibold">możesz go wdrożyć samodzielnie</span>, za <span className="text-electric-cyan font-bold">ułamek kosztów</span>, 
                      które jeszcze 3 lata temu były standardem.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Epic Final Call to Action */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-electric-cyan/20 via-neural-purple/20 to-matrix-green/20 rounded-3xl blur-3xl animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-gray-900/90 to-neural-black/90 rounded-3xl p-16 border-2 border-gradient">
                <div className="text-center space-y-8">
                  <div className="flex justify-center items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-energy-orange to-neural-purple rounded-full flex items-center justify-center shadow-2xl shadow-energy-orange/50 animate-pulse">
                      <i className="fas fa-fire text-2xl text-white"></i>
                    </div>
                    <div className="w-20 h-20 bg-gradient-to-br from-electric-cyan to-neural-purple rounded-full flex items-center justify-center shadow-2xl shadow-electric-cyan/50">
                      <i className="fas fa-bolt text-3xl text-white"></i>
                    </div>
                    <div className="w-16 h-16 bg-gradient-to-br from-matrix-green to-energy-orange rounded-full flex items-center justify-center shadow-2xl shadow-matrix-green/50 animate-pulse delay-300">
                      <i className="fas fa-rocket text-2xl text-white"></i>
                    </div>
                  </div>
                  
                  <h4 className="text-4xl md:text-6xl font-space font-black text-holo mb-8">
                    NIE PYTAJ "CZY SIĘ DA"
                  </h4>
                  
                  <div className="bg-gradient-to-r from-electric-cyan via-neural-purple to-matrix-green p-1 rounded-2xl inline-block">
                    <div className="bg-neural-black rounded-2xl px-12 py-6">
                      <p className="text-5xl md:text-6xl font-space font-black text-holo">
                        ZRÓB TO.
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
                    <div className="bg-electric-cyan/10 border border-electric-cyan/30 rounded-xl p-6">
                      <div className="text-3xl font-bold text-electric-cyan mb-2">DZIŚ</div>
                      <div className="text-sm text-silver-gray">Zacznij swój projekt</div>
                    </div>
                    <div className="bg-neural-purple/10 border border-neural-purple/30 rounded-xl p-6">
                      <div className="text-3xl font-bold text-neural-purple mb-2">JUTRO</div>
                      <div className="text-sm text-silver-gray">Testuj z użytkownikami</div>
                    </div>
                    <div className="bg-matrix-green/10 border border-matrix-green/30 rounded-xl p-6">
                      <div className="text-3xl font-bold text-matrix-green mb-2">PRZYSZŁOŚĆ</div>
                      <div className="text-sm text-silver-gray">Skaluj sukcesy</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}