interface InputProps {
  id?: string;
  name?: string;
  type?: 'text' | 'password' | 'search' | 'date';
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  autoComplete?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export function Input({
  id,
  name,
  type = 'text',
  value,
  defaultValue,
  placeholder,
  required,
  disabled,
  autoComplete,
  onChange,
  className = '',
}: InputProps): React.ReactNode {
  return (
    <input
      id={id}
      name={name}
      type={type}
      value={value}
      defaultValue={defaultValue}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      autoComplete={autoComplete}
      onChange={onChange}
      className={`block w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100 ${className}`}
    />
  );
}
