import type { Metadata } from 'next';
import { InvoicesTable } from './invoices-table';

export const metadata: Metadata = { title: 'Invoices' };

export default function InvoicesPage() {
  return <InvoicesTable />;
}
