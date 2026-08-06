import { useTranslation } from 'react-i18next'
import certificatesData from '../../data/certificatesData'
import CertificateItem from './CertificateItem/CertificateItem'
import styles from './Certificates.module.css'

function Certificates() {
  const { t } = useTranslation()
  return (
    <section className={styles.section} id="recognition" aria-labelledby="certificates-title">
      <div className={styles.topRule} aria-hidden="true"><span>EST. 2019</span><i /></div>
      <div className={styles.inner}>
        <header className={styles.intro}>
          <span className={styles.label}>{t('certificates.label')}</span>
          <h2 id="certificates-title">{t('certificates.heading')} <em>{t('certificates.headingAnd')}</em><br />{t('certificates.headingRest')}</h2>
          <span className={styles.divider} aria-hidden="true" /><p>{t('certificates.intro')}</p>
          <div className={styles.blueprint} aria-hidden="true"><span className={styles.number}>06</span><span className={styles.vertical} /><span className={styles.horizontal} /><span className={styles.measure}>TOTAL<br />RECORDS</span><span className={styles.cross} /></div>
        </header>
        <div className={styles.timeline}>
          <span className={styles.timelineTrack} aria-hidden="true" />
          {certificatesData.map((certificate, index) => <CertificateItem certificate={{ ...certificate, ...t(`certificates.items.${certificate.id}`, { returnObjects: true }) }} index={index} key={certificate.id} />)}
        </div>
      </div>
      <div className={styles.bottomNote} aria-hidden="true"><span>{t('certificates.archive')}</span><span>{t('certificates.scale')}</span></div>
    </section>
  )
}

export default Certificates
