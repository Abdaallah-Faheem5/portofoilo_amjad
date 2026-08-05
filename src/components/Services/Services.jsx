import servicesData from '../../data/servicesData'
import ServiceItem from '../ServiceItem/ServiceItem'
import styles from './Services.module.css'

function Services() {
  return (
    <section className={styles.services} id="services" aria-labelledby="services-title">
      <span className={`${styles.coordinate} ${styles.coordinateTop}`} aria-hidden="true">20°00' N</span>
      <span className={`${styles.cross} ${styles.crossTop}`} aria-hidden="true" />

      <div className={styles.layout}>
        <div className={styles.stickyColumn}>
          <span className={styles.label}>Services</span>
          <h2 id="services-title">Architecture,<br /><em>Designed with Purpose.</em></h2>
          <span className={styles.divider} aria-hidden="true" />
          <p>
            Every commission is approached as a complete process—uniting strategy,
            design, technical clarity, and disciplined delivery around a purposeful outcome.
          </p>
          <span className={styles.outlineNumber} aria-hidden="true">05</span>
          <div className={styles.blueprintMark} aria-hidden="true"><span>CAPABILITIES</span><b>1:100</b></div>
        </div>

        <div className={styles.accordion}>
          {servicesData.map((service, index) => (
            <ServiceItem service={service} initiallyOpen={index === 0} key={service.id} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
