import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type Language = 'zh' | 'en'

interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = 'portfolio.lang'

function normalizeLang(value: string | null | undefined): Language {
  return value === 'en' ? 'en' : 'zh'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>('zh')

  useEffect(() => {
    try {
      const stored = normalizeLang(localStorage.getItem(STORAGE_KEY))
      setLangState(stored)
    } catch {
      // ignore storage access issues
    }
  }, [])

  const setLang = (next: Language) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore storage access issues
    }
  }

  const toggleLang = () => setLang(lang === 'zh' ? 'en' : 'zh')

  const value = useMemo(() => ({ lang, setLang, toggleLang }), [lang])

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

