import type { ReactNode } from 'react';
import { InboxEmptyIcon } from '@/components/ui/icons';
import type { Column } from '@/types';

interface DataTableProps<T extends { id: number }> {
  columns: Column<T>[];
  rows: T[];
  emptyMessage: string;
  /** Dims the table body subtly while a new page is loading. */
  isLoading?: boolean;
  /** Shown at the end of each row. */
  rowAction?: (row: T) => ReactNode;
}

function formatCellValue(value: unknown): string {
  if (value === null || value === undefined || value === '') return '–';
  return String(value);
}

export function DataTable<T extends { id: number }>({
  columns,
  rows,
  emptyMessage,
  isLoading = false,
  rowAction,
}: DataTableProps<T>) {
  return (
    <div className="animate-fade-in-up stagger-1 overflow-hidden rounded-xl border border-neutral-200/85 bg-white shadow-[var(--shadow-subtle)]">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200/80 bg-neutral-50/70 text-xs font-medium text-neutral-500">
            <tr>
              {columns.map(({ key, header }) => (
                <th key={key} scope="col" className="px-5 py-3 whitespace-nowrap">
                  {header}
                </th>
              ))}
              {rowAction && (
                <th scope="col" className="px-5 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              )}
            </tr>
          </thead>
          <tbody
            className={`divide-y divide-neutral-100 transition-opacity duration-150 ${
              isLoading && rows.length > 0 ? 'opacity-60' : 'opacity-100'
            }`}
          >
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (rowAction ? 1 : 0)}
                  className="px-6 py-16 text-center"
                >
                  <div className="flex flex-col items-center gap-2.5 text-neutral-400">
                    <InboxEmptyIcon className="h-6 w-6" />
                    <p className="text-sm text-neutral-500">{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="transition-colors duration-150 hover:bg-neutral-50/80">
                  {columns.map(({ key, render }) => (
                    <td
                      key={key}
                      className="tabular-nums px-5 py-3.5 whitespace-nowrap text-neutral-800"
                    >
                      {render ? render(row) : formatCellValue(row[key])}
                    </td>
                  ))}
                  {rowAction && <td className="px-5 py-2 text-right">{rowAction(row)}</td>}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
