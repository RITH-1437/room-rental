'use client';

import type { ComponentType, SVGProps } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ErrorMessage } from '@/components/ui/error-message';
import {
  AlertCircleIcon,
  DoorIcon,
  FileContractIcon,
  KeyIcon,
  RefreshIcon,
  TrendingDownIcon,
  TrendingUpIcon,
} from '@/components/ui/icons';
import { formatMoney } from '@/lib/format';
import { useApiQuery } from '@/lib/use-api-query';
import type { DashboardSummary as Summary } from '@/types';

interface KpiItem {
  label: string;
  value: (summary: Summary) => string | number;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  dotColor?: string;
  stagger: string;
}

const kpis: KpiItem[] = [
  {
    label: 'Total rooms',
    value: (summary) => summary.totalRooms,
    icon: DoorIcon,
    stagger: 'stagger-1',
  },
  {
    label: 'Occupied rooms',
    value: (summary) => summary.occupiedRooms,
    icon: KeyIcon,
    dotColor: 'bg-blue-600',
    stagger: 'stagger-2',
  },
  {
    label: 'Active leases',
    value: (summary) => summary.activeLeases,
    icon: FileContractIcon,
    stagger: 'stagger-3',
  },
  {
    label: 'Outstanding',
    value: (summary) => formatMoney(summary.outstandingAmount),
    icon: AlertCircleIcon,
    dotColor: 'bg-amber-500',
    stagger: 'stagger-4',
  },
  {
    label: 'Collected this month',
    value: (summary) => formatMoney(summary.collectedThisMonth),
    icon: TrendingUpIcon,
    dotColor: 'bg-emerald-600',
    stagger: 'stagger-5',
  },
  {
    label: 'Expenses this month',
    value: (summary) => formatMoney(summary.expensesThisMonth),
    icon: TrendingDownIcon,
    dotColor: 'bg-red-600',
    stagger: 'stagger-6',
  },
];

export function DashboardSummary() {
  const { data, error, reload } = useApiQuery<Summary>('/reports/dashboard');

  if (error) {
    return (
      <div className="space-y-3">
        <ErrorMessage>Could not load data: {error}</ErrorMessage>
        <Button variant="secondary" size="sm" onClick={reload}>
          <RefreshIcon className="h-3.5 w-3.5" />
          Retry
        </Button>
      </div>
    );
  }

  return (
    <dl className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {kpis.map(({ label, value, icon: Icon, dotColor, stagger }) => (
        <Card key={label} interactive className={`animate-fade-in-up ${stagger} p-5`}>
          <div className="flex items-center justify-between">
            <dt className="flex items-center gap-2 text-xs font-medium text-neutral-500">
              {dotColor && <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />}
              {label}
            </dt>
            <Icon className="h-4 w-4 text-neutral-400" />
          </div>
          <dd className="tabular-nums mt-3 text-2xl font-semibold tracking-tight text-neutral-950">
            {data ? value(data) : '–'}
          </dd>
        </Card>
      ))}
    </dl>
  );
}
