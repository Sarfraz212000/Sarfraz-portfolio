import { education, experience, profile } from '../data.js'

export default function Experience() {
  return (
    <section className="block" id="experience" aria-labelledby="exp-title">
      <div className="wrap">
        <p className="eyebrow">My journey</p>
        <h2 id="exp-title">Experience</h2>
        <p className="lead">{profile.summary}</p>

        <ol className="jobs">
          {experience.map((job) => (
            <li className="job" key={job.company + job.period}>
              <div className="job__meta">
                <span className="mono">{job.period}</span>
                <span className="muted">{job.place}</span>
              </div>
              <div className="job__body">
                <h3>{job.role}</h3>
                <p className="job__company">{job.company}</p>
                <p className="job__stack mono">{job.stack}</p>
                <ul>
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="sub">Education</h3>
        <ul className="edu">
          {education.map((e) => (
            <li key={e.degree}>
              <div>
                <strong>{e.degree}</strong>
                <span className="muted">{e.school}</span>
              </div>
              <span className="mono muted">{e.period}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
