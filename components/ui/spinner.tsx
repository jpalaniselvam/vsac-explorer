interface SpinnerProps {
  className?: string;
}

export function Spinner({ className = '' }: SpinnerProps): React.ReactNode {
  return (
    <div
      className={`inline-block h-5 w-5 animate-spin rounded-full border-2 border-zinc-300 border-t-blue-600 ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}
