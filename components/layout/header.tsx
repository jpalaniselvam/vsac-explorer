import Link from 'next/link';
import { NavLink } from '@/components/layout/nav-link';

interface HeaderProps {
  hasApiKey: boolean;
}

export function Header({ hasApiKey }: HeaderProps): React.ReactNode {
  return (
    <header className="border-b border-zinc-200 bg-white dark:bg-zinc-950 dark:border-zinc-800">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:text-zinc-700"
        >
          <span className="text-blue-700 font-bold">VSAC</span>
          <span>Explorer</span>
        </Link>

        <nav className="flex items-center gap-6">
          <NavLink href="/search">Search</NavLink>
          <NavLink href="/programs">Browse</NavLink>
          <NavLink href="/tags">Tag Search</NavLink>
          <NavLink href="/settings">
            <span className="flex items-center gap-1.5">
              {hasApiKey ? (
                <span className="h-2 w-2 rounded-full bg-green-500" aria-label="Connected" />
              ) : (
                <span className="h-2 w-2 rounded-full bg-zinc-400" aria-label="Not configured" />
              )}
              API Key
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
