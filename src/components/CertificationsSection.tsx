import { CERTIFICATIONS } from '@/data/portfolio';

export function CertificationsSection() {
  return (
    <section
      className="section-block"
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
            Cloud, database, AI tooling, and frontend credentials. A verification link is shown
            only when a public credential URL is on file.
          </p>
        </div>

        <div className="editorial-content">
          <ol className="cert-list">
            {CERTIFICATIONS.map((cert, index) => (
              <li
                className={`cert-row${cert.pendingVerification ? ' is-pending' : ''}`}
                key={cert.id}
              >
                <span className="cert-index">{String(index + 1).padStart(2, '0')}</span>
                <div className="cert-copy">
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                  {cert.statusNote ? <p className="cert-note">{cert.statusNote}</p> : null}
                </div>
                <div className="cert-meta">
                  <span
                    className={`cert-status${cert.pendingVerification ? ' is-unverified' : ''}`}
                  >
                    {cert.pendingVerification ? 'Pending check' : 'Completed'}
                  </span>
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-verify-link"
                    >
                      <span>Verify</span>
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M7 17 17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
