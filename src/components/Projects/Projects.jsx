import { useTranslation } from 'react-i18next'
import projectData from '../../data/projectData'
import ProjectCard from '../ProjectCard/ProjectCard'
import styles from './Projects.module.css'

function Projects() {
  const { t } = useTranslation()
  return (
    <section className={styles.section} id="projects" aria-labelledby="projects-title">
      <span className={`${styles.coordinate} ${styles.coordinateTop}`} aria-hidden="true">31°57&apos; N</span><span className={`${styles.cross} ${styles.crossTop}`} aria-hidden="true" />
      <div className={styles.inner}>
        <header className={styles.heading}><span className={styles.label}>{t('projects.label')}</span><h2 id="projects-title">{t('projects.headingOne')}<br /><em>{t('projects.headingAccent')}</em></h2><span className={styles.divider} aria-hidden="true" /><p>{t('projects.intro')}</p></header>
        <div className={styles.grid}>
          {projectData.map((project, index) => <ProjectCard project={{ ...project, ...t(`projects.items.${project.slug}`, { returnObjects: true }) }} index={index} key={project.id} />)}
        </div>
        <div className={styles.drawingNote} aria-hidden="true"><span>{t('projects.drawingNote')}</span><span>{t('projects.scale')}</span></div>
      </div>
    </section>
  )
}

export default Projects
