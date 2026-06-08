import { useState } from 'react';

import { GALLERY_FILTERS, GALLERY_ITEMS } from '@/data';
import { SectionWrapper } from '@/components/ui';
import type { GalleryCategory, GalleryItem } from '@/models';
import styles from './Gallery.module.css';

const GalleryCard = ({ item }: { item: GalleryItem }): React.JSX.Element => (
  <div className={styles.card}>
    <img
      src={item.src}
      alt={item.alt}
      loading="lazy"
      className={styles.cardImg}
    />
    <div className={styles.overlay}>
      <p className={styles.overlayTitle}>{item.title}</p>
      <p className={styles.overlayCategory}>{item.category}</p>
    </div>
  </div>
);

export const Gallery = (): React.JSX.Element => {
  const [active, setActive] = useState<GalleryCategory>('all');

  const filtered =
    active === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === active);

  return (
    <SectionWrapper id="gallery" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Selected Work</p>
        <h2 className={styles.heading}>Portfolio</h2>

        <div className={styles.filters}>
          {GALLERY_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => { setActive(filter.id); }}
              className={[
                styles.pill,
                active === filter.id ? styles.pillActive : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className={styles.grid} key={active}>
          {filtered.map((item, i) => (
            <div
              key={item.id}
              className={styles.item}
              style={{ animationDelay: `${i * 55}ms` }}
            >
              <GalleryCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
