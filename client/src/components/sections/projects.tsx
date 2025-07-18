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
    {
      id: 1,
      name: "TIRJOB",
      description: "Branżowy portal dla kierowców zawodowych",
      category: "rekrutacja",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Portal rekrutacyjny", "Kategorizacja C, CE"],
      progress: 85
    },
    {
      id: 2,
      name: "MEDTALENTO", 
      description: "Rekrutacja w ochronie zdrowia",
      category: "rekrutacja",
      status: "LIVE",
      statusColor: "bg-matrix-green",
      technologies: ["Lekarze", "Pielęgniarki"],
      progress: 100
    },
    {
      id: 3,
      name: "ITJOBSTART",
      description: "Nowoczesny portal IT",
      category: "rekrutacja", 
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["React", "Python"],
      progress: 75
    },
    {
      id: 4,
      name: "FARMA_MED",
      description: "Portal farmaceutyczny",
      category: "zdrowie",
      status: "KONCEPCJA",
      statusColor: "bg-energy-orange",
      technologies: ["Leki", "Suplementy"],
      progress: 45
    },
    {
      id: 5,
      name: "O!LEK",
      description: "Aplikacja mobilna porównywania leków",
      category: "zdrowie",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Mobile App", "AI Recommendations"],
      progress: 80
    },
    {
      id: 6,
      name: "AUTOBLOGAGENT",
      description: "Automatyczne blogowanie AI",
      category: "ai",
      status: "LIVE",
      statusColor: "bg-matrix-green",
      technologies: ["WordPress", "AI Content"],
      progress: 95
    },
    {
      id: 7,
      name: "PORTAL NEURAL HUB",
      description: "Katalog narzędzi AI",
      category: "ai",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["AI Tools", "Reviews"],
      progress: 60
    },
    {
      id: 8,
      name: "POLSKIEPOGRZEBY",
      description: "Portal branży funeralnej",
      category: "niszowe",
      status: "KONCEPCJA",
      statusColor: "bg-energy-orange",
      technologies: ["Wyszukiwarka", "Poradniki"],
      progress: 40
    },
    {
      id: 9,
      name: "STRAŻNICY PAMIĘCI",
      description: "Opieka nad grobami",
      category: "niszowe",
      status: "MVP",
      statusColor: "bg-electric-cyan",
      technologies: ["Mobile App", "Abonament"],
      progress: 70
    }
  ];

  const filteredProjects = activeCategory === "wszystko" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-responsive-5xl font-space font-bold mb-6 text-gradient">
            Projekty
          </h2>
          <p className="text-xl text-silver-gray">40+ projektów stworzonych z wykorzystaniem AI i VIBE Coding</p>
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
            <div className="text-3xl font-space font-bold text-electric-cyan mb-2">40+</div>
            <div className="text-sm text-silver-gray">Projektów</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-space font-bold text-neural-purple mb-2">8</div>
            <div className="text-sm text-silver-gray">Kategorii</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-space font-bold text-matrix-green mb-2">25+</div>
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