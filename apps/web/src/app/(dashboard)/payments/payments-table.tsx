'use client';

import { ResourceTable } from '@/components/tables/resource-table';
import { Badge } from '@/components/ui/badge';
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
    render: (row) => (
      <Badge variant="neutral">
        {row.method
          .toLowerCase()
          .split('_')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')}
      </Badge>
    ),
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
