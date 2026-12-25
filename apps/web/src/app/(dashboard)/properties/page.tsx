import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/page-header';
import { DataTable } from '@/components/tables/data-table';
import type { Column, Property } from '@/types';

export const metadata: Metadata = { title: 'Properties' };

const columns: Column<Property>[] = [
  { key: 'name', header: 'Name' },
  { key: 'address', header: 'Address' },
];

export default function PropertiesPage() {
  return (
    <>
      <PageHeader title="Properties" />
      <DataTable columns={columns} rows={[]} emptyMessage="No properties to show." />
    </>
  );
}
