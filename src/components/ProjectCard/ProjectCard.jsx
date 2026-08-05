import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './ProjectCard.module.css'

function ProjectCard({ project, index }) {
  const cardRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.14 },
    )

    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  const number = String(index + 1).padStart(2, '0')

  return (
    <article
      ref={cardRef}
      className={`${styles.card} ${isVisible ? styles.isVisible : ''}`}
      style={{ '--delay': `${index * 90}ms` }}
    >
      <Link className={styles.link} to={`/projects/${project.slug}`} aria-label={`View ${project.title}`}>
        <div className={styles.visual}>
          <span className={styles.number} aria-hidden="true">{number}</span>
          <div className={styles.imageWrap}>
            <img src={project.heroImage} alt={`${project.title}, ${project.location}`} loading="lazy" />
            <span className={styles.overlay} aria-hidden="true" />
            <span className={styles.goldFrame} aria-hidden="true" />
            <span className={styles.measureTop} aria-hidden="true">A—{number}</span>
            <span className={styles.measureSide} aria-hidden="true">+00.00</span>
          </div>
        </div>

        <div className={styles.content}>
          <span className={styles.category}>{project.category}</span>
          <h3>{project.title}</h3>
          <div className={styles.meta}>
            <span>{project.location}</span>
            <span>{project.year}</span>
            <span>{project.area}</span>
          </div>
          <span className={styles.view}>View project <b aria-hidden="true">→</b></span>
        </div>
      </Link>
    </article>
  )
}

export default ProjectCard
