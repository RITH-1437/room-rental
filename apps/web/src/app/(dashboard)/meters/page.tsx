import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/page-header';
import { DataTable } from '@/components/tables/data-table';
import type { Column, Meter } from '@/types';

export const metadata: Metadata = { title: 'Meters' };

const columns: Column<Meter>[] = [
  { key: 'roomId', header: 'Room' },
  { key: 'type', header: 'Type' },
  { key: 'serialNumber', header: 'Serial number' },
  { key: 'unitPrice', header: 'Unit price' },
];

export default function MetersPage() {
  return (
    <>
      <PageHeader title="Meters" />
      <DataTable columns={columns} rows={[]} emptyMessage="No meters to show." />
    </>
  );
}
