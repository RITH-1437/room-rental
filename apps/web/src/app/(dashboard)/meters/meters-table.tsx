'use client';

import { ResourceTable } from '@/components/tables/resource-table';
import { Badge } from '@/components/ui/badge';
import { formatUnitPrice } from '@/lib/format';
import type { Column, Meter } from '@/types';

const columns: Column<Meter>[] = [
  { key: 'roomNumber', header: 'Room' },
  {
    key: 'type',
    header: 'Type',
    render: (row) => (
      <Badge variant={row.type.toLowerCase() === 'electricity' ? 'warning' : 'accent'}>
        {row.type}
      </Badge>
    ),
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
