import { useEffect, useState } from 'react'
import { navData } from '../../data/navData'
import styles from './Navbar.module.css'

function Navbar() {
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
        const visible = entries
          .filter((entry) => entry.isIntersecting)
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
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  return (
    <header
      className={`${styles.header} ${isScrolled ? styles.scrolled : ''} ${
        isMenuOpen ? styles.menuOpen : ''
      }`}
    >
      <nav className={styles.navbar} aria-label="Main navigation">
        <a className={styles.brand} href="#home" onClick={closeMenu}>
          <span className={styles.monogram} aria-hidden="true">
            <svg viewBox="0 0 42 36">
              <path className={styles.markPrimary} d="M2 33 15 3l13 30M7.3 21h15.4" />
              <path className={styles.markAccent} d="M22 3v30M22 18h17M39 8v25" />
            </svg>
          </span>
          <span className={styles.divider} aria-hidden="true" />
          <span className={styles.brandName}>{navData.brand.name}</span>
        </a>

        <button
          className={`${styles.menuButton} ${isMenuOpen ? styles.menuButtonOpen : ''}`}
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div
          id="main-navigation"
          className={`${styles.navigation} ${isMenuOpen ? styles.navigationOpen : ''}`}
        >
          <ol className={styles.links}>
            {navData.links.map((link, index) => (
              <li key={link.href}>
                <a
                  className={activeSection === link.href.slice(1) ? styles.activeLink : ''}
                  href={link.href}
                  aria-current={activeSection === link.href.slice(1) ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  <span className={styles.linkNumber}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.linkDash} aria-hidden="true" />
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ol>

          <a
            className={styles.cvLink}
            href={navData.cvLink.href}
            download={navData.cvLink.download}
            onClick={closeMenu}
          >
            <span>{navData.cvLink.label}</span>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 2v9M4.5 8.5 8 12l3.5-3.5M3 14h10" />
            </svg>
          </a>

          <div className={styles.menuNote} aria-hidden="true">
            <span>Independent architectural practice</span>
            <span>Amman · Jordan</span>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
