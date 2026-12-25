import type { Metadata } from 'next';
import { MetersTable } from './meters-table';

export const metadata: Metadata = { title: 'Meters' };

export default function MetersPage() {
  return <MetersTable />;
}
