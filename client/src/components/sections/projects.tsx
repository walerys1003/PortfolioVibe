export default function Projects() {
  const projectCategories = [
    {
      icon: "fas fa-users",
      title: "Rekrutacja & Praca",
      color: "text-electric-cyan",
      description: "Rewolucja w sposobie łączenia pracodawców z kandydatami poprzez specjalizację branżową i wykorzystanie AI do lepszego dopasowania.",
      projects: [
        "TIRJOB - Branżowy portal dla kierowców zawodowych",
        "MEDTALENTO - Rekrutacja w ochronie zdrowia", 
        "ITJOBSTART - Nowoczesny portal IT",
        "HORECAWORK.PL - Portal dla branży gastronomicznej",
        "PRACAWHOTELU.PL - Specjalizacja hotelarska",
        "BUDJOB.PL - Branża budowlana"
      ],
      additionalCount: 3
    },
    {
      icon: "fas fa-heartbeat",
      title: "Zdrowie, Medycyna, Wellness",
      color: "text-neural-purple",
      description: "Demokratyzacja dostępu do informacji medycznych i usług zdrowotnych poprzez technologie cyfrowe.",
      projects: [
        "FARMA_MED - Portal farmaceutyczny",
        "O!LEK - Aplikacja mobilna porównywania leków",
        "ZNANE LEKI - Baza leków z opiniami",
        "ZNANE KOSMETYKI - Analiza kosmetyków",
        "LA MASSAGE - Usługi masażu",
        "FITLIFELAB - Zdrowy styl życia"
      ],
      additionalCount: 5
    },
    {
      icon: "fas fa-robot",
      title: "AI, Automatyzacja, Biznes",
      color: "text-matrix-green",
      description: "Wykorzystanie sztucznej inteligencji do automatyzacji procesów biznesowych i tworzenia nowych modeli działania.",
      projects: [
        "AUTOBLOGAGENT - Automatyczne blogowanie AI",
        "PORTAL NEURAL HUB - Katalog narzędzi AI",
        "VIRTUALNY ASYSTENT - Zdalny asystent AI",
        "ASYSTENT FREELANCERA - Wsparcie freelancerów",
        "PLATFORMA CROWDFUNDINGOWA - Własny crowdfunding"
      ],
      additionalCount: 3
    },
    {
      icon: "fas fa-briefcase",
      title: "Usługi Niszowe",
      color: "text-energy-orange",
      description: "Digitalizacja tradycyjnych branż i tworzenie platform dla specjalistycznych usług.",
      projects: [
        "POLSKIEPOGRZEBY.PL - Portal branży funeralnej",
        "STRAŻNICY PAMIĘCI - Opieka nad grobami",
        "BUKIET EXPRESS - Pośrednik kwiatowy"
      ],
      additionalCount: 0
    },
    {
      icon: "fas fa-graduation-cap",
      title: "Edukacja i Rozwój",
      color: "text-electric-cyan",
      description: "Personalizacja procesu uczenia się i tworzenie dostępnych platform edukacyjnych.",
      projects: [
        "TRENUJLEPIEJ.PL - Portal treningowo-edukacyjny",
        "MIEJSCAMARZEN.PL - Turystyka duchowa",
        "MAGICPAGESAI.COM - Spersonalizowane książki"
      ],
      additionalCount: 0
    },
    {
      icon: "fas fa-heart",
      title: "Lifestyle i Społeczność",
      color: "text-neural-purple",
      description: "Budowanie społeczności wokół wspólnych zainteresowań i stylu życia.",
      projects: [
        "HOMOSONLY.PL - Portal LGBT+",
        "ARTNAŚCIANIE - E-commerce obrazów",
        "AMORX - Projekt lifestyle'owo-erotyczny",
        "KULINARNA POLSKA.PL - Portal kulinarny"
      ],
      additionalCount: 0
    },
    {
      icon: "fas fa-balance-scale",
      title: "E-commerce i Prawnicze",
      color: "text-matrix-green",
      description: "Uproszczenie skomplikowanych procesów prawnych i biznesowych poprzez automatyzację.",
      projects: [
        "ZNANEKLINIKI.PL - Marketplace klinik",
        "LEGISWEB.PL - E-commerce dokumentów prawnych",
        "LEGALSTART.PL - Generator dokumentów",
        "ALIMENTOMAT - Generator pozwów o alimenty",
        "MEDIALIA.PL - Platforma przetargowa"
      ],
      additionalCount: 1
    },
    {
      icon: "fas fa-city",
      title: "Portale Miejskie i Tematyczne",
      color: "text-energy-orange",
      description: "Tworzenie lokalnych ekosystemów informacyjnych i społecznościowych.",
      projects: [
        "FAKTYPOZNAN.PL - Portal miasta Poznania",
        "PORTAL R360 - Rodzicelstwo 360",
        "PLANER PODRÓŻY - Planowanie wyjazdów",
        "RENRadar - Wyszukiwarka mieszkań",
        "MECENASIK - Edukacja prawna"
      ],
      additionalCount: 0
    }
  ];

  const featuredProjects = [
    {
      title: "TIRJOB",
      description: "Branżowy portal dla kierowców zawodowych",
      details: "Specjalistyczna platforma dla kierowców kategorii C, CE z podziałem na oferty krajowe, UE i Niemcy.",
      color: "border-electric-cyan/20 text-electric-cyan"
    },
    {
      title: "FARMA_MED",
      description: "Portal farmaceutyczny",
      details: "Rozbudowany serwis o lekach i suplementach z sekcjami INFO MED, TECH MED, LAW MED.",
      color: "border-neural-purple/20 text-neural-purple"
    },
    {
      title: "AUTOBLOGAGENT",
      description: "Automatyczne blogowanie AI",
      details: "System generujący i publikujący artykuły na WordPress z integracją grafiki AI.",
      color: "border-matrix-green/20 text-matrix-green"
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-responsive-5xl font-space font-bold mb-6 text-holo">
            Moje Projekty
          </h2>
          <p className="text-xl text-silver-gray">Setki pomysłów, dziesiątki koncepcji, wybrane do wdrożenia</p>
        </div>
        
        {/* Project Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {projectCategories.map((category, index) => (
            <div key={index} className="card-holo rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <i className={`${category.icon} text-2xl ${category.color} mr-3`}></i>
                <h3 className="text-lg font-space font-semibold">{category.title}</h3>
              </div>
              <p className="text-xs text-silver-gray mb-4 leading-relaxed">{category.description}</p>
              <div className="space-y-2 text-sm">
                {category.projects.map((project, projectIndex) => (
                  <div key={projectIndex} className="text-ghost-white">• {project}</div>
                ))}
                {category.additionalCount > 0 && (
                  <div className="text-silver-gray text-xs mt-2">+{category.additionalCount} projektów więcej</div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Featured Projects Showcase */}
        <div className="card-holo rounded-2xl p-8">
          <h3 className="text-2xl font-space font-bold mb-8 text-center text-gradient">Wybrane Projekty - Szczegóły</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <div key={index} className={`bg-dark-matrix/50 rounded-xl p-6 border ${project.color}`}>
                <h4 className={`text-lg font-space font-semibold mb-2 ${project.color.split(' ')[1]}`}>
                  {project.title}
                </h4>
                <p className="text-sm text-silver-gray mb-3">{project.description}</p>
                <p className="text-xs text-ghost-white leading-relaxed">
                  {project.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
