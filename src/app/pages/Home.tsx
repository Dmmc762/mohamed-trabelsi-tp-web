import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { certifications, education, languages, projects, site, skills } from '../../data/site'
import { CertCard } from '../components/CertCard'
import { Lines, Magnetic, Parallax, Reveal } from '../components/motion'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

export function Home() {
  return (
    <>
      {/* Hero */}
      <section id="accueil" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden scroll-mt-20">
        <HeroField />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-10 pt-28 sm:px-8 sm:pb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="mb-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] uppercase tracking-[0.2em] text-muted"
          >
            <span className="flex items-center gap-2">
              <span className="round size-1.5 animate-pulse bg-accent" />
              {site.available ? 'Disponible immédiatement' : 'Indisponible'}
            </span>
            <span className="hidden text-faint sm:inline">/</span>
            <span className="hidden sm:inline">{site.mobility}</span>
          </motion.p>

          <h1 className="font-display text-[clamp(60px,13vw,200px)]">
            {site.name.split(' ').map((word, i) => (
              <span key={word} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.25 + i * 0.12, ease }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-10 grid gap-8 border-t border-fg/15 pt-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16"
          >
            <div>
              <p className="text-[13px] uppercase tracking-[0.16em] text-accent">{site.role}</p>
              <p className="mt-4 max-w-xl text-pretty text-[16px] leading-relaxed text-muted sm:text-[18px]">{site.intro}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Magnetic>
                  <a
                    href="#certifications"
                    className="inline-flex h-12 items-center gap-2 rounded-[14px] bg-fg px-6 text-[14.5px] font-medium text-bg transition-colors hover:bg-accent"
                  >
                    Voir les certifications
                    <ArrowUpRight className="size-4" />
                  </a>
                </Magnetic>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="link-draw inline-flex items-center gap-2 text-[14.5px] text-muted transition-colors hover:text-fg"
                >
                  <GitHubMark className="size-4" />
                  github.com/{site.githubHandle}
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="link-draw inline-flex items-center gap-2 text-[14.5px] text-muted transition-colors hover:text-fg"
                >
                  <LinkedInMark className="size-4" />
                  LinkedIn
                </a>
              </div>
            </div>
            <div className="flex items-end gap-4 border-t border-line pt-6 sm:gap-6 lg:border-0 lg:pt-0">
              <img
                src="/images/mohamed.webp"
                alt="Mohamed Trabelsi"
                width={144}
                height={192}
                className="w-24 shrink-0 rounded-image border border-line object-cover aspect-[3/4] sm:w-36"
              />
              <dl className="grid flex-1 grid-cols-3 gap-3 sm:gap-6">
                {site.stats.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <span className="font-display block text-[36px] leading-none tabular-nums sm:text-[56px]">{s.value}</span>
                      <span className="mt-2 block text-[12px] text-muted sm:text-[13px]">{s.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-line py-5" aria-hidden>
        <ul className="font-display flex w-max animate-marquee items-center gap-10 whitespace-nowrap text-[26px] text-fg/70 sm:text-[34px]">
          {[...site.marquee, ...site.marquee].map((item, i) => (
            <li key={i} className="flex items-center gap-10">
              {item}
              <span className="round size-1.5 rounded-full bg-accent" />
            </li>
          ))}
        </ul>
      </div>

      {/* Projects */}
      <section id="projets" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Lines as="h2" className="font-display text-[44px] sm:text-[64px]" lines={['Projets']} />
          <Reveal className="text-[14px] text-muted">Sélection · projets en ligne</Reveal>
        </div>

        {projects.map((project) => (
          <article
            key={project.name}
            className="mt-12 grid gap-8 rounded-image border border-line bg-surface p-5 sm:p-7 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14"
          >
            <Reveal>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Voir ${project.name} en ligne`}
                className="block overflow-hidden rounded-image border border-line"
              >
                <Parallax src={project.image} alt={project.imageAlt} className="aspect-[3/4]" strength={4} />
              </a>
            </Reveal>
            <div className="lg:pr-4">
              <p className="flex flex-wrap items-center gap-3 text-[12px] uppercase tracking-[0.16em] text-faint">
                <span>Projet en ligne</span>
                <span aria-hidden className="round size-1 bg-accent" />
                <span>{project.kicker}</span>
              </p>
              <h3 className="font-display mt-4 text-[40px] sm:text-[54px]">{project.name}</h3>
              <p className="mt-4 max-w-xl text-pretty text-[15.5px] leading-relaxed text-muted">{project.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-[8px] border border-line px-2.5 py-1 text-[12px] text-faint">
                    {tag}
                  </li>
                ))}
              </ul>
              <Magnetic className="mt-8">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-[14px] bg-fg px-6 text-[14.5px] font-medium text-bg transition-colors hover:bg-accent"
                >
                  Voir le site
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
            </div>
          </article>
        ))}
      </section>

      {/* Certifications */}
      <section id="certifications" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Lines as="h2" className="font-display text-[44px] sm:text-[64px]" lines={['Certifications']} />
          <Reveal className="text-[14px] text-muted">10 titres · Hack &amp; Fix Academy, Red Team Leaders</Reveal>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:gap-6">
          {certifications.map((cert, i) => (
            <CertCard key={cert.title} cert={cert} index={i} />
          ))}
        </div>
      </section>

      {/* Profile */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <Parallax src="/images/mohamed.webp" alt="Mohamed Trabelsi" className="aspect-[3/4] max-w-[460px] rounded-image" strength={5} />
          </Reveal>
          <div className="flex flex-col justify-center">
            <Lines
              as="h2"
              className="font-display text-balance text-[40px] sm:text-[56px] lg:text-[62px]"
              lines={['Comprendre', 'l’attaque pour', 'mieux défendre']}
            />
            <Reveal delay={0.2} className="mt-8 max-w-xl text-pretty text-[16.5px] leading-relaxed text-muted">
              <p>
                Issu d’un baccalauréat professionnel en informatique de gestion, j’ai construit mon parcours autour d’une idée
                simple : on protège mieux un système quand on sait comment il est attaqué. Dix certifications plus tard, je
                continue d’explorer le Red Team, le Purple Team et la programmation système.
              </p>
              <p className="mt-4">
                Je cherche aujourd’hui à mettre cette énergie au service d’une équipe : rigueur, ponctualité et envie
                d’apprendre. Disponible immédiatement, à Manouba ou sur site avec véhicule personnel.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8">
              <Link to="/#formation" className="link-draw inline-flex items-center gap-1.5 text-[15px] font-medium">
                Voir la formation
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Experiences & internships */}
      <section id="experiences" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Lines as="h2" className="font-display text-[40px] sm:text-[56px]" lines={['Expériences & stages']} />
          <Reveal className="text-[14px] text-muted">Premier stage recherché</Reveal>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:gap-6">
          <Reveal className="rounded-image border border-line bg-surface p-6 sm:p-8">
            <p className="text-[12px] uppercase tracking-[0.16em] text-faint">Objectif professionnel</p>
            <h3 className="font-display mt-4 text-[26px] sm:text-[32px]">À la recherche d’un premier stage</h3>
            <p className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-muted">
              Je n’ai pas encore fait de stage en entreprise. Je cherche aujourd’hui un stage, une alternance ou un premier
              poste pour mettre en pratique mes compétences en cybersécurité et en informatique de gestion. Disponible
              immédiatement, avec permis B et véhicule personnel.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {['Stage', 'Alternance', 'Premier poste', 'Disponible immédiatement'].map((tag) => (
                <li key={tag} className="rounded-[8px] border border-line px-2.5 py-1 text-[12px] text-faint">
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="rounded-image border border-line bg-surface p-6 sm:p-8">
            <p className="text-[12px] uppercase tracking-[0.16em] text-faint">Projet personnel</p>
            <h3 className="font-display mt-4 text-[26px] sm:text-[32px]">BENA — boutique en ligne</h3>
            <p className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-muted">
              Conception et développement d’une boutique en ligne pour une ferme familiale du Cap Bon : harissa, huile
              d’olive, conserves et agrumes frais, avec les prix en dinar tunisien.
            </p>
            <a
              href="#projets"
              className="link-draw mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-medium"
            >
              Voir le projet
              <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Skills */}
      <section id="competences" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <Lines as="h2" className="font-display text-[40px] sm:text-[56px]" lines={['Domaines']} />
            <Reveal delay={0.1} className="mt-4 max-w-xs text-[15px] text-muted">
              Six terrains de jeu, de la sécurité offensive à la gestion du système d’information.
            </Reveal>
          </div>
          <Skills />
        </div>
      </section>

      {/* Education & languages */}
      <section id="formation" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <h2 className="text-[14px] text-muted">Formation</h2>
            <div className="mt-4 border-y border-line py-7">
              <p className="font-display text-[32px] sm:text-[40px]">{education.degree}</p>
              <p className="mt-3 text-[17px] text-fg/85">{education.field}</p>
              <p className="mt-1.5 text-[14px] text-muted">
                {education.school} — {education.place}
              </p>
            </div>
            <p className="mt-6 max-w-md text-pretty text-[14.5px] leading-relaxed text-muted">{education.note}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="text-[14px] text-muted">Langues</h2>
            <ul className="mt-4 border-t border-line">
              {languages.map((l) => (
                <li key={l.name} className="border-b border-line py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[17px]">{l.name}</span>
                    <span className="text-[13.5px] text-muted">
                      {l.level}
                      <span className="ml-3 tabular-nums text-faint">{l.code}</span>
                    </span>
                  </div>
                  <div className="mt-3 h-[2px] w-full bg-line">
                    <motion.div
                      className="h-full bg-accent"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.round(l.value * 100)}%` }}
                      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                      transition={{ duration: 0.9, delay: 0.15, ease }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  )
}

// GitHub mark drawn inline: the icon set no longer ships brand logos.
function LinkedInMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.55V9h3.57zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.3v3.4c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z" />
    </svg>
  )
}

// Slow colour fields behind the hero: emerald, cyan and indigo, blurred and
// drifting, fading into the page before the intro line. The grain keeps it
// from reading as a flat gradient.
function HeroField() {
  return (
    <div aria-hidden className="hero-field pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_55%,transparent_96%)]">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.8, ease }} className="absolute inset-0">
        <div className="round absolute -top-[25%] right-[-12%] h-[95%] w-[70%] animate-drift-a rounded-full bg-[radial-gradient(closest-side,rgb(52_211_153/0.42),transparent)] blur-3xl" />
        <div className="round absolute -top-[10%] left-[-14%] h-[80%] w-[62%] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgb(34_211_238/0.3),transparent)] blur-3xl" />
        <div className="round absolute top-[26%] left-[30%] h-[70%] w-[56%] animate-drift-c rounded-full bg-[radial-gradient(closest-side,rgb(99_102_241/0.32),transparent)] blur-3xl" />
        <div className="round absolute top-[48%] right-[8%] h-[50%] w-[40%] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgb(16_185_129/0.26),transparent)] blur-3xl" />
      </motion.div>
      <div className="grain absolute inset-0" />
    </div>
  )
}

function Skills() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="border-t border-line">
      {skills.map((s, i) => {
        const isOpen = open === i
        return (
          <motion.li
            key={s.title}
            className="border-b border-line"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 0.6, delay: i * 0.07, ease }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="group flex w-full items-center gap-5 py-6 text-left sm:gap-6 sm:py-7"
            >
              <span className="w-8 shrink-0 text-[13px] tabular-nums text-faint">{String(i + 1).padStart(2, '0')}</span>
              <span
                className={cx(
                  'font-display flex-1 text-[26px] transition-colors sm:text-[42px]',
                  isOpen ? 'text-fg' : 'text-fg/60 group-hover:text-fg',
                )}
              >
                {s.title}
              </span>
              <span
                className={cx(
                  'grid size-10 shrink-0 place-items-center rounded-[12px] border border-line-strong transition-colors duration-300',
                  isOpen && 'border-fg bg-fg text-bg',
                )}
              >
                <Plus className={cx('size-4 transition-transform duration-500', isOpen && 'rotate-45')} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                  className="overflow-hidden"
                >
                  <div className="pb-8 pl-4 sm:pl-14">
                    <p className="max-w-xl text-pretty text-[15.5px] leading-relaxed text-muted">{s.body}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.stack.map((item) => (
                        <li key={item} className="rounded-[8px] border border-line px-2.5 py-1 text-[12px] text-faint">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        )
      })}
    </ul>
  )
}
