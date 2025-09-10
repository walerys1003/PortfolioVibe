import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1, "Imię jest wymagane"),
  email: z.string().email("Podaj prawidłowy adres email"),
  subject: z.string().min(1, "Temat jest wymagany"),
  message: z.string().min(10, "Wiadomość musi mieć co najmniej 10 znaków")
});

export async function registerRoutes(app: Express): Promise<Server> {
  // SEO: Robots.txt endpoint
  app.get("/robots.txt", (req, res) => {
    res.type('text/plain');
    res.send(`User-agent: *
Allow: /
Disallow: /api/

Sitemap: https://tomaszkotlinski.eu/sitemap.xml`);
  });

  // SEO: Enhanced XML Sitemap with images
  app.get("/sitemap.xml", (req, res) => {
    const lastMod = new Date().toISOString();
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>https://tomaszkotlinski.eu/</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>https://res.cloudinary.com/dreqn3t7e/image/upload/w_500,h_500,c_fill,f_webp,q_auto:good/v1750956043/ChatGPT_Image_26_cze_2025_18_39_02_hednaq.png</image:loc>
      <image:title>Tomasz Kotliński - AI Project Creator</image:title>
      <image:caption>Tomasz Kotliński, specjalista VIBE Coding i twórca projektów AI</image:caption>
    </image:image>
  </url>
  <url>
    <loc>https://tomaszkotlinski.eu/tomasz-kotlinski</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://tomaszkotlinski.eu/sitemap</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://tomaszkotlinski.eu/#about</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://tomaszkotlinski.eu/#projects</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://tomaszkotlinski.eu/#methodology</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://tomaszkotlinski.eu/#cooperation</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://tomaszkotlinski.eu/#contact</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
</urlset>`;

    res.type('application/xml');
    res.send(sitemap);
  });

  // HTML Sitemap page
  app.get("/sitemap", (req, res) => {
    const htmlSitemap = `<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mapa strony - Tomasz Kotliński</title>
    <meta name="description" content="Mapa strony portfolio Tomasza Kotlińskiego - AI Project Creator i VIBE Coding Specialist. Znajdź wszystkie sekcje i projekty.">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="https://tomaszkotlinski.eu/sitemap">
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; line-height: 1.6; margin: 0; padding: 20px; background: #0a0a0a; color: #e0e0e0; }
        .container { max-width: 800px; margin: 0 auto; }
        h1 { color: #00d4ff; margin-bottom: 30px; }
        .section { margin: 30px 0; padding: 20px; background: rgba(255,255,255,0.05); border-radius: 10px; }
        .section h2 { color: #00d4ff; margin-bottom: 15px; }
        ul { list-style: none; padding: 0; }
        li { margin: 10px 0; }
        a { color: #00d4ff; text-decoration: none; }
        a:hover { text-decoration: underline; }
        .back-link { display: inline-block; margin-top: 30px; padding: 10px 20px; background: #00d4ff; color: #0a0a0a; border-radius: 5px; text-decoration: none; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Mapa strony - Tomasz Kotliński</h1>
        
        <div class="section">
            <h2>Główne sekcje</h2>
            <ul>
                <li><a href="/">Strona główna - Tomasz Kotliński</a></li>
                <li><a href="/#about">O mnie - Kim jest Tomek Kotlinski</a></li>
                <li><a href="/#projects">Projekty AI - Portfolio 60+ projektów</a></li>
                <li><a href="/#methodology">Metodologia VIBE Coding</a></li>
                <li><a href="/#cooperation">Modele współpracy</a></li>
                <li><a href="/#contact">Kontakt z Tomaszem Kotlińskim</a></li>
            </ul>
        </div>

        <div class="section">
            <h2>Informacje o Tomaszu Kotlińskim</h2>
            <ul>
                <li><a href="/tomasz-kotlinski">Tomasz Kotliński - pełny profil</a></li>
                <li>Znany też jako: Tomek Kotlinski</li>
                <li>Portfolio: 60+ projektów AI i aplikacji webowych</li>
                <li>Specjalizacja: VIBE Coding, MVP Development</li>
                <li>Technologie: React, TypeScript, Node.js, AI</li>
            </ul>
        </div>

        <div class="section">
            <h2>Kategorie projektów</h2>
            <ul>
                <li>Rekrutacja i praca</li>
                <li>Zdrowie i medycyna</li>
                <li>AI i automatyzacja</li>
                <li>E-commerce i sprzedaż</li>
                <li>Portale społecznościowe</li>
                <li>Edukacja i rozwój</li>
                <li>Lifestyle i hobby</li>
                <li>Usługi specjalne</li>
            </ul>
        </div>

        <div class="section">
            <h2>SEO i narzędzia</h2>
            <ul>
                <li><a href="/sitemap.xml">Mapa XML dla robotów</a></li>
                <li><a href="/robots.txt">Plik robots.txt</a></li>
            </ul>
        </div>

        <a href="/" class="back-link">← Powrót do strony głównej</a>
    </div>
</body>
</html>`;
    
    res.send(htmlSitemap);
  });

  // SEO: Dedicated page for "Tomasz Kotliński" keyword
  app.get("/tomasz-kotlinski", (req, res) => {
    const profilePage = `<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tomasz Kotliński - Profil AI Project Creator i VIBE Coding Specialist</title>
    <meta name="description" content="Tomasz Kotliński (Tomek Kotlinski) - poznaj pełny profil AI Project Creator. Ponad 60 projektów AI, metodologia VIBE Coding, aplikacje webowe i MVP w rekordowym czasie.">
    <meta name="keywords" content="tomasz kotliński, tomek kotlinski, tomaszkotlinski, AI Project Creator, profil, biografia, portfolio, VIBE Coding specialist">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="https://tomaszkotlinski.eu/tomasz-kotlinski">
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; line-height: 1.6; margin: 0; padding: 20px; background: #0a0a0a; color: #e0e0e0; }
        .container { max-width: 900px; margin: 0 auto; }
        h1 { color: #00d4ff; margin-bottom: 30px; font-size: 2.5rem; }
        h2 { color: #00d4ff; margin-top: 40px; margin-bottom: 20px; }
        h3 { color: #00ff88; margin-top: 30px; }
        .intro { font-size: 1.2rem; margin-bottom: 40px; background: rgba(0, 212, 255, 0.1); padding: 30px; border-radius: 15px; border-left: 4px solid #00d4ff; }
        .section { margin: 40px 0; padding: 25px; background: rgba(255,255,255,0.05); border-radius: 15px; }
        .highlight { color: #00d4ff; font-weight: bold; }
        .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 30px 0; }
        .stat { background: rgba(0, 255, 136, 0.1); padding: 20px; border-radius: 10px; text-align: center; border: 1px solid #00ff88; }
        .stat-number { font-size: 2rem; font-weight: bold; color: #00ff88; }
        ul { padding-left: 20px; }
        li { margin: 10px 0; }
        a { color: #00d4ff; text-decoration: none; }
        a:hover { text-decoration: underline; }
        .cta-button { display: inline-block; margin: 20px 0; padding: 15px 30px; background: linear-gradient(135deg, #00d4ff, #00ff88); color: #0a0a0a; border-radius: 10px; text-decoration: none; font-weight: bold; }
        .back-link { display: inline-block; margin-top: 30px; padding: 10px 20px; background: #00d4ff; color: #0a0a0a; border-radius: 5px; text-decoration: none; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Tomasz Kotliński</h1>
        
        <div class="intro">
            <p><strong>Tomasz Kotliński</strong> (znany również jako <strong>Tomek Kotlinski</strong>) to uznany <span class="highlight">AI Project Creator</span> i <span class="highlight">VIBE Coding Specialist</span>, który rewolucjonizuje sposób tworzenia aplikacji webowych i startupów przy użyciu sztucznej inteligencji.</p>
        </div>

        <div class="stats">
            <div class="stat">
                <div class="stat-number">60+</div>
                <div>Projektów AI</div>
            </div>
            <div class="stat">
                <div class="stat-number">8</div>
                <div>Kategorii projektów</div>
            </div>
            <div class="stat">
                <div class="stat-number">7-14</div>
                <div>Dni realizacji MVP</div>
            </div>
            <div class="stat">
                <div class="stat-number">2-4k</div>
                <div>PLN - zakres cenowy</div>
            </div>
        </div>

        <div class="section">
            <h2>Kim jest Tomasz Kotliński?</h2>
            <p>Tomasz Kotliński to innowacyjny developer, który połączył swoją pasję do technologii z metodologią <strong>VIBE Coding</strong> - unikalnym podejściem do szybkiego tworzenia aplikacji przy użyciu AI. Jego portfolio obejmuje ponad 60 zrealizowanych projektów w różnych branżach.</p>
            
            <h3>Specjalizacje Tomasza Kotlińskiego:</h3>
            <ul>
                <li><strong>AI Project Creation</strong> - tworzenie aplikacji z wykorzystaniem sztucznej inteligencji</li>
                <li><strong>VIBE Coding</strong> - autorska metodologia szybkiego developmentu</li>
                <li><strong>MVP Development</strong> - tworzenie minimalnych produktów w rekordowym czasie</li>
                <li><strong>Full-Stack Development</strong> - React, TypeScript, Node.js</li>
                <li><strong>Startup Consulting</strong> - doradztwo technologiczne dla startupów</li>
            </ul>
        </div>

        <div class="section">
            <h2>Portfolio projektów Tomasza Kotlińskiego</h2>
            <p>Tomek Kotlinski stworzył ponad 60 projektów w 8 głównych kategoriach:</p>
            <ul>
                <li><strong>Rekrutacja i zatrudnienie</strong> - BudJob, HorecaWork, TirJob, PracaWHotelu</li>
                <li><strong>Zdrowie i medycyna</strong> - ZnaneLeki, Dentivo, OceniamyLeki, ZnaneSuple</li>
                <li><strong>AI i automatyzacja</strong> - AutoBlogAgent V2, Complaindly, ReputaBot, PolZap</li>
                <li><strong>Portale lifestyle</strong> - ZnaneKosmetyki, NowaUroda, ChirurgiaPiekna</li>
                <li><strong>E-commerce i marketplace</strong> - różnorodne rozwiązania handlowe</li>
                <li><strong>Edukacja i rozwój</strong> - platformy edukacyjne i e-learning</li>
                <li><strong>Społeczności i hobby</strong> - portale społecznościowe i tematyczne</li>
                <li><strong>Usługi specjalne</strong> - niestandardowe rozwiązania biznesowe</li>
            </ul>
        </div>

        <div class="section">
            <h2>Metodologia VIBE Coding</h2>
            <p>Tomasz Kotliński opracował unikalną metodologię <strong>VIBE Coding</strong>, która pozwala na tworzenie aplikacji webowych i MVP w czasie 7-14 dni. Ta innowacyjna metoda łączy:</p>
            <ul>
                <li>Sztuczną inteligencję w procesie developmentu</li>
                <li>Nowoczesne frameworki (React, TypeScript, Node.js)</li>
                <li>Agile development i rapid prototyping</li>
                <li>Automatyzację procesów testowania i deployment</li>
            </ul>
        </div>

        <div class="section">
            <h2>Dlaczego wybrać Tomasza Kotlińskiego?</h2>
            <ul>
                <li><strong>Doświadczenie</strong> - ponad 60 zrealizowanych projektów</li>
                <li><strong>Szybkość</strong> - MVP w 7-14 dni</li>
                <li><strong>Innowacyjność</strong> - wykorzystanie AI w developmencie</li>
                <li><strong>Kompleksowość</strong> - od pomysłu do gotowego produktu</li>
                <li><strong>Przystępność cenowa</strong> - projekty w zakresie 2-4k PLN</li>
                <li><strong>Nowoczesne technologie</strong> - React, TypeScript, Node.js, AI</li>
            </ul>
        </div>

        <a href="/#contact" class="cta-button">Skontaktuj się z Tomaszem Kotlińskim</a>
        <a href="/" class="back-link">← Powrót do portfolio</a>
    </div>
</body>
</html>`;
    
    res.send(profilePage);
  });

  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactSchema.parse(req.body);
      
      // Here you would typically send an email or store in database
      // For now, we'll just log it and return success
      console.log("Contact form submission:", validatedData);
      
      // You could integrate with email service here
      // await sendEmail(validatedData);
      
      res.json({ 
        success: true, 
        message: "Wiadomość została wysłana pomyślnie!" 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Błąd walidacji danych",
          errors: error.errors 
        });
      } else {
        console.error("Contact form error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Wystąpił błąd serwera" 
        });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
