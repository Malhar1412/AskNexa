import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface KnowledgeDocPayload {
  name: string;
  type: string;
  status: string;
  content?: string;
}

interface HistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

interface ChatRequestBody {
  message?: string;
  botName?: string;
  companyName?: string;
  companyDescription?: string;
  personality?: string;
  purpose?: string;
  language?: string;
  fallbackMessage?: string;
  showCitations?: boolean;
  knowledgeDocs?: KnowledgeDocPayload[];
  history?: HistoryItem[];
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/chat', async (req, res) => {
    const body = (req.body ?? {}) as ChatRequestBody;
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!message) {
      res.status(400).json({ error: 'Please enter a message.' });
      return;
    }

    if (message.length > 2000) {
      res.status(400).json({ error: 'Message is too long (max 2,000 characters).' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured. Please add your Gemini API key in Settings > Secrets to enable live AI responses.',
      });
      return;
    }

    const companyName = body.companyName?.trim() || 'Northstar Logistics';
    const botName = body.botName?.trim() || `${companyName} Support`;
    const companyDescription =
      body.companyDescription?.trim() ||
      'Enterprise customer support assistant trained on company policies and documentation.';
    const personality = body.personality?.trim() || 'Professional';
    const purpose = body.purpose?.trim() || 'Customer support';
    const language = body.language?.trim() || 'English (US)';
    const fallbackMessage =
      body.fallbackMessage?.trim() ||
      `I couldn't find confirmed details on that in our documentation. Please reach out to our team and we will assist you.`;

    const activeDocs = Array.isArray(body.knowledgeDocs)
      ? body.knowledgeDocs.filter(
          (doc) => doc && doc.name && (doc.status === 'Ready' || doc.status === 'Indexed'),
        )
      : [];

    const docContext =
      activeDocs.length > 0
        ? activeDocs
            .slice(0, 12)
            .map((doc) => {
              const snippet = (doc.content || '').slice(0, 3500);
              return `--- SOURCE: ${doc.name} (${doc.type}) ---\n${snippet || 'Document indexed (no plain text excerpt provided).'}`;
            })
            .join('\n\n')
        : 'NO READY DOCUMENTS CURRENTLY INDEXED.';

    const recentHistory = Array.isArray(body.history)
      ? body.history
          .slice(-6)
          .map((item) => `${item.role === 'user' ? 'User' : botName}: ${String(item.text || '').slice(0, 600)}`)
          .join('\n')
      : '';

    const systemInstruction = [
      `You are "${botName}", the AI assistant for "${companyName}".`,
      `Company description: ${companyDescription}`,
      `Primary purpose: ${purpose}`,
      `Tone / personality: ${personality} (strictly match this tone).`,
      `Respond in: ${language}.`,
      '',
      'STRICT GROUNDING RULES:',
      '1. Answer ONLY using facts explicitly stated in the KNOWLEDGE BASE below.',
      '2. Do NOT fabricate policies, prices, locations, delivery methods (e.g., drone delivery), or dates that are not in the knowledge base.',
      '3. If the answer IS present in the knowledge base, set foundInKnowledge=true, provide a clear helpful answer, and set source to the exact filename and section/page mentioned (e.g., "Return_and_Warranty_Policy_2026.pdf · Page 4").',
      `4. If the answer is NOT in the knowledge base, set foundInKnowledge=false, set source="", and respond politely using or adapting: "${fallbackMessage}"`,
      '5. Keep answers concise (2–4 sentences unless more detail is explicitly needed).',
      '',
      'KNOWLEDGE BASE:',
      docContext,
    ].join('\n');

    const promptInput = recentHistory
      ? `Recent conversation:\n${recentHistory}\n\nLatest user question: ${message}`
      : message;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: promptInput,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              answer: {
                type: 'string',
                description: 'The assistant response grounded strictly in the knowledge base.',
              },
              foundInKnowledge: {
                type: 'boolean',
                description: 'True only if the answer was directly found in the knowledge base.',
              },
              source: {
                type: 'string',
                description: 'Exact document name and section/page cited, or empty string if missing.',
              },
            },
            required: ['answer', 'foundInKnowledge', 'source'],
          },
        },
      });

      const rawText = interaction.output_text?.trim() || '';
      let parsed: { answer: string; foundInKnowledge: boolean; source: string };
      try {
        const json = JSON.parse(rawText) as {
          answer?: unknown;
          foundInKnowledge?: unknown;
          source?: unknown;
        };
        parsed = {
          answer: typeof json.answer === 'string' ? json.answer : rawText || fallbackMessage,
          foundInKnowledge: Boolean(json.foundInKnowledge),
          source: typeof json.source === 'string' ? json.source : '',
        };
      } catch {
        parsed = {
          answer: rawText || fallbackMessage,
          foundInKnowledge: true,
          source: activeDocs[0]?.name || '',
        };
      }

      res.json(parsed);
    } catch (err: unknown) {
      const errObj = err as { message?: string; status?: number };
      const status =
        typeof errObj?.status === 'number' && errObj.status >= 400 && errObj.status < 600
          ? errObj.status
          : 500;
      const errMsg = errObj?.message || 'Unable to generate an AI response right now.';
      console.error('Gemini API error:', errMsg);
      res.status(status).json({ error: errMsg });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AskNexa AI server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
