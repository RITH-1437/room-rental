'use client';

import { type ReactNode, type SubmitEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { ErrorMessage } from '@/components/ui/error-message';
import { useApiRequest } from '@/lib/use-api-request';

/** What a table passes to the form that adds or edits its rows. */
export interface ResourceFormProps<T> {
  /** The row to edit, or null to add one. */
  item: T | null;
  onClose: () => void;
  onSaved: () => void;
}

interface Props<T> extends ResourceFormProps<T> {
  /** API path of the list, such as `/rooms`. */
  path: string;
  /** Singular name, such as `room`. */
  noun: string;
  toBody: (form: FormData) => unknown;
  children: ReactNode;
}

export function ResourceForm<T extends { id: number }>({
  item,
  onClose,
  onSaved,
  path,
  noun,
  toBody,
  children,
}: Props<T>) {
  const request = useApiRequest();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = toBody(new FormData(event.currentTarget));
    setError(null);
    setPending(true);
    try {
      await request(item ? `${path}/${item.id}` : path, { method: item ? 'PUT' : 'POST', body });
      onSaved();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not save');
      setPending(false);
    }
  }

  return (
    <Dialog title={`${item ? 'Edit' : 'Add'} ${noun}`} onClose={onClose}>
      <form method="post" onSubmit={handleSubmit}>
        <div className="space-y-4 px-6 py-5">
          {children}
          {error && <ErrorMessage>{error}</ErrorMessage>}
        </div>
        <div className="flex justify-end gap-2.5 border-t border-neutral-200/80 px-6 py-4">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? 'Saving…' : 'Save'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
