import styles from './Input.module.css';

interface InputProps {
  className?: string;
  disabled?: boolean;
  error?: string;
  id: string;
  label: string;
  name: string;
  onBlur?: (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  placeholder?: string;
  rows?: number;
  type?: string;
  value?: string;
}

export const Input = ({
  className = '',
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
  <div className={[styles.field, className].filter(Boolean).join(' ')}>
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
        onChange={
          onChange as React.ChangeEventHandler<HTMLTextAreaElement> | undefined
        }
        onBlur={
          onBlur as React.FocusEventHandler<HTMLTextAreaElement> | undefined
        }
        className={[styles.control, styles.textarea, error ? styles.error : ''].join(' ')}
      />
    ) : (
      <input
        id={id}
        name={name}
        type={type}
        disabled={disabled}
        placeholder={placeholder}
        value={value}
        onChange={
          onChange as React.ChangeEventHandler<HTMLInputElement> | undefined
        }
        onBlur={
          onBlur as React.FocusEventHandler<HTMLInputElement> | undefined
        }
        className={[styles.control, error ? styles.error : ''].join(' ')}
      />
    )}
    {error && <p className={styles.errorMsg}>{error}</p>}
  </div>
);
