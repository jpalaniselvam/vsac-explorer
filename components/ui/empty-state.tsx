interface EmptyStateProps {
  message: string;
  description?: string;
  className?: string;
}

export function EmptyState({ message, description, className = '' }: EmptyStateProps): React.ReactNode {
  return (
    <div className={`flex flex-col items-center justify-center py-12 text-center ${className}`}>
      <p className="text-sm font-medium text-zinc-700">{message}</p>
      {description && <p className="mt-1 text-sm text-zinc-500">{description}</p>}
    </div>
  );
}
