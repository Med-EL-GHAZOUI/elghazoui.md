import { useLang } from '../i18n/LanguageContext.jsx'

export default function Band() {
  const { t } = useLang()
  return (
<div className="band">
<div className="wrap">
<div>
<small>{t("JE CONSTRUIS")}</small>
<b>Software</b>
</div><div>
<small>{t("J'ANALYSE")}</small>
<b>Data</b>
</div><div>
<small>{t("J'ENTRAÎNE")}</small>
<b>Models</b>
</div><div>
<small>{t("J'ARCHITECTURE")}</small>
<b>Data Pipelines</b>
</div><div>
<small>{t("JE CRÉE")}</small>
<b>AI Solutions</b>
</div><div>
<small>{t("JE DÉVELOPPE")}</small>
<b>Secure Web Apps</b>
</div>
</div>
</div>
  )
}
