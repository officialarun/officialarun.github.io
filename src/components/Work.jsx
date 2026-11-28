import { useState } from 'react'
import { allWorkUrl, projects } from '../content.js'
import { Reveal, SectionHeading } from './Common.jsx'
import Icon from './Icons.jsx'
import ProjectCard from './ProjectCard.jsx'

export default function Work() {
  const [filter, setFilter] = useState('All')
  const filters = ['All', ...new Set(projects.map((p) => p.type))]
  const shown = projects.filter((p) => filter === 'All' || p.type === filter)

  return (
    <section className="section work" id="work">
      <SectionHeading ghost="PORTFOLIO" title="SELECTED WORK" center />
      <div className="work-inner">
        <Reveal className="work-bar">
          <div className="filters">
            {filters.map((name) => (
              <button
                type="button"
                key={name}
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>
          {allWorkUrl && (
            <a className="pill" href={allWorkUrl} target="_blank" rel="noreferrer">
              View All Work <Icon name="arrow" />
            </a>
          )}
        </Reveal>
        <div className="grid">
          {shown.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.12} y={60}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
