import { Router } from 'express'
import { z } from 'zod'

export const aiRouter = Router()

const chatSchema = z.object({
  message: z.string().min(1),
  language: z.string().optional()
})

async function geminiReply(message) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) return null

  // Google AI Studio (Gemini) REST API
  // Docs: https://ai.google.dev/gemini-api/docs
  const url =
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=' +
    encodeURIComponent(apiKey)

  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text:
                "Siz BiznesMentor yordamchisiz. O'zbekiston biznes, soliq, davlat xizmatlari va umumiy tadbirkorlik bo'yicha aniq, qisqa va amaliy javob bering."
            }
          ]
        },
        contents: [
          {
            role: 'user',
            parts: [{ text: message }]
          }
        ],
        generationConfig: {
          temperature: 0.3
        }
      })
    })

    if (!resp.ok) {
      const errText = await resp.text().catch(() => '')
      console.warn('[ai] gemini error:', resp.status, errText?.slice(0, 500))
      return null
    }

    const data = await resp.json()
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
    return typeof text === 'string' ? text.trim() : null
  } catch (e) {
    console.warn('[ai] gemini exception:', e?.message || e)
    return null
  }
}

async function openAiReply(message) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) return null

  // Minimal OpenAI-compatible call (kept optional to avoid forcing keys)
  const resp = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content:
            "Siz BiznesMentor yordamchisiz. O'zbekiston biznes, soliq, davlat xizmatlari va umumiy tadbirkorlik bo'yicha aniq, qisqa va amaliy javob bering."
        },
        { role: 'user', content: message }
      ],
      temperature: 0.3
    })
  })

  if (!resp.ok) return null
  const data = await resp.json()
  return data?.choices?.[0]?.message?.content?.trim() || null
}

aiRouter.post('/chat', async (req, res) => {
  const parsed = chatSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid input' })

  const { message } = parsed.data
  const g = await geminiReply(message)
  const o = g ? null : await openAiReply(message)
  const provider = g ? 'gemini' : o ? 'openai' : 'stub'
  const real = g ?? o
  const reply =
    real ??
    `Bu savolingizga javob: "${message}". Men my.gov.uz, soliq.uz, lex.uz kabi manbalar asosida yo'naltira olaman. Aniq holatni aytsangiz (shahar, faoliyat turi, STIR bormi/yo'q), yanada aniqroq yordam beraman.`

  return res.json({ reply, provider })
})

// Quick diagnostics (no secrets, only booleans)
aiRouter.get('/status', (_req, res) => {
  return res.json({
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    openaiConfigured: Boolean(process.env.OPENAI_API_KEY)
  })
})

