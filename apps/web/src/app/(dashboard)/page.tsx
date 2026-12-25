import Link from 'next/link';
import { DashboardSummary } from '@/components/dashboard-summary';
import { PageHeader } from '@/components/layout/page-header';
import { ArrowUpRightIcon } from '@/components/ui/icons';

const spaces = [
  {
    href: '/properties',
    label: 'Properties',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern residential building exterior',
  },
  {
    href: '/rooms',
    label: 'Rooms',
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
    alt: 'Clean modern furnished room',
  },
  {
    href: '/leases',
    label: 'Leases',
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
    alt: 'Bright minimalist living space',
  },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Overview" />

      <DashboardSummary />

      <section aria-label="Spaces" className="mt-7 grid gap-4 sm:grid-cols-3">
        {spaces.map(({ href, label, image, alt }, index) => (
          <Link
            key={href}
            href={href}
            className={`animate-fade-in-up stagger-${index + 2} card-interactive group overflow-hidden rounded-xl border border-neutral-200/85 bg-white shadow-[var(--shadow-subtle)] focus-visible:ring-4 focus-visible:ring-neutral-900/15 focus-visible:outline-none`}
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
              <img
                src={image}
                alt={alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-sm font-medium text-neutral-900">{label}</span>
              <ArrowUpRightIcon className="h-4 w-4 text-neutral-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-900" />
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
