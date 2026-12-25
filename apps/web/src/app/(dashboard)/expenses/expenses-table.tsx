'use client';

import { ResourceTable } from '@/components/tables/resource-table';
import { Badge } from '@/components/ui/badge';
import { formatDate, formatMoney } from '@/lib/format';
import type { Column, Expense } from '@/types';

const columns: Column<Expense>[] = [
  {
    key: 'expenseDate',
    header: 'Date',
    render: (row) => formatDate(row.expenseDate),
  },
  {
    key: 'category',
    header: 'Category',
    render: (row) => <Badge variant="neutral">{row.category}</Badge>,
  },
  { key: 'description', header: 'Description' },
  {
    key: 'amount',
    header: 'Amount',
    render: (row) => formatMoney(row.amount),
  },
];

export function ExpensesTable() {
  return (
    <ResourceTable
      title="Expenses"
      path="/expenses"
      columns={columns}
      emptyMessage="No expenses yet"
    />
  );
}
