import { motion } from 'framer-motion'
import { Link, Navigate, useParams } from 'react-router-dom'
import { AvailabilityBadge, Contact, Reveal, SectionHeading } from '../components/Common.jsx'
import Icon from '../components/Icons.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { contactUrl, projects } from '../content.js'
import { asset } from '../utils.js'

function LetterTitle({ text }) {
  return (
    <h1 aria-label={text}>
      {[...text].map((char, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + i * 0.045 }}
        >
          {char === ' ' ? ' ' : char}
        </motion.span>
      ))}
    </h1>
  )
}

export default function Project() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <Navigate to="/" replace />

  const more = projects.filter((p) => p !== project).slice(0, 2)

  return (
    <>
      <main className="project">
        <div className="project-top">
          <Link className="pill" to="/">
            <Icon name="back" /> Back
          </Link>
          <AvailabilityBadge />
        </div>

        <div className="project-head">
          <Reveal>
            <div className="tags">
              {project.tags.map((tag) => (
                <span className="pill" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="project-title">
              <LetterTitle text={project.name} />
              <span>/{project.type}</span>
            </div>
            <p className="project-summary">{project.summary}</p>
            <div className="tags">
              {project.liveUrl && (
                <a className="button" href={project.liveUrl} target="_blank" rel="noreferrer">
                  Live Preview <Icon name="arrow" />
                </a>
              )}
              <a className="button" href={project.repoUrl} target="_blank" rel="noreferrer">
                View Code <Icon name="github" />
              </a>
              <a className="pill" href={contactUrl} target="_blank" rel="noreferrer">
                Contact Me
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="project-facts">
              <dt>Focus</dt>
              <dd>{project.focus}</dd>
              <dt>Tools</dt>
              <dd className="tags">
                {project.tools.map((tool) => (
                  <span className="pill" key={tool}>
                    {tool}
                  </span>
                ))}
              </dd>
            </dl>
          </Reveal>
        </div>

        <div className="gallery">
          {project.gallery.map((image, i) => (
            <Reveal key={image + i} y={60}>
              <figure>
                <img src={asset(image)} alt={`${project.name} screen ${i + 1}`} />
              </figure>
              {i === 0 && <p>{project.description}</p>}
            </Reveal>
          ))}
        </div>

        <section className="section work">
          <SectionHeading title="MORE WORK" center />
          <div className="work-inner grid">
            {more.map((p) => (
              <Reveal key={p.slug}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Contact />
    </>
  )
}
