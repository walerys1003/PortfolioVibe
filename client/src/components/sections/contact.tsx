import { useState, useEffect } from "react";
import { useForm, ValidationError } from '@formspree/react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [state, handleSubmit] = useForm("meoznjan");
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const { toast } = useToast();

  // Handle successful submission
  useEffect(() => {
    if (state.succeeded) {
      toast({
        title: "Wiadomość wysłana!",
        description: "Dziękuję za kontakt. Odpowiem tak szybko jak to możliwe.",
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  }, [state.succeeded, toast]);

  // Handle errors
  useEffect(() => {
    if (state.errors && Object.keys(state.errors).length > 0) {
      toast({
        title: "Błąd",
        description: "Wystąpił problem z wysłaniem wiadomości. Spróbuj ponownie.",
        variant: "destructive",
      });
    }
  }, [state.errors, toast]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-responsive-5xl font-space font-bold mb-6 text-gradient">
            Kontakt z Tomaszem Kotlińskim
          </h2>
          <p className="text-xl text-ghost-white max-w-3xl mx-auto mb-8">
            Gotowy na rozpoczęcie współpracy? <strong>Tomasz Kotliński</strong> (Tomek Kotlinski) czeka na Twój projekt. 
            Skontaktuj się już dziś i poznaj możliwości metodologii VIBE Coding w tworzeniu Twojego MVP lub aplikacji AI.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="card-holo rounded-2xl p-8">
            <h3 className="text-xl font-space font-semibold mb-6 text-holo">Wyślij wiadomość</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="block text-sm font-medium text-silver-gray mb-2">
                  Imię i nazwisko
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full bg-deep-neural border-2 border-electric-cyan/30 rounded-xl px-4 py-3 text-ghost-white focus:border-electric-cyan focus:outline-none transition-colors duration-300"
                  placeholder="Jan Kowalski"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="email" className="block text-sm font-medium text-silver-gray mb-2">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full bg-deep-neural border-2 border-electric-cyan/30 rounded-xl px-4 py-3 text-ghost-white focus:border-electric-cyan focus:outline-none transition-colors duration-300"
                  placeholder="jan@example.com"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="subject" className="block text-sm font-medium text-silver-gray mb-2">
                  Temat projektu
                </Label>
                <Select value={formData.subject} onValueChange={(value) => handleInputChange('subject', value)}>
                  <SelectTrigger className="w-full bg-deep-neural border-2 border-electric-cyan/30 rounded-xl px-4 py-3 text-ghost-white focus:border-electric-cyan focus:outline-none transition-colors duration-300">
                    <SelectValue placeholder="Wybierz temat" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="webapp">Aplikacja webowa</SelectItem>
                    <SelectItem value="portal">Portal branżowy</SelectItem>
                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                    <SelectItem value="mvp">MVP startupu</SelectItem>
                    <SelectItem value="ai">Automatyzacja AI</SelectItem>
                    <SelectItem value="other">Inne</SelectItem>
                  </SelectContent>
                </Select>
                {/* Hidden input for Formspree subject field */}
                <input type="hidden" name="subject" value={formData.subject} />
              </div>
              
              <div>
                <Label htmlFor="message" className="block text-sm font-medium text-silver-gray mb-2">
                  Opis projektu
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  rows={4}
                  className="w-full bg-deep-neural border-2 border-electric-cyan/30 rounded-xl px-4 py-3 text-ghost-white focus:border-electric-cyan focus:outline-none transition-colors duration-300"
                  placeholder="Opisz swój pomysł..."
                  required
                />
              </div>
              
              <Button 
                type="submit" 
                disabled={state.submitting}
                className="w-full btn-neural py-4 rounded-xl text-white font-space font-semibold hover:transform hover:scale-105 transition-all duration-300"
              >
                {state.submitting ? 'Wysyłanie...' : 'Wyślij wiadomość'}
              </Button>
              
              {/* Formspree validation errors */}
              <ValidationError 
                prefix="Name" 
                field="name"
                errors={state.errors}
                className="text-red-400 text-sm"
              />
              <ValidationError 
                prefix="Email" 
                field="email"
                errors={state.errors}
                className="text-red-400 text-sm"
              />
              <ValidationError 
                prefix="Subject" 
                field="subject"
                errors={state.errors}
                className="text-red-400 text-sm"
              />
              <ValidationError 
                prefix="Message" 
                field="message"
                errors={state.errors}
                className="text-red-400 text-sm"
              />
            </form>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="card-holo rounded-xl p-6">
              <h3 className="text-xl font-space font-semibold mb-4 text-electric-cyan">Szybki kontakt</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center mb-2">
                    <i className="fas fa-phone text-electric-cyan mr-3"></i>
                    <span className="font-semibold">501 42 00 42</span>
                  </div>
                  <p className="text-xs text-silver-gray ml-6">Dostępny 9:00-18:00, pon-pt<br/>Najlepszy dla pilnych spraw i pierwszych rozmów</p>
                </div>
                <div>
                  <div className="flex items-center mb-2">
                    <i className="fas fa-envelope text-electric-cyan mr-3"></i>
                    <span>kotlinski.tomek@gmail.com</span>
                  </div>
                  <p className="text-xs text-silver-gray ml-6">Odpowiadam w ciągu 24h<br/>Idealny dla szczegółowych propozycji</p>
                </div>
                <div>
                  <div className="flex items-center mb-2">
                    <i className="fas fa-map-marker-alt text-electric-cyan mr-3"></i>
                    <span>Polska - Poznań</span>
                  </div>
                  <p className="text-xs text-silver-gray ml-6">Spotkania osobiste i online (Zoom, Teams, Meet)</p>
                </div>
              </div>
            </div>
            
            <div className="card-holo rounded-xl p-6">
              <h3 className="text-xl font-space font-semibold mb-4 text-neural-purple">Proces współpracy</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start">
                  <span className="bg-electric-cyan text-deep-neural rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">1</span>
                  <span>Analiza pomysłu i potencjału rynkowego</span>
                </div>
                <div className="flex items-start">
                  <span className="bg-neural-purple text-deep-neural rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">2</span>
                  <span>Wybór odpowiednich narzędzi AI</span>
                </div>
                <div className="flex items-start">
                  <span className="bg-matrix-green text-deep-neural rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">3</span>
                  <span>Prototypowanie w 1-2 dni</span>
                </div>
                <div className="flex items-start">
                  <span className="bg-energy-orange text-deep-neural rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">4</span>
                  <span>Iteracje i testowanie rynkowe</span>
                </div>
              </div>
            </div>
            
            <div className="card-holo rounded-xl p-6 text-center">
              <h3 className="text-lg font-space font-semibold mb-2 text-gradient">Gotowy na start?</h3>
              <p className="text-sm text-silver-gray mb-4">Czas realizacji: 7-14 dni</p>
              <p className="text-sm text-silver-gray">Koszt: 3-6 tys. PLN</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
