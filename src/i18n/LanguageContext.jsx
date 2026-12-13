import { createContext, useContext, useEffect } from 'react'
import { useStored } from '../hooks/useStored.js'
import en from './en.json'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useStored('lang', 'fr')

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Le texte français sert de clé.
  const t = (fr) => (lang === 'en' && en[fr]) || fr
  const toggle = () => setLang(lang === 'fr' ? 'en' : 'fr')

  return <LanguageContext.Provider value={{ lang, t, toggle }}>{children}</LanguageContext.Provider>
}

export const useLang = () => useContext(LanguageContext)
