import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/page-header';
import { DataTable } from '@/components/tables/data-table';
import type { Column, Invoice } from '@/types';

export const metadata: Metadata = { title: 'Invoices' };

const columns: Column<Invoice>[] = [
  { key: 'invoiceNumber', header: 'Invoice' },
  { key: 'dueDate', header: 'Due' },
  { key: 'totalAmount', header: 'Total' },
  { key: 'status', header: 'Status' },
];

export default function InvoicesPage() {
  return (
    <>
      <PageHeader title="Invoices" />
      <DataTable columns={columns} rows={[]} emptyMessage="No invoices to show." />
    </>
  );
}
