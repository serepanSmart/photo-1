import { Link } from 'react-router-dom';

import { PRICING_TIERS } from '@/data';
import { SectionWrapper } from '@/components/ui';
import type { PricingTier } from '@/models';
import { cx } from '@/utils';
import styles from './Pricing.module.css';

const CheckIcon = (): React.JSX.Element => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={styles.checkIcon}
    aria-hidden="true"
  >
    <path d="M4 10l4 4 8-8" />
  </svg>
);

const PricingCard = ({ tier }: { tier: PricingTier }): React.JSX.Element => (
  <div className={cx(styles.card, tier.featured && styles.cardFeatured)}>
    {tier.featured && <span className={styles.badge}>Most Popular</span>}

    <div className={styles.cardHeader}>
      <p className={styles.tierName}>{tier.name}</p>
      <div className={styles.priceRow}>
        <span className={styles.price}>{tier.price}</span>
        {tier.priceNote && (
          <span className={styles.priceNote}>{tier.priceNote}</span>
        )}
      </div>
      <p className={styles.description}>{tier.description}</p>
    </div>

    <ul className={styles.features}>
      {tier.features.map((feature) => (
        <li key={feature} className={styles.feature}>
          <CheckIcon />
          {feature}
        </li>
      ))}
    </ul>

    <Link
      to="/#contact"
      className={cx(styles.cta, tier.featured && styles.ctaFeatured)}
    >
      {tier.cta}
    </Link>
  </div>
);

export const Pricing = (): React.JSX.Element => (
  <SectionWrapper id="pricing" className={styles.section}>
    <div className={styles.inner}>
      <p className={styles.eyebrow}>Investment</p>
      <h1 className={styles.heading}>Pricing</h1>
      <p className={styles.subheading}>
        Every project is unique. These packages are starting points — I&rsquo;m
        always happy to create something tailored to your vision.
      </p>

      <div className={styles.grid}>
        {PRICING_TIERS.map((tier) => (
          <PricingCard key={tier.id} tier={tier} />
        ))}
      </div>

      <p className={styles.note}>
        All prices are in EUR and exclude travel outside the Barcelona
        metropolitan area. A 30% deposit secures your date.
      </p>
    </div>
  </SectionWrapper>
);
