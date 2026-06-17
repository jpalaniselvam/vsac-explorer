import Link from 'next/link';

interface SearchPaginationProps {
  query: string;
  page: number;
  totalPages: number;
}

function pageHref(query: string, page: number): string {
  return `/search?q=${encodeURIComponent(query)}&page=${page}`;
}

export function SearchPagination({ query, page, totalPages }: SearchPaginationProps): React.ReactNode {
  if (totalPages <= 1) return null;

  const half = 2;
  const start = Math.max(1, Math.min(page - half, totalPages - half * 2));
  const end = Math.min(totalPages, start + half * 2);
  const pageNumbers = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  const linkBase = 'inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm transition-colors';
  const activeStyle = 'bg-blue-700 text-white font-medium';
  const inactiveStyle = 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800';
  const disabledStyle = 'text-zinc-300 dark:text-zinc-600 pointer-events-none';

  return (
    <nav aria-label="Search results pagination" className="flex items-center justify-center gap-1 pt-4">
      {page > 1 ? (
        <Link href={pageHref(query, page - 1)} className={`${linkBase} ${inactiveStyle}`}>
          ← Prev
        </Link>
      ) : (
        <span className={`${linkBase} ${disabledStyle}`}>← Prev</span>
      )}

      {pageNumbers.map((n) => (
        <Link
          key={n}
          href={pageHref(query, n)}
          className={`${linkBase} ${n === page ? activeStyle : inactiveStyle}`}
          aria-current={n === page ? 'page' : undefined}
        >
          {n}
        </Link>
      ))}

      {page < totalPages ? (
        <Link href={pageHref(query, page + 1)} className={`${linkBase} ${inactiveStyle}`}>
          Next →
        </Link>
      ) : (
        <span className={`${linkBase} ${disabledStyle}`}>Next →</span>
      )}
    </nav>
  );
}
