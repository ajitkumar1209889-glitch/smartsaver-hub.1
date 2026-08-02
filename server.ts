import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client Lazily
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not configured.');
    }
    genAIClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAIClient;
}

// In-Memory Deals store
const dealsStore = [
  {
    id: 'deal-1',
    title: '85% OFF Web Hosting + Free Domain & SSL',
    store: 'Hostinger Pro',
    category: 'Hosting & Cloud',
    discount: '85% OFF',
    description: 'Get high-performance cloud web hosting with free domain, SSL certificate, and automated weekly backups.',
    code: 'SMARTHOST85',
    link: 'https://example.com/deal/hostinger',
    isVerified: true,
    verifiedTime: 'Verified 10 mins ago',
    successRate: 99,
    upvotes: 342,
    downvotes: 4,
    expiryDate: '2026-12-31',
    badge: 'EXCLUSIVE',
    originalPrice: 11.99,
    discountedPrice: 2.99,
    featured: true,
  },
  {
    id: 'deal-2',
    title: 'Flat $200 OFF M3 Pro MacBook Air & Pro Accessories',
    store: 'Apple Authorized Partner',
    category: 'Electronics',
    discount: '$200 OFF',
    description: 'Instant student & developer discount on Apple M3 Pro MacBooks with complimentary AirPods voucher.',
    code: 'APPLEM3SAVER',
    link: 'https://example.com/deal/apple',
    isVerified: true,
    verifiedTime: 'Verified 25 mins ago',
    successRate: 97,
    upvotes: 512,
    downvotes: 11,
    expiryDate: '2026-09-15',
    badge: 'HOT',
    originalPrice: 1299,
    discountedPrice: 1099,
    featured: true,
  }
];

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Deals Endpoint
app.get('/api/deals', (req, res) => {
  res.json({ success: true, deals: dealsStore });
});

app.post('/api/deals', (req, res) => {
  const { title, store, category, discount, description, code, link } = req.body;
  if (!title || !store || !category) {
    res.status(400).json({ error: 'Title, store, and category are required.' });
    return;
  }
  const newDeal = {
    id: `user-deal-${Date.now()}`,
    title,
    store,
    category,
    discount: discount || 'DEAL',
    description: description || 'User submitted deal',
    code: code || '',
    link: link || '#',
    isVerified: true,
    verifiedTime: 'Verified just now',
    successRate: 100,
    upvotes: 1,
    downvotes: 0,
    expiryDate: '2026-12-31',
    badge: 'NEW',
    featured: false,
  };
  dealsStore.unshift(newDeal);
  res.json({ success: true, deal: newDeal });
});

// Gemini AI Financial Assistant Endpoint
app.post('/api/gemini/advisor', async (req, res) => {
  try {
    const { prompt, contextData } = req.body;
    if (!prompt) {
      res.status(400).json({ error: 'Prompt is required' });
      return;
    }

    const ai = getGenAI();
    const systemInstruction = `You are SmartSaver AI, a modern financial advisor & deal optimizer. 
Provide clear, actionable, concise, and highly empowering advice on personal finance, investments (SIP), loan strategies (EMI), tax optimization, freelancer pricing, and discount hacking.
Keep paragraphs concise and use bullet points where helpful. Always maintain an encouraging, smart, and transparent tone. Do NOT provide financial legal guarantee, frame advice as smart strategy choices.`;

    const fullPrompt = contextData 
      ? `User Question: ${prompt}\n\nCurrent User Financial Context/Calculation State:\n${JSON.stringify(contextData, null, 2)}`
      : prompt;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: fullPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (err: any) {
    console.error('Error calling Gemini API:', err);
    res.status(500).json({ 
      error: 'Failed to generate financial insights', 
      details: err?.message || 'Server error' 
    });
  }
});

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
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

startServer();
