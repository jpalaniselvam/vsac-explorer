import type { ValueSetWithMetadata } from '@cql-labs/vsac-api';
import { Badge } from '@/components/ui/badge';

interface ValueSetMetadataProps {
  valueSet: ValueSetWithMetadata;
}

function MetaRow({ label, value }: { label: string; value: string | undefined }): React.ReactNode {
  if (!value) return null;
  return (
    <div className="grid grid-cols-[140px_1fr] gap-4 py-2.5 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
      <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{label}</dt>
      <dd className="text-sm text-zinc-900 dark:text-zinc-100">{value}</dd>
    </div>
  );
}

export function ValueSetMetadata({ valueSet }: ValueSetMetadataProps): React.ReactNode {
  const statusVariant =
    valueSet.status?.toLowerCase() === 'active'
      ? 'active'
      : valueSet.status?.toLowerCase() === 'inactive'
        ? 'inactive'
        : 'draft';

  return (
    <div className="rounded-lg border border-zinc-200 bg-white dark:bg-zinc-900 dark:border-zinc-800">
      <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-zinc-100 dark:border-zinc-800">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{valueSet.displayName}</h2>
          <p className="mt-0.5 font-mono text-xs text-zinc-500">{valueSet.id}</p>
        </div>
        {valueSet.status && (
          <Badge label={valueSet.status} variant={statusVariant} />
        )}
      </div>
      <dl className="px-6 py-2">
        <MetaRow label="Version" value={valueSet.version} />
        <MetaRow label="Revision Date" value={valueSet.revisionDate} />
        <MetaRow label="Source" value={valueSet.source} />
        <MetaRow label="Purpose" value={valueSet.purpose} />
        <MetaRow label="Type" value={valueSet.type} />
        <MetaRow label="Binding" value={valueSet.binding} />
      </dl>
    </div>
  );
}
