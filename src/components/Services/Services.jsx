import { useTranslation } from 'react-i18next'
import servicesData from '../../data/servicesData'
import ServiceItem from '../ServiceItem/ServiceItem'
import styles from './Services.module.css'

function Services() {
  const { t } = useTranslation()
  return (
    <section className={styles.services} id="services" aria-labelledby="services-title">
      <span className={`${styles.coordinate} ${styles.coordinateTop}`} aria-hidden="true">20°00&apos; N</span><span className={`${styles.cross} ${styles.crossTop}`} aria-hidden="true" />
      <div className={styles.layout}>
        <div className={styles.stickyColumn}>
          <span className={styles.label}>{t('services.label')}</span>
          <h2 id="services-title">{t('services.headingOne')}<br /><em>{t('services.headingAccent')}</em></h2>
          <span className={styles.divider} aria-hidden="true" /><p>{t('services.intro')}</p>
          <span className={styles.outlineNumber} aria-hidden="true">05</span>
          <div className={styles.blueprintMark} aria-hidden="true"><span>{t('services.capabilities')}</span><b>1:100</b></div>
        </div>
        <div className={styles.accordion}>
          {servicesData.map((service, index) => (
            <ServiceItem service={{ ...service, ...t(`services.items.${service.id}`, { returnObjects: true }) }} initiallyOpen={index === 0} key={service.id} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
