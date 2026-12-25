import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/page-header';
import { DataTable } from '@/components/tables/data-table';
import type { Column, Payment } from '@/types';

export const metadata: Metadata = { title: 'Payments' };

const columns: Column<Payment>[] = [
  { key: 'invoiceId', header: 'Invoice' },
  { key: 'amount', header: 'Amount' },
  { key: 'method', header: 'Method' },
  { key: 'paidAt', header: 'Paid at' },
];

export default function PaymentsPage() {
  return (
    <>
      <PageHeader title="Payments" />
      <DataTable columns={columns} rows={[]} emptyMessage="No payments to show." />
    </>
  );
}
