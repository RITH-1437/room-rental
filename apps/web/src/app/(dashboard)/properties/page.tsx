import type { Metadata } from 'next';
import { PropertiesTable } from './properties-table';

export const metadata: Metadata = { title: 'Properties' };

export default function PropertiesPage() {
  return <PropertiesTable />;
}
