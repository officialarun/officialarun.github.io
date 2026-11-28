import { Link } from 'react-router-dom'
import { asset } from '../utils.js'
import Icon from './Icons.jsx'

export default function ProjectCard({ project }) {
  return (
    <Link className="card" to={`/work/${project.slug}`}>
      <div className="card-image">
        <img src={asset(project.cover)} alt="" loading="lazy" />
        <span className="card-type">{project.type}</span>
        <span className="card-arrow">
          <Icon name="arrow" size={20} />
        </span>
      </div>
      <h3>{project.title}</h3>
      <div className="tags">
        {project.tags.map((tag) => (
          <span className="pill" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </Link>
  )
}
