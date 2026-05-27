import { createContext, useContext, useEffect, useState } from 'react'
import { STRINGS } from './strings.js'

const LanguageContext = createContext(null)

const STORAGE_KEY = 'function-lab-lang'

/**
 * Provides the current language, its string table `t`, and a toggle.
 * The choice is persisted in localStorage so it survives reloads.
 */
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved =
      typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY)
    return saved === 'sq' || saved === 'en' ? saved : 'en'
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* storage may be unavailable (private mode); non-fatal */
    }
    document.documentElement.lang = lang
  }, [lang])

  const value = {
    lang,
    t: STRINGS[lang],
    toggle: () => setLang((l) => (l === 'en' ? 'sq' : 'en')),
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

/** Hook to read the active language and its translations. */
export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within a LanguageProvider')
  return ctx
}
