import express from 'express';
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from 'dotenv';
import axios from 'axios';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY as string,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  const SARVAM_API_KEY = process.env.SARVAM_API_KEY;

  // API Analytics & Logging Middleware
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
  });

// Script Analysis & Topic Research
app.post('/api/research', async (req, res) => {
  const { source, input, language } = req.body;
  try {
    const prompt = `Research the following ${source}: "${input}". 
    The target language is ${language}.
    Provide 3-5 distinct script options or angles to explore.
    For each option, provide a title and a brief 2-sentence concept.
    Return the response in valid JSON format.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        tools: [{ googleSearch: {} }],
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            options: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  concept: { type: Type.STRING },
                  angle: { type: Type.STRING }
                },
                required: ["title", "concept"]
              }
            }
          }
        }
      }
    });

    res.json(JSON.parse(response.text));
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// Full Script Generation
app.post('/api/generate-script', async (req, res) => {
  const { title, concept, language } = req.body;
  try {
    const prompt = `Write a detailed video script in ${language} for the following concept:
    Title: ${title}
    Concept: ${concept}
    
    The script should include:
    1. Characters (with names and brief descriptions)
    2. Scenes with Locations
    3. Dialogues
    4. Camera Angles
    5. Visual Cues
    6. Image generation prompts for each character.
    
    Return the response in JSON format.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            characters: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  imagePrompt: { type: Type.STRING }
                }
              }
            },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  heading: { type: Type.STRING },
                  visuals: { type: Type.STRING },
                  cameraAngle: { type: Type.STRING },
                  elements: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        type: { type: Type.STRING, description: "dialogue, action, or cue" },
                        character: { type: Type.STRING },
                        text: { type: Type.STRING }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });

    res.json(JSON.parse(response.text));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Sarvam AI TTS Proxy
app.post('/api/tts', async (req, res) => {
  const { text, languageCode } = req.body;
  if (!SARVAM_API_KEY) {
    return res.status(401).json({ error: "Sarvam API Key missing" });
  }

  try {
    // Note: Sarvam API endpoint for TTS
    // We adjust based on their documentation: https://api.sarvam.ai/text-to-speech
    const payload = {
      inputs: [text],
      target_language_code: languageCode || "hi-IN",
      speaker: "meera", // default speaker
      pitch: 0,
      pace: 1.0,
      loudness: 1.5,
      speech_sample_rate: 22050,
      enable_preprocessing: true,
      model: "bulbul:v1"
    };

    const response = await axios.post('https://api.sarvam.ai/text-to-speech', payload, {
      headers: {
        'api-subscription-key': SARVAM_API_KEY,
        'Content-Type': 'application/json'
      }
    });

    res.json(response.data);
  } catch (error: any) {
    res.status(error.response?.status || 500).json(error.response?.data || { error: error.message });
  }
});

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
