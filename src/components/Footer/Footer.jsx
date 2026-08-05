import { profileData } from '../../data/profileData'
import styles from './Footer.module.css'

const navigation = [
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Certificates', href: '/#recognition' },
  { label: 'Contact', href: '/#contact' },
]

const socialPlatforms = ['LinkedIn', 'Instagram', 'Behance', 'Pinterest']

function Footer() {
  return (
    <footer className={styles.footer} id="footer" aria-label="Site footer">
      <div className={styles.decoration} aria-hidden="true">
        <span className={styles.coordinate}>20°00&apos;36&quot; N</span>
        <span className={styles.sheet}>FINAL SHEET / A—08</span>
        <span className={styles.mark} />
      </div>

      <div className={styles.inner}>
        <div className={styles.intro}>
          <a className={styles.brand} href="/#home" aria-label="Amjad Hisham — Back to home">
            <svg viewBox="0 0 64 54" aria-hidden="true">
              <path d="M3 50 22 4l19 46M10.5 32h23" />
              <path className={styles.brandAccent} d="M34 4v46M34 27h27M61 12v38" />
            </svg>
            <span>AMJAD<br />HISHAM</span>
          </a>

          <p>Architecture<br />is the dialogue<br />between people<br />and <em>space.</em></p>
        </div>

        <div className={styles.columns}>
          <section className={styles.column} aria-labelledby="footer-navigation">
            <h2 id="footer-navigation">Navigation</h2>
            <ol>
              {navigation.map((link, index) => (
                <li key={link.href}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.column} aria-labelledby="footer-professional">
            <h2 id="footer-professional">Professional</h2>
            <dl>
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${profileData.email}`}>{profileData.email}</a></dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd><a href={`tel:${profileData.phone}`}>{profileData.phone}</a></dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{profileData.location}</dd>
              </div>
              <div>
                <dt>Working hours</dt>
                <dd>{profileData.workingHours}</dd>
              </div>
            </dl>
          </section>

          <section className={styles.column} aria-labelledby="footer-social">
            <h2 id="footer-social">Social</h2>
            <ul className={styles.socials}>
              {socialPlatforms.map((platform) => (
                <li key={platform}>
                  <span>{platform}</span>
                  <small>Available on request</small>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 Amjad Hisham.<br />All Rights Reserved.</p>
          <p>Designed with precision.<br />Built with passion.</p>
          <a href="/#home">Back to Top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
