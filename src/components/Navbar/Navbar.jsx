import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { navData } from '../../data/navData'
import { useTheme } from '../../context/useTheme'
import styles from './Navbar.module.css'

function Navbar() {
  const { t, i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const closeMenu = () => setIsMenuOpen(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu()
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    const sections = ['home', ...navData.links.map(({ href }) => href.slice(1))]
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-20% 0px -65%', threshold: [0, 0.15, 0.5] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''} ${isMenuOpen ? styles.menuOpen : ''}`}>
      <nav className={styles.navbar} aria-label={t('nav.mainLabel')}>
        <a className={styles.brand} href="#home" onClick={closeMenu} aria-label={t('nav.brandHome')}>
          <span className={styles.monogram} aria-hidden="true">
            <svg viewBox="0 0 42 36">
              <path className={styles.markPrimary} d="M2 33 15 3l13 30M7.3 21h15.4" />
              <path className={styles.markAccent} d="M22 3v30M22 18h17M39 8v25" />
            </svg>
          </span>
          <span className={styles.divider} aria-hidden="true" />
          <span className={styles.brandName}>{t('profile.name')}</span>
        </a>

        <button
          className={`${styles.menuButton} ${isMenuOpen ? styles.menuButtonOpen : ''}`}
          type="button"
          aria-label={isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        ><span /><span /></button>

        <div id="main-navigation" className={`${styles.navigation} ${isMenuOpen ? styles.navigationOpen : ''}`}>
          <ol className={styles.links}>
            {navData.links.map((link, index) => (
              <li key={link.href}>
                <a
                  className={activeSection === link.href.slice(1) ? styles.activeLink : ''}
                  href={link.href}
                  aria-current={activeSection === link.href.slice(1) ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  <span className={styles.linkNumber}>{String(index + 1).padStart(2, '0')}</span>
                  <span className={styles.linkDash} aria-hidden="true" />
                  <span>{t(`nav.${link.key}`)}</span>
                </a>
              </li>
            ))}
          </ol>

          <div className={styles.utility}>
            <button className={styles.iconToggle} type="button" onClick={toggleTheme} aria-label={theme === 'dark' ? t('nav.lightMode') : t('nav.darkMode')}>
              <svg className={styles.themeIcon} viewBox="0 0 24 24" aria-hidden="true">
                {theme === 'dark' ? <circle cx="12" cy="12" r="4" /> : <path d="M20.4 15.2A8 8 0 0 1 8.8 3.6 8.2 8.2 0 1 0 20.4 15.2Z" />}
                {theme === 'dark' && <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />}
              </svg>
            </button>
            <button
              className={styles.languageToggle}
              type="button"
              onClick={() => i18n.changeLanguage(i18n.resolvedLanguage === 'ar' ? 'en' : 'ar')}
              aria-label={i18n.resolvedLanguage === 'ar' ? t('nav.switchEnglish') : t('nav.switchArabic')}
            >
              <span className={i18n.resolvedLanguage === 'en' ? styles.activeLanguage : ''}>EN</span><i aria-hidden="true" />
              <span className={i18n.resolvedLanguage === 'ar' ? styles.activeLanguage : ''}>AR</span>
            </button>
            <a className={styles.cvLink} href={navData.cvLink.href} download={navData.cvLink.download} onClick={closeMenu}>
              <span>{t('nav.downloadCv')}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v9M4.5 8.5 8 12l3.5-3.5M3 14h10" /></svg>
            </a>
          </div>

          <div className={styles.menuNote} aria-hidden="true">
            <span>{t('nav.practice')}</span><span>{t('nav.place')}</span>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
