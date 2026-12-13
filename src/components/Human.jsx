import { useLang } from '../i18n/LanguageContext.jsx'

export default function Human() {
  const { t } = useLang()
  return (
<section className="s wrap" id="humain">
<div className="num">
{t("07 — DIMENSION HUMAINE")}
</div><h2>{t("Savoir-être et langues")}</h2>
<div className="duo">
<div>
<small className="eye">{t("SAVOIR-ÊTRE")}</small>
<h3>{t("Qualités humaines")}</h3>
<ul className="pills">
<li>
{t("Travail en équipe")}
</li>
<li>
{t("Autonomie")}
</li>
<li>
{t("Rigueur")}
</li>
<li>
{t("Résolution de problèmes")}
</li>
<li>
{t("Esprit d'initiative")}
</li>
</ul>
</div><div>
<small className="eye">{t("LANGUES")}</small>
<h3>{t("Langues parlées")}</h3>
<ul className="langs">
<li>
<i>MA</i><b>{t("Arabe")}</b><span>{t("Langue maternelle")}</span>
</li>
<li>
<i>FR</i><b>{t("Français")}</b><span>{t("Avancé (B2)")}</span>
</li>
<li>
<i>GB</i><b>{t("Anglais")}</b><span>{t("Intermédiaire (B1)")}</span>
</li>
</ul>
</div>
</div>
</section>
  )
}
