'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { type ComponentType, type SVGProps, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import {
  BrandMarkIcon,
  BuildingIcon,
  CloseIcon,
  CreditCardIcon,
  DoorIcon,
  FileContractIcon,
  GaugeIcon,
  LogInIcon,
  LogOutIcon,
  MenuIcon,
  OverviewIcon,
  ReceiptIcon,
  UsersIcon,
  WalletIcon,
} from '@/components/ui/icons';
import { logout } from '@/lib/auth';
import { useSessionUser } from '@/lib/use-session-user';
import type { NavItem } from '@/types';

interface NavEntry extends NavItem {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const primaryItems: NavEntry[] = [
  { href: '/', label: 'Overview', icon: OverviewIcon },
  { href: '/properties', label: 'Properties', icon: BuildingIcon },
  { href: '/rooms', label: 'Rooms', icon: DoorIcon },
  { href: '/tenants', label: 'Tenants', icon: UsersIcon },
  { href: '/leases', label: 'Leases', icon: FileContractIcon },
];

const billingItems: NavEntry[] = [
  { href: '/meters', label: 'Meters', icon: GaugeIcon },
  { href: '/invoices', label: 'Invoices', icon: ReceiptIcon },
  { href: '/payments', label: 'Payments', icon: CreditCardIcon },
  { href: '/expenses', label: 'Expenses', icon: WalletIcon },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const user = useSessionUser();
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleSignOut() {
    logout();
    setMobileOpen(false);
    router.replace('/login');
  }

  const renderLinks = (entries: NavEntry[]) => (
    <ul className="space-y-0.5">
      {entries.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={() => setMobileOpen(false)}
              aria-current={active ? 'page' : undefined}
              className={`group flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] transition-colors duration-150 ${
                active
                  ? 'bg-neutral-100 font-medium text-neutral-950'
                  : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950'
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 transition-colors duration-150 ${
                  active ? 'text-blue-600' : 'text-neutral-400 group-hover:text-neutral-700'
                }`}
              />
              <span>{label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  const navContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-14 items-center justify-between px-4">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white">
            <BrandMarkIcon className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-neutral-950">Room Rental</span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
          className="rounded-md p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 md:hidden"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      <nav aria-label="Main" className="flex-1 space-y-5 overflow-y-auto px-2.5 py-3">
        {renderLinks(primaryItems)}
        <div className="mx-2 h-px bg-neutral-100" />
        {renderLinks(billingItems)}
      </nav>

      <div className="border-t border-neutral-100 p-2.5">
        {user ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 px-3 pt-1">
              <span
                title={user.email}
                className="min-w-0 truncate text-xs font-medium text-neutral-700"
              >
                {user.email}
              </span>
              <Badge variant="neutral" className="shrink-0 text-[10px] uppercase tracking-wide">
                {user.role.toLowerCase()}
              </Badge>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="group flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] text-neutral-600 transition-colors duration-150 hover:bg-neutral-50 hover:text-neutral-950"
            >
              <LogOutIcon className="h-4 w-4 text-neutral-400 transition-colors group-hover:text-neutral-700" />
              <span>Sign out</span>
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] text-neutral-600 transition-colors duration-150 hover:bg-neutral-50 hover:text-neutral-950"
          >
            <LogInIcon className="h-4 w-4 text-neutral-400 transition-colors group-hover:text-neutral-700" />
            <span>Sign in</span>
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-neutral-200/80 bg-white px-4 md:hidden">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white">
            <BrandMarkIcon className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-neutral-950">Room Rental</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
          aria-expanded={mobileOpen}
          className="rounded-md p-2 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
        >
          <MenuIcon className="h-5 w-5" />
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <button
            type="button"
            aria-label="Close navigation backdrop"
            onClick={() => setMobileOpen(false)}
            className="animate-fade-in fixed inset-0 bg-neutral-950/30"
          />
          <aside className="animate-slide-in-left relative z-50 w-60 max-w-[80vw] border-r border-neutral-200 bg-white">
            {navContent}
          </aside>
        </div>
      )}

      <aside className="hidden shrink-0 border-r border-neutral-200/80 bg-white md:sticky md:top-0 md:flex md:h-screen md:w-56 md:flex-col">
        {navContent}
      </aside>
    </>
  );
}
