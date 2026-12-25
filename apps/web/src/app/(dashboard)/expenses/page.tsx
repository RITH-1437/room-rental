import type { Metadata } from 'next';
import { ExpensesTable } from './expenses-table';

export const metadata: Metadata = { title: 'Expenses' };

export default function ExpensesPage() {
  return <ExpensesTable />;
}
