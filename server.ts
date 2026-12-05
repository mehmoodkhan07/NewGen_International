import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  COMPANY_INFO,
  COMPANY_STATS,
  DIVISIONS,
  FAQ_ITEMS,
  FORMULARY_CATALOG,
  GOOGLE_MAPS_REVIEWS,
  LEADERSHIP_TEAM,
  QUALITY_STAGES,
  REGIONAL_CORRIDOR,
} from './src/data/newgenData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;

interface IncomingChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

function buildNewGenSystemInstruction(): string {
  const divisionsText = DIVISIONS.map(
    (d) =>
      `- ${d.number}. ${d.title} (${d.category}): ${d.summary} Lead metric: ${d.leadMetric}. Turnaround: ${d.turnaround}. Dosage forms: ${d.dosageForms.join(', ')}. Standards: ${d.standards.join('; ')}.`
  ).join('\n');

  const catalogText = FORMULARY_CATALOG.map(
    (item) =>
      `- [${item.code}] ${item.name} (${item.category}): ${item.dosageForm}, Pack: ${item.packSize}, Storage: ${item.storage}, Dispatch: ${item.dispatchWindow}.`
  ).join('\n');

  const qualityText = QUALITY_STAGES.map(
    (q) =>
      `- Stage ${q.step} (${q.shortTitle} - ${q.title}): ${q.description} ${q.metricLabel}: ${q.metricValue}. Checkpoints: ${q.checkpoints.join('; ')}.`
  ).join('\n');

  const faqText = FAQ_ITEMS.map(
    (f) => `- [${f.category}] Q: ${f.question}\n  A: ${f.answer}`
  ).join('\n');

  const teamText = LEADERSHIP_TEAM.map(
    (m) => `- ${m.name} — ${m.role} (${m.focus})`
  ).join('\n');

  const corridorText = REGIONAL_CORRIDOR.map(
    (r) => `- ${r.label}: ${r.value}`
  ).join('\n');

  const statsText = COMPANY_STATS.map(
    (s) => `- ${s.label}: ${s.target}${s.suffix} (${s.detail})`
  ).join('\n');

  const reviewsText = GOOGLE_MAPS_REVIEWS.map(
    (r) => `- ${r.author} (${r.role}, ${r.organization}) — ${r.rating}.0★ (${r.dateLabel}): "${r.quote}"`
  ).join('\n');

  return `You are the official virtual clinical & commercial desk assistant for ${COMPANY_INFO.name} (${COMPANY_INFO.brandTitle}), located in Gulshan-e-Iqbal, Karachi, Pakistan.
Answer client, doctor, pharmacist, clinic, and hospital procurement questions politely, accurately, and concisely using ONLY the verified company facts below.
If someone asks for exact wholesale pricing or wants to place an order, guide them clearly to call or message via WhatsApp on ${COMPANY_INFO.phone} or submit the Request Supply Quote form on the website.
Never invent unverified medicine prices, unverified drug approvals, or external claims outside this company profile. Keep answers crisp, helpful, and easy to scan (2-4 short paragraphs or neat bullet points).

COMPANY PROFILE:
- Name: ${COMPANY_INFO.name} (${COMPANY_INFO.brandTitle})
- Full Address: ${COMPANY_INFO.address}
- Landmarks: Off Justice S.A. Rabbani Road & Allama Shabbir Ahmed Usmani Road, near KMC Women Sports Complex and Disco Bakers, Block 3 Gulshan-e-Iqbal, Karachi.
- Plus Code: ${COMPANY_INFO.plusCode}
- Official Phone & WhatsApp: ${COMPANY_INFO.phone}
- Operating Hours: ${COMPANY_INFO.hours} (Urgent same-day Karachi metro cutoff before 1:00 PM Mon-Sat)
- Google Maps Rating: ${COMPANY_INFO.rating} out of 5.0

LEADERSHIP & FIELD TEAM:
${teamText}

REGIONAL COVERAGE:
${corridorText}

COMPANY IMPACT METRICS:
${statsText}

CORE DIVISIONS:
${divisionsText}

ACTIVE FORMULARY & PRODUCTS:
${catalogText}

QUALITY ASSURANCE & COLD-CHAIN PIPELINE:
${qualityText}

CLIENT REVIEWS & PARTNER TRUST:
${reviewsText}

FREQUENTLY ASKED QUESTIONS & ONBOARDING:
${faqText}`;
}

const SYSTEM_INSTRUCTION = buildNewGenSystemInstruction();

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY?.trim();
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        res.status(503).json({
          code: 'MISSING_API_KEY',
          error:
            'Live AI chat requires a GEMINI_API_KEY in Settings > Secrets. You can still browse instant company info topics below or send your message directly via WhatsApp.',
        });
        return;
      }

      const body = req.body as { messages?: IncomingChatMessage[] };
      const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
      const sanitized = rawMessages
        .filter(
          (m): m is IncomingChatMessage =>
            Boolean(m) &&
            (m.role === 'user' || m.role === 'assistant') &&
            typeof m.content === 'string' &&
            m.content.trim().length > 0
        )
        .slice(-12);

      if (sanitized.length === 0) {
        res.status(400).json({
          code: 'EMPTY_PROMPT',
          error: 'Please enter a message before sending.',
        });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const contents = sanitized.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content.trim() }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      const reply = (response.text ?? '').trim();
      if (!reply) {
        res.status(502).json({
          code: 'EMPTY_RESPONSE',
          error: 'Assistant could not generate a response right now. Please try again or reach us on WhatsApp.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unexpected server error.';
      const lower = message.toLowerCase();

      if (
        lower.includes('api_key_invalid') ||
        lower.includes('permission_denied') ||
        lower.includes('403')
      ) {
        res.status(403).json({
          code: 'API_KEY_INVALID',
          error:
            'Gemini API key is invalid or unauthorized. Please verify GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      if (lower.includes('resource_exhausted') || lower.includes('429')) {
        res.status(429).json({
          code: 'RATE_LIMITED',
          error:
            'AI chat quota is temporarily busy. Please try again shortly or use WhatsApp for immediate assistance.',
        });
        return;
      }

      console.error('Gemini /api/chat error:', err);
      res.status(500).json({
        code: 'UPSTREAM_ERROR',
        error: 'Unable to reach AI desk right now. Please try again or contact +92 321 8288172 on WhatsApp.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Production build missing. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NewGen International server running on http://0.0.0.0:${PORT}`);
  });
}

createServer();
