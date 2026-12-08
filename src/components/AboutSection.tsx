import { ABOUT_PILLARS, ABOUT_SPECS, INTERESTS } from '@/data/portfolio';

export function AboutSection() {
  return (
    <section className="section-block" id="about" aria-labelledby="about-heading">
      <div className="container editorial-grid">
        <div className="editorial-aside">
          <span className="section-index">01 / ABOUT</span>
          <h2 className="section-title" id="about-heading">
            I build software from the screen down to the database.
          </h2>
          <dl className="spec-ledger">
            {ABOUT_SPECS.map((spec) => (
              <div className="spec-row" key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="editorial-content">
          <p className="lead-paragraph">
            I am a third-year Computer Science and Engineering undergraduate at KL University focused
            on designing and building reliable software end to end.
          </p>
          <p className="body-paragraph">
            My interests sit at the intersection of thoughtful frontend craft and resilient backend
            engineering. Whether structuring responsive user interfaces or modeling APIs and
            databases, I care about readable code, predictable state, and interfaces that respect the
            people using them.
          </p>
          <p className="body-paragraph">
            Beyond web application development, I actively sharpen my foundations in data structures,
            algorithms, and cloud computing—treating algorithmic problem-solving and system design
            as complementary disciplines for writing fast, maintainable software.
          </p>

          <div className="focus-pillars" aria-label="Core engineering areas">
            {ABOUT_PILLARS.map((pillar) => (
              <article className="pillar-item" key={pillar.code}>
                <span className="pillar-code">{pillar.code}</span>
                <div>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="interests-block" aria-labelledby="interests-heading">
            <h3 className="detail-heading" id="interests-heading">
              Technical Interests
            </h3>
            <ul className="interests-list">
              {INTERESTS.map((interest) => (
                <li className="interest-item" key={interest}>
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
