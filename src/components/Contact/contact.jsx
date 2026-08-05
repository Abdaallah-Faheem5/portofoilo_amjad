import { useEffect, useRef, useState } from 'react'
import { profileData } from '../../data/profileData'
import styles from './contact.module.css'

const contactDetails = [
  { label: 'Email', value: profileData.email, href: `mailto:${profileData.email}` },
  { label: 'Phone', value: profileData.phone, href: `tel:${profileData.phone}` },
  { label: 'Location', value: profileData.location },
  { label: 'Working hours', value: profileData.workingHours },
]

const projectTypes = [
  'Architecture',
  'Interior Design',
  'Landscape & Urban Design',
  'Design Management',
  'Other',
]

const budgets = [
  'Under SAR 250K',
  'SAR 250K — 750K',
  'SAR 750K — 2M',
  'SAR 2M+',
  'To be discussed',
]

function Contact() {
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
      { threshold: 0.02 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Project enquiry — ${data.get('name')}`)
    const body = encodeURIComponent(
      [
        `Name: ${data.get('name')}`,
        `Email: ${data.get('email')}`,
        `Phone: ${data.get('phone') || 'Not provided'}`,
        `Project type: ${data.get('projectType')}`,
        `Budget: ${data.get('budget')}`,
        '',
        data.get('message'),
      ].join('\n'),
    )

    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`
  }

  return (
    <section
      ref={sectionRef}
      className={`${styles.contact} ${isVisible ? styles.visible : ''}`}
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className={styles.blueprint} aria-hidden="true">
        <span className={styles.coordinateTop}>20°00' N / 41°28' E</span>
        <span className={styles.coordinateSide}>SECTION 07 / SCALE 1:50</span>
        <span className={styles.crossMark} />
        <span className={styles.sectionNumber}>07</span>
      </div>

      <div className={styles.inner}>
        <header className={styles.heading}>
          <span className={styles.label}>Contact</span>
          <h2 id="contact-title">Let&apos;s Design<br />Something<br /><em>Extraordinary.</em></h2>
          <span className={styles.goldDivider} aria-hidden="true" />
          <p>
            Share the ambition, scale, and story behind your project. Together, we can
            shape an enduring response to place, purpose, and the way you live.
          </p>
        </header>

        <div className={styles.layout}>
          <aside className={styles.specification} aria-label="Contact information">
            <div className={styles.sheetHeading}>
              <span>Information schedule</span>
              <span>DWG. C—07</span>
            </div>

            <div className={styles.detailList}>
              {contactDetails.map((detail, index) => {
                const content = (
                  <>
                    <span className={styles.detailIndex}>{String(index + 1).padStart(2, '0')}</span>
                    <span className={styles.detailLabel}>{detail.label}</span>
                    <strong>{detail.value}</strong>
                    <span className={styles.detailLine} aria-hidden="true" />
                  </>
                )

                return detail.href ? (
                  <a href={detail.href} className={styles.detail} key={detail.label}>{content}</a>
                ) : (
                  <div className={styles.detail} key={detail.label}>{content}</div>
                )
              })}
            </div>
          </aside>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formHeading}>
              <span>Project enquiry</span>
              <span>Required fields *</span>
            </div>

            <div className={styles.fields}>
              <div className={styles.field} style={{ '--field-delay': '0ms' }}>
                <input id="contact-name" name="name" type="text" placeholder=" " autoComplete="name" required />
                <label htmlFor="contact-name">Name *</label>
              </div>

              <div className={styles.field} style={{ '--field-delay': '70ms' }}>
                <input id="contact-email" name="email" type="email" placeholder=" " autoComplete="email" required />
                <label htmlFor="contact-email">Email *</label>
              </div>

              <div className={styles.field} style={{ '--field-delay': '140ms' }}>
                <input id="contact-phone" name="phone" type="tel" placeholder=" " autoComplete="tel" />
                <label htmlFor="contact-phone">Phone</label>
              </div>

              <div className={`${styles.field} ${styles.selectField}`} style={{ '--field-delay': '210ms' }}>
                <label htmlFor="contact-project-type">Project type *</label>
                <select id="contact-project-type" name="projectType" defaultValue="" required>
                  <option value="" disabled>Select a discipline</option>
                  {projectTypes.map((type) => <option value={type} key={type}>{type}</option>)}
                </select>
              </div>

              <div className={`${styles.field} ${styles.selectField} ${styles.fullWidth}`} style={{ '--field-delay': '280ms' }}>
                <label htmlFor="contact-budget">Estimated budget *</label>
                <select id="contact-budget" name="budget" defaultValue="" required>
                  <option value="" disabled>Select a range</option>
                  {budgets.map((budget) => <option value={budget} key={budget}>{budget}</option>)}
                </select>
              </div>

              <div className={`${styles.field} ${styles.messageField} ${styles.fullWidth}`} style={{ '--field-delay': '350ms' }}>
                <textarea id="contact-message" name="message" placeholder=" " rows="4" required />
                <label htmlFor="contact-message">Tell us about your project *</label>
              </div>
            </div>

            <button className={styles.submit} type="submit">
              <span>Send enquiry</span>
              <span aria-hidden="true">↗</span>
            </button>
          </form>
        </div>

        <p className={styles.closing}>Every remarkable space begins with <em>a conversation.</em></p>
      </div>
    </section>
  )
}

export default Contact
