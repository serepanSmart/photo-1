import { cx } from '@/utils';
import styles from './Button.module.css';

interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'reset' | 'submit';
  variant?: 'filled' | 'ghost' | 'outline';
}

export const Button = ({
  children,
  className,
  disabled = false,
  onClick,
  type = 'button',
  variant = 'filled',
}: ButtonProps): React.JSX.Element => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    aria-disabled={disabled}
    className={cx(styles.btn, styles[variant], className)}
  >
    {children}
  </button>
);
