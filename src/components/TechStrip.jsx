import {
  siApachekafka,
  siApachemaven,
  siDocker,
  siGit,
  siGithub,
  siHibernate,
  siJenkins,
  siJsonwebtokens,
  siJunit5,
  siMysql,
  siPostman,
  siReact,
  siSonarqubeserver,
  siSpringboot,
  siSpringsecurity,
  siSwagger,
} from 'simple-icons'

// Brand icons come from the simple-icons package (only the ones listed above are bundled).
// Java, Oracle and AWS are not in that package, so they get a small colored mark instead.
const fromSimple = (icon, labelOverride) => ({
  label: labelOverride || icon.title,
  path: icon.path,
  color: `#${icon.hex}`,
})

const dot = (label, color) => ({ label, color, dot: true })

const items = [
  { label: 'Java', color: '#e76f51', java: true },
  fromSimple(siSpringboot, 'Spring Boot'),
  fromSimple(siSpringsecurity, 'Spring Security'),
  fromSimple(siHibernate),
  fromSimple(siMysql),
  dot('Oracle', '#f80000'),
  fromSimple(siJsonwebtokens, 'JWT'),
  fromSimple(siApachekafka, 'Kafka'),
  fromSimple(siDocker),
  fromSimple(siJenkins),
  dot('AWS', '#ff9900'),
  fromSimple(siGit),
  fromSimple(siGithub),
  fromSimple(siApachemaven, 'Maven'),
  fromSimple(siPostman),
  fromSimple(siSwagger),
  fromSimple(siSonarqubeserver, 'SonarQube'),
  fromSimple(siJunit5, 'JUnit'),
  fromSimple(siReact),
]

// Very dark brand colors (Kafka, GitHub, JWT) disappear on a dark page, so lighten them.
function visible(hex) {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance < 0.3 ? '#e4e4e7' : hex
}

function Mark({ item }) {
  const color = visible(item.color)
  if (item.java) {
    return (
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <path d="M5 10h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M16 11.5h1.5a2 2 0 0 1 0 4H16" fill="none" stroke={color} strokeWidth="1.8" />
        <path d="M8 3.5c-1 1.2 1 2 0 3.2M12 3.5c-1 1.2 1 2 0 3.2" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  }
  if (item.dot) {
    return (
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4" fill={color} />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d={item.path} fill={color} />
    </svg>
  )
}

export default function TechStrip() {
  // The row is rendered twice so the marquee loops without a gap.
  return (
    <section className="strip" aria-label="Technologies I work with">
      <div className="strip__track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="strip__list" aria-hidden={copy === 1 ? 'true' : undefined}>
            {items.map((item) => (
              <li key={item.label}>
                <Mark item={item} />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
