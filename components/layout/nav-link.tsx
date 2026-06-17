'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

export function NavLink({ href, children }: NavLinkProps): React.ReactNode {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(href + '/');

  return (
    <Link
      href={href}
      className={`text-sm transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 ${
        isActive
          ? 'text-zinc-900 font-medium dark:text-zinc-100'
          : 'text-zinc-500 dark:text-zinc-400'
      }`}
    >
      {children}
    </Link>
  );
}
