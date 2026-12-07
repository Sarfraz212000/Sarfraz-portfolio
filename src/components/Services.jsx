import { useState } from 'react'
import { services } from '../data.js'
import MatrixField from './MatrixField.jsx'

const stroke = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const icons = [
  // Backend: window with code brackets
  <svg key="a" {...stroke}>
    <rect x="3" y="4" width="18" height="16" rx="3" />
    <path d="M3 9h18M10 13l-2 2 2 2m4-4 2 2-2 2" />
  </svg>,
  // Security: shield
  <svg key="b" {...stroke}>
    <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z" />
    <path d="m9 12 2 2 4-4" />
  </svg>,
  // Quality: checklist
  <svg key="c" {...stroke}>
    <rect x="4" y="3" width="16" height="18" rx="3" />
    <path d="m8 9 1.5 1.5L12 8m-4 8 1.5 1.5L12 15m3-6h2m-2 7h2" />
  </svg>,
]

function Chevron({ open }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export default function Services() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="block" id="what-i-do" aria-labelledby="what-title">
      <div className="wrap split">
        <div>
          <h2 id="what-title">What I do?</h2>
          <div className="accordion">
            {services.map((s, i) => {
              const open = openIndex === i
              return (
                <div className="acc" data-open={open} key={s.title}>
                  <h3>
                    <button
                      type="button"
                      className="acc__btn"
                      aria-expanded={open}
                      aria-controls={`acc-panel-${i}`}
                      id={`acc-btn-${i}`}
                      onClick={() => setOpenIndex(open ? -1 : i)}
                    >
                      <span className="acc__icon">{icons[i]}</span>
                      <span className="acc__title">{s.title}</span>
                      <Chevron open={open} />
                    </button>
                  </h3>
                  <div
                    className="acc__panel"
                    id={`acc-panel-${i}`}
                    role="region"
                    aria-labelledby={`acc-btn-${i}`}
                    hidden={!open}
                  >
                    <ul>
                      {s.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        <MatrixField />
      </div>
    </section>
  )
}
