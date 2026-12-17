import { ArrowUpRight } from 'lucide-react'

import { site } from '../../data/site'
import { ContactForm } from './ContactForm'
import { Lines, Magnetic, Reveal } from './motion'

export function Footer() {
  return (
    <footer id="contact" className="mt-32 border-t border-line sm:mt-44">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.25fr_0.9fr] lg:gap-20">
          <div>
            <Lines
              as="h2"
              className="font-display text-[clamp(44px,8vw,112px)]"
              lines={['Parlons de', <>vos <span className="text-accent">besoins</span></>]}
            />
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Magnetic>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-[16px] bg-fg px-7 text-[16px] font-medium text-bg transition-colors hover:bg-accent sm:w-auto"
                >
                  {site.email}
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <p className="text-[14px] text-muted">
                {site.available ? 'Disponible immédiatement' : 'Indisponible pour le moment'}
              </p>
            </Reveal>
            <h3 className="mt-10 text-[12px] uppercase tracking-[0.16em] text-muted">Formulaire de contact</h3>
            <ContactForm />
          </div>

          <Reveal delay={0.15}>
            <dl className="divide-y divide-line border-y border-line text-[14.5px]">
              {[
                ['Téléphone', <a key="t" href={`tel:${site.phoneHref}`} className="link-draw">{site.phone}</a>],
                ['Adresse', site.address],
                ['Mobilité', site.mobility],
                ['Langues', 'Français B2 · Anglais B2 · Italien A1'],
              ].map(([label, value]) => (
                <div key={String(label)} className="grid grid-cols-[100px_1fr] gap-4 py-4">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-fg/90">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-24 border-t border-line pt-8 text-[14px]">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-draw text-muted transition-colors hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
