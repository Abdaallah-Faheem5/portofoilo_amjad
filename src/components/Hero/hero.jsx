import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import styles from './hero.module.css'

function Hero() {
  const { t } = useTranslation()
  const heroRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let frame
    const update = () => {
      frame = undefined
      heroRef.current?.style.setProperty('--parallax-y', `${Math.min(window.scrollY * 0.08, 48)}px`)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); if (frame) cancelAnimationFrame(frame) }
  }, [])

  return (
    <section ref={heroRef} className={styles.hero} id="home" aria-labelledby="hero-title">
      <img
        className={styles.sketch}
        src="/assets/hero-villa-sketch.png"
        alt={t('hero.imageAlt')}
        fetchPriority="high"
      />
      <div className={styles.paperOverlay} aria-hidden="true" />

      <div className={styles.content}>
        <div className={styles.kicker}>
          <span>{t('hero.portfolio')}</span>
          <i />
          <span>{t('hero.location')}</span>
        </div>

        <h1 id="hero-title">
          {t('hero.nameLineOne')}
          <span>{t('hero.nameLineTwo')}</span>
        </h1>

        <p className={styles.summary}>{t('hero.summary')}</p>

        <div className={styles.actions}>
          <a className={styles.primaryAction} href="#projects">
            {t('hero.projectsAction')} <span aria-hidden="true">↘</span>
          </a>
          <a className={styles.textAction} href="#about">{t('hero.experienceAction')}</a>
        </div>
      </div>

      <div className={styles.drawingMeta} aria-hidden="true"><span>{t('hero.design')}</span><span>PM</span><span>{t('hero.meta')}</span></div>
      <a className={styles.scrollCue} href="#projects" aria-label={t('hero.scrollLabel')}><span>{t('hero.scroll')}</span><i /></a>
    </section>
  )
}

export default Hero
