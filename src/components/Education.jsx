import { useLang } from '../i18n/LanguageContext.jsx'

export default function Education() {
  const { t } = useLang()
  return (
<section className="s wrap" id="formation">
<div className="num">
{t("06 — FORMATION")}
</div><h2>{t("Parcours académique")}</h2>
<ol className="tl">
<li>
<span className="when">{t("2024 – 2027 (prévu)")}</span><h3>{t("Ingénieur d'État en Informatique et Réseaux")}</h3>
<p>EMSI, Rabat</p>
</li>
<li>
<span className="when">2022 – 2024</span><h3>{t("Classes préparatoires intégrées")}</h3>
<p>EMSI, Rabat</p>
</li>
</ol>
</section>
  )
}
