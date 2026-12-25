import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/page-header';
import { DataTable } from '@/components/tables/data-table';
import type { Column, Room } from '@/types';

export const metadata: Metadata = { title: 'Rooms' };

const columns: Column<Room>[] = [
  { key: 'roomNumber', header: 'Room' },
  { key: 'monthlyRent', header: 'Monthly rent' },
  { key: 'status', header: 'Status' },
];

export default function RoomsPage() {
  return (
    <>
      <PageHeader title="Rooms" />
      <DataTable columns={columns} rows={[]} emptyMessage="No rooms to show." />
    </>
  );
}
