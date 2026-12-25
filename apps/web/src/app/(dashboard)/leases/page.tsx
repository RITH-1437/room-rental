import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/page-header';
import { DataTable } from '@/components/tables/data-table';
import type { Column, Lease } from '@/types';

export const metadata: Metadata = { title: 'Leases' };

const columns: Column<Lease>[] = [
  { key: 'roomId', header: 'Room' },
  { key: 'tenantId', header: 'Tenant' },
  { key: 'startDate', header: 'Start' },
  { key: 'endDate', header: 'End' },
  { key: 'status', header: 'Status' },
];

export default function LeasesPage() {
  return (
    <>
      <PageHeader title="Leases" />
      <DataTable columns={columns} rows={[]} emptyMessage="No leases to show." />
    </>
  );
}
