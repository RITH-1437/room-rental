'use client';

import { ResourceTable } from '@/components/tables/resource-table';
import type { Column, Property } from '@/types';
import { PropertyForm } from './property-form';

const columns: Column<Property>[] = [
  { key: 'name', header: 'Name' },
  { key: 'address', header: 'Address' },
];

export function PropertiesTable() {
  return (
    <ResourceTable
      title="Properties"
      path="/properties"
      columns={columns}
      emptyMessage="No properties yet"
      form={{ noun: 'property', Form: PropertyForm }}
    />
  );
}
