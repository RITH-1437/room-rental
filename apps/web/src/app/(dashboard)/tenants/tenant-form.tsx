'use client';

import { TextField } from '@/components/forms/fields';
import { ResourceForm, type ResourceFormProps } from '@/components/forms/resource-form';
import type { Tenant, TenantInput } from '@/types';

// The API stores blank optional fields as null.
function toBody(form: FormData): TenantInput {
  return {
    fullName: String(form.get('fullName')),
    phone: String(form.get('phone')),
    email: String(form.get('email')),
    idNumber: String(form.get('idNumber')),
  };
}

export function TenantForm(props: ResourceFormProps<Tenant>) {
  const { item } = props;
  return (
    <ResourceForm {...props} path="/tenants" noun="tenant" toBody={toBody}>
      <TextField
        label="Full name"
        name="fullName"
        defaultValue={item?.fullName}
        maxLength={150}
        required
      />
      <TextField
        label="Phone"
        name="phone"
        type="tel"
        defaultValue={item?.phone}
        maxLength={30}
        required
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        defaultValue={item?.email ?? ''}
        maxLength={255}
      />
      <TextField
        label="ID number"
        name="idNumber"
        defaultValue={item?.idNumber ?? ''}
        maxLength={50}
      />
    </ResourceForm>
  );
}
