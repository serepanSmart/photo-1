import { NAV_LINKS, PROFILE, SOCIAL_LINKS } from '@/data';
import styles from './Footer.module.css';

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

export const Footer = (): React.JSX.Element => {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ): void => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const monogram = PROFILE.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.monogram}>{monogram}</span>

        <ul className={styles.navList}>
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => { handleNavClick(e, link.id); }}
                className={styles.navLink}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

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
      </div>

      <p className={styles.copyright}>
        © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
      </p>
    </footer>
  );
};
