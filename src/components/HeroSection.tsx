import { PROFILE_LINKS } from '@/data/portfolio';
import { ProfileIcon } from './Icons';
import { ResumeLink } from './ResumeLink';

export function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-heading">
      <div className="container hero-layout">
        <p className="hero-kicker">
          <span className="status-dot" aria-hidden="true" />
          <span>Open to software engineering internships</span>
          <span className="hero-kicker-sep" aria-hidden="true">
            ·
          </span>
          <span>B.Tech CSE, KL University</span>
        </p>

        <h1 className="hero-title" id="hero-heading">
          Datla Akshaya
        </h1>

        <p className="hero-role">Full-stack developer and computer science student</p>

        <p className="hero-intro">
          I am in my third year at KL University. I build web applications and backend services,
          mostly with Java, Spring Boot, and JavaScript, and I practice data structures alongside
          the coursework.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            <span>View my work</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>

          <ResumeLink className="btn btn-secondary">
            <span>Download resume</span>
          </ResumeLink>
        </div>

        <ul className="profile-links" aria-label="Coding profiles">
          {PROFILE_LINKS.map((profile) => (
            <li key={profile.name}>
              <a
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-link"
                aria-label={profile.ariaLabel}
              >
                <ProfileIcon name={profile.name} />
                <span>{profile.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
