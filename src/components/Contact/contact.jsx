import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { profileData } from '../../data/profileData'
import styles from './contact.module.css'

function Contact() {
  const { t } = useTranslation()
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const projectTypes = t('contact.projectTypes', { returnObjects: true })
  const budgets = t('contact.budgets', { returnObjects: true })
  const contactDetails = [
    { key: 'email', value: profileData.email, href: `mailto:${profileData.email}` },
    { key: 'phone', value: profileData.phone, href: `tel:${profileData.phone}` },
    { key: 'location', value: t('profile.location') },
    { key: 'workingHours', value: t('profile.workingHours') },
  ]

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsVisible(true); observer.disconnect() }
    }, { threshold: 0.02 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`${t('contact.projectEnquiry')} — ${data.get('name')}`)
    const body = encodeURIComponent([
      `${t('contact.name')}: ${data.get('name')}`,
      `${t('contact.email')}: ${data.get('email')}`,
      `${t('contact.phone')}: ${data.get('phone') || t('contact.notProvided')}`,
      `${t('contact.projectType')}: ${data.get('projectType')}`,
      `${t('contact.budget')}: ${data.get('budget')}`,
      '', data.get('message'),
    ].join('\n'))
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`
  }

  return (
    <section ref={sectionRef} className={`${styles.contact} ${isVisible ? styles.visible : ''}`} id="contact" aria-labelledby="contact-title">
      <div className={styles.blueprint} aria-hidden="true"><span className={styles.coordinateTop}>20°00&apos; N / 41°28&apos; E</span><span className={styles.coordinateSide}>SECTION 07 / SCALE 1:50</span><span className={styles.crossMark} /><span className={styles.sectionNumber}>07</span></div>
      <div className={styles.inner}>
        <header className={styles.heading}>
          <span className={styles.label}>{t('contact.label')}</span>
          <h2 id="contact-title">{t('contact.headingOne')}<br />{t('contact.headingTwo')}<br /><em>{t('contact.headingAccent')}</em></h2>
          <span className={styles.goldDivider} aria-hidden="true" /><p>{t('contact.intro')}</p>
        </header>
        <div className={styles.layout}>
          <aside className={styles.specification} aria-label={t('contact.information')}>
            <div className={styles.sheetHeading}><span>{t('contact.information')}</span><span>DWG. C—07</span></div>
            <div className={styles.detailList}>
              {contactDetails.map((detail, index) => {
                const content = <><span className={styles.detailIndex}>{String(index + 1).padStart(2, '0')}</span><span className={styles.detailLabel}>{t(`contact.${detail.key}`)}</span><strong>{detail.value}</strong><span className={styles.detailLine} aria-hidden="true" /></>
                return detail.href ? <a href={detail.href} className={styles.detail} key={detail.key}>{content}</a> : <div className={styles.detail} key={detail.key}>{content}</div>
              })}
            </div>
          </aside>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formHeading}><span>{t('contact.projectEnquiry')}</span><span>{t('contact.required')}</span></div>
            <div className={styles.fields}>
              <div className={styles.field} style={{ '--field-index': 0 }}><input id="contact-name" name="name" type="text" placeholder=" " autoComplete="name" required /><label htmlFor="contact-name">{t('contact.name')}</label></div>
              <div className={styles.field} style={{ '--field-index': 1 }}><input id="contact-email" name="email" type="email" placeholder=" " autoComplete="email" required /><label htmlFor="contact-email">{t('contact.emailField')}</label></div>
              <div className={styles.field} style={{ '--field-index': 2 }}><input id="contact-phone" name="phone" type="tel" placeholder=" " autoComplete="tel" /><label htmlFor="contact-phone">{t('contact.phoneField')}</label></div>
              <div className={`${styles.field} ${styles.selectField}`} style={{ '--field-index': 3 }}><label htmlFor="contact-project-type">{t('contact.projectType')}</label><select id="contact-project-type" name="projectType" defaultValue="" required><option value="" disabled>{t('contact.selectDiscipline')}</option>{projectTypes.map((type) => <option value={type} key={type}>{type}</option>)}</select></div>
              <div className={`${styles.field} ${styles.selectField} ${styles.fullWidth}`} style={{ '--field-index': 4 }}><label htmlFor="contact-budget">{t('contact.budget')}</label><select id="contact-budget" name="budget" defaultValue="" required><option value="" disabled>{t('contact.selectRange')}</option>{budgets.map((budget) => <option value={budget} key={budget}>{budget}</option>)}</select></div>
              <div className={`${styles.field} ${styles.messageField} ${styles.fullWidth}`} style={{ '--field-index': 5 }}><textarea id="contact-message" name="message" placeholder=" " rows="4" required /><label htmlFor="contact-message">{t('contact.message')}</label></div>
            </div>
            <button className={styles.submit} type="submit"><span>{t('contact.send')}</span><span aria-hidden="true">↗</span></button>
          </form>
        </div>
        <p className={styles.closing}>{t('contact.closing')} <em>{t('contact.closingAccent')}</em></p>
      </div>
    </section>
  )
}

export default Contact
