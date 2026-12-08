import { SKILL_CATEGORIES } from '@/data/portfolio';
import { SkillIcon } from './Icons';

export function SkillsSection() {
  return (
    <section className="section-block" id="skills" aria-labelledby="skills-heading">
      <div className="container editorial-grid">
        <div className="editorial-aside">
          <span className="section-index">03 / SKILLS</span>
          <h2 className="section-title" id="skills-heading">
            Technical Stack
          </h2>
          <p className="aside-note">
            Core languages, frameworks, relational data tooling, and cloud workflow tools I use to
            build and ship software.
          </p>
        </div>

        <div className="editorial-content">
          <div className="skills-ledger">
            {SKILL_CATEGORIES.map((category) => (
              <section className="skill-group" key={category.code} aria-label={category.title}>
                <header className="skill-group-header">
                  <span className="skill-group-code">{category.code}</span>
                  <h3 className="skill-group-title">{category.title}</h3>
                </header>

                <ul className="skill-items">
                  {category.items.map((skill) => (
                    <li className="skill-chip" key={skill.name}>
                      <span className="skill-icon" aria-hidden="true">
                        <SkillIcon icon={skill.icon} />
                      </span>
                      <span className="skill-name">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
