import type { Metadata } from 'next';
import { TenantsTable } from './tenants-table';

export const metadata: Metadata = { title: 'Tenants' };

export default function TenantsPage() {
  return <TenantsTable />;
}
