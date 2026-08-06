import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import projectData from '../../data/projectData'
import styles from './ProjectDetails.module.css'

function ProjectDetails() {
  const { t, i18n } = useTranslation()
  const { slug } = useParams()
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const projects = useMemo(
    () => projectData.map((project) => ({ ...project, ...t(`projects.items.${project.slug}`, { returnObjects: true }) })),
    [t],
  )
  const projectIndex = projects.findIndex((item) => item.slug === slug)
  const project = projects[projectIndex]
  const isRtl = i18n.dir() === 'rtl'

  useEffect(() => {
    if (lightboxIndex === null || !project) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxIndex(null)
      if (event.key === 'ArrowRight') setLightboxIndex((index) => (index + 1) % project.gallery.length)
      if (event.key === 'ArrowLeft') setLightboxIndex((index) => (index - 1 + project.gallery.length) % project.gallery.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', handleKeyDown) }
  }, [lightboxIndex, project])

  if (!project) {
    return <main className={styles.notFound}><span>{t('projectDetails.notFoundLabel')}</span><h1>{t('projectDetails.notFoundTitle')}</h1><p>{t('projectDetails.notFoundText')}</p><Link to="/#projects">{isRtl ? '→' : '←'} {t('projectDetails.backProjects')}</Link></main>
  }

  const previousProject = projects[(projectIndex - 1 + projects.length) % projects.length]
  const nextProject = projects[(projectIndex + 1) % projects.length]

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <img src={project.heroImage} alt={`${project.title} — ${project.location}`} />
        <span className={styles.heroOverlay} aria-hidden="true" />
        <Link className={styles.back} to="/#projects">{isRtl ? '→' : '←'} {t('projectDetails.allProjects')}</Link>
        <div className={styles.heroContent}><span>{project.category}</span><h1>{project.title}</h1><div><span>{project.location}</span><span>{project.year}</span></div></div>
        <span className={styles.heroCoordinate} aria-hidden="true">31°57&apos; N / 35°55&apos; E</span>
      </header>

      <section className={styles.overview} aria-labelledby="project-overview">
        <div className={styles.narrative}>
          <span className={styles.eyebrow}>{t('projectDetails.narrative')}</span>
          <h2 id="project-overview">{t('projectDetails.overviewOne')}<br /><em>{t('projectDetails.overviewAccent')}</em></h2>
          <div className={styles.copy}>{project.fullDescription.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <div className={styles.services}><h3>{t('projectDetails.scope')}</h3><ol>{project.services.map((service, index) => <li key={service}><span>{String(index + 1).padStart(2, '0')}</span>{service}</li>)}</ol></div>
        </div>
        <aside className={styles.information} aria-label={t('projectDetails.information')}>
          <span className={styles.eyebrow}>{t('projectDetails.information')}</span>
          <dl>
            <div><dt>{t('projectDetails.client')}</dt><dd>{project.client}</dd></div><div><dt>{t('projectDetails.area')}</dt><dd>{project.area}</dd></div>
            <div><dt>{t('projectDetails.location')}</dt><dd>{project.location}</dd></div><div><dt>{t('projectDetails.status')}</dt><dd>{project.status}</dd></div>
            <div><dt>{t('projectDetails.year')}</dt><dd>{project.year}</dd></div>
          </dl>
          <span className={styles.scale} aria-hidden="true">DWG. {String(project.id).padStart(2, '0')} / SCALE 1:100</span>
        </aside>
      </section>

      <section className={styles.gallerySection} aria-labelledby="gallery-title">
        <header><span className={styles.eyebrow}>{t('projectDetails.visualStudy')}</span><h2 id="gallery-title">{t('projectDetails.galleryOne')}<br /><em>{t('projectDetails.galleryAccent')}</em></h2></header>
        <div className={styles.gallery}>
          {project.gallery.map((image, index) => (
            <button type="button" onClick={() => setLightboxIndex(index)} className={styles.galleryItem} key={`${image}-${index}`} aria-label={t('projectDetails.openImage', { title: project.title, number: index + 1 })}>
              <img src={image} alt={t('projectDetails.studyAlt', { title: project.title, number: index + 1 })} loading="lazy" /><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
      </section>

      <nav className={styles.projectNavigation} aria-label={t('nav.projects')}>
        <Link to={`/projects/${previousProject.slug}`}><span>{isRtl ? '→' : '←'} {t('projectDetails.previous')}</span><strong>{previousProject.title}</strong></Link>
        <Link to={`/projects/${nextProject.slug}`}><span>{t('projectDetails.next')} {isRtl ? '←' : '→'}</span><strong>{nextProject.title}</strong></Link>
      </nav>

      {lightboxIndex !== null && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={t('projectDetails.viewer')} onClick={() => setLightboxIndex(null)}>
          <button type="button" className={styles.lightboxClose} onClick={() => setLightboxIndex(null)} aria-label={t('projectDetails.closeViewer')}>{t('projectDetails.close')} ×</button>
          <button type="button" className={`${styles.lightboxArrow} ${styles.lightboxPrevious}`} onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + project.gallery.length) % project.gallery.length) }} aria-label={t('projectDetails.previousImage')}>{isRtl ? '→' : '←'}</button>
          <img src={project.gallery[lightboxIndex]} alt={t('projectDetails.enlargedAlt', { title: project.title, number: lightboxIndex + 1 })} onClick={(event) => event.stopPropagation()} />
          <button type="button" className={`${styles.lightboxArrow} ${styles.lightboxNext}`} onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % project.gallery.length) }} aria-label={t('projectDetails.nextImage')}>{isRtl ? '←' : '→'}</button>
          <span className={styles.lightboxCount}>{String(lightboxIndex + 1).padStart(2, '0')} / {String(project.gallery.length).padStart(2, '0')}</span>
        </div>
      )}
    </main>
  )
}

export default ProjectDetails
