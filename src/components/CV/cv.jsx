import { navData } from '../../data/navData'
import { profileData } from '../../data/profileData'
import styles from './cv.module.css'

function CV() {
  return (
    <section className={styles.cv} id="cv" aria-labelledby="cv-title">
      <header className={styles.header}>
        <div>
          <span className={styles.label}>04 / Professional Profile</span>
          <h2 id="cv-title">Experience built across<br /><em>design and delivery.</em></h2>
          <p>{profileData.disciplines.join(' · ')}</p>
        </div>
        <a className={styles.download} href={navData.cvLink.href} download>
          <span>Download full CV</span>
          <span aria-hidden="true">↓</span>
        </a>
      </header>

      <div className={styles.profileGrid}>
        <div className={styles.experience}>
          <h3>Work Experience</h3>
          {profileData.experience.map((position, index) => (
            <article key={`${position.company}-${position.period}`}>
              <div className={styles.period}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{position.period}</strong>
              </div>
              <div className={styles.role}>
                <h4>{position.role}</h4>
                <p>{position.company}</p>
                <ul>
                  {position.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <aside className={styles.credentials}>
          <section>
            <span className={styles.sectionNumber}>A / Education</span>
            <h3>{profileData.education.degree}</h3>
            <p>{profileData.education.institution}</p>
            <strong>{profileData.education.year}</strong>
          </section>

          <section>
            <span className={styles.sectionNumber}>B / Certifications</span>
            <ul className={styles.simpleList}>
              {profileData.certifications.map((certificate) => <li key={certificate}>{certificate}</li>)}
            </ul>
          </section>

          <section>
            <span className={styles.sectionNumber}>C / Technical Toolkit</span>
            <div className={styles.tools}>
              {profileData.tools.map((tool) => <span key={tool}>{tool}</span>)}
            </div>
          </section>

          <section className={styles.additional}>
            <span className={styles.sectionNumber}>D / Additional</span>
            <dl>
              <div><dt>Languages</dt><dd>{profileData.languages.map(({ language, level }) => `${language} — ${level}`).join(' / ')}</dd></div>
              <div><dt>Driving Licence</dt><dd>Yes</dd></div>
              <div><dt>Availability</dt><dd>{profileData.availability}</dd></div>
              <div><dt>Year of Birth</dt><dd>{profileData.birthYear}</dd></div>
            </dl>
          </section>
        </aside>
      </div>

      <div className={styles.competencies}>
        <span className={styles.sectionNumber}>Core Competencies</span>
        <div>
          {profileData.competencies.map((competency, index) => (
            <span key={competency}><b>{String(index + 1).padStart(2, '0')}</b>{competency}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CV
