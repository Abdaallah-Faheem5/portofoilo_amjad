import { useEffect, useRef, useState } from 'react'
import portrait from '../../assets/img/architect-portrait.png'
import { profileData } from '../../data/profileData'
import styles from './about.module.css'

const statistics = [
  { value: '2020', label: 'Career Began' },
  { value: '3', label: 'Professional Roles' },
  { value: '10+', label: 'Technical Tools' },
  { value: 'Now', label: 'Available' },
]

function About() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.16 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`${styles.about} ${isVisible ? styles.isVisible : ''}`}
      id="about"
      aria-labelledby="about-title"
    >
      <span className={`${styles.coordinate} ${styles.coordinateTop}`} aria-hidden="true">20°00' N</span>
      <span className={`${styles.coordinate} ${styles.coordinateBottom}`} aria-hidden="true">41°28' E</span>
      <span className={`${styles.cross} ${styles.crossTop}`} aria-hidden="true" />
      <span className={`${styles.cross} ${styles.crossBottom}`} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.portraitColumn}>
          <div className={styles.portraitComposition}>
            <span className={styles.goldFrame} aria-hidden="true" />
            <div className={styles.imageWrap}>
              <img src={portrait} alt="Architect standing in a minimal concrete studio" loading="lazy" />
            </div>
            <span className={styles.imageIndex} aria-hidden="true">FIG. 01</span>
          </div>

          <div className={styles.signature}>
            <span>{profileData.title}</span>
            <strong>{profileData.name}</strong>
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.label}>About</div>
          <h2 id="about-title">
            Managing design<br />
            from first idea<br />
            <em>to final delivery.</em>
          </h2>
          <span className={styles.divider} aria-hidden="true" />

          <div className={styles.biography}>
            <p>{profileData.summary}</p>
            <p>{profileData.philosophy}</p>
          </div>

          <div className={styles.statistics} aria-label="Professional profile statistics">
            {statistics.map((stat, index) => (
              <div className={styles.statistic} key={stat.label} style={{ '--index': index }}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
