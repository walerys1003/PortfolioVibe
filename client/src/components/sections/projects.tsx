import { useState } from "react";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("wszystko");

  const categories = [
    { id: "wszystko", name: "Wszystko", icon: "fas fa-th" },
    { id: "rekrutacja", name: "Rekrutacja", icon: "fas fa-users" },
    { id: "zdrowie", name: "Zdrowie", icon: "fas fa-heartbeat" },
    { id: "ai", name: "AI & Automatyzacja", icon: "fas fa-robot" },
    { id: "niszowe", name: "Usługi Niszowe", icon: "fas fa-briefcase" },
    { id: "edukacja", name: "Edukacja", icon: "fas fa-graduation-cap" },
    { id: "lifestyle", name: "Lifestyle", icon: "fas fa-heart" },
    { id: "ecommerce", name: "E-commerce", icon: "fas fa-balance-scale" },
    { id: "portale", name: "Portale", icon: "fas fa-city" }
  ];

  const projects = [
    // 🔵 REKRUTACJA I ZAKWATEROWANIE
    {
      id: 1,
      name: "Stay4Study",
      description: "Międzynarodowa platforma najmu dla studentów w Polsce. Rezerwacje, płatności i zweryfikowane oferty dla Erasmusów.",
      category: "rekrutacja",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Mobile App", "Web Platform", "Payments"],
      progress: 100
    },
    {
      id: 2,
      name: "BudJob",
      description: "Aplikacja ogłoszeniowa dla branży budowlanej z ogłoszeniami lokalnymi i zagranicznymi.",
      category: "rekrutacja",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Job Portal", "Reviews", "Local Listings"],
      progress: 95
    },
    {
      id: 3,
      name: "HorecaWork",
      description: "Platforma dla branży gastronomiczno-hotelarskiej. Sezonowe i stałe oferty bez CV.",
      category: "rekrutacja",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Mobile", "Web", "Gastronomy Jobs"],
      progress: 90
    },
    {
      id: 4,
      name: "ITJobStart / StartJobIT",
      description: "Dwukanałowa platforma IT - dla specjalistów i juniorów z integracją AI.",
      category: "portale",
      status: "LIVE",
      statusColor: "bg-matrix-green",
      technologies: ["IT Jobs", "AI Integration", "Tech Filters"],
      progress: 85
    },
    {
      id: 5,
      name: "MedTalento",
      description: "Rekrutacja dla lekarzy, pielęgniarek i fizjoterapeutów z blogiem i mailingiem.",
      category: "portale",
      status: "LIVE",
      statusColor: "bg-matrix-green",
      technologies: ["Medical Jobs", "Blog", "Newsletter"],
      progress: 100
    },
    {
      id: 6,
      name: "Rekrutacja Opiekunek AI",
      description: "AI do rekrutacji opiekunek z chatbotami i wideoweryfikacją kandydatów.",
      category: "rekrutacja",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["AI Chatbots", "Video Verification", "Care Jobs"],
      progress: 75
    },
    {
      id: 7,
      name: "TirJob",
      description: "Portal dla kierowców C/CE z ofertami krajowymi i zagranicznymi oraz blogiem.",
      category: "portale",
      status: "LIVE",
      statusColor: "bg-matrix-green",
      technologies: ["Driver Jobs", "C/CE License", "International"],
      progress: 90
    },
    {
      id: 8,
      name: "PracaWHotelu",
      description: "Ogłoszenia dla pracowników hoteli w Polsce i Europie z pakietami promocyjnymi.",
      category: "rekrutacja",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Hotel Jobs", "Europe", "Promo Packages"],
      progress: 85
    },

    // 🟢 ZDROWIE, MEDYCYNA, WELLNESS
    {
      id: 9,
      name: "O!Lek",
      description: "Mobilna porównywarka cen leków OTC z funkcją zamienników AI i bezpośrednim zakupem.",
      category: "zdrowie",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Mobile App", "AI Alternatives", "Price Comparison"],
      progress: 80
    },
    {
      id: 10,
      name: "FarmaMed",
      description: "Portal edukacyjny o lekach z sekcjami LIVE MED, TECH MED i porównywarkami.",
      category: "zdrowie",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Education Portal", "Drug Database", "Comparators"],
      progress: 95
    },
    {
      id: 11,
      name: "FitLifeLab",
      description: "Aplikacja do planowania diety, treningu i suplementacji z testami diagnostycznymi.",
      category: "zdrowie",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Health App", "Diet Plans", "Diagnostics"],
      progress: 70
    },
    {
      id: 12,
      name: "Mind&Body Compass",
      description: "Platforma terapeutyczno-rozwojowa z warsztatami, mentoringiem i ćwiczeniami.",
      category: "zdrowie",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Therapy Platform", "Workshops", "Mental Health"],
      progress: 65
    },
    {
      id: 13,
      name: "LaMassage",
      description: "Aplikacja do zamawiania masażystów z opcjami wellness i egzotycznymi masażami.",
      category: "zdrowie",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Mobile Platform", "Wellness", "Booking System"],
      progress: 60
    },
    {
      id: 14,
      name: "Fundacja SeniorCare24",
      description: "Platforma wsparcia seniorów z usługami opiekuńczymi, transportem i teleopieką.",
      category: "zdrowie",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Senior Care", "Transport", "Telehealth"],
      progress: 90
    },
    {
      id: 15,
      name: "Aesthetic Insights",
      description: "Portale o medycynie estetycznej z rankingami zabiegów i katalogami klinik.",
      category: "zdrowie",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Aesthetic Medicine", "Clinic Catalog", "Reviews"],
      progress: 85
    },
    {
      id: 16,
      name: "ZnaneLeki",
      description: "Baza leków z opisami, opiniami i integracją z porównywarką aptek.",
      category: "zdrowie",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Drug Database", "Pharmacy Integration", "Reviews"],
      progress: 95
    },
    {
      id: 17,
      name: "ZnaneKosmetyki",
      description: "Portal kosmetyczny z rankingami, recenzjami INCI i współpracą z influencerami.",
      category: "portale",
      status: "LIVE",
      statusColor: "bg-matrix-green",
      technologies: ["Cosmetics Portal", "INCI Database", "Influencer"],
      progress: 90
    },

    // 🟠 BIZNES, AI, AUTOMATYZACJA
    {
      id: 18,
      name: "AutoBlogAgent V2",
      description: "Platforma automatycznego generowania artykułów z GPT-4, CRON i REST API.",
      category: "ai",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["GPT-4", "CRON", "REST API", "Auto Publishing"],
      progress: 100
    },
    {
      id: 19,
      name: "Asystent Freelancera",
      description: "Aplikacja do zarządzania zadaniami z integracją Google Calendar i Fakturownią.",
      category: "ai",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Task Management", "Google Calendar", "Invoicing"],
      progress: 80
    },
    {
      id: 20,
      name: "Ezohub",
      description: "Marketplace ezoteryczny z czatem wideo, płatnościami i profilem eksperta.",
      category: "ai",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Video Chat", "Payments", "Expert Profiles"],
      progress: 75
    },
    {
      id: 21,
      name: "NeuralHub",
      description: "Portal z katalogiem narzędzi AI, recenzjami i monetyzacją przez afiliacje.",
      category: "ai",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["AI Tools Catalog", "Reviews", "Affiliate"],
      progress: 95
    },
    {
      id: 22,
      name: "Wirtualny Asystent",
      description: "Platforma oferująca zdalnych asystentów ludzi i AI z panelem B2B.",
      category: "ai",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Virtual Assistants", "B2B Panel", "CRM Integration"],
      progress: 70
    },
    {
      id: 23,
      name: "ErosForge",
      description: "Platforma z AI influencerami 18+ z płatnymi galeriami, czatami i NFT.",
      category: "ai",
      status: "KONCEPCJA",
      statusColor: "bg-energy-orange",
      technologies: ["AI Influencers", "NFT", "Adult Content"],
      progress: 40
    },
    {
      id: 24,
      name: "SkayRefund",
      description: "Platforma odzyskiwania odszkodowań lotniczych model 'no win, no fee'.",
      category: "ai",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Flight Compensation", "API Integration", "Legal"],
      progress: 65
    },
    {
      id: 25,
      name: "Platforma Crowdfundingowa",
      description: "Aplikacja kampanii społecznych z Stripe, newsletterami i panelami użytkowników.",
      category: "ai",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Crowdfunding", "Stripe", "Newsletter"],
      progress: 60
    },

    // 🟣 USŁUGI SPECJALNE
    {
      id: 26,
      name: "Fiesta Drink Bar",
      description: "Mobilna platforma usług barmańskich na wesela z rezerwacjami i wyceną.",
      category: "niszowe",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Event Services", "Booking", "Bartender Profiles"],
      progress: 70
    },
    {
      id: 27,
      name: "Clara Vis Wróżby",
      description: "Ezoteryczna aplikacja dla kobiet z rytuałami słowiańskimi i konsultacjami.",
      category: "niszowe",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Esoteric Services", "Video Chat", "Ritual Products"],
      progress: 65
    },
    {
      id: 28,
      name: "Strażnicy Pamięci",
      description: "Aplikacja czyszczenia grobów z potwierdzeniem zdjęciowym i franczyzą.",
      category: "niszowe",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Photo Confirmation", "Subscription", "Franchise"],
      progress: 85
    },
    {
      id: 29,
      name: "Bukiet Express",
      description: "Ekspresowe zamawianie kwiatów z dostawą lokalną i współpracą z kwiaciarniami.",
      category: "niszowe",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Flower Delivery", "Local Partnership", "Express"],
      progress: 75
    },

    // 🟡 EDUKACJA I ROZWÓJ
    {
      id: 30,
      name: "Via Nova",
      description: "Platforma psychologiczna z konsultacjami, warsztatami i e-bookami.",
      category: "edukacja",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Psychology Platform", "Consultations", "E-books"],
      progress: 90
    },
    {
      id: 31,
      name: "TrenujLepiej",
      description: "Platforma sportowa z bazą ćwiczeń, webinarami i indywidualnym prowadzeniem.",
      category: "edukacja",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Sports Education", "Exercise Database", "Webinars"],
      progress: 80
    },
    {
      id: 32,
      name: "MiejscaMarzen",
      description: "Platforma podróży duchowych i retreatów z przewodnikami i blogami.",
      category: "edukacja",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Spiritual Travel", "Retreats", "Travel Guides"],
      progress: 70
    },
    {
      id: 33,
      name: "MagicPagesAI",
      description: "Generator książek terapeutycznych przez AI z wydrukiem i PDF.",
      category: "edukacja",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["AI Generated Books", "PDF Export", "Print"],
      progress: 95
    },
    {
      id: 34,
      name: "Mecenasik",
      description: "Edukacyjna aplikacja o prawie z quizami i scenariuszami 'co zrobić, gdy'.",
      category: "edukacja",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Legal Education", "Quizzes", "Scenarios"],
      progress: 75
    },

    // ⚪ LIFESTYLE, HOBBY, SPOŁECZNOŚĆ
    {
      id: 35,
      name: "HomosOnly",
      description: "Portal społecznościowy LGBTQ+ z forum, blogiem i kontami premium.",
      category: "portale",
      status: "LIVE",
      statusColor: "bg-matrix-green",
      technologies: ["LGBTQ+ Community", "Forum", "Premium Accounts"],
      progress: 90
    },
    {
      id: 36,
      name: "Inwestoria",
      description: "Platforma dla inwestorów z katalogiem startupów, analizami i newsletterem.",
      category: "lifestyle",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Investment Platform", "Startup Catalog", "Analytics"],
      progress: 70
    },
    {
      id: 37,
      name: "ArtnaScianie",
      description: "Galeria obrazów AI na płótnie z e-commerce i strategią Instagramową.",
      category: "lifestyle",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["AI Art", "E-commerce", "Instagram Strategy"],
      progress: 85
    },
    {
      id: 38,
      name: "AmorX",
      description: "Eksperymentalna aplikacja randkowa z AI influencerami i mikropłatnościami.",
      category: "lifestyle",
      status: "KONCEPCJA",
      statusColor: "bg-energy-orange",
      technologies: ["Dating App", "AI Influencers", "Microtransactions"],
      progress: 35
    },
    {
      id: 39,
      name: "KulinarnaPolska",
      description: "Portal z przepisami, testami sprzętu i współpracą z influencerami kulinarnymi.",
      category: "lifestyle",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Recipe Portal", "Equipment Reviews", "Food Influencers"],
      progress: 80
    },
    {
      id: 40,
      name: "MamaTestuje",
      description: "Portal parentingowy i baby-tech z recenzjami produktów dla mam, dzieci i niemowląt.",
      category: "portale",
      status: "LIVE",
      statusColor: "bg-matrix-green",
      technologies: ["Parenting", "Baby-Tech", "Product Reviews"],
      progress: 80
    },
    {
      id: 41,
      name: "ZnaneKosmetyki",
      description: "Portal o kosmetykach i pielęgnacji z recenzjami, testami i poradami dla świadomych konsumentów.",
      category: "lifestyle",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Cosmetics Reviews", "Beauty Tips", "Product Tests"],
      progress: 85
    },
    {
      id: 42,
      name: "OceniamyLeki",
      description: "Serwis z opiniami o lekach OTC i wyrobach medycznych, wraz z poradami zdrowotnymi.",
      category: "zdrowie",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["OTC Drugs", "Medical Devices", "Health Advice"],
      progress: 85
    },
    {
      id: 43,
      name: "ZnaneSuple",
      description: "Platforma o suplementacji – recenzje, porównania i wiedza ekspercka.",
      category: "zdrowie",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Supplements", "Health & Wellness", "Product Comparisons"],
      progress: 80
    },
    {
      id: 44,
      name: "NowaUroda",
      description: "Portal o medycynie estetycznej z artykułami, poradami i przeglądem zabiegów.",
      category: "lifestyle",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Aesthetic Medicine", "Beauty Treatments", "Expert Advice"],
      progress: 75
    },
    {
      id: 45,
      name: "ChirurgiaPiekna",
      description: "Serwis o chirurgii plastycznej – poradniki, opisy zabiegów i inspiracje.",
      category: "lifestyle",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Plastic Surgery", "Procedures", "Guides"],
      progress: 70
    },
    {
      id: 46,
      name: "Dentivo",
      description: "Portal o stomatologii estetycznej i nowoczesnych metodach leczenia zębów.",
      category: "zdrowie",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Aesthetic Dentistry", "Dental Care", "Smile Design"],
      progress: 75
    },
    {
      id: 47,
      name: "DermaGlow",
      description: "Serwis o dermatologii i kosmetologii z poradami, artykułami i recenzjami zabiegów.",
      category: "lifestyle",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Dermatology", "Cosmetology", "Skin Care"],
      progress: 80
    },
    {
      id: 48,
      name: "KosmetykiKonopne",
      description: "Testy i recenzje kosmetyków konopnych oraz przystępna baza wiedzy naukowej o składnikach (CBD/CBG) i ich działaniu.",
      category: "lifestyle",
      status: "KONCEPCJA",
      statusColor: "bg-energy-orange",
      technologies: ["Hemp Cosmetics", "Product Tests", "Scientific Insights"],
      progress: 40
    },
    {
      id: 49,
      name: "SwiatErosa",
      description: "Recenzje gadżetów erotycznych i SexTech (AI w sferze seksualnej) oraz poradniki edukacyjne z naciskiem na bezpieczeństwo i świadomą seksualność.",
      category: "lifestyle",
      status: "KONCEPCJA",
      statusColor: "bg-energy-orange",
      technologies: ["Erotic Gadgets Reviews", "SexTech & AI", "Education & Safety"],
      progress: 35
    },
    {
      id: 50,
      name: "JPK Shield",
      description: "Aplikacja SaaS do automatycznej walidacji plików JPK przed wysyłką – wykrywa błędy merytoryczne, sugeruje poprawki i integruje się z popularnymi systemami księgowymi.",
      category: "niszowe",
      status: "KONCEPCJA",
      statusColor: "bg-energy-orange",
      technologies: ["Accounting", "Compliance", "Tax Validation"],
      progress: 0
    },
    {
      id: 51,
      name: "CartRescue+",
      description: "Inteligentny system odzyskiwania porzuconych koszyków w e-commerce – SMS, push, kupony rabatowe i analiza przyczyn porzucania w jednym prostym narzędziu.",
      category: "ecommerce",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["E-commerce", "Sales Recovery", "Automation"],
      progress: 5
    },
    {
      id: 52,
      name: "SwiftInvoice",
      description: "Superszybka aplikacja mobilna do fakturowania – minimalny interfejs, tryb offline i ładowanie w 2 sekundy, bez zbędnych funkcji.",
      category: "niszowe",
      status: "KONCEPCJA",
      statusColor: "bg-energy-orange",
      technologies: ["Mobile", "Business", "Invoicing", "Productivity"],
      progress: 0
    },
    {
      id: 53,
      name: "BookMeNow",
      description: "Prosty terminarz online dla usługodawców – klienci widzą wolne terminy, rezerwują, płacą online i otrzymują automatyczne przypomnienia SMS.",
      category: "niszowe",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Scheduling", "Online Booking", "Service Automation"],
      progress: 5
    },
    {
      id: 54,
      name: "StockSnap",
      description: "Aplikacja do szybkiej inwentaryzacji w małych sklepach – skan kodów telefonem, raporty rentowności i porównania sprzedaży w czasie rzeczywistym.",
      category: "ecommerce",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Retail", "Inventory", "Analytics"],
      progress: 5
    },
    {
      id: 55,
      name: "PolZap",
      description: "Polska alternatywa dla Zapier – proste integracje między lokalnymi systemami (księgowość, banki, e-mail) i gotowe szablony automatyzacji.",
      category: "ai",
      status: "KONCEPCJA",
      statusColor: "bg-energy-orange",
      technologies: ["Automation", "Integrations", "Freelance Tools"],
      progress: 0
    },
    {
      id: 56,
      name: "TimeWise AI",
      description: "Aplikacja do automatycznego śledzenia czasu dla prawników i konsultantów – wykrywa aktywność, raportuje i generuje faktury z dokładnym rozliczeniem.",
      category: "ai",
      status: "KONCEPCJA",
      statusColor: "bg-energy-orange",
      technologies: ["Time Tracking", "AI", "Productivity", "Billing"],
      progress: 0
    },
    {
      id: 57,
      name: "NutriGenie",
      description: "Generator planów żywieniowych oparty na AI – uwzględnia alergie, preferencje i cele kaloryczne, tworzy jadłospisy i listy zakupów w kilka sekund.",
      category: "zdrowie",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Nutrition", "Meal Planning", "AI", "Health"],
      progress: 5
    },
    {
      id: 58,
      name: "CashFlow Radar",
      description: "Dashboard do monitorowania płynności finansowej małych firm – prognozuje wpływy, alertuje o problemach i sugeruje działania naprawcze.",
      category: "niszowe",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Finance", "Cash Flow", "SMB Tools"],
      progress: 5
    },
    {
      id: 59,
      name: "ReputaBot",
      description: "AI do obsługi opinii w Google i social media – generuje profesjonalne odpowiedzi na negatywne komentarze i monitoruje wszystkie platformy w jednym miejscu.",
      category: "ai",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Reputation Management", "AI", "Communication", "Customer Care"],
      progress: 5
    },
    {
      id: 60,
      name: "Complaindly",
      description: "AI analizuje zgłoszenia reklamacji i zapytań klientów, automatycznie kategoryzuje problemy oraz udziela gotowych odpowiedzi i rozwiązań. Integruje się z e-mail, Messengerem, Instagramem i czatem na stronie.",
      category: "ai",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Customer Support", "Automation", "Complaint Management"],
      progress: 60
    }
  ];

  const filteredProjects = activeCategory === "wszystko" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-6xl md:text-7xl font-space font-black mb-8 text-holo">
            Projekty Tomasza Kotlińskiego
          </h2>
          <p className="text-xl text-ghost-white max-w-4xl mx-auto mb-12">
            Ponad <strong className="text-electric-cyan">60 konceptów i projektów</strong> stworzonych przez <strong>Tomasza Kotlińskiego</strong> (Tomek Kotlinski) z wykorzystaniem AI i metodologii VIBE Coding. 
            Każdy projekt to dowód na skuteczność innowacyjnego podejścia do tworzenia aplikacji webowych i MVP.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-electric-cyan">60+</div>
              <div className="text-sm text-ghost-white/80">Projektów AI</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-neural-purple">8</div>
              <div className="text-sm text-ghost-white/80">Kategorii</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-matrix-green">7-14</div>
              <div className="text-sm text-ghost-white/80">Dni realizacji</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-energy-orange">2-4k</div>
              <div className="text-sm text-ghost-white/80">PLN koszt MVP</div>
            </div>
          </div>
        </div>
        
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full border text-sm transition-all duration-300 flex items-center space-x-2 ${
                activeCategory === category.id
                  ? 'bg-electric-cyan text-neural-black border-electric-cyan'
                  : 'bg-transparent text-silver-gray border-gray-600 hover:border-electric-cyan hover:text-electric-cyan'
              }`}
            >
              <i className={`${category.icon} text-xs`}></i>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div key={project.id} className="card-holo rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300">
              {/* Project Header */}
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-space font-bold text-ghost-white">{project.name}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold text-neural-black ${project.statusColor}`}>
                  {project.status}
                </span>
              </div>

              {/* Project Description */}
              <p className="text-sm text-silver-gray mb-4 leading-relaxed">{project.description}</p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-neural-black bg-opacity-50 rounded-full text-xs text-electric-cyan border border-electric-cyan border-opacity-30"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-silver-gray">Postęp</span>
                  <span className="text-xs text-electric-cyan">{project.progress}%</span>
                </div>
                <div className="w-full bg-neural-black bg-opacity-50 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-electric-cyan to-matrix-green h-2 rounded-full transition-all duration-500"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 mt-16">
          <div className="text-center">
            <div className="text-3xl font-space font-bold text-electric-cyan mb-2">60</div>
            <div className="text-sm text-silver-gray">Projektów</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-space font-bold text-neural-purple mb-2">8</div>
            <div className="text-sm text-silver-gray">Kategorii</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-space font-bold text-matrix-green mb-2">6</div>
            <div className="text-sm text-silver-gray">Live Projects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-space font-bold text-energy-orange mb-2">3</div>
            <div className="text-sm text-silver-gray">Lata VIBE Coding</div>
          </div>
        </div>
      </div>
    </section>
  );
}