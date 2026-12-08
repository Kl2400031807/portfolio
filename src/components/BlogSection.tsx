'use client';

import { useState } from 'react';
import { JOURNAL_TOPICS } from '@/data/portfolio';

const TRACK_FILTERS = [
  'All',
  'Java & Microservices',
  'AWS Cloud',
  'Data Structures',
  'Full Stack & PostgreSQL',
] as const;

export function BlogSection() {
  const [selectedTrack, setSelectedTrack] = useState<string>('All');

  const visibleTopics =
    selectedTrack === 'All'
      ? JOURNAL_TOPICS
      : JOURNAL_TOPICS.filter((topic) => topic.track === selectedTrack);

  return (
    <section className="section-block" id="blog" aria-labelledby="blog-heading">
      <div className="container editorial-grid">
        <div className="editorial-aside">
          <span className="section-index">06 / BLOG</span>
          <h2 className="section-title" id="blog-heading">
            Developer Journal
          </h2>
          <p className="aside-note">
            A dedicated space for upcoming technical notes on Java, microservices, AWS, data
            structures, and full-stack development.
          </p>
        </div>

        <div className="editorial-content">
          <div className="journal-banner">
            <span className="journal-status-pill">Publishing Queue</span>
            <p className="journal-banner-copy">
              Articles are currently being drafted from project work and study notes. Planned
              writing tracks are outlined below.
            </p>
          </div>

          <div className="journal-filters" role="group" aria-label="Filter upcoming journal topics">
            {TRACK_FILTERS.map((track) => {
              const active = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  className={`filter-btn${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => setSelectedTrack(track)}
                >
                  {track}
                </button>
              );
            })}
          </div>

          <div className="journal-list">
            {visibleTopics.map((topic) => (
              <article className="journal-entry" key={topic.code}>
                <div className="journal-entry-meta">
                  <span className="journal-code">{topic.code}</span>
                  <span className="journal-track">{topic.track}</span>
                  <span className="journal-draft-tag">Upcoming</span>
                </div>
                <h3 className="journal-entry-title">{topic.title}</h3>
                <p className="journal-entry-summary">{topic.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
