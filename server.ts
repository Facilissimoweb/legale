import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy Gemini Initialization
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("La chiave API GEMINI_API_KEY non è configurata nei segreti.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// API Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', studio: 'Studio Legale Corallini Garampi' });
});

// API Legal Assistant (Orientamento Legale AI in italiano)
app.post('/api/legal-ai', async (req, res) => {
  try {
    const { message, category } = req.body;
    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Messaggio non valido' });
      return;
    }

    const ai = getGeminiClient();
    const systemPrompt = `Sei l'Assistente Digitale Ufficiale dello "Studio Legale Corallini Garampi" (fondato nel 2013 dall'Avv. Francesco Corallini Garampi, Avvocato Cassazionista esperto in Diritto Civile, Commerciale, Tributario, Bancario e Data Protection/DPO, con sedi a Genova e Milano).

Istruzioni comportamentali:
1. Rispondi in italiano in modo molto professionale, empatico, chiaro e conciso.
2. Fornisci un inquadramento giuridico generale orientativo (ad es. riferimenti al Codice Civile italiano, norme sul condominio, diritto di famiglia, successioni, recupero crediti, privacy GDPR, contestazioni tributarie o contrattualistica).
3. Includi SEMPRE una nota informativa chiara: specificando che la risposta ha scopo puramente informativo e non sostituisce il parere legale formale reso in studio dall'Avvocato.
4. Invita gentilmente l'utente a prenotare una consulenza diretta in studio (a Genova o Milano) o una videoconsulenza via WhatsApp o tramite l'apposito form di contatto per un esame approfondito dei documenti.
5. Settore richiesto dall'utente: ${category || 'Diritto Civile Generale'}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: message,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error('Error in /api/legal-ai:', error);
    res.status(500).json({
      error: 'Impossibile generare la risposta al momento. Ti invitiamo a contattare direttamente lo Studio Legale via WhatsApp o telefono (+39 010 589214).',
      details: error?.message,
    });
  }
});

// Vite middleware for development & static file serving in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Studio Legale Corallini Garampi app running on http://localhost:${PORT}`);
  });
}

startServer();
