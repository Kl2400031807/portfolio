'use client';

import { useState, type FormEvent } from 'react';
import { CONTACT_CONFIG, PROFILE_LINKS } from '@/data/portfolio';
import { ProfileIcon } from './Icons';
import { useThemeContext } from './ThemeProvider';

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FIELDS: FormFields = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const { showToast } = useThemeContext();
  const [fields, setFields] = useState<FormFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate(values: FormFields): FormErrors {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) nextErrors.subject = 'Please add a short subject.';
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please write a brief message (at least 10 characters).';
    }
    return nextErrors;
  }

  function updateField(key: keyof FormFields, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (statusMessage) {
      setStatusMessage(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(fields);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (CONTACT_CONFIG.formEndpoint) {
      setIsSubmitting(true);
      try {
        const res = await fetch(CONTACT_CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(fields),
        });
        if (!res.ok) throw new Error('Request failed');
        setFields(INITIAL_FIELDS);
        setStatusMessage('Message sent. Thank you for reaching out.');
        showToast('Message sent successfully.');
      } catch {
        setStatusMessage(
          CONTACT_CONFIG.email
            ? 'The form service did not accept the message. Use the email address on this page instead.'
            : 'The form service did not accept the message. Please use a coding profile below.'
        );
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (CONTACT_CONFIG.email) {
      const body = `Name: ${fields.name.trim()}\nEmail: ${fields.email.trim()}\n\n${fields.message.trim()}`;
      const mailto = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(fields.subject.trim())}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      setStatusMessage('Your email app should open with this message. Nothing was sent by the website itself.');
      return;
    }

    setStatusMessage(
      'This message is valid, but delivery is not connected yet. Reach out through GitHub, LeetCode, or CodeChef, or add an email in the site config.'
    );
  }

  const deliveryNote = CONTACT_CONFIG.formEndpoint
    ? 'Send delivers the message to the configured form service.'
    : CONTACT_CONFIG.email
      ? 'Send opens your email app with this note. The site does not store or transmit it.'
      : 'The form checks the fields here. It does not send email until an address or form service is configured.';

  return (
    <section className="section-block" id="contact" aria-labelledby="contact-heading">
      <div className="container editorial-grid">
        <div className="editorial-aside">
          <span className="section-index">07 / CONTACT</span>
          <h2 className="section-title" id="contact-heading">
            Get in Touch
          </h2>
          <p className="aside-note">{CONTACT_CONFIG.invitation}</p>

          <dl className="spec-ledger contact-ledger">
            <div className="spec-row">
              <dt>Affiliation</dt>
              <dd>{CONTACT_CONFIG.location}</dd>
            </div>
            <div className="spec-row">
              <dt>Open To</dt>
              <dd>Internships &amp; Collaborations</dd>
            </div>
            <div className="spec-row">
              <dt>Direct Email</dt>
              <dd>
                {CONTACT_CONFIG.email ? (
                  <a href={`mailto:${CONTACT_CONFIG.email}`} className="contact-inline-link">
                    {CONTACT_CONFIG.email}
                  </a>
                ) : (
                  <span className="configurable-note">Configurable in portfolio.ts</span>
                )}
              </dd>
            </div>
          </dl>

          <div className="contact-profiles" aria-label="Coding and developer profiles">
            <span className="profiles-label">Coding Profiles</span>
            <ul className="contact-profile-list">
              {PROFILE_LINKS.map((profile) => (
                <li key={profile.name}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-profile-item"
                    aria-label={profile.ariaLabel}
                  >
                    <ProfileIcon name={profile.name} />
                    <span>{profile.name}</span>
                    <span className="profile-handle">@{profile.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="editorial-content">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <p className="form-delivery-note" id="contact-delivery-note">
              {deliveryNote}
            </p>
            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className={`form-input${errors.name ? ' has-error' : ''}`}
                  placeholder="Your name"
                  autoComplete="name"
                  value={fields.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                />
                {errors.name ? (
                  <span className="field-error" id="err-name" role="alert">
                    {errors.name}
                  </span>
                ) : null}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className={`form-input${errors.email ? ' has-error' : ''}`}
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={fields.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                />
                {errors.email ? (
                  <span className="field-error" id="err-email" role="alert">
                    {errors.email}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject" className="form-label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                className={`form-input${errors.subject ? ' has-error' : ''}`}
                placeholder="Internship opportunity, collaboration, or project inquiry"
                value={fields.subject}
                onChange={(e) => updateField('subject', e.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'err-subject' : undefined}
              />
              {errors.subject ? (
                <span className="field-error" id="err-subject" role="alert">
                  {errors.subject}
                </span>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                className={`form-input form-textarea${errors.message ? ' has-error' : ''}`}
                placeholder="Share a brief overview of the role, project, or collaboration."
                maxLength={2000}
                value={fields.message}
                onChange={(e) => updateField('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'err-message' : undefined}
              />
              {errors.message ? (
                <span className="field-error" id="err-message" role="alert">
                  {errors.message}
                </span>
              ) : null}
            </div>

            <div className="form-footer">
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>

              {statusMessage ? (
                <p className="form-status-note" role="status">
                  {statusMessage}
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
