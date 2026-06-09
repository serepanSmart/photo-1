import { useState } from 'react';

import { PROFILE, PROJECT_TYPES, SOCIAL_LINKS } from '@/data';
import { contactService } from '@/services';
import { Button, Input, SectionWrapper, SocialIcon } from '@/components/ui';
import type { ContactFormData } from '@/models';
import styles from './Contact.module.css';

const EMPTY_FORM: ContactFormData = {
  email: '',
  message: '',
  name: '',
  projectType: 'portrait',
};

export const Contact = (): React.JSX.Element => {
  const [form, setForm] = useState<ContactFormData>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ): void => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setSubmitting(true);
    void (async (): Promise<void> => {
      try {
        await contactService.submit(form);
        setSubmitted(true);
        setForm(EMPTY_FORM);
      } finally {
        setSubmitting(false);
      }
    })();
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
                  <SocialIcon icon={link.icon} className={styles.socialIcon} />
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
                      <option key={pt.value} value={pt.value}>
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
