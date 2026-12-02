import { ArrowUpRight } from 'lucide-react'

import { site } from '../../data/site'
import { Lines, Magnetic, Reveal } from './motion'

export function Footer() {
  return (
    <footer id="contact" className="mt-32 border-t border-line sm:mt-44">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <Lines
              as="h2"
              className="font-display text-[clamp(44px,8vw,112px)]"
              lines={['Parlons de', <>votre <span className="text-accent">équipe</span></>]}
            />
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Magnetic>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex h-14 items-center gap-2 rounded-[16px] bg-fg px-7 text-[16px] font-medium text-bg transition-colors hover:bg-accent"
                >
                  {site.email}
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <p className="text-[14px] text-muted">
                {site.available ? 'Disponible immédiatement' : 'Indisponible pour le moment'}
              </p>
            </Reveal>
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

        <div className="mt-24 grid gap-8 border-t border-line pt-8 text-[14px] sm:grid-cols-3">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-draw text-muted transition-colors hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-faint sm:text-center">{site.location}</p>
          <p className="text-faint sm:text-right">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
