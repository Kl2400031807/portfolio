'use client';

import { PROFILE_LINKS } from '@/data/portfolio';
import { DeveloperWorkspace } from './DeveloperWorkspace';
import { useThemeContext } from './ThemeProvider';

function ProfileIcon({ name }: { name: string }) {
  if (name === 'GitHub') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }

  if (name === 'LeetCode') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

export function HeroSection() {
  const { showToast } = useThemeContext();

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

            <button
              type="button"
              className="btn btn-secondary resume-trigger"
              onClick={() =>
                showToast('Resume PDF attachment is configured for the next release.')
              }
            >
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
            </button>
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
