import { links } from '../data.js'
import { DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons.jsx'

export const mailHref = `mailto:${links.email}?subject=${encodeURIComponent('Opportunity for Java Backend Developer')}`

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <p className="hero__hi">Hi, I'm Md Sarfraz Ahamad</p>
        <div className="hero__row">
          <h1>Java FullStack Developer</h1>
          <p className="hero__tagline">
            Building secure, scalable microservices and REST APIs with{' '}
            <span className="hl">Spring Boot</span>, from requirements to production.
          </p>
        </div>

        <ul className="socials" aria-label="Contact links">
          <li>
            <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
          </li>
          <li>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
          </li>
          <li>
            <a href={mailHref} aria-label={`Email ${links.email}`}>
              <MailIcon />
            </a>
          </li>
          <li>
            <a href={links.resume} target="_blank" rel="noopener noreferrer" aria-label="Download resume (PDF)">
              <DownloadIcon />
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
