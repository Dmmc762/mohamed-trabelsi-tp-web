import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'

type Env = {
  ASSETS: Fetcher
  RESEND_API_KEY?: string
  CONTACT_TO?: string
  CONTACT_FROM?: string
}

const TO_DEFAULT = 'mtrabelsi729@gmail.com'
const FROM_DEFAULT = 'Portfolio <onboarding@resend.dev>'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Best-effort throttle: a Worker instance forgets it on restart, which is enough
// to stop a single visitor or script from flooding the inbox.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 3
const hits = new Map<string, number[]>()

function throttled(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 500) hits.clear()
  return false
}

function clean(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

const app = new Hono<{ Bindings: Env }>()

app.use('/api/*', bodyLimit({ maxSize: 16 * 1024, onError: (c) => c.json({ error: 'Message trop long.' }, 413) }))

app.get('/api/health', (c) => c.json({ ok: true, mail: Boolean(c.env.RESEND_API_KEY) }))

// Contact form: validates the message, blocks simple bots, then sends it to the
// portfolio owner's inbox through Resend.
app.post('/api/contact', async (c) => {
  const body = await c.req
    .json<{ name?: unknown; email?: unknown; message?: unknown; website?: unknown; elapsed?: unknown }>()
    .catch(() => null)

  // Honeypot filled, or the form was sent in under 2.5 s: pretend success, send nothing.
  const honey = clean(body?.website)
  const elapsed = typeof body?.elapsed === 'number' ? body.elapsed : 0
  if (honey || elapsed < 2500) return c.json({ ok: true })

  const name = clean(body?.name)
  const email = clean(body?.email)
  const message = clean(body?.message)

  if (name.length < 2 || name.length > 80) return c.json({ error: 'Indiquez votre nom (2 caractères minimum).' }, 400)
  if (!EMAIL_RE.test(email) || email.length > 200) return c.json({ error: 'Entrez une adresse e-mail valide.' }, 400)
  if (message.length < 10 || message.length > 2000) return c.json({ error: 'Votre message doit contenir entre 10 et 2000 caractères.' }, 400)

  const ip = c.req.header('cf-connecting-ip') ?? 'local'
  if (throttled(ip)) return c.json({ error: 'Trop de messages envoyés. Réessayez dans quelques minutes.' }, 429)

  const key = c.env.RESEND_API_KEY
  if (!key) return c.json({ error: 'Envoi indisponible pour le moment.' }, 503)

  const to = c.env.CONTACT_TO ?? TO_DEFAULT
  const from = c.env.CONTACT_FROM ?? FROM_DEFAULT

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Nouveau message de ${name}`,
      text: `Nom : ${name}\nE-mail : ${email}\n\n${message}`,
    }),
  })

  if (!res.ok) return c.json({ error: 'Le message n’a pas pu être envoyé. Réessayez ou écrivez directement par e-mail.' }, 502)

  return c.json({ ok: true })
})

app.all('/api/*', (c) => c.json({ error: 'Not found.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
