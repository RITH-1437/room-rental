'use client';

import { ResourceTable } from '@/components/tables/resource-table';
import type { Column, Tenant } from '@/types';
import { TenantForm } from './tenant-form';

const columns: Column<Tenant>[] = [
  { key: 'fullName', header: 'Name' },
  { key: 'phone', header: 'Phone' },
  { key: 'email', header: 'Email' },
];

export function TenantsTable() {
  return (
    <ResourceTable
      title="Tenants"
      path="/tenants"
      columns={columns}
      emptyMessage="No tenants yet"
      form={{ noun: 'tenant', Form: TenantForm }}
    />
  );
}
