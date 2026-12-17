import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Menu, Moon, Sun, X } from 'lucide-react'

import { site } from '../../data/site'
import { cx } from '../lib/cx'
import { useTheme, type Theme } from '../lib/theme'

export function Nav() {
  const location = useLocation()
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const { theme, toggle: toggleTheme } = useTheme()

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 120)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on route change.
  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  const close = () => setOpen(false)

  const items = [
    { to: '/#projets', label: 'Projets' },
    { to: '/#certifications', label: 'Certifications' },
    { to: '/parcours', label: 'Parcours' },
  ]

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        hidden && !open && '-translate-y-full',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Link to="/" className="text-[15px] font-medium" onClick={close}>
          {site.name}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 sm:flex">
          {items.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cx(
                  'link-draw text-[14px] transition-colors',
                  isActive || (to !== '/' && location.pathname.startsWith(to)) ? 'text-fg' : 'text-muted hover:text-fg',
                )
              }
            >
              {label}
            </NavLink>
          ))}
          <a href={`mailto:${site.email}`} className="link-draw text-[14px] text-muted transition-colors hover:text-fg">
            Contact
          </a>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <span className="text-[13px] text-faint">Tunis</span>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 place-items-center rounded-[12px] border border-line text-fg transition-colors hover:border-line-strong sm:hidden"
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      {/* Mobile menu: inert when closed so links stay out of the tab order */}
      <div
        id="menu-mobile"
        inert={!open}
        className={cx(
          'overflow-hidden border-b border-line bg-bg/95 backdrop-blur transition-[max-height,opacity] duration-300 sm:hidden',
          open ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <nav className="mx-auto flex max-w-[1400px] flex-col gap-1 px-5 py-4">
          {items.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={close}
              className={({ isActive }) =>
                cx(
                  'rounded-[10px] px-3 py-3 text-[16px] font-medium transition-colors',
                  isActive ? 'bg-surface text-fg' : 'text-muted hover:bg-surface hover:text-fg',
                )
              }
            >
              {label}
            </NavLink>
          ))}
          <a
            href={`mailto:${site.email}`}
            onClick={close}
            className="rounded-[10px] px-3 py-3 text-[16px] font-medium text-muted transition-colors hover:bg-surface hover:text-fg"
          >
            Contact
          </a>
          <ThemeToggle theme={theme} onToggle={toggleTheme} row />
          <p className="px-3 pt-2 text-[12px] uppercase tracking-[0.16em] text-faint">{site.location}</p>
        </nav>
      </div>
    </header>
  )
}

function ThemeToggle({ theme, onToggle, row = false }: { theme: Theme; onToggle: () => void; row?: boolean }) {
  const next = theme === 'dark' ? 'clair' : 'sombre'
  const Icon = theme === 'dark' ? Sun : Moon
  const label = `Passer au thème ${next}`

  if (row) {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-label={label}
        className="flex items-center gap-3 rounded-[10px] px-3 py-3 text-left text-[16px] font-medium text-muted transition-colors hover:bg-surface hover:text-fg"
      >
        <Icon className="size-4" aria-hidden />
        {next === 'clair' ? 'Thème clair' : 'Thème sombre'}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className="grid size-9 place-items-center rounded-[10px] border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
    >
      <Icon className="size-4" aria-hidden />
    </button>
  )
}
