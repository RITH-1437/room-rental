'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { NavItem } from '@/types';

const items: NavItem[] = [
  { href: '/', label: 'Overview' },
  { href: '/properties', label: 'Properties' },
  { href: '/rooms', label: 'Rooms' },
  { href: '/tenants', label: 'Tenants' },
  { href: '/leases', label: 'Leases' },
  { href: '/meters', label: 'Meters' },
  { href: '/invoices', label: 'Invoices' },
  { href: '/payments', label: 'Payments' },
  { href: '/expenses', label: 'Expenses' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="border-b border-slate-200 bg-white p-4 md:w-56 md:border-r md:border-b-0">
      <p className="mb-4 px-3 font-semibold">Room Rental</p>
      <nav aria-label="Main" className="flex gap-1 overflow-x-auto md:flex-col">
        {items.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`rounded-md px-3 py-2 text-sm ${
                active ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
