import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/page-header';
import { DataTable } from '@/components/tables/data-table';
import type { Column, Tenant } from '@/types';

export const metadata: Metadata = { title: 'Tenants' };

const columns: Column<Tenant>[] = [
  { key: 'fullName', header: 'Name' },
  { key: 'phone', header: 'Phone' },
  { key: 'email', header: 'Email' },
];

export default function TenantsPage() {
  return (
    <>
      <PageHeader title="Tenants" />
      <DataTable columns={columns} rows={[]} emptyMessage="No tenants to show." />
    </>
  );
}
