'use client';

import { TextField } from '@/components/forms/fields';
import { ResourceForm, type ResourceFormProps } from '@/components/forms/resource-form';
import type { Property, PropertyInput } from '@/types';

function toBody(form: FormData): PropertyInput {
  return { name: String(form.get('name')), address: String(form.get('address')) };
}

export function PropertyForm(props: ResourceFormProps<Property>) {
  const { item } = props;
  return (
    <ResourceForm {...props} path="/properties" noun="property" toBody={toBody}>
      <TextField label="Name" name="name" defaultValue={item?.name} maxLength={150} required />
      <TextField
        label="Address"
        name="address"
        defaultValue={item?.address}
        maxLength={500}
        required
      />
    </ResourceForm>
  );
}
