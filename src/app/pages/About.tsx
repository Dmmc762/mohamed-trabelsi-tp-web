import { ArrowUpRight } from 'lucide-react'

import { certifications, education, interests, languages, site } from '../../data/site'
import { Lines, Parallax, Reveal } from '../components/motion'

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <Lines
        as="h1"
        className="font-display text-balance text-[clamp(44px,7.5vw,112px)]"
        lines={['Cybersécurité', 'et informatique', 'de gestion']}
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal>
          <Parallax src="/images/mohamed.webp" alt="Mohamed Trabelsi" className="aspect-[3/4] rounded-image" strength={5} />
          <dl className="mt-8 divide-y divide-line border-y border-line text-[14px]">
            {[
              ['E-mail', <a key="e" href={`mailto:${site.email}`} className="link-draw">{site.email}</a>],
              ['Téléphone', <a key="t" href={`tel:${site.phoneHref}`} className="link-draw">{site.phone}</a>],
              [
                'GitHub',
                <a key="g" href={site.github} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1">
                  {site.githubHandle}
                  <ArrowUpRight className="size-3.5" />
                </a>,
              ],
              [
                'LinkedIn',
                <a key="l" href={site.linkedin} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1">
                  trabelsi-mohammed
                  <ArrowUpRight className="size-3.5" />
                </a>,
              ],
              ['Adresse', site.address],
              ['Mobilité', site.mobility],
            ].map(([label, value]) => (
              <div key={String(label)} className="grid grid-cols-[92px_1fr] gap-3 py-3.5">
                <dt className="text-muted">{label}</dt>
                <dd className="text-fg/90">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div>
          <Reveal className="text-pretty text-[19px] leading-relaxed sm:text-[22px]">
            <p>
              Je suis étudiant en informatique de gestion et titulaire de dix certifications en cybersécurité. Ce qui m’intéresse,
              c’est le moment où un système craque : comprendre le mécanisme, reproduire l’attaque, puis fermer la porte.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[16.5px] leading-relaxed text-muted">
            <p>
              Mon parcours part de la gestion — comptabilité, économie numérique, bases de données — puis s’est déplacé vers la
              sécurité offensive : noyau Linux, évasion AV/EDR, développement de C2, Active Directory et Azure AD. Le Purple Team
              est le fil rouge : attaquer pour savoir défendre.
            </p>
            <p>
              Je suis polyvalent, rigoureux et ponctuel, avec un fort sens des responsabilités. Je travaille en autonomie comme en
              équipe, je documente ce que je fais, et je suis disponible immédiatement pour un stage, une alternance ou un premier
              poste.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[14px] text-muted">Formation</h2>
            <div className="mt-4 border-y border-line py-5">
              <p className="text-[16px] font-medium">{education.degree}</p>
              <p className="mt-1 text-[14.5px] text-muted">
                {education.field} · {education.school}, {education.place}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-16">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-[14px] text-muted">Certifications</h2>
              <span className="text-[13px] tabular-nums text-faint">10 titres</span>
            </div>
            <ol className="mt-4 border-t border-line">
              {certifications.map((c) => (
                <li key={c.title} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[120px_1fr] sm:gap-6">
                  <div className="text-[13px] tabular-nums text-faint">{c.date}</div>
                  <div>
                    <p className="text-[15.5px] font-medium text-fg/95">{c.title}</p>
                    <p className="mt-0.5 text-[13.5px] text-muted">
                      {c.org}
                      {c.id && <span className="ml-2 font-mono text-[12px] text-faint">ID {c.id}</span>}
                    </p>
                    {c.verify && (
                      <a
                        href={c.verify}
                        target="_blank"
                        rel="noreferrer"
                        className="link-draw mt-1 inline-flex items-center gap-1 text-[13px] text-fg/85"
                      >
                        Vérifier le certificat
                        <ArrowUpRight className="size-3" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.22} className="mt-16 grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="text-[14px] text-muted">Langues</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="text-[15px]">{l.name}</span>
                    <span className="text-[13px] text-muted">
                      {l.level} <span className="ml-2 tabular-nums text-faint">{l.code}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-[14px] text-muted">Intérêts</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {interests.map((it) => (
                  <li key={it.title} className="py-3">
                    <p className="text-[15px]">{it.title}</p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{it.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.25} className="mt-16">
            <a href={`mailto:${site.email}`} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-fg px-6 text-[15px] font-medium text-bg transition-colors hover:bg-accent sm:w-auto">
              Écrire à {site.name.split(' ')[0]}
              <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </article>
  )
}
