import { useState } from 'react'
import { links, profile } from '../data.js'
import { ArrowIcon, CheckIcon, CopyIcon } from './Icons.jsx'
import { mailHref } from './Hero.jsx'

function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch (e) {
      const el = document.createElement('textarea')
      el.value = text
      el.style.position = 'fixed'
      el.style.opacity = '0'
      document.body.appendChild(el)
      el.select()
      try {
        document.execCommand('copy')
      } catch (err) {
        /* nothing more to try */
      }
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button type="button" className="copy" onClick={copy} aria-label={label}>
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span>{copied ? 'Copied' : 'Copy'}</span>
    </button>
  )
}

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  // There is no server behind this site, so Submit opens the visitor's own email app
  // with the message filled in.
  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Message from ${name || 'a visitor'}`)
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section className="block" id="contact" aria-labelledby="contact-title">
      <div className="wrap split split--contact">
        <div className="contact__info">
          <p className="eyebrow">Let's talk</p>
          <h2 id="contact-title">Contact</h2>
          <p className="contact__lead">
            I'm a Java backend developer looking for my next role. Recruiters and hiring
            managers, feel free to message me, or look through my skills and projects on this
            page.
          </p>
          <p className="contact__loc">
            <span className="muted">Location:</span> {profile.location}
          </p>

          <ul className="direct">
            <li>
              <span className="mono muted">Email</span>
              <a href={mailHref}>{links.email}</a>
              <CopyButton text={links.email} label="Copy email address" />
            </li>
            <li>
              <span className="mono muted">Phone</span>
              <a href={`tel:+91${links.phone}`}>+91 {links.phone}</a>
              <CopyButton text={`+91 ${links.phone}`} label="Copy phone number" />
            </li>
            <li>
              <span className="mono muted">LinkedIn</span>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                sarfraz-ahmed786 <ArrowIcon />
              </a>
            </li>
            <li>
              <span className="mono muted">GitHub</span>
              <a href={links.github} target="_blank" rel="noopener noreferrer">
                Sarfraz212000 <ArrowIcon />
              </a>
            </li>
          </ul>
        </div>

        <form className="form" onSubmit={onSubmit}>
          <label className="sr-only" htmlFor="c-name">Name</label>
          <input
            id="c-name"
            type="text"
            placeholder="Name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <label className="sr-only" htmlFor="c-email">Email</label>
          <input
            id="c-email"
            type="email"
            placeholder="Email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label className="sr-only" htmlFor="c-message">Message</label>
          <textarea
            id="c-message"
            placeholder="Message"
            rows="7"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit" className="submit">
            Submit
          </button>
          {sent && (
            <p role="status" className="muted form__note">
              Opening your email app. If nothing opens, copy my address from the left.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
