export default function Methodology() {
  return (
    <section id="methodology" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-responsive-5xl font-space font-bold mb-6 text-gradient">
            AI + VIBE Coding = Doskonałe MVP
          </h2>
          <p className="text-xl text-neural-purple mb-4">Przełamałem barierę IT. Bariery informatyczne zostały przełamane.</p>
        </div>
        
        {/* Comparison Table */}
        <div className="mb-16">
          <div className="card-holo rounded-2xl p-8">
            <h3 className="text-2xl font-space font-bold mb-8 text-center text-holo">Tradycyjne IT vs. AI/VIBE Coding</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-charcoal">
                    <th className="pb-4 text-ghost-white font-space">Aspekt</th>
                    <th className="pb-4 text-energy-orange">Tradycyjne podejście</th>
                    <th className="pb-4 text-electric-cyan">AI/VIBE Coding</th>
                  </tr>
                </thead>
                <tbody className="text-silver-gray">
                  <tr className="border-b border-charcoal">
                    <td className="py-4 font-semibold">Koszt MVP</td>
                    <td className="py-4">30-70 tys. zł</td>
                    <td className="py-4 text-electric-cyan font-bold">2-4 tys. zł</td>
                  </tr>
                  <tr className="border-b border-charcoal">
                    <td className="py-4 font-semibold">Czas realizacji</td>
                    <td className="py-4">3-6 miesięcy</td>
                    <td className="py-4 text-electric-cyan font-bold">7-14 dni</td>
                  </tr>
                  <tr className="border-b border-charcoal">
                    <td className="py-4 font-semibold">Wielkość zespołu</td>
                    <td className="py-4">5-10 osób</td>
                    <td className="py-4 text-electric-cyan font-bold">1 osoba + AI</td>
                  </tr>
                  <tr className="border-b border-charcoal">
                    <td className="py-4 font-semibold">Ryzyko przekroczenia budżetu</td>
                    <td className="py-4">Wysokie</td>
                    <td className="py-4 text-electric-cyan font-bold">Minimalne</td>
                  </tr>
                  <tr>
                    <td className="py-4 font-semibold">Możliwość iteracji</td>
                    <td className="py-4">Ograniczona</td>
                    <td className="py-4 text-electric-cyan font-bold">Nieograniczona</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* AI Tools */}
        <div className="mb-20 relative">
          {/* Spectacular Heading */}
          <div className="text-center mb-16 relative">
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <div className="w-96 h-96 bg-gradient-to-r from-electric-cyan to-neural-purple rounded-full blur-3xl animate-pulse"></div>
            </div>
            <h3 className="text-5xl md:text-6xl font-space font-black text-holo mb-4 relative z-10">
              Moje narzędzia AI
            </h3>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-electric-cyan to-neural-purple rounded-full mb-4"></div>
            <p className="text-lg text-silver-gray font-space max-w-2xl mx-auto">
              Arsenał najnowocześniejszych narzędzi AI, które rewolucjonizują sposób tworzenia aplikacji:
            </p>
          </div>

          {/* Enhanced Tool Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Bolt.new */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-electric-cyan/20 hover:border-electric-cyan/60 transition-all duration-500 hover:transform hover:scale-105 hover:rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-electric-cyan/10 via-transparent to-electric-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-8">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-electric-cyan to-electric-cyan/70 rounded-xl flex items-center justify-center mr-4 group-hover:animate-bounce">
                    <i className="fas fa-bolt text-2xl text-white"></i>
                  </div>
                  <div>
                    <h4 className="text-2xl font-space font-bold text-white mb-1">Bolt.new</h4>
                    <div className="h-0.5 w-12 bg-gradient-to-r from-electric-cyan to-transparent rounded-full"></div>
                  </div>
                </div>
                <p className="text-electric-cyan font-semibold mb-3 text-lg">Kreator aplikacji przez prompty</p>
                <p className="text-silver-gray leading-relaxed">
                  Zaawansowana platforma budująca pełnoprawne aplikacje front-end i back-end wyłącznie za pomocą promptów słownych.
                </p>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-8 h-8 bg-electric-cyan/20 rounded-full flex items-center justify-center">
                    <i className="fas fa-arrow-right text-electric-cyan text-sm"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Lovable.dev */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-neural-purple/20 hover:border-neural-purple/60 transition-all duration-500 hover:transform hover:scale-105 hover:rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-neural-purple/10 via-transparent to-neural-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-8">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-neural-purple to-neural-purple/70 rounded-xl flex items-center justify-center mr-4 group-hover:animate-bounce">
                    <i className="fas fa-heart text-2xl text-white"></i>
                  </div>
                  <div>
                    <h4 className="text-2xl font-space font-bold text-white mb-1">Lovable.dev</h4>
                    <div className="h-0.5 w-12 bg-gradient-to-r from-neural-purple to-transparent rounded-full"></div>
                  </div>
                </div>
                <p className="text-neural-purple font-semibold mb-3 text-lg">Aplikacje przez konwersację z AI</p>
                <p className="text-silver-gray leading-relaxed">
                  Platforma umożliwiająca tworzenie całych aplikacji mobilnych i webowych poprzez naturalną konwersację z AI.
                </p>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-8 h-8 bg-neural-purple/20 rounded-full flex items-center justify-center">
                    <i className="fas fa-arrow-right text-neural-purple text-sm"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Replit Ghostwriter */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-matrix-green/20 hover:border-matrix-green/60 transition-all duration-500 hover:transform hover:scale-105 hover:rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-matrix-green/10 via-transparent to-matrix-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-8">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-matrix-green to-matrix-green/70 rounded-xl flex items-center justify-center mr-4 group-hover:animate-bounce">
                    <i className="fas fa-ghost text-2xl text-white"></i>
                  </div>
                  <div>
                    <h4 className="text-2xl font-space font-bold text-white mb-1">Replit Ghostwriter</h4>
                    <div className="h-0.5 w-12 bg-gradient-to-r from-matrix-green to-transparent rounded-full"></div>
                  </div>
                </div>
                <p className="text-matrix-green font-semibold mb-3 text-lg">Rozmowa z AI w kodowaniu</p>
                <p className="text-silver-gray leading-relaxed">
                  Zaawansowany asystent AI do prowadzenia rozmowy z AI podczas pisania i refaktoryzacji kodu.
                </p>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-8 h-8 bg-matrix-green/20 rounded-full flex items-center justify-center">
                    <i className="fas fa-arrow-right text-matrix-green text-sm"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Manus.ai */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-energy-orange/20 hover:border-energy-orange/60 transition-all duration-500 hover:transform hover:scale-105 hover:rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-energy-orange/10 via-transparent to-energy-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-8">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-energy-orange to-energy-orange/70 rounded-xl flex items-center justify-center mr-4 group-hover:animate-bounce">
                    <i className="fab fa-github text-2xl text-white"></i>
                  </div>
                  <div>
                    <h4 className="text-2xl font-space font-bold text-white mb-1">Manus.ai</h4>
                    <div className="h-0.5 w-12 bg-gradient-to-r from-energy-orange to-transparent rounded-full"></div>
                  </div>
                </div>
                <p className="text-energy-orange font-semibold mb-3 text-lg">Projekty w GitHub przez prompty</p>
                <p className="text-silver-gray leading-relaxed">
                  Platforma tworząca całe projekty bezpośrednio w repozytoriach GitHub na podstawie promptów.
                </p>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-8 h-8 bg-energy-orange/20 rounded-full flex items-center justify-center">
                    <i className="fas fa-arrow-right text-energy-orange text-sm"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* MGX.dev */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-electric-cyan/20 hover:border-electric-cyan/60 transition-all duration-500 hover:transform hover:scale-105 hover:rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-electric-cyan/10 via-transparent to-electric-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-8">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-electric-cyan to-electric-cyan/70 rounded-xl flex items-center justify-center mr-4 group-hover:animate-bounce">
                    <i className="fas fa-rocket text-2xl text-white"></i>
                  </div>
                  <div>
                    <h4 className="text-2xl font-space font-bold text-white mb-1">MGX.dev</h4>
                    <div className="h-0.5 w-12 bg-gradient-to-r from-electric-cyan to-transparent rounded-full"></div>
                  </div>
                </div>
                <p className="text-electric-cyan font-semibold mb-3 text-lg">Ekspresowe generowanie UI</p>
                <p className="text-silver-gray leading-relaxed">
                  Platforma do błyskawicznego generowania aplikacji i interfejsów użytkownika przez prompty.
                </p>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-8 h-8 bg-electric-cyan/20 rounded-full flex items-center justify-center">
                    <i className="fas fa-arrow-right text-electric-cyan text-sm"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Same.new */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-energy-orange/20 hover:border-energy-orange/60 transition-all duration-500 hover:transform hover:scale-105 hover:rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-energy-orange/10 via-transparent to-energy-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-8">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-energy-orange to-energy-orange/70 rounded-xl flex items-center justify-center mr-4 group-hover:animate-bounce">
                    <i className="fas fa-magic text-2xl text-white"></i>
                  </div>
                  <div>
                    <h4 className="text-2xl font-space font-bold text-white mb-1">Same.new</h4>
                    <div className="h-0.5 w-12 bg-gradient-to-r from-energy-orange to-transparent rounded-full"></div>
                  </div>
                </div>
                <p className="text-energy-orange font-semibold mb-3 text-lg">Tworzy pełne aplikacje przez prompty</p>
                <p className="text-silver-gray leading-relaxed">
                  Wykorzystuje AI‑asystenta (tzw. Agenticmax), oferuje edytor, backend, integrację z bazami danych.
                </p>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-8 h-8 bg-energy-orange/20 rounded-full flex items-center justify-center">
                    <i className="fas fa-arrow-right text-energy-orange text-sm"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VIBE Coding Philosophy - Spectacular Version */}
        <div className="mb-16 relative">
          {/* Epic Heading */}
          <div className="text-center mb-12 relative">
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
              <div className="w-[600px] h-[600px] bg-gradient-to-r from-matrix-green via-electric-cyan to-neural-purple rounded-full blur-3xl animate-pulse"></div>
            </div>
            <h3 className="text-6xl md:text-7xl font-space font-black text-holo mb-6 relative z-10">
              Filozofia VIBE Coding
            </h3>
            <div className="h-2 w-40 mx-auto bg-gradient-to-r from-matrix-green via-electric-cyan to-neural-purple rounded-full mb-6"></div>
            <p className="text-xl text-silver-gray font-space max-w-3xl mx-auto leading-relaxed">
              Rewolucyjna metodologia łącząca szybkość, inteligencję i fokus biznesowy
            </p>
          </div>

          {/* Spectacular VIBE Cards */}
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Velocity */}
            <div className="group relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-electric-cyan to-electric-cyan/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500"></div>
              <div className="relative bg-gradient-to-br from-gray-900/80 to-neural-black/80 rounded-3xl p-10 border border-electric-cyan/30 hover:border-electric-cyan/60 transition-all duration-500 hover:transform hover:scale-105">
                <div className="text-center">
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-electric-cyan/20 rounded-full blur-2xl animate-pulse"></div>
                    <div className="relative w-32 h-32 bg-gradient-to-br from-electric-cyan to-electric-cyan/70 rounded-full flex items-center justify-center mx-auto group-hover:animate-bounce shadow-2xl shadow-electric-cyan/30">
                      <i className="fas fa-tachometer-alt text-6xl text-white"></i>
                    </div>
                  </div>
                  
                  <h4 className="text-4xl font-space font-bold text-white mb-4 group-hover:text-electric-cyan transition-colors duration-300">
                    Velocity
                  </h4>
                  <div className="h-1 w-20 bg-gradient-to-r from-electric-cyan to-transparent rounded-full mx-auto mb-6"></div>
                  <p className="text-lg text-silver-gray leading-relaxed">
                    Od pomysłu do działającego produktu w rekordowym czasie
                  </p>
                  
                  {/* Floating particles effect */}
                  <div className="absolute top-4 right-4 w-3 h-3 bg-electric-cyan rounded-full opacity-60 animate-ping"></div>
                  <div className="absolute bottom-6 left-6 w-2 h-2 bg-electric-cyan/70 rounded-full opacity-40 animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Intelligence */}
            <div className="group relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-neural-purple to-neural-purple/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500"></div>
              <div className="relative bg-gradient-to-br from-gray-900/80 to-neural-black/80 rounded-3xl p-10 border border-neural-purple/30 hover:border-neural-purple/60 transition-all duration-500 hover:transform hover:scale-105">
                <div className="text-center">
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-neural-purple/20 rounded-full blur-2xl animate-pulse"></div>
                    <div className="relative w-32 h-32 bg-gradient-to-br from-neural-purple to-neural-purple/70 rounded-full flex items-center justify-center mx-auto group-hover:animate-bounce shadow-2xl shadow-neural-purple/30">
                      <i className="fas fa-brain text-6xl text-white"></i>
                    </div>
                  </div>
                  
                  <h4 className="text-4xl font-space font-bold text-white mb-4 group-hover:text-neural-purple transition-colors duration-300">
                    Intelligence
                  </h4>
                  <div className="h-1 w-20 bg-gradient-to-r from-neural-purple to-transparent rounded-full mx-auto mb-6"></div>
                  <p className="text-lg text-silver-gray leading-relaxed">
                    Wykorzystanie AI do automatyzacji złożonych procesów
                  </p>
                  
                  {/* Floating particles effect */}
                  <div className="absolute top-8 left-8 w-3 h-3 bg-neural-purple rounded-full opacity-60 animate-ping"></div>
                  <div className="absolute bottom-4 right-8 w-2 h-2 bg-neural-purple/70 rounded-full opacity-40 animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Business Focus */}
            <div className="group relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-matrix-green to-matrix-green/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500"></div>
              <div className="relative bg-gradient-to-br from-gray-900/80 to-neural-black/80 rounded-3xl p-10 border border-matrix-green/30 hover:border-matrix-green/60 transition-all duration-500 hover:transform hover:scale-105">
                <div className="text-center">
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-matrix-green/20 rounded-full blur-2xl animate-pulse"></div>
                    <div className="relative w-32 h-32 bg-gradient-to-br from-matrix-green to-matrix-green/70 rounded-full flex items-center justify-center mx-auto group-hover:animate-bounce shadow-2xl shadow-matrix-green/30">
                      <i className="fas fa-bullseye text-6xl text-white"></i>
                    </div>
                  </div>
                  
                  <h4 className="text-4xl font-space font-bold text-white mb-4 group-hover:text-matrix-green transition-colors duration-300">
                    Business Focus
                  </h4>
                  <div className="h-1 w-20 bg-gradient-to-r from-matrix-green to-transparent rounded-full mx-auto mb-6"></div>
                  <p className="text-lg text-silver-gray leading-relaxed">
                    Koncentracja na wartości dla użytkownika, nie na technologii
                  </p>
                  
                  {/* Floating particles effect */}
                  <div className="absolute top-6 right-6 w-3 h-3 bg-matrix-green rounded-full opacity-60 animate-ping"></div>
                  <div className="absolute bottom-8 left-4 w-2 h-2 bg-matrix-green/70 rounded-full opacity-40 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom accent line */}
          <div className="mt-16 flex justify-center">
            <div className="h-1 w-64 bg-gradient-to-r from-transparent via-electric-cyan to-transparent rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
