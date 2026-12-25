'use client';

import { ResourceTable } from '@/components/tables/resource-table';
import { StatusBadge } from '@/components/ui/badge';
import { formatUnitPrice } from '@/lib/format';
import type { Column, Meter } from '@/types';

const columns: Column<Meter>[] = [
  { key: 'roomNumber', header: 'Room' },
  {
    key: 'type',
    header: 'Type',
    render: (row) => <StatusBadge status={row.type} />,
  },
  { key: 'serialNumber', header: 'Serial number' },
  {
    key: 'unitPrice',
    header: 'Unit price',
    render: (row) => formatUnitPrice(row.unitPrice),
  },
];

export function MetersTable() {
  return (
    <ResourceTable title="Meters" path="/meters" columns={columns} emptyMessage="No meters yet" />
  );
}
