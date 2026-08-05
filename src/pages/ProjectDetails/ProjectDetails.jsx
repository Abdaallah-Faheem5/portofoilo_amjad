import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import projectData from '../../data/projectData'
import styles from './ProjectDetails.module.css'

function ProjectDetails() {
  const { slug } = useParams()
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const projectIndex = projectData.findIndex((item) => item.slug === slug)
  const project = projectData[projectIndex]

  useEffect(() => {
    if (lightboxIndex === null) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxIndex(null)
      if (event.key === 'ArrowRight') {
        setLightboxIndex((index) => (index + 1) % project.gallery.length)
      }
      if (event.key === 'ArrowLeft') {
        setLightboxIndex((index) => (index - 1 + project.gallery.length) % project.gallery.length)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxIndex, project])

  if (!project) {
    return (
      <main className={styles.notFound}>
        <span>404 / Project archive</span>
        <h1>Project<br /><em>Not Found</em></h1>
        <p>The drawing you are looking for is not part of the current archive.</p>
        <Link to="/#projects">← Back to Projects</Link>
      </main>
    )
  }

  const previousProject = projectData[(projectIndex - 1 + projectData.length) % projectData.length]
  const nextProject = projectData[(projectIndex + 1) % projectData.length]

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <img src={project.heroImage} alt={`${project.title} in ${project.location}`} />
        <span className={styles.heroOverlay} aria-hidden="true" />
        <Link className={styles.back} to="/#projects">← All projects</Link>
        <div className={styles.heroContent}>
          <span>{project.category}</span>
          <h1>{project.title}</h1>
          <div>
            <span>{project.location}</span>
            <span>{project.year}</span>
          </div>
        </div>
        <span className={styles.heroCoordinate} aria-hidden="true">31°57' N / 35°55' E</span>
      </header>

      <section className={styles.overview} aria-labelledby="project-overview">
        <div className={styles.narrative}>
          <span className={styles.eyebrow}>Project narrative</span>
          <h2 id="project-overview">Architecture shaped<br />by <em>place and purpose.</em></h2>
          <div className={styles.copy}>
            {project.fullDescription.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          <div className={styles.services}>
            <h3>Scope of work</h3>
            <ol>
              {project.services.map((service, index) => (
                <li key={service}><span>{String(index + 1).padStart(2, '0')}</span>{service}</li>
              ))}
            </ol>
          </div>
        </div>

        <aside className={styles.information} aria-label="Project information">
          <span className={styles.eyebrow}>Project information</span>
          <dl>
            <div><dt>Client</dt><dd>{project.client}</dd></div>
            <div><dt>Area</dt><dd>{project.area}</dd></div>
            <div><dt>Location</dt><dd>{project.location}</dd></div>
            <div><dt>Status</dt><dd>{project.status}</dd></div>
            <div><dt>Year</dt><dd>{project.year}</dd></div>
          </dl>
          <span className={styles.scale} aria-hidden="true">DWG. {String(project.id).padStart(2, '0')} / SCALE 1:100</span>
        </aside>
      </section>

      <section className={styles.gallerySection} aria-labelledby="gallery-title">
        <header>
          <span className={styles.eyebrow}>Visual study</span>
          <h2 id="gallery-title">Material, light<br />&amp; <em>atmosphere.</em></h2>
        </header>
        <div className={styles.gallery}>
          {project.gallery.map((image, index) => (
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              className={styles.galleryItem}
              key={`${image}-${index}`}
              aria-label={`Open ${project.title} gallery image ${index + 1}`}
            >
              <img src={image} alt={`${project.title} architectural study ${index + 1}`} loading="lazy" />
              <span aria-hidden="true">0{index + 1}</span>
            </button>
          ))}
        </div>
      </section>

      <nav className={styles.projectNavigation} aria-label="Project navigation">
        <Link to={`/projects/${previousProject.slug}`}>
          <span>← Previous project</span>
          <strong>{previousProject.title}</strong>
        </Link>
        <Link to={`/projects/${nextProject.slug}`}>
          <span>Next project →</span>
          <strong>{nextProject.title}</strong>
        </Link>
      </nav>

      {lightboxIndex !== null && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label="Project image viewer" onClick={() => setLightboxIndex(null)}>
          <button type="button" className={styles.lightboxClose} onClick={() => setLightboxIndex(null)} aria-label="Close image viewer">Close ×</button>
          <button
            type="button"
            className={`${styles.lightboxArrow} ${styles.lightboxPrevious}`}
            onClick={(event) => {
              event.stopPropagation()
              setLightboxIndex((lightboxIndex - 1 + project.gallery.length) % project.gallery.length)
            }}
            aria-label="Previous image"
          >←</button>
          <img
            src={project.gallery[lightboxIndex]}
            alt={`${project.title} enlarged architectural study ${lightboxIndex + 1}`}
            onClick={(event) => event.stopPropagation()}
          />
          <button
            type="button"
            className={`${styles.lightboxArrow} ${styles.lightboxNext}`}
            onClick={(event) => {
              event.stopPropagation()
              setLightboxIndex((lightboxIndex + 1) % project.gallery.length)
            }}
            aria-label="Next image"
          >→</button>
          <span className={styles.lightboxCount}>{String(lightboxIndex + 1).padStart(2, '0')} / {String(project.gallery.length).padStart(2, '0')}</span>
        </div>
      )}
    </main>
  )
}

export default ProjectDetails
