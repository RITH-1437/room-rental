'use client';

import { ResourceTable } from '@/components/tables/resource-table';
import { StatusBadge } from '@/components/ui/badge';
import { formatMoney } from '@/lib/format';
import type { Column, Room } from '@/types';
import { RoomForm } from './room-form';

const columns: Column<Room>[] = [
  { key: 'propertyName', header: 'Property' },
  { key: 'roomNumber', header: 'Room' },
  {
    key: 'monthlyRent',
    header: 'Monthly rent',
    render: (row) => formatMoney(row.monthlyRent),
  },
  {
    key: 'status',
    header: 'Status',
    render: (row) => <StatusBadge status={row.status} />,
  },
];

export function RoomsTable() {
  return (
    <ResourceTable
      title="Rooms"
      path="/rooms"
      columns={columns}
      emptyMessage="No rooms yet"
      form={{ noun: 'room', Form: RoomForm }}
    />
  );
}
