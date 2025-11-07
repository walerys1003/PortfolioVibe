export default function Methodology() {
  return (
    <section id="methodology" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-responsive-5xl font-space font-bold mb-6 text-gradient">
            AI + VIBE Coding = Doskonałe MVP
          </h2>
          <p className="text-xl text-neural-purple mb-4">Przełamałem bariery IT, łącząc sztuczną inteligencję z kreatywnym kodowaniem. Teraz pomysły zamieniam w działające produkty szybciej niż kiedykolwiek!</p>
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
                    <td className="py-4 text-electric-cyan font-bold">3-6 tys. zł</td>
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
        <div id="ai-tools" className="mb-20 relative scroll-mt-20">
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

          {/* AI Tools Categories */}
          <div className="space-y-16">
            {/* AI-asystenci i wsparcie kodowania */}
            <div>
              <h4 className="text-3xl font-space font-bold text-electric-cyan mb-8 text-center">
                AI-asystenci i wsparcie kodowania
              </h4>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Replit Ghostwriter */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-matrix-green/20 hover:border-matrix-green/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-matrix-green/10 via-transparent to-matrix-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-matrix-green to-matrix-green/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fas fa-ghost text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">Replit Ghostwriter</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Zaawansowany asystent AI do prowadzenia rozmowy z AI podczas pisania i refaktoryzacji kodu. Automatycznie proponuje fragmenty kodu, poprawki i uzupełnienia w czasie rzeczywistym.
                    </p>
                  </div>
                </div>

                {/* GitHub Copilot */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-electric-cyan/20 hover:border-electric-cyan/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-electric-cyan/10 via-transparent to-electric-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-electric-cyan to-electric-cyan/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fab fa-github text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">GitHub Copilot</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      AI oparty na modelu OpenAI, który autouzupełnia kod w edytorach, takich jak VS Code. Podpowiada funkcje, całe bloki kodu, a nawet testy na podstawie kontekstu i komentarzy.
                    </p>
                  </div>
                </div>

                {/* Cursor */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-neural-purple/20 hover:border-neural-purple/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-neural-purple/10 via-transparent to-neural-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-neural-purple to-neural-purple/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fas fa-edit text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">Cursor</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Nowoczesny edytor kodu oparty o AI (Claude, GPT-4o), zoptymalizowany pod inteligentne autouzupełnianie, generowanie i refaktoryzację całych plików. Pozwala pisać, debugować i rozwijać projekty w trybie rozmowy z AI.
                    </p>
                  </div>
                </div>

                {/* Amazon CodeWhisperer */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-energy-orange/20 hover:border-energy-orange/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-energy-orange/10 via-transparent to-energy-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-energy-orange to-energy-orange/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fab fa-aws text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">Amazon CodeWhisperer</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Asystent AI stworzony przez AWS, wspierający programistów w językach takich jak Python, JavaScript, Java czy C#. Silnie integruje się z AWS, automatycznie podpowiadając fragmenty kodu zgodne z najlepszymi praktykami chmurowymi.
                    </p>
                  </div>
                </div>

                {/* Codeium */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-matrix-green/20 hover:border-matrix-green/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-matrix-green/10 via-transparent to-matrix-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-matrix-green to-matrix-green/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fas fa-code text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">Codeium</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Darmowy AI-copilot działający w ponad 70 językach programowania i kilkunastu IDE. Oferuje autouzupełnianie, generowanie kodu z promptów i szybkie wyszukiwanie w kodzie (AI-powered search).
                    </p>
                  </div>
                </div>

                {/* CodeWP */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-electric-cyan/20 hover:border-electric-cyan/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-electric-cyan/10 via-transparent to-electric-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-electric-cyan to-electric-cyan/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fab fa-wordpress text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">CodeWP</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Skierowany do WordPress — AI generuje PHP, JavaScript i inne fragmenty kodu dedykowane do wtyczek i motywów. Ułatwia programowanie w ekosystemie WP nawet początkującym.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Generowanie aplikacji, UI i backendu przez "prompt" */}
            <div>
              <h4 className="text-3xl font-space font-bold text-neural-purple mb-8 text-center">
                Generowanie aplikacji, UI i backendu przez "prompt"
              </h4>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Bolt.new */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-electric-cyan/20 hover:border-electric-cyan/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-electric-cyan/10 via-transparent to-electric-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-electric-cyan to-electric-cyan/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fas fa-bolt text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">Bolt.new</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Kreator aplikacji przez prompty — zaawansowana platforma budująca pełnoprawne aplikacje front-end i back-end wyłącznie za pomocą promptów słownych.
                    </p>
                  </div>
                </div>

                {/* Lovable.dev */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-neural-purple/20 hover:border-neural-purple/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-neural-purple/10 via-transparent to-neural-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-neural-purple to-neural-purple/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fas fa-heart text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">Lovable.dev</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Umożliwia tworzenie całych aplikacji mobilnych i webowych poprzez naturalną konwersację z AI, która prowadzi użytkownika krok po kroku.
                    </p>
                  </div>
                </div>

                {/* Manus.ai */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-energy-orange/20 hover:border-energy-orange/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-energy-orange/10 via-transparent to-energy-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-energy-orange to-energy-orange/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fab fa-github text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">Manus.ai</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Tworzy całe projekty bezpośrednio w repozytoriach GitHub na podstawie promptów; od generowania struktury po gotowe funkcje.
                    </p>
                  </div>
                </div>

                {/* MGX.dev */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-matrix-green/20 hover:border-matrix-green/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-matrix-green/10 via-transparent to-matrix-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-matrix-green to-matrix-green/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fas fa-rocket text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">MGX.dev</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Ekspresowe generowanie UI — platforma pozwalająca błyskawicznie generować aplikacje i interfejsy użytkownika przez prompty, bez pisania kodu ręcznie.
                    </p>
                  </div>
                </div>

                {/* Same.new */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-electric-cyan/20 hover:border-electric-cyan/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-electric-cyan/10 via-transparent to-electric-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-electric-cyan to-electric-cyan/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fas fa-magic text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">Same.new</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Tworzy pełne aplikacje przez prompty, wykorzystując tzw. Agenticmax — AI, które oferuje gotowy edytor, backend i integrację z bazami danych.
                    </p>
                  </div>
                </div>

                {/* TeleportHQ */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-neural-purple/20 hover:border-neural-purple/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-neural-purple/10 via-transparent to-neural-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-neural-purple to-neural-purple/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fas fa-draw-polygon text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">TeleportHQ</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Narzędzie do wizualnego tworzenia interfejsów (drag-and-drop), które generuje kod React, Vue czy HTML/CSS automatycznie.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Automatyzacja testów i dokumentacji */}
            <div>
              <h4 className="text-3xl font-space font-bold text-matrix-green mb-8 text-center">
                Automatyzacja testów i dokumentacji
              </h4>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Tabnine */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-energy-orange/20 hover:border-energy-orange/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-energy-orange/10 via-transparent to-energy-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-energy-orange to-energy-orange/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fas fa-code text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">Tabnine</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      AI wspierający autouzupełnianie kodu w wielu językach i edytorach, a także proponujący testy i poprawki. Działa lokalnie i w chmurze.
                    </p>
                  </div>
                </div>

                {/* Codiga */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-matrix-green/20 hover:border-matrix-green/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-matrix-green/10 via-transparent to-matrix-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-matrix-green to-matrix-green/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fas fa-shield-alt text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">Codiga</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      AI do analizy jakości kodu, wykrywania antywzorców i generowania testów. Zapewnia sugestie stylu, refaktoryzację i integrację do CI.
                    </p>
                  </div>
                </div>

                {/* Testim.io */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-electric-cyan/20 hover:border-electric-cyan/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-electric-cyan/10 via-transparent to-electric-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-electric-cyan to-electric-cyan/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fas fa-vial text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">Testim.io</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Platforma AI do automatyzacji testów end-to-end i UI w aplikacjach webowych oraz mobilnych. Umożliwia tworzenie stabilnych, samonaprawiających się testów bez konieczności pisania dużych ilości kodu testowego.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Innowacyjne i niszowe narzędzia */}
            <div>
              <h4 className="text-3xl font-space font-bold text-energy-orange mb-8 text-center">
                Innowacyjne i niszowe narzędzia
              </h4>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Microsoft Power Apps */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-electric-cyan/20 hover:border-electric-cyan/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-electric-cyan/10 via-transparent to-electric-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-electric-cyan to-electric-cyan/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fab fa-microsoft text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">Microsoft Power Apps</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Pozwala tworzyć aplikacje biznesowe z pomocą AI, bez potrzeby kodowania. AI Builder dodaje automatyczne wykrywanie wzorców i generowanie logiki.
                    </p>
                  </div>
                </div>

                {/* AutoGen */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-neural-purple/20 hover:border-neural-purple/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-neural-purple/10 via-transparent to-neural-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-neural-purple to-neural-purple/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fas fa-robot text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">AutoGen Framework</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Wykorzystuje agentów AI do automatyzacji całych etapów developmentu — od przygotowania struktury, przez testy, aż po wdrożenie.
                    </p>
                  </div>
                </div>

                {/* Windmill.dev */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-neural-black/50 border border-matrix-green/20 hover:border-matrix-green/60 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-br from-matrix-green/10 via-transparent to-matrix-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-matrix-green to-matrix-green/70 rounded-xl flex items-center justify-center mr-3">
                        <i className="fas fa-wind text-lg text-white"></i>
                      </div>
                      <h5 className="text-xl font-space font-bold text-white">Windmill.dev</h5>
                    </div>
                    <p className="text-silver-gray text-sm leading-relaxed">
                      Open-source'owa platforma do tworzenia i uruchamiania workflowów, API oraz backendu z użyciem AI. Łączy podejście low-code z pełnym dostępem do kodu, pozwalając budować zarówno prototypy, jak i skalowalne aplikacje.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VIBE Coding Philosophy - Spectacular Version */}
        <div className="relative">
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
          <div className="mt-8 flex justify-center">
            <div className="h-1 w-64 bg-gradient-to-r from-transparent via-electric-cyan to-transparent rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
