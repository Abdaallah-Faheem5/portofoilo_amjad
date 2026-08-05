import certificatesData from '../../data/certificatesData'
import CertificateItem from './CertificateItem/CertificateItem'
import styles from './Certificates.module.css'

function Certificates() {
  return (
    <section className={styles.section} id="recognition" aria-labelledby="certificates-title">
      <div className={styles.topRule} aria-hidden="true"><span>EST. 2019</span><i /></div>
      <div className={styles.inner}>
        <header className={styles.intro}>
          <span className={styles.label}>Recognition</span>
          <h2 id="certificates-title">Certificates <em>&amp;</em><br />Professional<br />Credentials</h2>
          <span className={styles.divider} aria-hidden="true" />
          <p>
            A record of continued study and professional standing—each credential
            reflecting a commitment to thoughtful practice, technical precision,
            and lifelong learning.
          </p>

          <div className={styles.blueprint} aria-hidden="true">
            <span className={styles.number}>06</span>
            <span className={styles.vertical} />
            <span className={styles.horizontal} />
            <span className={styles.measure}>TOTAL<br />RECORDS</span>
            <span className={styles.cross} />
          </div>
        </header>

        <div className={styles.timeline}>
          <span className={styles.timelineTrack} aria-hidden="true" />
          {certificatesData.map((certificate, index) => (
            <CertificateItem certificate={certificate} index={index} key={certificate.id} />
          ))}
        </div>
      </div>
      <div className={styles.bottomNote} aria-hidden="true">
        <span>PROFESSIONAL ARCHIVE / AMJED YOUSEF</span>
        <span>SCALE — NTS</span>
      </div>
    </section>
  )
}

export default Certificates
