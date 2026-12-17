import { ArrowUpRight } from 'lucide-react'
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'

import { site } from '../../data/site'
import { buildMailto, CONTACT_FIELDS, sendContact, validateContact } from '../lib/contact-form.js'
import { cx } from '../lib/cx'

type Values = { name: string; email: string; message: string }
type Errors = Partial<Record<keyof Values, string>>
type Status = 'idle' | 'sending' | 'sent' | 'error'

const EMPTY: Values = { name: '', email: '', message: '' }
const FIELDS: (keyof Values)[] = [...CONTACT_FIELDS]

const LABELS: Record<keyof Values, string> = {
  name: 'Nom',
  email: 'E-mail',
  message: 'Message',
}

function inputClass(invalid: boolean) {
  return cx(
    'w-full rounded-[12px] border bg-surface px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-faint focus:border-accent',
    invalid ? 'border-danger' : 'border-line',
  )
}

/**
 * Contact form checked in the browser and sent to /api/contact. The Worker
 * forwards the message by e-mail. If sending fails, the visitor gets a mailto
 * link as a fallback.
 */
export function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [sentName, setSentName] = useState('')
  const [error, setError] = useState('')
  const [honey, setHoney] = useState('')
  const startedAt = useRef(Date.now())

  const update = (field: keyof Values) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [field]: e.target.value }
    setValues(next)
    setStatus('idle')
    if (touched[field]) setErrors(validateContact(next))
  }

  const blur = (field: keyof Values) => () => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors(validateContact(values))
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    setTouched({ name: true, email: true, message: true })
    const firstInvalid = FIELDS.find((field) => found[field])
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    setStatus('sending')
    setError('')
    const result = await sendContact({ ...values, website: honey, elapsed: Date.now() - startedAt.current })
    if (result.ok) {
      setSentName(values.name.trim())
      setStatus('sent')
      setValues(EMPTY)
      setTouched({})
      startedAt.current = Date.now()
      return
    }
    setError(result.error ?? 'Le message n’a pas pu être envoyé. Réessayez ou écrivez directement par e-mail.')
    setStatus('error')
  }

  const mailto = buildMailto(site.email, values)

  const field = (name: keyof Values, autoComplete?: string, rows?: number) => {
    const invalid = Boolean(touched[name] && errors[name])
    const shared = {
      id: `contact-${name}`,
      name,
      value: values[name],
      onChange: update(name),
      onBlur: blur(name),
      required: true,
      placeholder: name === 'name' ? 'Votre nom' : name === 'email' ? 'nom@exemple.com' : 'Votre message…',
      'aria-invalid': invalid,
      'aria-describedby': invalid ? `contact-${name}-error` : undefined,
      className: inputClass(invalid),
    }
    return (
      <div className={cx(rows ? 'sm:col-span-2' : undefined)}>
        <label htmlFor={`contact-${name}`} className="mb-2 block text-[13px] text-muted">
          {LABELS[name]}
        </label>
        {rows ? (
          <textarea {...shared} rows={rows} autoComplete={autoComplete} />
        ) : (
          <input {...shared} type={name === 'email' ? 'email' : 'text'} autoComplete={autoComplete} />
        )}
        {invalid && (
          <p id={`contact-${name}-error`} role="alert" className="mt-1.5 text-[13px] text-danger">
            {errors[name]}
          </p>
        )}
      </div>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Formulaire de contact" className="mt-4 max-w-xl">
      <div className="grid gap-4 sm:grid-cols-2">
        {field('name', 'name')}
        {field('email', 'email')}
        {field('message', undefined, 5)}
        {/* Honeypot: hidden from people and screen readers, bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="contact-website">Site web</label>
          <input
            id="contact-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honey}
            onChange={(e) => setHoney(e.target.value)}
          />
        </div>
      </div>

      {status === 'sent' && (
        <div
          role="status"
          className="mt-4 rounded-[12px] border border-accent/50 bg-accent/10 px-4 py-3 text-[14px] leading-relaxed text-fg"
        >
          Merci {sentName || 'pour votre message'} ! Votre message a bien été envoyé.
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="mt-4 rounded-[12px] border border-danger/50 bg-danger/10 px-4 py-3 text-[14px] leading-relaxed text-fg"
        >
          {error}{' '}
          <a href={mailto} className="link-draw font-medium text-accent">
            Ouvrir l’application e-mail
          </a>
          .
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-[14px] bg-fg px-6 text-[14.5px] font-medium text-bg transition-colors hover:bg-accent disabled:cursor-wait disabled:opacity-60"
        >
          {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
          <ArrowUpRight className="size-4" />
        </button>
        <p className="max-w-xs text-[13px] leading-relaxed text-faint">
          Votre message est envoyé directement à Mohamed. Votre adresse e-mail sert uniquement à vous répondre.
        </p>
      </div>
    </form>
  )
}
