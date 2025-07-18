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
        <div className="text-center mb-16">
          <h2 className="text-responsive-5xl font-space font-bold mb-6 text-gradient">
            Szukam Współpracy
          </h2>
          <p className="text-xl text-neural-purple mb-8">Jestem otwarty na współpracę w modelu win-win</p>
          <div className="max-w-4xl mx-auto text-silver-gray leading-relaxed">
            <p className="mb-6">
              Moja filozofia biznesowa opiera się na przekonaniu, że najlepsze rezultaty osiąga się we współpracy z ludźmi, którzy dzielą podobną wizję i wartości. Nie szukam pracowników – szukam partnerów, którzy chcą razem budować przyszłość technologii dostępnej dla każdego.
            </p>
            <p>
              Każdy z moich projektów ma potencjał na skalowanie i rozwój, ale żeby to osiągnąć, potrzebuję zespołu ludzi z różnymi kompetencjami. Wierzę w model współpracy, gdzie każdy wnosi swoje unikalne umiejętności i wszyscy korzystają z sukcesu.
            </p>
          </div>
        </div>

        {/* Cooperation Roles */}
        <div className="mb-16">
          <h3 className="text-responsive-3xl font-space font-bold mb-12 text-center text-holo">Role, których szukam</h3>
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