import { EDUCATION_RECORD } from '@/data/portfolio';

export function EducationSection() {
  return (
    <section className="section-block" id="education" aria-labelledby="education-heading">
      <div className="container editorial-grid">
        <div className="editorial-aside">
          <span className="section-index">02 / EDUCATION</span>
          <h2 className="section-title" id="education-heading">
            Academic Foundation
          </h2>
          <p className="aside-note">
            Coursework at KL University, next to the projects further down the page.
          </p>
        </div>

        <div className="editorial-content">
          <article className="education-record">
            <header className="edu-header">
              <div>
                <p className="edu-period">{EDUCATION_RECORD.period}</p>
                <h3 className="edu-institution">{EDUCATION_RECORD.institution}</h3>
                <p className="edu-degree">{EDUCATION_RECORD.degree}</p>
              </div>
              <div className="edu-metric" aria-label="Current CGPA 9.48 out of 10">
                <span className="metric-label">Current CGPA</span>
                <span className="metric-value">
                  {EDUCATION_RECORD.cgpa}
                  <span className="metric-scale">{EDUCATION_RECORD.scale}</span>
                </span>
              </div>
            </header>

            <div className="edu-divider" aria-hidden="true" />

            <div className="edu-details">
              <div className="edu-detail-group">
                <h4 className="detail-heading">Core Focus Areas</h4>
                <ul className="inline-spec-list">
                  {EDUCATION_RECORD.coursework.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
              <div className="edu-detail-group">
                <h4 className="detail-heading">Academic Standing</h4>
                <p className="detail-copy">{EDUCATION_RECORD.standingSummary}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
