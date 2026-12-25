'use client';

import { ResourceTable } from '@/components/tables/resource-table';
import { StatusBadge } from '@/components/ui/badge';
import { formatDate } from '@/lib/format';
import type { Column, Lease } from '@/types';

const columns: Column<Lease>[] = [
  { key: 'roomNumber', header: 'Room' },
  { key: 'tenantName', header: 'Tenant' },
  {
    key: 'startDate',
    header: 'Start',
    render: (row) => formatDate(row.startDate),
  },
  {
    key: 'endDate',
    header: 'End',
    render: (row) => (row.endDate ? formatDate(row.endDate) : '–'),
  },
  {
    key: 'status',
    header: 'Status',
    render: (row) => <StatusBadge status={row.status} />,
  },
];

export function LeasesTable() {
  return (
    <ResourceTable title="Leases" path="/leases" columns={columns} emptyMessage="No leases yet" />
  );
}
