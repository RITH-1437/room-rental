'use client';

import { ResourceTable } from '@/components/tables/resource-table';
import { StatusBadge } from '@/components/ui/badge';
import { formatDate, formatMoney } from '@/lib/format';
import type { Column, Invoice } from '@/types';

const columns: Column<Invoice>[] = [
  { key: 'invoiceNumber', header: 'Invoice' },
  {
    key: 'dueDate',
    header: 'Due',
    render: (row) => formatDate(row.dueDate),
  },
  {
    key: 'totalAmount',
    header: 'Total',
    render: (row) => formatMoney(row.totalAmount),
  },
  {
    key: 'status',
    header: 'Status',
    render: (row) => <StatusBadge status={row.status} />,
  },
];

export function InvoicesTable() {
  return (
    <ResourceTable
      title="Invoices"
      path="/invoices"
      columns={columns}
      emptyMessage="No invoices yet"
    />
  );
}
