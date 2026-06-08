import { useEffect, useState } from 'react';

import { NAV_LINKS, PROFILE } from '@/data';
import { useScrollSpy } from '@/hooks';
import { ThemeToggle } from '@/components/ui';
import styles from './Header.module.css';

const initials = PROFILE.name
  .split(' ')
  .map((n) => n[0])
  .join('');

const sectionIds = NAV_LINKS.map((l) => l.id);

export const Header = (): React.JSX.Element => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const activeId = useScrollSpy({ ids: sectionIds });

  useEffect(() => {
    const onScroll = (): void => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ): void => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileOpen(false);
  };

  const toggleMobile = (): void => setIsMobileOpen((p) => !p);

  return (
    <header
      className={[
        styles.header,
        isScrolled ? styles.scrolled : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <nav className={styles.nav}>
        <a
          href="#hero"
          onClick={(e) => { handleNavClick(e, 'hero'); }}
          className={styles.logo}
          aria-label="Home"
        >
          {initials}
        </a>

        <ul className={styles.navList}>
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => { handleNavClick(e, link.id); }}
                className={[
                  styles.navLink,
                  activeId === link.id ? styles.active : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <ThemeToggle />
          <button
            type="button"
            onClick={toggleMobile}
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
            className={[
              styles.hamburger,
              isMobileOpen ? styles.open : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
          </button>
        </div>
      </nav>

      <div
        className={[
          styles.mobileMenu,
          isMobileOpen ? styles.open : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <ul className={styles.mobileList}>
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => { handleNavClick(e, link.id); }}
                className={[
                  styles.mobileLink,
                  activeId === link.id ? styles.active : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};
