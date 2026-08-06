import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import portrait from '../../assets/img/architect-portrait.png'
import styles from './about.module.css'

function About() {
  const { t } = useTranslation()
  const statistics = t('about.statistics', { returnObjects: true })
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsVisible(true); observer.disconnect() }
    }, { threshold: 0.08 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className={`${styles.about} ${isVisible ? styles.isVisible : ''}`} id="about" aria-labelledby="about-title">
      <span className={`${styles.coordinate} ${styles.coordinateTop}`} aria-hidden="true">20°00&apos; N</span><span className={`${styles.coordinate} ${styles.coordinateBottom}`} aria-hidden="true">41°28&apos; E</span>
      <span className={`${styles.cross} ${styles.crossTop}`} aria-hidden="true" /><span className={`${styles.cross} ${styles.crossBottom}`} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.portraitColumn}>
          <div className={styles.portraitComposition}><span className={styles.goldFrame} aria-hidden="true" /><div className={styles.imageWrap}><img src={portrait} alt={t('about.portraitAlt')} loading="lazy" /></div><span className={styles.imageIndex} aria-hidden="true">FIG. 01</span></div>
          <div className={styles.signature}><span>{t('profile.title')}</span><strong>{t('profile.name')}</strong></div>
        </div>
        <div className={styles.content}>
          <div className={styles.label}>{t('about.label')}</div>
          <h2 id="about-title">{t('about.headingOne')}<br />{t('about.headingTwo')}<br /><em>{t('about.headingAccent')}</em></h2>
          <span className={styles.divider} aria-hidden="true" />
          <div className={styles.biography}><p>{t('profile.summary')}</p><p>{t('profile.philosophy')}</p></div>
          <div className={styles.statistics} aria-label={t('about.statisticsLabel')}>
            {statistics.map((stat, index) => <div className={styles.statistic} key={stat.label} style={{ '--index': index }}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
