'use client';

import { ResourceTable } from '@/components/tables/resource-table';
import { useSessionUser } from '@/lib/use-session-user';
import { type Column, Role, type Tenant } from '@/types';
import { TenantForm } from './tenant-form';

const columns: Column<Tenant>[] = [
  { key: 'fullName', header: 'Name' },
  { key: 'phone', header: 'Phone' },
  { key: 'email', header: 'Email' },
];

export function TenantsTable() {
  const user = useSessionUser();
  const canWrite = user?.role === Role.OWNER || user?.role === Role.MANAGER;

  return (
    <ResourceTable
      title="Tenants"
      path="/tenants"
      columns={columns}
      emptyMessage="No tenants yet"
      form={canWrite ? { noun: 'tenant', Form: TenantForm } : undefined}
    />
  );
}
