import { useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { skills, icons } from '../data/skills.js'

const initials = (name) =>
  name.length <= 5 ? name : name.split(/[ /-]/).map((w) => w[0]).join('').slice(0, 3).toUpperCase()

export default function Skills() {
  const { t } = useLang()
  const [category, setCategory] = useState('Back-end')
  const list = skills[category]
  const n = list.length
  const points = list.map((name, i) => {
    const angle = (i / n) * 2 * Math.PI - Math.PI / 2
    const r = n > 9 && i % 2 ? 29 : 42
    return { name, x: 50 + r * Math.cos(angle), y: 50 + r * Math.sin(angle) }
  })

  return (
    <section className="s wrap" id="competences">
      <div className="num">{t('04 — COMPÉTENCES')}</div>
      <h2>{t('Écosystème technique')}</h2>
      <p>{t("Un ensemble d'outils reliés, comme les nœuds d'un même réseau.")}</p>
      <div className="tabs" id="tabs" style={{ marginTop: '18px' }}>
        {Object.keys(skills).map((k) => (
          <button key={k} className="ic" type="button" aria-pressed={k === category} onClick={() => setCategory(k)}>
            {t(k)}
          </button>
        ))}
      </div>
      <div className="wheel">
        <div className="spin" id="spin" key={category}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="42" />
            {points.map((p) => <line key={p.name} x1="50" y1="50" x2={p.x} y2={p.y} />)}
          </svg>
          {points.map((p, i) => (
            <div className="node" key={p.name} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              <div>
                <span style={{ animationDelay: `${i * 50}ms` }}>
                  {icons[p.name] ? <img src={icons[p.name]} alt="" /> : initials(p.name)}
                </span>
                <small>{t(p.name)}</small>
              </div>
            </div>
          ))}
        </div>
        <div className="core" id="core">
          <b>{t(category)}</b>
          <small>{n} TECHS</small>
        </div>
      </div>
    </section>
  )
}
