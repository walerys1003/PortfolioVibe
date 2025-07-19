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
        <div className="mb-16">
          <h3 className="text-responsive-3xl font-space font-bold mb-12 text-center text-holo">Moje narzędzia AI</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card-holo rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <i className="fas fa-bolt text-2xl text-electric-cyan mr-3"></i>
                <h4 className="text-lg font-space font-semibold">Bolt.new</h4>
              </div>
              <p className="text-sm text-silver-gray mb-3">Kreator aplikacji przez prompty</p>
              <p className="text-xs text-ghost-white leading-relaxed">
                Zaawansowana platforma budująca pełnoprawne aplikacje front-end i back-end wyłącznie za pomocą promptów słownych.
              </p>
            </div>
            
            <div className="card-holo rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <i className="fas fa-heart text-2xl text-neural-purple mr-3"></i>
                <h4 className="text-lg font-space font-semibold">Lovable.dev</h4>
              </div>
              <p className="text-sm text-silver-gray mb-3">Aplikacje przez konwersację z AI</p>
              <p className="text-xs text-ghost-white leading-relaxed">
                Platforma umożliwiająca tworzenie całych aplikacji mobilnych i webowych poprzez naturalną konwersację z AI.
              </p>
            </div>
            
            <div className="card-holo rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <i className="fas fa-ghost text-2xl text-matrix-green mr-3"></i>
                <h4 className="text-lg font-space font-semibold">Replit Ghostwriter</h4>
              </div>
              <p className="text-sm text-silver-gray mb-3">Rozmowa z AI w kodowaniu</p>
              <p className="text-xs text-ghost-white leading-relaxed">
                Zaawansowany asystent AI do prowadzenia rozmowy z AI podczas pisania i refaktoryzacji kodu.
              </p>
            </div>
            
            <div className="card-holo rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <i className="fab fa-github text-2xl text-energy-orange mr-3"></i>
                <h4 className="text-lg font-space font-semibold">Manus.ai</h4>
              </div>
              <p className="text-sm text-silver-gray mb-3">Projekty w GitHub przez prompty</p>
              <p className="text-xs text-ghost-white leading-relaxed">
                Platforma tworząca całe projekty bezpośrednio w repozytoriach GitHub na podstawie promptów.
              </p>
            </div>
            
            <div className="card-holo rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <i className="fas fa-rocket text-2xl text-electric-cyan mr-3"></i>
                <h4 className="text-lg font-space font-semibold">MGX.dev</h4>
              </div>
              <p className="text-sm text-silver-gray mb-3">Ekspresowe generowanie UI</p>
              <p className="text-xs text-ghost-white leading-relaxed">
                Platforma do błyskawicznego generowania aplikacji i interfejsów użytkownika przez prompty.
              </p>
            </div>
            
            <div className="card-holo rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <i className="fas fa-magic text-2xl text-energy-orange mr-3"></i>
                <h4 className="text-lg font-space font-semibold">Same.new</h4>
              </div>
              <p className="text-sm text-silver-gray mb-3">Tworzy pełne aplikacje przez prompty</p>
              <p className="text-xs text-ghost-white leading-relaxed">
                Wykorzystuje AI‑asystenta (tzw. Agenticmax), oferuje edytor, backend, integrację z bazami danych.
              </p>
            </div>
          </div>
        </div>

        {/* VIBE Coding Philosophy */}
        <div className="card-holo rounded-2xl p-8">
          <h3 className="text-2xl font-space font-bold mb-6 text-center text-gradient">Filozofia VIBE Coding</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-electric-cyan/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-tachometer-alt text-2xl text-electric-cyan"></i>
              </div>
              <h4 className="text-lg font-space font-semibold mb-2 text-electric-cyan">Velocity</h4>
              <p className="text-sm text-silver-gray">Od pomysłu do działającego produktu w rekordowym czasie</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-neural-purple/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-brain text-2xl text-neural-purple"></i>
              </div>
              <h4 className="text-lg font-space font-semibold mb-2 text-neural-purple">Intelligence</h4>
              <p className="text-sm text-silver-gray">Wykorzystanie AI do automatyzacji złożonych procesów</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-matrix-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-bullseye text-2xl text-matrix-green"></i>
              </div>
              <h4 className="text-lg font-space font-semibold mb-2 text-matrix-green">Business Focus</h4>
              <p className="text-sm text-silver-gray">Koncentracja na wartości dla użytkownika, nie na technologii</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
