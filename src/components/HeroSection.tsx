'use client';

import { PROFILE_LINKS } from '@/data/portfolio';
import { DeveloperWorkspace } from './DeveloperWorkspace';
import { ProfileIcon } from './Icons';
import { ResumeLink } from './ResumeLink';

export function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-meta-row">
            <span
              className="availability-indicator"
              title="Confirmed availability for engineering internships"
            >
              <span className="status-dot" aria-hidden="true" />
              <span>Open to SWE Internships</span>
            </span>
            <span className="meta-divider" aria-hidden="true">
              /
            </span>
            <span className="mono-tag">B.Tech CSE &rsquo;28 &middot; KL University</span>
          </div>

          <h1 className="hero-title" id="hero-heading">
            DATLA AKSHAYA
          </h1>

          <p className="hero-role">
            Full Stack Developer{' '}
            <span className="role-sep" aria-hidden="true">
              |
            </span>{' '}
            Computer Science Student
          </p>

          <p className="hero-intro">
            I enjoy building software that solves real problems, from intuitive web experiences to
            scalable backend systems.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View My Work</span>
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

            <ResumeLink className="btn btn-secondary resume-trigger">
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
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Resume</span>
            </ResumeLink>
          </div>

          <div className="hero-profiles" aria-label="Developer profiles">
            <span className="profiles-label">Profiles</span>
            <ul className="profile-links">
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
        </div>

        <DeveloperWorkspace />
      </div>
    </section>
  );
}
