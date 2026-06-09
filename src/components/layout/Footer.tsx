import { NAV_LINKS, PROFILE, SOCIAL_LINKS } from '@/data';
import { SocialIcon } from '@/components/ui';
import { getInitials, scrollToSection } from '@/utils';
import styles from './Footer.module.css';

const monogram = getInitials(PROFILE.name);

export const Footer = (): React.JSX.Element => {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ): void => {
    e.preventDefault();
    scrollToSection(id);
  };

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
              <SocialIcon icon={link.icon} className={styles.socialIcon} />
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
