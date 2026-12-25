import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/page-header';
import { DataTable } from '@/components/tables/data-table';
import type { Column, Expense } from '@/types';

export const metadata: Metadata = { title: 'Expenses' };

const columns: Column<Expense>[] = [
  { key: 'expenseDate', header: 'Date' },
  { key: 'category', header: 'Category' },
  { key: 'description', header: 'Description' },
  { key: 'amount', header: 'Amount' },
];

export default function ExpensesPage() {
  return (
    <>
      <PageHeader title="Expenses" />
      <DataTable columns={columns} rows={[]} emptyMessage="No expenses to show." />
    </>
  );
}
