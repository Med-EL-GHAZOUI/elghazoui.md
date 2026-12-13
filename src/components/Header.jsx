import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useStored } from '../hooks/useStored.js'

const links = [
  ['top', 'Accueil'],
  ['apropos', 'À propos'],
  ['experience', 'Expérience'],
  ['projets', 'Projets'],
  ['competences', 'Compétences'],
  ['certifications', 'Certifications'],
  ['formation', 'Formation'],
  ['contact', 'Contact'],
]

export default function Header() {
  const { t, lang, toggle } = useLang()
  const [theme, setTheme] = useStored('theme', 'light')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // lien actif selon la section visible
  useEffect(() => {
    const onScroll = () => {
      let current = 'top'
      for (const [id] of links) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) current = id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact'
      setActive(current)
      setScrolled(window.scrollY > 10)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={scrolled ? 'scrolled' : undefined}>
      <div className="wrap bar">
        <a className="brand" href="#top">
          <span className="full">Mohamed El-Ghazoui</span>
          <span className="mini">ME</span>
        </a>
        <nav id="nav" className={open ? 'open' : undefined} onClick={() => setOpen(false)}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : undefined} aria-current={active === id ? 'true' : undefined}>
              {t(label)}
            </a>
          ))}
        </nav>
        <a className="ic cv" href={`${import.meta.env.BASE_URL}CV_Mohamed_EL_GHAZOUI.pdf`} download>
          <svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7" />
</svg>
          CV
          <i />
        </a>
        <button className="ic" id="lang" type="button" aria-label="Changer de langue" onClick={toggle}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M3 5h10M8 3v2M5 9c1 3 4 5 7 6M11 5c-1 5-4 8-8 10M13 21l4-10 4 10M14.5 18h5" />
</svg>
          <span id="code">{lang.toUpperCase()}</span>
        </button>
        <button className="ic round" id="theme" type="button" aria-label="Changer de thème" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
<circle cx="12" cy="12" r="4" />
<path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
</svg>
        </button>
        <button className="ic round" id="menu" type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M4 7h16M4 12h16M4 17h16" />
</svg>
        </button>
      </div>
    </header>
  )
}
