import express from 'express';
import path from 'path';
import os from 'os';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

// Detects the machine's LAN IPv4 address (e.g. 192.168.x.x) for network access
function getLocalNetworkIP(): string | null {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return null;
}

/**
 * All app data (users, students, parents, wardens, blocks, rooms, attendance,
 * complaints, home passes, announcements, inventory, maintenance, notifications,
 * lost & found) now lives in Firebase Firestore and is read/written directly
 * from the frontend via src/services/api.ts + src/firebase.ts.
 *
 * This server only handles:
 *   1. Serving the app (via Vite in dev, static files in production)
 *   2. Proxying the Gemini AI assistant call, since that needs a server-side
 *      API key that must never be exposed to the browser.
 */
async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Gemini AI Assistant Proxy endpoint
  app.post('/api/ai/assistant', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        return res.json({
          reply: 'I am the Hostel AI Assistant! Note: Add a valid GEMINI_API_KEY in your secrets to enable live generative AI, but here is a helpful automated response based on hostel policy: Curfew is at 09:30 PM, Home passes require parent approval, and mess menus rotate weekly.'
        });
      }

      const { prompt, context } = req.body;
      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `You are the Hostel Management System AI Assistant.
You answer queries from Students, Parents, Wardens, and Admins regarding hostel rules, leave procedures, mess menus, complaint resolutions, and general guidance.
Be polite, professional, concise, and helpful.
System Context: ${JSON.stringify(context || {})}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7
        }
      });

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error('AI Assistant Error:', error);
      res.status(500).json({ error: error.message || 'Failed to process AI query' });
    }
  });

  // --- VITE MIDDLEWARE / PRODUCTION STATIC ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    const networkIP = getLocalNetworkIP();
    console.log('\nHostel Management System Server running!\n');
    console.log(`  ➜  Local:    http://localhost:${PORT}`);
    if (networkIP) {
      console.log(`  ➜  Network:  http://${networkIP}:${PORT}`);
    } else {
      console.log('  ➜  Network:  (no active network interface found)');
    }
    console.log('');
  });
}

startServer();
