import { useEffect, useRef, useState } from 'react'
import styles from './CertificateItem.module.css'

function CertificateItem({ certificate, index }) {
  const itemRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const itemNumber = String(index + 1).padStart(2, '0')

  useEffect(() => {
    const node = itemRef.current
    if (!node) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -8%' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <article
      ref={itemRef}
      className={`${styles.item} ${isVisible ? styles.visible : ''}`}
      style={{ '--item-index': index }}
    >
      <div className={styles.axis} aria-hidden="true">
        <span className={styles.node}><i /></span>
        <span className={styles.coordinate}>Y.{itemNumber} / +{index * 24}.00</span>
      </div>

      <div className={styles.content}>
        <figure className={styles.preview}>
          <span className={styles.frame} aria-hidden="true" />
          <img src={certificate.image} alt={`${certificate.title} certificate issued by ${certificate.issuer}`} />
          <figcaption>
            <span>ARCHIVE / {itemNumber}</span>
            <span>DOCUMENTED CREDENTIAL</span>
          </figcaption>
        </figure>

        <div className={styles.details}>
          <div className={styles.meta}>
            <span>{certificate.issuer}</span>
            <time>{certificate.date}</time>
          </div>
          <h3>{certificate.title}</h3>
          <p>{certificate.description}</p>
          <div className={styles.footer}>
            <span className={styles.credential}>ID — {certificate.credentialId}</span>
            <a href={certificate.verifyLink} target="_blank" rel="noreferrer">
              <span>Verify certificate</span><span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export default CertificateItem
