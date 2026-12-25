'use client';

import { ResourceTable } from '@/components/tables/resource-table';
import { StatusBadge } from '@/components/ui/badge';
import { formatDateTime, formatMoney } from '@/lib/format';
import type { Column, Payment } from '@/types';

const columns: Column<Payment>[] = [
  { key: 'invoiceNumber', header: 'Invoice' },
  {
    key: 'amount',
    header: 'Amount',
    render: (row) => formatMoney(row.amount),
  },
  {
    key: 'method',
    header: 'Method',
    render: (row) => <StatusBadge status={row.method} dot={false} />,
  },
  {
    key: 'paidAt',
    header: 'Paid at',
    render: (row) => formatDateTime(row.paidAt),
  },
];

export function PaymentsTable() {
  return (
    <ResourceTable
      title="Payments"
      path="/payments"
      columns={columns}
      emptyMessage="No payments yet"
    />
  );
}
