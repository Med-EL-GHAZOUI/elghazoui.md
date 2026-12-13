import { useLang } from '../i18n/LanguageContext.jsx'
import img_image_2e3cf5 from '../assets/img/image-2e3cf5.jpg'

export default function About() {
  const { t } = useLang()
  return (
<section className="s wrap" id="apropos">
<div className="num">
{t("01 — À PROPOS")}
</div><h2>{t("Qui je suis")}</h2>
<div className="about">
<figure className="shot">
<img src={img_image_2e3cf5} alt="Mohamed El-Ghazoui" />
</figure><div>
<p>{t("Étudiant ingénieur en 5ème année à l'EMSI Rabat, option Développement Digital et Systèmes d'Information. Développeur full-stack avec deux stages en développement web, j'ai réalisé des applications web sécurisées et des projets d'intelligence artificielle, en méthode Agile / Scrum. Certifié Oracle Java SE 17, je recherche un")}{' '}<b>{t("stage PFE de 6 mois à partir de février 2027")}</b>.</p>
</div>
</div>
</section>
  )
}
