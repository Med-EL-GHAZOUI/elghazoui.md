import { useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { projects } from '../data/projects.js'
import { filters } from '../data/filters.js'

export default function Projects() {
  const { t, lang } = useLang()
  const [filter, setFilter] = useState('all')
  const visible = (p) => filter === 'all' || p.categories.includes(filter)
  const count = projects.filter(visible).length
  const word = lang === 'en' ? 'project' : 'projet'

  return (
    <section className="s wrap" id="projets">
      <div className="num">{t('03 — TRAVAUX')}</div>
      <h2>{t('Projets')}</h2>
      <div className="phead">
        <p className="lead">{t("Du développement web à l'intelligence artificielle : l'évolution de mon profil technique.")}</p>
        <span id="count">{count} {word}{count > 1 ? 's' : ''}</span>
      </div>
      <div className="filters" id="filters">
        {filters.map(([key, label]) => (
          <button key={key} className="ic" type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {t(label)}
          </button>
        ))}
      </div>
      <div className="plist">
        {projects.map((p) => (
          <article key={p.title} className="card proj" style={{ '--c': p.color }} hidden={!visible(p)}>
            <div className="visual">
              <p.art />
            </div>
            <div className="body">
              <div className="kind">{t(p.kind)}</div>
              <h3>{p.title}</h3>
              {p.when && <div className="when">{t(p.when)}</div>}
              <p>{t(p.description)}</p>
              <ul className="chips">
                {p.chips.map((c) => <li key={c}>{c}</li>)}
              </ul>
              <a className="btn fill see" href={p.link} target="_blank" rel="noopener noreferrer">{t('Voir le projet ↗')}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
