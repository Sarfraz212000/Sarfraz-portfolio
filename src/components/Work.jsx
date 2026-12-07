import { credentials, links, otherProjects, project } from '../data.js'
import { ArrowIcon } from './Icons.jsx'

function Card({ title, status, children, href, linkLabel }) {
  return (
    <article className="card">
      <header className="card__head">
        <h3>{title}</h3>
        <span className="status">{status}</span>
      </header>
      {children}
      {href && (
        <a className="card__link" href={href} target="_blank" rel="noopener noreferrer">
          {linkLabel} <ArrowIcon />
        </a>
      )}
    </article>
  )
}

function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

export default function Work() {
  const cert = credentials[0]
  return (
    <section className="block" id="projects" aria-labelledby="work-title">
      <div className="wrap">
        <p className="eyebrow">Selected work</p>
        <h2 id="work-title">Projects</h2>

        <div className="cards">
          <Card title={project.name} status="Ongoing">
            <p className="mono muted card__meta">
              {project.period} · {project.team} · {project.role}
            </p>
            <p className="card__text">{project.summary}</p>
            <Tags items={project.domains} />
            <p className="card__text muted">
              Platform: {project.platform.join(', ').toLowerCase()}.
            </p>
          </Card>

          {otherProjects.map((p) => (
            <Card key={p.name} title={p.name} status={p.status}>
              <p className="mono muted card__meta">{p.meta}</p>
              <p className="card__text">{p.summary}</p>
              <Tags items={p.tags} />
            </Card>
          ))}
        </div>

        <div className="cards cards--pair">
          <Card
            title={cert.title}
            status="Certified"
            href={cert.href}
            linkLabel="Verify on Credly"
          >
            <p className="card__text muted">{cert.issuer}</p>
          </Card>

          <Card
            title="More on GitHub"
            status="Profile"
            href={links.github}
            linkLabel="github.com/Sarfraz212000"
          >
            <p className="card__text muted">My public repositories and code.</p>
          </Card>
        </div>
      </div>
    </section>
  )
}
