import { skillGroups } from '../data.js'

export default function Skills() {
  return (
    <section className="block" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <p className="eyebrow">Everything I work with</p>
        <h2 id="skills-title">Skills</h2>
        <div className="skills">
          {skillGroups.map((group) => (
            <div className="skills__group" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="tags">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
