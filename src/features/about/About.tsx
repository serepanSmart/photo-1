import { PROFILE } from '@/data';
import { SectionWrapper } from '@/components/ui';
import styles from './About.module.css';

export const About = (): React.JSX.Element => (
  <SectionWrapper id="about" className={styles.section}>
    <div className={styles.inner}>
      <p className={styles.eyebrow}>The Photographer</p>
      <h2 className={styles.heading}>About Me</h2>

      <div className={styles.grid}>
        <div className={styles.portraitCol}>
          <div className={styles.portraitFrame}>
            <img
              src={PROFILE.portrait}
              alt={PROFILE.name}
              className={styles.portraitImg}
              loading="lazy"
            />
          </div>
        </div>

        <div>
          <p className={styles.bioLocation}>{PROFILE.location}</p>
          <h3 className={styles.bioName}>{PROFILE.name}</h3>
          <p className={styles.bioText}>{PROFILE.bio}</p>

          <div className={styles.stats}>
            {PROFILE.stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>

          <span className={styles.signature}>{PROFILE.name}</span>
        </div>
      </div>
    </div>
  </SectionWrapper>
);
