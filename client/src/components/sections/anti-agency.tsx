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
    }
  ];

  const newReality = [
    "Stworzyć działającą aplikację w weekend",
    "Przetestować ją na realnych użytkownikach w następnym tygodniu", 
    "Iterować i rozwijać na podstawie feedbacku",
    "Skalować tylko te funkcje, które rzeczywiście są potrzebne",
    "Płacić tylko za to, co faktycznie wykorzystujesz"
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
    }
  ];

  const whenSoftwareHouseNeeded = [
    "Skalowanie działającego produktu na miliony użytkowników",
    "Bezpieczeństwo aplikacji obsługujących wrażliwe dane",
    "Integracje z legacy systemami korporacyjnymi", 
    "Compliance z restrykcyjnymi regulacjami branżowymi",
    "Optymalizacja wydajności dla krytycznych aplikacji"
  ];

  return (
    <section id="anti-agency" className="py-20 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* GIGANTYCZNY SPEKTAKULARNY NAGŁÓWEK */}
        <div className="relative mb-32">
          {/* Mega Background Effects */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/6 w-[500px] h-[300px] bg-gradient-to-br from-energy-orange/40 via-electric-cyan/30 to-neural-purple/40 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/6 w-[600px] h-[400px] bg-gradient-to-tl from-matrix-green/40 via-electric-cyan/30 to-energy-orange/40 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1400px] h-[800px] bg-gradient-to-r from-electric-cyan/15 via-neural-purple/15 to-matrix-green/15 rounded-full blur-3xl"></div>
          </div>

          {/* MEGA Icons Array */}
          <div className="flex justify-center items-center gap-12 mb-16">
            <div className="w-40 h-40 bg-gradient-to-br from-energy-orange to-red-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-energy-orange/50 animate-bounce transform hover:scale-110 transition-all duration-500">
              <i className="fas fa-lightbulb text-8xl text-white drop-shadow-2xl"></i>
            </div>
            <div className="w-48 h-48 bg-gradient-to-br from-electric-cyan to-blue-500 rounded-full flex items-center justify-center shadow-2xl shadow-electric-cyan/50 animate-pulse">
              <i className="fas fa-ban text-9xl text-white drop-shadow-2xl"></i>
            </div>
            <div className="w-40 h-40 bg-gradient-to-br from-matrix-green to-green-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-matrix-green/50 animate-bounce delay-500 transform hover:scale-110 transition-all duration-500">
              <i className="fas fa-fist-raised text-8xl text-white drop-shadow-2xl"></i>
            </div>
          </div>

          {/* GIGANTYCZNY TYTUŁ */}
          <div className="text-center">
            <h2 className="text-responsive-5xl font-space font-bold mb-8 text-gradient">
              💡 Czas przestać przepłacać za mit "wielkiego IT"
            </h2>

            {/* Dekoracyjna linia */}
            <div className="flex justify-center items-center gap-8 mb-12">
              <div className="h-2 w-60 bg-gradient-to-r from-transparent via-energy-orange to-electric-cyan rounded-full animate-pulse"></div>
              <div className="w-12 h-12 bg-electric-cyan rounded-full animate-ping shadow-2xl shadow-electric-cyan/50"></div>
              <div className="h-2 w-80 bg-gradient-to-r from-electric-cyan via-neural-purple to-matrix-green rounded-full"></div>
              <div className="w-12 h-12 bg-matrix-green rounded-full animate-ping shadow-2xl shadow-matrix-green/50 delay-500"></div>
              <div className="h-2 w-60 bg-gradient-to-r from-matrix-green via-energy-orange to-transparent rounded-full animate-pulse"></div>
            </div>

            <p className="text-3xl md:text-4xl font-space font-bold text-neural-purple max-w-7xl mx-auto leading-tight drop-shadow-xl">
              Koniec ery, w której niewiedza klienta była 
              <span className="text-energy-orange"> biznesowym atutem</span> wykonawcy
            </p>
          </div>
        </div>

        {/* SPEKTAKULARNE MEGA MODUŁY PROBLEMÓW */}
        <div className="grid xl:grid-cols-3 gap-16 mb-32">
          {/* Problem 1 - Mega Card */}
          <div className="group relative">
            <div className="absolute -inset-8 bg-gradient-to-r from-energy-orange/30 to-red-500/30 rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
            <div className="relative bg-gradient-to-br from-gray-900/95 to-neural-black/95 rounded-3xl p-12 border-2 border-energy-orange/40 hover:border-energy-orange/80 transition-all duration-500 transform hover:scale-105">
              <div className="flex items-center justify-center mb-12">
                <div className="w-36 h-36 bg-gradient-to-br from-energy-orange to-red-500 rounded-full flex items-center justify-center shadow-2xl shadow-energy-orange/50">
                  <i className="fas fa-exclamation-triangle text-7xl text-white"></i>
                </div>
              </div>
              
              <h3 className="text-4xl font-space font-black text-energy-orange mb-8 text-center">
                STARY ŚWIAT
              </h3>
              
              <div className="space-y-8 text-xl text-silver-gray leading-relaxed">
                <div className="bg-red-900/20 border border-red-500/30 rounded-2xl p-8">
                  <h4 className="text-red-300 font-bold text-2xl mb-6">Typowy scenariusz:</h4>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <i className="fas fa-clock text-red-400 text-2xl mr-4"></i>
                      <span>4 tygodnie → <span className="font-bold text-red-400">4 miesiące</span></span>
                    </div>
                    <div className="flex items-center">
                      <i className="fas fa-money-bill text-red-400 text-2xl mr-4"></i>
                      <span>Cena jak <span className="font-bold text-red-400">Volvo z 2020</span></span>
                    </div>
                    <div className="flex items-center">
                      <i className="fas fa-chart-line text-red-400 text-2xl mr-4"></i>
                      <span>Zakres <span className="font-bold text-red-400">"nagle" się rozszerzał</span></span>
                    </div>
                  </div>
                </div>

                <div className="text-center p-6 bg-energy-orange/10 rounded-xl border border-energy-orange/30">
                  <p className="text-2xl font-bold text-energy-orange">
                    "Nie zna Pan Reacta?"
                  </p>
                  <p className="text-lg text-red-300 mt-2">
                    = można wycenić <span className="font-bold">5x wyżej</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Revolution Arrow */}
          <div className="flex items-center justify-center xl:col-span-1 hidden xl:block">
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-r from-electric-cyan to-matrix-green rounded-full flex items-center justify-center shadow-2xl shadow-electric-cyan/50 animate-pulse mb-8">
                <i className="fas fa-arrow-right text-6xl text-white"></i>
              </div>
              <p className="text-3xl font-space font-bold text-holo animate-pulse">
                REWOLUCJA
              </p>
              <p className="text-xl text-electric-cyan font-semibold">
                AI & VIBE
              </p>
            </div>
          </div>

          {/* Solution - Mega Card */}
          <div className="group relative">
            <div className="absolute -inset-8 bg-gradient-to-r from-electric-cyan/30 to-matrix-green/30 rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
            <div className="relative bg-gradient-to-br from-gray-900/95 to-neural-black/95 rounded-3xl p-12 border-2 border-matrix-green/40 hover:border-matrix-green/80 transition-all duration-500 transform hover:scale-105">
              <div className="flex items-center justify-center mb-12">
                <div className="w-36 h-36 bg-gradient-to-br from-electric-cyan to-matrix-green rounded-full flex items-center justify-center shadow-2xl shadow-matrix-green/50">
                  <i className="fas fa-rocket text-7xl text-white"></i>
                </div>
              </div>
              
              <h3 className="text-4xl font-space font-black text-matrix-green mb-8 text-center">
                NOWA ERA
              </h3>
              
              <div className="space-y-8 text-xl text-silver-gray leading-relaxed">
                <div className="bg-matrix-green/10 border border-matrix-green/30 rounded-2xl p-8">
                  <h4 className="text-matrix-green font-bold text-2xl mb-8 text-center">Nowa rzeczywistość:</h4>
                  
                  <div className="grid grid-cols-2 gap-8">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
                        <i className="fas fa-times text-3xl text-white"></i>
                      </div>
                      <div className="text-4xl font-bold text-red-400 mb-2">30-70k zł</div>
                      <div className="text-sm text-red-300">Stary model</div>
                      <div className="text-xs text-red-200">Software House</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-24 h-24 bg-gradient-to-br from-matrix-green to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
                        <i className="fas fa-check text-3xl text-white"></i>
                      </div>
                      <div className="text-4xl font-bold text-matrix-green mb-2">2-4k zł</div>
                      <div className="text-sm text-matrix-green">VIBE Coding</div>
                      <div className="text-xs text-silver-gray">Pełnoprawne MVP</div>
                    </div>
                  </div>
                </div>

                <div className="text-center p-6 bg-matrix-green/10 rounded-xl border border-matrix-green/30">
                  <p className="text-3xl font-bold text-holo mb-4">
                    🚀 XXI WIEK NAPRAWDĘ NADSZEDŁ!
                  </p>
                  <p className="text-lg text-matrix-green">
                    Mit "wielkiego IT" <span className="font-bold">runął jak domek z kart</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison: Old vs New */}
        <div className="mb-16">
          <h3 className="text-responsive-3xl font-space font-bold mb-12 text-center text-holo">Porównanie: Dawniej vs. Dziś</h3>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="card-holo rounded-xl p-6">
              <h4 className="text-xl font-space font-semibold mb-6 text-energy-orange flex items-center">
                <i className="fas fa-times-circle mr-3"></i>
                Dawniej
              </h4>
              <div className="space-y-4">
                {oldVsNew.map((item, index) => (
                  <div key={index}>
                    <span className="text-sm font-semibold text-energy-orange">{item.aspect}:</span>
                    <p className="text-sm text-silver-gray">{item.old}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="card-holo rounded-xl p-6">
              <h4 className="text-xl font-space font-semibold mb-6 text-matrix-green flex items-center">
                <i className="fas fa-check-circle mr-3"></i>
                Dziś
              </h4>
              <div className="space-y-4">
                {oldVsNew.map((item, index) => (
                  <div key={index}>
                    <span className="text-sm font-semibold text-matrix-green">{item.aspect}:</span>
                    <p className="text-sm text-silver-gray">{item.new}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Barriers Breached */}
        <div className="mb-16">
          <h3 className="text-responsive-3xl font-space font-bold mb-12 text-center text-gradient">Bariery zostały przełamane</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {barriersBreached.map((barrier, index) => (
              <div key={index} className="card-holo rounded-xl p-6 text-center">
                <i className={`${barrier.icon} text-3xl text-electric-cyan mb-4`}></i>
                <h4 className="text-lg font-space font-semibold mb-3 text-electric-cyan">{barrier.title}</h4>
                <p className="text-sm text-silver-gray leading-relaxed">{barrier.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* New Reality */}
        <div className="mb-16">
          <h3 className="text-responsive-3xl font-space font-bold mb-12 text-center text-neural-purple">Nowa rzeczywistość</h3>
          <div className="card-holo rounded-xl p-8">
            <p className="text-center text-silver-gray mb-6">Dziś, jeśli masz pomysł i potrafisz go jasno opisać, możesz:</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {newReality.map((reality, index) => (
                <div key={index} className="flex items-center">
                  <i className="fas fa-arrow-right text-neural-purple mr-3"></i>
                  <span className="text-sm text-ghost-white">{reality}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Market Impact */}
        <div className="mb-16">
          <h3 className="text-responsive-3xl font-space font-bold mb-12 text-center text-matrix-green">Co to oznacza dla rynku</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketImpact.map((impact, index) => (
              <div key={index} className="card-holo rounded-xl p-6">
                <h4 className="text-lg font-space font-semibold mb-3 text-matrix-green">Dla {impact.group.toLowerCase()}:</h4>
                <p className="text-sm text-silver-gray">{impact.impact}</p>
              </div>
            ))}
          </div>
        </div>

        {/* When you still need software house */}
        <div className="mb-16">
          <h3 className="text-responsive-3xl font-space font-bold mb-8 text-center text-energy-orange">Kiedy nadal potrzebujesz software house'u</h3>
          <div className="card-holo rounded-xl p-8">
            <p className="text-silver-gray mb-6">
              Nie mówię, że agencje i software house'y są niepotrzebne. Są sytuacje, gdzie ich doświadczenie jest niezbędne:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {whenSoftwareHouseNeeded.map((need, index) => (
                <div key={index} className="flex items-start">
                  <i className="fas fa-cog text-energy-orange mr-3 mt-1"></i>
                  <span className="text-sm text-ghost-white">{need}</span>
                </div>
              ))}
            </div>
            <p className="text-xl font-bold text-gradient text-center mt-8">
              Ale to wszystko przychodzi PÓŹNIEJ. Nie na początku.
            </p>
          </div>
        </div>

        {/* Mission */}
        <div className="card-holo rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-space font-bold mb-6 text-gradient">Moja misja</h3>
          <div className="text-silver-gray leading-relaxed space-y-4 max-w-4xl mx-auto">
            <p>
              Chcę, żeby każdy przedsiębiorca wiedział, że ma wybór. Że nie musi zaczynać od 50-tysięcznej wyceny za MVP, które może nie sprawdzić się na rynku. Że może zacząć mądrze – przetestować pomysł za ułamek kosztów, zwalidować go z użytkownikami, a dopiero potem inwestować w profesjonalne skalowanie.
            </p>
            <h4 className="text-xl font-space font-semibold text-electric-cyan">Przyszłość należy do tych, którzy działają</h4>
            <p>
              Czasy, w których niewiedza klienta była biznesowym atutem wykonawcy – kończą się. Dziś, jeśli jesteś przedsiębiorczy, zdeterminowany i masz pomysł – możesz go wdrożyć samodzielnie, za ułamek kosztów, które jeszcze 3 lata temu były standardem.
            </p>
            <p className="text-2xl font-bold text-gradient">
              Nie pytaj "czy się da". Zrób to.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}