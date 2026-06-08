import { Link } from 'react-router-dom'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { heroLinks } from '@/data/contact'
import { getDisplayName } from '@/data/home'
import { useLanguage } from '@/i18n/LanguageContext'

export function Footer() {
  const { lang } = useLanguage()

  return (
    <footer className="border-t border-white/5 mt-auto">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
        <p className="font-mono text-xs text-zinc-600">
          © {new Date().getFullYear()} {getDisplayName(lang)} · AI Systems &
          Runtime Engineer
        </p>
        <div className="flex items-center gap-6">
          <Link
            to="/projects"
            className="text-xs text-zinc-500 hover:text-indigo-400 transition-colors"
          >
            Projects
          </Link>
          <a
            href={heroLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
