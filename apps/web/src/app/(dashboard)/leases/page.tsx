import type { Metadata } from 'next';
import { LeasesTable } from './leases-table';

export const metadata: Metadata = { title: 'Leases' };

export default function LeasesPage() {
  return <LeasesTable />;
}
