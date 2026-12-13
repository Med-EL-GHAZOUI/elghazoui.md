import { useLang } from '../i18n/LanguageContext.jsx'

export default function Experience() {
  const { t } = useLang()
  return (
<section className="s wrap" id="experience">
<div className="num">
{t("02 — PARCOURS PROFESSIONNEL")}
</div><h2>{t("Expérience")}</h2>
<p className="lead">{t("Deux stages, deux dimensions de mon profil : le développement Full-Stack et l'extraction intelligente de données.")}</p>
<div className="line">
<article className="card job">
<div className="jh">
<div className="logo">
<b>SDI</b>
</div><div>
<h3>Smart Data Innovation — DevlopStack</h3>
<p className="role">{t("Stagiaire Développeur .NET, Mohammadia · 07/2026 – 08/2026")}</p>
</div><span className="badge">{t("Dernier stage")}</span>
</div><h4>{t("GestPersonnel : application de gestion du personnel")}</h4>
<p className="desc">{t("Développement d'une application web de gestion du personnel avec extraction des données des cartes d'identité (CNI).")}</p>
<div className="cols">
<div>
<h5>FULL-STACK</h5>
<ul className="two">
<li>
{t("Application web Blazor Server")}
</li>
<li>
{t("C# et .NET 9")}
</li>
<li>
{t("Conception de la base MariaDB")}
</li>
<li>
{t("Gestion du personnel")}
</li>
<li>
{t("Versionnement avec Git")}
</li>
</ul>
</div><div>
<h5>OCR</h5>
<ul>
<li>
{t("Intégration d'un système OCR")}
</li>
<li>
{t("Lecture des CNI")}
</li>
<li>
{t("Extraction automatique des données")}
</li>
</ul>
</div>
</div><h5>{t("ÉTAPES DU PROJET")}</h5>
<ol className="steps">
<li style={{'--d':"0.0s"}}>
<i>01</i><span>CNI</span>
</li>
<li style={{'--d':"0.45s"}}>
<i>02</i><span>OCR</span>
</li>
<li style={{'--d':"0.9s"}}>
<i>03</i><span>Extraction</span>
</li>
<li style={{'--d':"1.35s"}}>
<i>04</i><span>MariaDB</span>
</li>
<li style={{'--d':"1.8s"}}>
<i>05</i><span>{t("Fiche")}</span>
</li>
</ol>
</article><article className="card job">
<div className="jh">
<div className="logo">
<b>COPAG</b>
</div><div>
<h3>Coopérative Agricole COPAG</h3>
<p className="role">{t("Stagiaire Développeur Full-Stack, Taroudant · 07/2025 – 08/2025")}</p>
</div><span className="badge">{t("Stage")}</span>
</div><h4>{t("GPEC Pro : gestion prévisionnelle des emplois et des compétences")}</h4>
<p className="desc">{t("Développement d'une application web de Gestion Prévisionnelle des Emplois et des Compétences.")}</p>
<div className="cols">
<div>
<h5>FULL-STACK</h5>
<ul className="two">
<li>
{t("Analyse des besoins")}
</li>
<li>
{t("Conception UML")}
</li>
<li>
Front-end Angular
</li>
<li>
Back-end NestJS
</li>
<li>
{t("API REST")}
</li>
<li>
{t("Persistance TypeORM")}
</li>
</ul>
</div><div>
<h5>{t("SÉCURITÉ")}</h5>
<ul>
<li>
{t("Authentification JWT")}
</li>
<li>
{t("Autorisation des accès")}
</li>
</ul>
</div>
</div><h5>{t("ÉTAPES DU PROJET")}</h5>
<ol className="steps">
<li style={{'--d':"0.0s"}}>
<i>01</i><span>{t("Analyse")}</span>
</li>
<li style={{'--d':"0.45s"}}>
<i>02</i><span>UML</span>
</li>
<li style={{'--d':"0.9s"}}>
<i>03</i><span>Front-end</span>
</li>
<li style={{'--d':"1.35s"}}>
<i>04</i><span>Back-end</span>
</li>
<li style={{'--d':"1.8s"}}>
<i>05</i><span>{t("API REST")}</span>
</li>
<li style={{'--d':"2.25s"}}>
<i>06</i><span>{t("Sécurité")}</span>
</li>
</ol>
</article>
</div>
</section>
  )
}
