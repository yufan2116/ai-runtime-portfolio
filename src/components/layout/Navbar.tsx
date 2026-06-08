import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Terminal } from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { lang, toggleLang } = useLanguage()

  const navItems = [
    { to: '/', label: t(lang, 'nav.home') },
    { to: '/projects', label: t(lang, 'nav.projects') },
    { to: '/resume', label: t(lang, 'nav.resume') },
    { to: '/about', label: t(lang, 'nav.about') },
    { to: '/contact', label: t(lang, 'nav.contact') },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-runtime-bg/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 border border-indigo-500/30 group-hover:border-indigo-400/50 transition-colors">
            <Terminal className="h-4 w-4 text-indigo-400" />
          </div>
          <span className="font-mono text-sm text-zinc-300">
            yufan<span className="text-indigo-400">.runtime</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to)
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`relative rounded-lg px-3.5 py-2 text-sm transition-colors ${
                    active ? 'text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-lg bg-white/5 border border-white/10"
                      style={{ zIndex: -1 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            )
          })}
          <li className="ml-1">
            <button
              type="button"
              onClick={toggleLang}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-zinc-400 transition-all hover:border-indigo-500/30 hover:text-indigo-200 hover:bg-white/[0.06]"
              aria-label="Toggle language"
            >
              {t(lang, 'nav.lang')}
            </button>
          </li>
        </ul>

        <button
          type="button"
          className="md:hidden rounded-lg p-2 text-zinc-400 hover:bg-white/5"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/5 md:hidden overflow-hidden"
          >
            <ul className="flex flex-col gap-1 p-4">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-4 py-3 text-sm text-zinc-400 hover:bg-white/5 hover:text-zinc-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    toggleLang()
                    setOpen(false)
                  }}
                  className="block w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-left font-mono text-[11px] text-zinc-400 hover:border-indigo-500/30 hover:text-indigo-200 hover:bg-white/[0.06]"
                >
                  {t(lang, 'nav.lang')}
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
