'use client';

import { ResourceTable } from '@/components/tables/resource-table';
import { StatusBadge } from '@/components/ui/badge';
import { formatMoney } from '@/lib/format';
import { useSessionUser } from '@/lib/use-session-user';
import { type Column, Role, type Room } from '@/types';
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
  const user = useSessionUser();
  const canWrite = user?.role === Role.OWNER || user?.role === Role.MANAGER;

  return (
    <ResourceTable
      title="Rooms"
      path="/rooms"
      columns={columns}
      emptyMessage="No rooms yet"
      form={canWrite ? { noun: 'room', Form: RoomForm } : undefined}
    />
  );
}
