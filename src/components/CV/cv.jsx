import { useTranslation } from 'react-i18next'
import { navData } from '../../data/navData'
import { profileData } from '../../data/profileData'
import styles from './cv.module.css'

function CV() {
  const { t } = useTranslation()
  const disciplines = t('profile.disciplines', { returnObjects: true })
  const experience = t('cv.experience', { returnObjects: true })
  const education = t('cv.education', { returnObjects: true })
  const certifications = t('cv.certifications', { returnObjects: true })
  const tools = t('cv.tools', { returnObjects: true })
  const competencies = t('cv.competencies', { returnObjects: true })

  return (
    <section className={styles.cv} id="cv" aria-labelledby="cv-title">
      <header className={styles.header}>
        <div><span className={styles.label}>{t('cv.label')}</span><h2 id="cv-title">{t('cv.headingOne')}<br /><em>{t('cv.headingAccent')}</em></h2><p>{disciplines.join(' · ')}</p></div>
        <a className={styles.download} href={navData.cvLink.href} download><span>{t('cv.download')}</span><span aria-hidden="true">↓</span></a>
      </header>
      <div className={styles.profileGrid}>
        <div className={styles.experience}>
          <h3>{t('cv.workExperience')}</h3>
          {experience.map((position, index) => (
            <article key={`${position.company}-${position.period}`}>
              <div className={styles.period}><span>{String(index + 1).padStart(2, '0')}</span><strong>{position.period}</strong></div>
              <div className={styles.role}><h4>{position.role}</h4><p>{position.company}</p><ul>{position.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul></div>
            </article>
          ))}
        </div>
        <aside className={styles.credentials}>
          <section><span className={styles.sectionNumber}>{t('cv.educationLabel')}</span><h3>{education.degree}</h3><p>{education.institution}</p><strong>{education.year}</strong></section>
          <section><span className={styles.sectionNumber}>{t('cv.certificationsLabel')}</span><ul className={styles.simpleList}>{certifications.map((certificate) => <li key={certificate}>{certificate}</li>)}</ul></section>
          <section><span className={styles.sectionNumber}>{t('cv.toolkitLabel')}</span><div className={styles.tools}>{tools.map((tool) => <span key={tool}>{tool}</span>)}</div></section>
          <section className={styles.additional}>
            <span className={styles.sectionNumber}>{t('cv.additionalLabel')}</span>
            <dl>
              <div><dt>{t('cv.languages')}</dt><dd>{t('cv.languageValue')}</dd></div>
              <div><dt>{t('cv.drivingLicence')}</dt><dd>{t('cv.yes')}</dd></div>
              <div><dt>{t('cv.availability')}</dt><dd>{t('profile.availability')}</dd></div>
              <div><dt>{t('cv.birthYear')}</dt><dd>{profileData.birthYear}</dd></div>
            </dl>
          </section>
        </aside>
      </div>
      <div className={styles.competencies}><span className={styles.sectionNumber}>{t('cv.competenciesLabel')}</span><div>{competencies.map((competency, index) => <span key={competency}><b>{String(index + 1).padStart(2, '0')}</b>{competency}</span>)}</div></div>
    </section>
  )
}

export default CV
