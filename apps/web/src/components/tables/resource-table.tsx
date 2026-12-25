'use client';

import { type ComponentType, useState } from 'react';
import type { ResourceFormProps } from '@/components/forms/resource-form';
import { PageHeader } from '@/components/layout/page-header';
import { DataTable } from '@/components/tables/data-table';
import { Button } from '@/components/ui/button';
import { ErrorMessage } from '@/components/ui/error-message';
import { useApiQuery } from '@/lib/use-api-query';
import type { Column, Paginated } from '@/types';

const PAGE_SIZE = 20;

interface ResourceTableProps<T extends { id: number }> {
  title: string;
  /** API path of a paginated list, such as `/rooms`. */
  path: string;
  columns: Column<T>[];
  emptyMessage: string;
  /** Adds and edits rows. Leave it out for a read-only table. */
  form?: { noun: string; Form: ComponentType<ResourceFormProps<T>> };
}

export function ResourceTable<T extends { id: number }>({
  title,
  path,
  columns,
  emptyMessage,
  form,
}: ResourceTableProps<T>) {
  const [page, setPage] = useState(1);
  // The row being edited, null while adding one, undefined while the form is closed.
  const [editing, setEditing] = useState<T | null | undefined>(undefined);
  const { data, error, reload } = useApiQuery<Paginated<T>>(
    `${path}?page=${page}&pageSize=${PAGE_SIZE}`,
  );

  const pageCount = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : page;

  return (
    <>
      <PageHeader
        title={title}
        actions={
          form && (
            <Button size="sm" onClick={() => setEditing(null)}>
              Add {form.noun}
            </Button>
          )
        }
      />
      {error ? (
        <ErrorMessage>Could not load data: {error}</ErrorMessage>
      ) : (
        <DataTable<T>
          columns={columns}
          rows={data?.items ?? []}
          emptyMessage={data ? emptyMessage : 'Loading…'}
          rowAction={
            form &&
            ((row) => (
              <Button variant="ghost" size="sm" onClick={() => setEditing(row)}>
                Edit
              </Button>
            ))
          }
        />
      )}
      {!error && (page > 1 || pageCount > 1) && (
        <nav
          aria-label="Pages"
          className="mt-4 flex items-center justify-end gap-3 text-xs text-neutral-500"
        >
          <Button
            variant="secondary"
            size="sm"
            disabled={!data || page <= 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>
          <span>{data ? `Page ${page} of ${pageCount}` : `Page ${page}`}</span>
          <Button
            variant="secondary"
            size="sm"
            disabled={!data || page >= pageCount}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </nav>
      )}
      {form && editing !== undefined && (
        <form.Form
          item={editing}
          onClose={() => setEditing(undefined)}
          onSaved={() => {
            setEditing(undefined);
            reload();
          }}
        />
      )}
    </>
  );
}
