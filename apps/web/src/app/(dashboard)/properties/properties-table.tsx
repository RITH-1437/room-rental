'use client';

import { ResourceTable } from '@/components/tables/resource-table';
import { useSessionUser } from '@/lib/use-session-user';
import { type Column, type Property, Role } from '@/types';
import { PropertyForm } from './property-form';

const columns: Column<Property>[] = [
  { key: 'name', header: 'Name' },
  { key: 'address', header: 'Address' },
];

export function PropertiesTable() {
  const user = useSessionUser();
  const canWrite = user?.role === Role.OWNER;

  return (
    <ResourceTable
      title="Properties"
      path="/properties"
      columns={columns}
      emptyMessage="No properties yet"
      form={canWrite ? { noun: 'property', Form: PropertyForm } : undefined}
    />
  );
}
