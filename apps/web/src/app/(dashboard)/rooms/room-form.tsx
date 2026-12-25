'use client';

import { SelectField, TextField } from '@/components/forms/fields';
import { ResourceForm, type ResourceFormProps } from '@/components/forms/resource-form';
import { Dialog } from '@/components/ui/dialog';
import { ErrorMessage } from '@/components/ui/error-message';
import { useApiQuery } from '@/lib/use-api-query';
import { type Paginated, type Property, type Room, type RoomInput, RoomStatus } from '@/types';

const statuses = [
  { value: RoomStatus.AVAILABLE, label: 'Available' },
  { value: RoomStatus.OCCUPIED, label: 'Occupied' },
  { value: RoomStatus.MAINTENANCE, label: 'Maintenance' },
];

function toBody(form: FormData): RoomInput {
  return {
    propertyId: Number(form.get('propertyId')),
    roomNumber: String(form.get('roomNumber')),
    monthlyRent: String(form.get('monthlyRent')),
    status: form.get('status') as RoomStatus,
  };
}

export function RoomForm(props: ResourceFormProps<Room>) {
  const { item, onClose } = props;
  // 100 is the API's largest page.
  const { data, error } = useApiQuery<Paginated<Property>>('/properties?pageSize=100');

  // Wait for the properties, so the room's own one is there to be selected.
  if (!data || data.total === 0) {
    return (
      <Dialog title={item ? 'Edit room' : 'Add room'} onClose={onClose}>
        <div className="px-6 py-5 text-sm text-neutral-600">
          {error ? (
            <ErrorMessage>Could not load properties: {error}</ErrorMessage>
          ) : data ? (
            'Add a property first. Every room belongs to one.'
          ) : (
            'Loading…'
          )}
        </div>
      </Dialog>
    );
  }

  const properties: Pick<Property, 'id' | 'name'>[] = [...data.items];
  if (item && !properties.some(({ id }) => id === item.propertyId)) {
    properties.push({ id: item.propertyId, name: item.propertyName });
  }

  return (
    <ResourceForm {...props} path="/rooms" noun="room" toBody={toBody}>
      <SelectField
        label="Property"
        name="propertyId"
        defaultValue={item?.propertyId ?? (properties.length === 1 ? properties[0]?.id : '')}
        required
      >
        <option value="" disabled>
          Choose a property
        </option>
        {properties.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </SelectField>
      <TextField
        label="Room number"
        name="roomNumber"
        defaultValue={item?.roomNumber}
        maxLength={30}
        required
      />
      <TextField
        label="Monthly rent (USD)"
        name="monthlyRent"
        type="number"
        min="0"
        max="9999999999.99"
        step="0.01"
        defaultValue={item?.monthlyRent}
        required
      />
      <SelectField label="Status" name="status" defaultValue={item?.status}>
        {statuses.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </SelectField>
    </ResourceForm>
  );
}
