import { useLang } from '../i18n/LanguageContext.jsx'
import img_image_263dbd from '../assets/img/image-263dbd.jpg'

export default function Hero() {
  const { t } = useLang()
  return (
<section className="hero">
<div className="wrap">
<div className="kicker">
JAVA × SPRING BOOT × ANGULAR × IA
</div><h1>Mohamed El-Ghazoui</h1>
<div className="rule" />
<div className="trio">
<div className="left">
<p>{t("Développeur Full-Stack et élève ingénieur en Informatique et Réseaux")}</p>
<span className="tag">{t("EMSI Rabat · 5ème année")}</span>
</div><div className="orbit">
<s />
<b />
<b />
<div className="ring">
<img src={img_image_263dbd} alt="Portrait de Mohamed El-Ghazoui" />
</div>
<span className="scan" />
</div>
<div className="right">
<q>{t("Je conçois des applications web sécurisées, de la base de données à l'interface.")}</q><div className="btns">
<a className="btn fill" href="#projets">{t("Voir mes projets")}</a>
<a className="btn" href="#contact">{t("Me contacter")}</a>
</div>
</div>
</div>
</div>
</section>
  )
}
