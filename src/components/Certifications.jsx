import { useRef, useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { certificates } from '../data/certificates.js'

export default function Certifications() {
  const { t } = useLang()
  const dialog = useRef(null)
  const [selected, setSelected] = useState(null)

  const open = (cert) => {
    setSelected(cert)
    dialog.current.showModal()
  }

  return (
    <section className="s wrap" id="certifications">
      <div className="num">05 — CERTIFICATIONS</div>
      <h2>Certifications</h2>
      <p>{t("Cliquez sur un certificat pour l'agrandir.")}</p>
      <div className="marquee">
        <div className="track" id="track">
          {/* la liste est doublée pour un défilement sans coupure */}
          {[...certificates, ...certificates].map((c, i) => {
            const copy = i >= certificates.length
            return (
              <button key={i} type="button" className="cert" onClick={() => open(c)} tabIndex={copy ? -1 : undefined} aria-hidden={copy || undefined}>
                <img src={c.image} alt={`Certificat ${c.title}`} />
                <span>
                  <b>{c.title}</b>
                  <small>{c.by} · {c.date}</small>
                </span>
              </button>
            )
          })}
        </div>
      </div>
      <dialog id="zoom" ref={dialog} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {selected && <img id="zimg" src={selected.image} alt={selected.title} />}
        <p>
          {selected?.code && (
            <a id="zlink" href={`https://coursera.org/verify/${selected.code}`} target="_blank" rel="noopener noreferrer">
              {t('Vérifier sur Coursera')}
            </a>
          )}
          <button className="ic" type="button" id="zclose" onClick={() => dialog.current.close()}>{t('Fermer')}</button>
        </p>
      </dialog>
    </section>
  )
}
