import { useState } from 'react';

import { PROFILE, PROJECT_TYPES, SOCIAL_LINKS } from '@/data';
import { contactService } from '@/services';
import { Button, Input, SectionWrapper } from '@/components/ui';
import type { ContactFormData, ProjectType } from '@/models';
import styles from './Contact.module.css';

const EMPTY_FORM: ContactFormData = {
  email: '',
  message: '',
  name: '',
  projectType: 'portrait',
};

const SocialIcon = ({ icon }: { icon: string }): React.JSX.Element => {
  if (icon === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.socialIcon} aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (icon === 'behance') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={styles.socialIcon} aria-hidden="true">
        <path d="M9.5 8H5v8h4.5c2 0 3.5-1 3.5-3s-1.5-2-1.5-2 1-.5 1-2-1.5-1-3-1zm-.5 2.5h.5c.8 0 1 .3 1 .7 0 .5-.3.8-1 .8H9V10.5zm0 3h.7c1 0 1.3.4 1.3.9 0 .6-.4 1-1.3 1H9v-1.9zM15 9.5h4v1h-4v-1zm4.5 3.5c0 .3 0 .5-.1.7H15c.1.9.8 1.3 1.7 1.3.7 0 1.2-.3 1.5-.8l1.2.7c-.6.9-1.5 1.4-2.7 1.4-2 0-3.2-1.3-3.2-3.1s1.3-3.2 3.2-3.2c1.8 0 2.8 1.3 2.8 3z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={styles.socialIcon} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
};

export const Contact = (): React.JSX.Element => {
  const [form, setForm] = useState<ContactFormData>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ): void => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setSubmitting(true);
    void contactService.submit(form).then(() => {
      setSubmitted(true);
      setSubmitting(false);
      setForm(EMPTY_FORM);
    });
  };

  return (
    <SectionWrapper id="contact" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Enquiries</p>
        <h2 className={styles.heading}>Let&rsquo;s Work Together</h2>

        <div className={styles.grid}>
          {/* Info column */}
          <div>
            <p className={styles.infoText}>
              Whether you have a specific project in mind or just want to
              explore possibilities — I&rsquo;d love to hear from you. Every
              great photograph starts with a conversation.
            </p>

            <a href={`mailto:${PROFILE.email}`} className={styles.infoEmail}>
              {PROFILE.email}
            </a>
            <p className={styles.infoLocation}>{PROFILE.location}</p>

            <span className={styles.socialLabel}>Follow</span>
            <div className={styles.socials}>
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className={styles.socialLink}
                >
                  <SocialIcon icon={link.icon} />
                </a>
              ))}
            </div>

            <blockquote className={styles.quote}>
              <p className={styles.quoteText}>
                &ldquo;In photography there is a reality so subtle that it
                becomes more real than reality.&rdquo;
              </p>
              <cite className={styles.quoteCite}>— Alfred Stieglitz</cite>
            </blockquote>
          </div>

          {/* Form column */}
          <div>
            {submitted ? (
              <div className={styles.success}>
                <div className={styles.successIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={styles.successIconSvg} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className={styles.successTitle}>Message received</p>
                <p className={styles.successBody}>
                  I&rsquo;ll get back to you within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <Input
                    id="name"
                    name="name"
                    label="Name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                  />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.selectWrap}>
                  <label htmlFor="projectType" className={styles.selectLabel}>
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    {PROJECT_TYPES.map((pt) => (
                      <option key={pt.value} value={pt.value as ProjectType}>
                        {pt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.messageWrap}>
                  <Input
                    id="message"
                    name="message"
                    label="Message"
                    placeholder="Tell me about your project…"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.submitRow}>
                  <Button
                    type="submit"
                    variant="filled"
                    disabled={submitting}
                  >
                    {submitting ? 'Sending…' : 'Send Message'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
