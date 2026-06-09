import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { NAV_LINKS, PROFILE } from '@/data';
import { useScrollSpy } from '@/hooks';
import type { NavLink } from '@/models';
import { ThemeToggle } from '@/components/ui';
import { cx, getInitials, scrollToSection } from '@/utils';
import styles from './Header.module.css';

const initials = getInitials(PROFILE.name);
const sectionIds = NAV_LINKS.filter((l) => !l.href).map((l) => l.id);

export const Header = (): React.JSX.Element => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const activeId = useScrollSpy({ ids: sectionIds });

  useEffect(() => {
    const onScroll = (): void => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ): void => {
    if (isHome) {
      e.preventDefault();
      scrollToSection(id);
    }
    setIsMobileOpen(false);
  };

  const toggleMobile = (): void => setIsMobileOpen((p) => !p);

  const renderLink = (link: NavLink, className: string): React.JSX.Element => {
    if (link.href) {
      return (
        <Link
          to={link.href}
          onClick={() => setIsMobileOpen(false)}
          className={cx(className, pathname === link.href && styles.active)}
        >
          {link.label}
        </Link>
      );
    }
    return (
      <a
        href={isHome ? `#${link.id}` : `/#${link.id}`}
        onClick={(e) => {
          handleSectionClick(e, link.id);
        }}
        className={cx(
          className,
          isHome && activeId === link.id && styles.active
        )}
      >
        {link.label}
      </a>
    );
  };

  return (
    <header className={cx(styles.header, isScrolled && styles.scrolled)}>
      <nav className={styles.nav}>
        {isHome ? (
          <a
            href="#hero"
            onClick={(e) => {
              handleSectionClick(e, 'hero');
            }}
            className={styles.logo}
            aria-label="Home"
          >
            {initials}
          </a>
        ) : (
          <Link to="/" className={styles.logo} aria-label="Home">
            {initials}
          </Link>
        )}

        <ul className={styles.navList}>
          {NAV_LINKS.map((link) => (
            <li key={link.id}>{renderLink(link, styles.navLink)}</li>
          ))}
        </ul>

        <div className={styles.actions}>
          <ThemeToggle />
          <button
            type="button"
            onClick={toggleMobile}
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
            className={cx(styles.hamburger, isMobileOpen && styles.open)}
          >
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
          </button>
        </div>
      </nav>

      <div className={cx(styles.mobileMenu, isMobileOpen && styles.open)}>
        <ul className={styles.mobileList}>
          {NAV_LINKS.map((link) => (
            <li key={link.id}>{renderLink(link, styles.mobileLink)}</li>
          ))}
        </ul>
      </div>
    </header>
  );
};
