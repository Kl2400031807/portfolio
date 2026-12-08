const SKILL_SLOTS = [
  {
    tag: 'Module 03.1',
    title: 'Languages & Core',
    text: 'Placeholder structure for programming languages and CS fundamentals.',
  },
  {
    tag: 'Module 03.2',
    title: 'Frontend & Backend',
    text: 'Placeholder structure for web frameworks, APIs, and database systems.',
  },
  {
    tag: 'Module 03.3',
    title: 'Cloud & Tooling',
    text: 'Placeholder structure for cloud platforms, containers, and developer tooling.',
  },
  {
    tag: 'Module 03.4',
    title: 'Problem Solving',
    text: 'Placeholder structure for algorithmic domains and engineering workflows.',
  },
] as const;

const PROJECT_SLOTS = [
  {
    tag: 'Project Slot 01',
    title: 'Full-Stack Application Case Study',
    text: 'Architectural overview, stack selection, and repository links will be populated here.',
  },
  {
    tag: 'Project Slot 02',
    title: 'Backend & Systems Project',
    text: 'API design, persistence modeling, and performance benchmarks will be populated here.',
  },
  {
    tag: 'Project Slot 03',
    title: 'Algorithmic / Developer Tooling',
    text: 'Interactive demos and source links will be populated here.',
  },
] as const;

const CERTIFICATION_SLOTS = [
  {
    tag: 'Credential 01',
    title: 'Cloud & Architecture',
    text: 'Issuer, issue date, and verification link slot.',
  },
  {
    tag: 'Credential 02',
    title: 'Full-Stack & Algorithms',
    text: 'Issuer, issue date, and verification link slot.',
  },
] as const;

const BLOG_SLOTS = [
  {
    tag: 'Draft 01',
    title: 'Technical Article Slot',
    text: 'Deep-dive write-ups on backend architecture, web performance, and DSA notes.',
  },
  {
    tag: 'Draft 02',
    title: 'Systems & Cloud Notes',
    text: 'Post metadata, reading time, and article previews will be populated here.',
  },
] as const;

export function FoundationalSections() {
  return (
    <>
      <section className="section-block section-scaffold" id="skills" aria-labelledby="skills-heading">
        <div className="container editorial-grid">
          <div className="editorial-aside">
            <span className="section-index">03 / SKILLS</span>
            <h2 className="section-title" id="skills-heading">
              Technical Stack
            </h2>
            <p className="aside-note">
              Foundational layout prepared for detailed stack matrix in the next phase.
            </p>
          </div>

          <div className="editorial-content">
            <div className="scaffold-grid scaffold-grid-2">
              {SKILL_SLOTS.map((slot) => (
                <div className="scaffold-module" key={slot.tag}>
                  <span className="scaffold-tag">{slot.tag}</span>
                  <h3 className="scaffold-title">{slot.title}</h3>
                  <p className="scaffold-text">{slot.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="section-block section-scaffold"
        id="projects"
        aria-labelledby="projects-heading"
      >
        <div className="container editorial-grid">
          <div className="editorial-aside">
            <span className="section-index">04 / PROJECTS</span>
            <h2 className="section-title" id="projects-heading">
              Selected Work
            </h2>
            <p className="aside-note">
              Foundational layout prepared for project case studies, architecture notes, and live
              repositories.
            </p>
          </div>

          <div className="editorial-content">
            <div className="scaffold-list">
              {PROJECT_SLOTS.map((slot) => (
                <article className="scaffold-row" key={slot.tag}>
                  <span className="scaffold-tag">{slot.tag}</span>
                  <div className="scaffold-row-body">
                    <h3 className="scaffold-title">{slot.title}</h3>
                    <p className="scaffold-text">{slot.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="section-block section-scaffold"
        id="certifications"
        aria-labelledby="certifications-heading"
      >
        <div className="container editorial-grid">
          <div className="editorial-aside">
            <span className="section-index">05 / CERTIFICATIONS</span>
            <h2 className="section-title" id="certifications-heading">
              Credentials
            </h2>
            <p className="aside-note">
              Foundational layout prepared for verified technical certifications.
            </p>
          </div>

          <div className="editorial-content">
            <div className="scaffold-grid scaffold-grid-2">
              {CERTIFICATION_SLOTS.map((slot) => (
                <div className="scaffold-module" key={slot.tag}>
                  <span className="scaffold-tag">{slot.tag}</span>
                  <h3 className="scaffold-title">{slot.title}</h3>
                  <p className="scaffold-text">{slot.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block section-scaffold" id="blog" aria-labelledby="blog-heading">
        <div className="container editorial-grid">
          <div className="editorial-aside">
            <span className="section-index">06 / BLOG</span>
            <h2 className="section-title" id="blog-heading">
              Engineering Notes
            </h2>
            <p className="aside-note">
              Foundational layout prepared for technical articles and write-ups.
            </p>
          </div>

          <div className="editorial-content">
            <div className="scaffold-list">
              {BLOG_SLOTS.map((slot) => (
                <article className="scaffold-row" key={slot.tag}>
                  <span className="scaffold-tag">{slot.tag}</span>
                  <div className="scaffold-row-body">
                    <h3 className="scaffold-title">{slot.title}</h3>
                    <p className="scaffold-text">{slot.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="section-block section-scaffold"
        id="contact"
        aria-labelledby="contact-heading"
      >
        <div className="container editorial-grid">
          <div className="editorial-aside">
            <span className="section-index">07 / CONTACT</span>
            <h2 className="section-title" id="contact-heading">
              Get in Touch
            </h2>
            <p className="aside-note">
              Foundational layout prepared for direct contact channels and message form.
            </p>
          </div>

          <div className="editorial-content">
            <div className="scaffold-module scaffold-contact-box">
              <span className="scaffold-tag">Channel</span>
              <h3 className="scaffold-title">Direct Inquiry &amp; Social Channels</h3>
              <p className="scaffold-text">
                Interactive contact form, email copy action, and direct links will be completed in
                the next phase.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
