import { PROFILE } from '@/data';
import { Button } from '@/components/ui';
import { scrollToSection } from '@/utils';
import styles from './Hero.module.css';

const NAME_ANIMATION_BASE = 0.3;
const NAME_ANIMATION_STEP = 0.04;

export const Hero = (): React.JSX.Element => (
  <section id="hero" className={styles.hero}>
    <div className={styles.bg}>
      <img
        src="https://picsum.photos/seed/hero-bg/1920/1080"
        alt=""
        className={styles.bgImage}
        aria-hidden="true"
      />
      <div className={styles.bgOverlay} />
    </div>

    <div className={styles.content}>
      <p className={styles.eyebrow}>{PROFILE.location} — Photography</p>

      <h1 className={styles.name}>
        {PROFILE.name.split(' ').map((word, wi) => (
          <span key={wi} className={styles.nameWord}>
            {word.split('').map((char, ci) => (
              <span
                key={ci}
                className={styles.nameLetter}
                style={{
                  animationDelay: `${NAME_ANIMATION_BASE + (wi * word.length + ci) * NAME_ANIMATION_STEP}s`,
                }}
              >
                {char}
              </span>
            ))}
          </span>
        ))}
      </h1>

      <div className={styles.divider}>
        <span className={styles.dividerLine} />
        <span className={styles.dividerText}>et lux</span>
        <span className={styles.dividerLine} />
      </div>

      <p className={styles.tagline}>{PROFILE.tagline}</p>

      <div className={styles.ctas}>
        <Button onClick={() => { scrollToSection('gallery'); }} variant="filled">
          View Portfolio
        </Button>
        <Button onClick={() => { scrollToSection('contact'); }} variant="outline">
          Get in Touch
        </Button>
      </div>
    </div>

    <button
      type="button"
      onClick={() => { scrollToSection('about'); }}
      className={styles.scroll}
      aria-label="Scroll to about section"
    >
      <span className={styles.scrollLabel} aria-hidden="true">Scroll</span>
      <span className={styles.scrollLine} aria-hidden="true" />
      <span className={styles.scrollChevrons} aria-hidden="true">
        <svg viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={styles.scrollChevronIcon}>
          <path d="M2 2l8 8 8-8" />
        </svg>
        <svg viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={styles.scrollChevronIcon}>
          <path d="M2 2l8 8 8-8" />
        </svg>
      </span>
    </button>
  </section>
);
