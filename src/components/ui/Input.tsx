import { cx } from '@/utils';
import styles from './Input.module.css';

interface InputProps {
  className?: string;
  disabled?: boolean;
  error?: string;
  id: string;
  label: string;
  name: string;
  onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  rows?: number;
  type?: React.HTMLInputTypeAttribute;
  value?: string;
}

export const Input = ({
  className,
  disabled = false,
  error,
  id,
  label,
  name,
  onBlur,
  onChange,
  placeholder,
  rows,
  type = 'text',
  value,
}: InputProps): React.JSX.Element => (
  <div className={cx(styles.field, className)}>
    <label htmlFor={id} className={styles.label}>
      {label}
    </label>
    {rows ? (
      <textarea
        id={id}
        name={name}
        rows={rows}
        disabled={disabled}
        placeholder={placeholder}
        value={value}
        onChange={onChange ? (e) => { onChange(e); } : undefined}
        onBlur={onBlur ? (e) => { onBlur(e); } : undefined}
        className={cx(styles.control, styles.textarea, error && styles.error)}
      />
    ) : (
      <input
        id={id}
        name={name}
        type={type}
        disabled={disabled}
        placeholder={placeholder}
        value={value}
        onChange={onChange ? (e) => { onChange(e); } : undefined}
        onBlur={onBlur ? (e) => { onBlur(e); } : undefined}
        className={cx(styles.control, error && styles.error)}
      />
    )}
    {error && <p className={styles.errorMsg}>{error}</p>}
  </div>
);
