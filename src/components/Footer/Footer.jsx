import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { profileData } from '../../data/profileData'
import styles from './Footer.module.css'

function Footer() {
  const { t } = useTranslation()
  const footerRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const navigation = [
    { key: 'projects', href: '/#projects' }, { key: 'about', href: '/#about' },
    { key: 'services', href: '/#services' }, { key: 'certificates', href: '/#recognition' },
    { key: 'contact', href: '/#contact' },
  ]
  const platforms = t('footer.platforms', { returnObjects: true })

  useEffect(() => {
    const node = footerRef.current
    if (!node) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsVisible(true); observer.disconnect() }
    }, { threshold: 0.04 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <footer ref={footerRef} className={`${styles.footer} ${isVisible ? styles.visible : ''}`} id="footer" aria-label={t('footer.label')}>
      <div className={styles.decoration} aria-hidden="true"><span className={styles.coordinate}>20°00&apos;36&quot; N</span><span className={styles.sheet}>FINAL SHEET / A—08</span><span className={styles.mark} /></div>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <a className={styles.brand} href="/#home" aria-label={t('footer.backHome')}>
            <svg viewBox="0 0 64 54" aria-hidden="true"><path d="M3 50 22 4l19 46M10.5 32h23" /><path className={styles.brandAccent} d="M34 4v46M34 27h27M61 12v38" /></svg>
            <span>{t('profile.shortName')}</span>
          </a>
          <p>{t('footer.quoteOne')}<br />{t('footer.quoteTwo')}<br />{t('footer.quoteThree')}<br /><em>{t('footer.quoteFour')}</em></p>
        </div>
        <div className={styles.columns}>
          <section className={styles.column} aria-labelledby="footer-navigation"><h2 id="footer-navigation">{t('footer.navigation')}</h2><ol>{navigation.map((link, index) => <li key={link.href}><span>{String(index + 1).padStart(2, '0')}</span><a href={link.href}>{t(link.key === 'certificates' ? 'footer.certificates' : `nav.${link.key}`)}</a></li>)}</ol></section>
          <section className={styles.column} aria-labelledby="footer-professional">
            <h2 id="footer-professional">{t('footer.professional')}</h2>
            <dl>
              <div><dt>{t('contact.email')}</dt><dd><a href={`mailto:${profileData.email}`}>{profileData.email}</a></dd></div>
              <div><dt>{t('contact.phone')}</dt><dd><a href={`tel:${profileData.phone}`}>{profileData.phone}</a></dd></div>
              <div><dt>{t('contact.location')}</dt><dd>{t('profile.location')}</dd></div>
              <div><dt>{t('contact.workingHours')}</dt><dd>{t('profile.workingHours')}</dd></div>
            </dl>
          </section>
          <section className={styles.column} aria-labelledby="footer-social"><h2 id="footer-social">{t('footer.social')}</h2><ul className={styles.socials}>{platforms.map((platform) => <li key={platform}><span>{platform}</span><small>{t('common.availableOnRequest')}</small></li>)}</ul></section>
        </div>
        <div className={styles.bottom}><p>{t('footer.rights')}</p><p>{t('footer.precision')}</p><a href="/#home">{t('footer.backTop')} <span aria-hidden="true">↑</span></a></div>
      </div>
    </footer>
  )
}

export default Footer
