import { memo, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import styles from './ServiceItem.module.css'

function ServiceItem({ service, initiallyOpen = false }) {
  const { t } = useTranslation()
  const itemRef = useRef(null)
  const [isOpen, setIsOpen] = useState(initiallyOpen)
  const [isVisible, setIsVisible] = useState(false)
  const panelId = `service-panel-${service.id}`

  useEffect(() => {
    const item = itemRef.current
    if (!item) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsVisible(true); observer.disconnect() }
    }, { threshold: 0.06 })
    observer.observe(item)
    return () => observer.disconnect()
  }, [])

  return (
    <article ref={itemRef} className={`${styles.item} ${isOpen ? styles.isOpen : ''} ${isVisible ? styles.isVisible : ''}`}>
      <button className={styles.trigger} type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setIsOpen((open) => !open)}>
        <span className={styles.number}>{service.number}</span>
        <span className={styles.titleGroup}><strong>{service.title}</strong><span>{service.subtitle}</span></span>
        <span className={styles.chevron} aria-hidden="true" />
      </button>
      <div className={styles.expansion} id={panelId} aria-hidden={!isOpen}>
        <div className={styles.expansionInner}>
          <div className={styles.imageWrap}><img src={service.image} alt={`${service.title}`} loading="lazy" /><span className={styles.imageMeasure} aria-hidden="true">{service.number} / {t('services.capabilities')}</span></div>
          <div className={styles.detail}>
            <p>{service.description}</p>
            <div className={styles.deliverables}><span>{t('common.selectedDeliverables')}</span><ul>{service.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}</ul></div>
            <div className={styles.detailFooter}><span>{t('common.projectRecord')} · {t('common.availableOnRequest')}</span><a href="#contact" tabIndex={isOpen ? undefined : -1}>{t('common.discoverMore')} <b aria-hidden="true">→</b></a></div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default memo(ServiceItem)
