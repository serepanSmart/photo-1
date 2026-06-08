import { useIntersectionObserver } from '@/hooks';
import styles from './SectionWrapper.module.css';

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const SectionWrapper = ({
  children,
  className = '',
  id,
}: SectionWrapperProps): React.JSX.Element => {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>({
    threshold: 0.06,
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      id={id}
      className={[
        styles.section,
        isVisible ? styles.visible : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </section>
  );
};
