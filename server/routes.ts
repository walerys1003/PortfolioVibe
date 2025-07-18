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
