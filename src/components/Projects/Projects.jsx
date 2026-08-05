import projectData from '../../data/projectData'
import ProjectCard from '../ProjectCard/ProjectCard'
import styles from './Projects.module.css'

function Projects() {
  return (
    <section className={styles.section} id="projects" aria-labelledby="projects-title">
      <span className={`${styles.coordinate} ${styles.coordinateTop}`} aria-hidden="true">31°57' N</span>
      <span className={`${styles.cross} ${styles.crossTop}`} aria-hidden="true" />

      <div className={styles.inner}>
        <header className={styles.heading}>
          <span className={styles.label}>Projects</span>
          <h2 id="projects-title">Selected<br /><em>Architectural Works</em></h2>
          <span className={styles.divider} aria-hidden="true" />
          <p>
            A considered selection of residential, cultural, and hospitality work—each
            shaped by place, material, and the rituals of everyday life.
          </p>
        </header>

        <div className={styles.grid}>
          {projectData.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.id} />
          ))}
        </div>

        <div className={styles.drawingNote} aria-hidden="true">
          <span>SELECTED WORKS / 2025—2026</span>
          <span>SCALE 1:100</span>
        </div>
      </div>
    </section>
  )
}

export default Projects
