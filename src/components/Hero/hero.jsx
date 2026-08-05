import { profileData } from '../../data/profileData'
import styles from './hero.module.css'

function Hero() {
  return (
    <section className={styles.hero} id="home" aria-labelledby="hero-title">
      <img
        className={styles.sketch}
        src="/assets/hero-villa-sketch.png"
        alt="Architectural perspective sketch of a contemporary two-storey villa"
      />
      <div className={styles.paperOverlay} aria-hidden="true" />

      <div className={styles.content}>
        <div className={styles.kicker}>
          <span>Portfolio / 2026</span>
          <i />
          <span>Al Baha · Saudi Arabia</span>
        </div>

        <h1 id="hero-title">
          Amjad Hisham
          <span>Yousuf.</span>
        </h1>

        <p className={styles.summary}>
          {profileData.title} specializing in architecture, project management,
          government tendering, and multidisciplinary project delivery.
        </p>

        <div className={styles.actions}>
          <a className={styles.primaryAction} href="#projects">
            Selected projects <span aria-hidden="true">↘</span>
          </a>
          <a className={styles.textAction} href="#about">Discover my experience</a>
        </div>
      </div>

      <div className={styles.drawingMeta} aria-hidden="true">
        <span>Design / Engineering</span>
        <span>PM</span>
        <span>Al Baha · 2026</span>
      </div>

      <a className={styles.scrollCue} href="#projects" aria-label="Scroll to projects">
        <span>Scroll to survey</span>
        <i />
      </a>
    </section>
  )
}

export default Hero
