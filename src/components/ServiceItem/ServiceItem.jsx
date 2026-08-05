import { useEffect, useRef, useState } from 'react'
import styles from './ServiceItem.module.css'

function ServiceItem({ service, initiallyOpen = false }) {
  const itemRef = useRef(null)
  const [isOpen, setIsOpen] = useState(initiallyOpen)
  const [isVisible, setIsVisible] = useState(false)
  const panelId = `service-panel-${service.id}`

  useEffect(() => {
    const item = itemRef.current
    if (!item) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(item)
    return () => observer.disconnect()
  }, [])

  return (
    <article
      ref={itemRef}
      className={`${styles.item} ${isOpen ? styles.isOpen : ''} ${isVisible ? styles.isVisible : ''}`}
    >
      <button
        className={styles.trigger}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className={styles.number}>{service.number}</span>
        <span className={styles.titleGroup}>
          <strong>{service.title}</strong>
          <span>{service.subtitle}</span>
        </span>
        <span className={styles.chevron} aria-hidden="true" />
      </button>

      <div className={styles.expansion} id={panelId} aria-hidden={!isOpen}>
        <div className={styles.expansionInner}>
          <div className={styles.imageWrap}>
            <img src={service.image} alt={`${service.title} architectural study`} loading="lazy" />
            <span className={styles.imageMeasure} aria-hidden="true">{service.number} / CAPABILITY</span>
          </div>

          <div className={styles.detail}>
            <p>{service.description}</p>
            <div className={styles.deliverables}>
              <span>Selected deliverables</span>
              <ul>
                {service.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
              </ul>
            </div>
            <div className={styles.detailFooter}>
              <span>Project record · {service.ProjectsCompleted}</span>
              <a href="#contact" tabIndex={isOpen ? undefined : -1}>Discover more <b aria-hidden="true">→</b></a>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default ServiceItem
