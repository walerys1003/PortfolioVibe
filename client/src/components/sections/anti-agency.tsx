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
    <section id="anti-agency" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-responsive-5xl font-space font-bold mb-6 text-gradient">
            💡 Czas przestać przepłacać za mit "wielkiego IT"
          </h2>
          <p className="text-xl text-energy-orange mb-8">Koniec ery, w której niewiedza klienta była biznesowym atutem wykonawcy</p>
        </div>

        {/* Manifest Content */}
        <div className="card-holo rounded-2xl p-8 mb-16">
          <div className="text-silver-gray leading-relaxed space-y-6">
            <p>
              Od lat słyszymy, że stworzenie aplikacji to skomplikowany proces, który wymaga sztabu ludzi, kilkudziesięciu tysięcy złotych i cierpliwości godnej mnicha. Sam słyszałem to wielokrotnie – i za każdym razem, gdy tylko jako klient dawałem po sobie poznać, że nie jestem inżynierem IT, ceny szybowały, terminy się rozmywały, a zakres „nagle" się rozszerzał.
            </p>
            <p>
              Aplikacja, która miała być gotowa w cztery tygodnie, finalnie "kodowała się" przez cztery miesiące. A kosztowała jak używane Volvo z rocznika 2020.
            </p>
            <p>
              Co gorsza – nie był to odosobniony przypadek. Praktyka bazowania na niewiedzy klienta w tej branży to niestety norma. „Nie zna Pan Reacta? Angulara? Nie wie Pan, co to middleware?" – w oczach niektórych wykonawców oznacza to tylko jedno: można spokojnie wycenić tę usługę 5x wyżej.
            </p>
          </div>
        </div>

        {/* But now we have 21st century */}
        <div className="text-center mb-16">
          <h3 className="text-responsive-3xl font-space font-bold mb-6 text-electric-cyan">Ale teraz mamy XXI wiek naprawdę</h3>
          <div className="card-holo rounded-xl p-6 text-silver-gray leading-relaxed">
            <p>
              Dziś ta era dobiegła końca. Rewolucja sztucznej inteligencji i narzędzi VIBE Coding sprawiła, że mit „wielkiego IT" runął jak domek z kart. Zamiast płacić 30–70 tys. zł agencji lub software house'owi za proste MVP, można stworzyć pełnoprawną aplikację webową lub mobilną samodzielnie – za 2 000 - 4 000 zł.
            </p>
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
                      Że nie musi zaczynać od <span className="text-energy-orange font-bold">50-tysięcznej wyceny za</span> 
                      <span className="text-energy-orange font-bold">MVP</span>, które może nie sprawdzić się na rynku.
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
                      Czasy, w których <span className="text-energy-orange font-semibold">niewiedza klienta była biznesowym atutem</span> 
                      <span className="text-energy-orange font-semibold">wykonawcy</span> – <span className="text-red-400 font-bold">kończą się</span>.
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
                    <div className="w-16 h-16 bg-gradient-to-br from-energy-orange to-red-500 rounded-full flex items-center justify-center shadow-2xl shadow-energy-orange/50 animate-pulse">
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