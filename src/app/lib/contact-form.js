// Formulaire de contact : validation côté client et envoi vers /api/contact.
// Ce fichier est du JavaScript pur, utilisé par le composant ContactForm.

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** @type {Array<'name' | 'email' | 'message'>} */
export const CONTACT_FIELDS = ['name', 'email', 'message']

export const LIMITS = { name: { min: 2, max: 80 }, email: { max: 200 }, message: { min: 10, max: 2000 } }

/**
 * Valide les trois champs du formulaire.
 * @param {{ name?: string, email?: string, message?: string }} values
 * @returns {{ name?: string, email?: string, message?: string }} les messages d'erreur, par champ
 */
export function validateContact(values) {
  /** @type {{ name?: string, email?: string, message?: string }} */
  const errors = {}
  const name = (values.name ?? '').trim()
  const email = (values.email ?? '').trim()
  const message = (values.message ?? '').trim()

  if (name.length < LIMITS.name.min) errors.name = 'Indiquez votre nom (2 caractères minimum).'
  else if (name.length > LIMITS.name.max) errors.name = 'Votre nom doit contenir 80 caractères maximum.'

  if (!EMAIL_RE.test(email)) errors.email = 'Entrez une adresse e-mail valide, par exemple nom@exemple.com.'
  else if (email.length > LIMITS.email.max) errors.email = 'Votre adresse e-mail est trop longue.'

  if (message.length < LIMITS.message.min) errors.message = 'Votre message doit contenir au moins 10 caractères.'
  else if (message.length > LIMITS.message.max) errors.message = 'Votre message doit contenir 2000 caractères maximum.'

  return errors
}

/**
 * Prépare le lien mailto: de secours si l'envoi échoue.
 * @param {string} to
 * @param {{ name?: string, email?: string, message?: string }} values
 */
export function buildMailto(to, values) {
  const name = (values.name ?? '').trim()
  const email = (values.email ?? '').trim()
  const message = (values.message ?? '').trim()
  return `mailto:${to}?subject=${encodeURIComponent(`Contact de ${name}`)}&body=${encodeURIComponent(
    `${message}\n\n${name}\n${email}`,
  )}`
}

/**
 * Envoie le message au Worker. Renvoie ok: true si le serveur a accepté le message.
 * @param {{ name: string, email: string, message: string, website?: string, elapsed?: number }} payload
 * @returns {Promise<{ ok: boolean, error?: string }>}
 */
export async function sendContact(payload) {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (res.ok) return { ok: true }
    const data = await res.json().catch(() => null)
    return {
      ok: false,
      error: data?.error ?? 'Le message n’a pas pu être envoyé. Réessayez ou écrivez directement par e-mail.',
    }
  } catch {
    return {
      ok: false,
      error: 'Le message n’a pas pu être envoyé. Vérifiez votre connexion ou écrivez directement par e-mail.',
    }
  }
}
