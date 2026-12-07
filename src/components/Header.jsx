import { useEffect, useState } from 'react'
import { nav } from '../data.js'

export default function Header() {
  const [active, setActive] = useState('top')

  // Highlight the section that is currently at the top of the screen.
  useEffect(() => {
    const update = () => {
      let current = nav[0].id
      for (const item of nav) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = item.id
      }
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      setActive(atBottom ? nav[nav.length - 1].id : current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header className="header">
      <nav className="pill" aria-label="Sections">
        {nav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={active === item.id ? 'true' : undefined}
          >
            <span className="pill__dot" aria-hidden="true" />
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
