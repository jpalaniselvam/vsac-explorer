interface BadgeProps {
  label: string;
  variant: 'active' | 'inactive' | 'draft';
  className?: string;
}

const variantStyles: Record<BadgeProps['variant'], string> = {
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-zinc-100 text-zinc-600',
  draft: 'bg-amber-100 text-amber-800',
};

export function Badge({ label, variant, className = '' }: BadgeProps): React.ReactNode {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${variantStyles[variant]} ${className}`}
    >
      {label}
    </span>
  );
}
