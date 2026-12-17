import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'

import type { Certification } from '../../data/site'

export function CertCard({ cert, index }: { cert: Certification; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col justify-between gap-10 overflow-hidden rounded-image border border-line bg-surface p-6 transition-colors duration-500 hover:border-line-strong sm:p-8"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
      />
      <div className="relative flex items-start justify-between gap-4 text-[12px]">
        <span className="tabular-nums text-faint">{String(index + 1).padStart(2, '0')}</span>
        <span className="text-right uppercase tracking-[0.14em] text-muted">{cert.org}</span>
      </div>
      <div className="relative">
        <h3 className="font-display text-balance text-[26px] leading-[1.06] sm:text-[30px]">{cert.title}</h3>
        <p className="mt-4 max-w-md text-pretty text-[14.5px] leading-relaxed text-muted">{cert.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {cert.tags.map((tag) => (
            <li key={tag} className="rounded-[8px] border border-line px-2.5 py-1 text-[12px] text-faint">
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-4 text-[12.5px] text-faint">
          <span className="tabular-nums">{cert.date}</span>
          {cert.id && (
            <>
              <span aria-hidden>·</span>
              <span className="font-mono tracking-tight">ID {cert.id}</span>
            </>
          )}
          {cert.verify && (
            <>
              <span aria-hidden>·</span>
              <a
                href={cert.verify}
                target="_blank"
                rel="noreferrer"
                className="link-draw inline-flex items-center gap-1 text-fg/85"
              >
                Vérifier le certificat
                <ArrowUpRight className="size-3" />
              </a>
            </>
          )}
        </div>
      </div>
    </motion.article>
  )
}
