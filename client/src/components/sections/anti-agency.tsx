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